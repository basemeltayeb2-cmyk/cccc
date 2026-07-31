importScripts('ExtPay.js');
importScripts('analytics.js');

const extpay = ExtPay('plugly');
extpay.startBackground();

// Cache the paid status locally so the popup can read it instantly
// without waiting on a network round trip every time it opens.
function refreshPaidStatus() {
  extpay.getUser()
    .then((user) => {
      chrome.storage.local.set({ isPaid: !!user.paid });
    })
    .catch(() => {
      // Network error — keep whatever was last cached.
    });
}

extpay.onPaid.addListener(() => {
  chrome.storage.local.set({ isPaid: true });
  addNotification('subscriptionActivated');
  recordTimelineEvent('subscriptionActivated');
});

chrome.runtime.onInstalled.addListener(refreshPaidStatus);
chrome.runtime.onStartup.addListener(refreshPaidStatus);
refreshPaidStatus();

chrome.runtime.onStartup.addListener(() => {
  chrome.storage.local.get(['settings', 'profiles', 'isPaid'], (res) => {
    const settings = res.settings || {};
    const profiles = res.profiles;
    if (!res.isPaid || !settings.startupProfileEnabled || !settings.startupProfileName) return;

    let state = null;
    if (Array.isArray(profiles)) {
      const match = profiles.find(p => p.id === settings.startupProfileName || p.name === settings.startupProfileName);
      state = match ? match.state : null;
    } else if (profiles && typeof profiles === 'object') {
      state = profiles[settings.startupProfileName] || null;
    }
    if (state) {
      tagNextAnalyticsSource('profile');
      state.forEach(item => chrome.management.setEnabled(item.id, item.enabled));
      const name = Array.isArray(profiles)
        ? (profiles.find(p => p.id === settings.startupProfileName) || {}).name
        : settings.startupProfileName;
      recordTimelineEvent('profileApplied', { name: name || '', source: 'startup' });
    }
  });
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.type === 'openPaymentPage') {
    extpay.openPaymentPage();
    sendResponse({ ok: true });
  }
  if (message?.type === 'openLoginPage') {
    extpay.openLoginPage();
    sendResponse({ ok: true });
  }
  if (message?.type === 'refreshRecommendations') {
    runRecommendationsRefresh((merged) => sendResponse({ ok: true, recommendations: merged }));
    return true; // keep the channel open for the async sendResponse above
  }
  return true;
});

// ---------- Analytics event capture ----------
// Single source of truth: the service worker persists independently of the
// popup, so this is the one place we record toggle events, regardless of
// whether the toggle was initiated from the popup, a shortcut, or another
// extension-management UI.
chrome.management.onEnabled.addListener((info) => {
  consumeAnalyticsSource((source) => recordAnalyticsEvent(info.id, info.name, 'enabled', source));
});
chrome.management.onDisabled.addListener((info) => {
  consumeAnalyticsSource((source) => recordAnalyticsEvent(info.id, info.name, 'disabled', source));
});

// ---------- Keyboard shortcuts ----------
function flashBadge(text, color) {
  chrome.action.setBadgeBackgroundColor({ color: color || '#6c5ce7' });
  chrome.action.setBadgeText({ text });
  setTimeout(() => chrome.action.setBadgeText({ text: '' }), 1800);
}

function getAllManagedExtensions(callback) {
  chrome.management.getAll((exts) => {
    callback(exts.filter(e => e.type === 'extension' && e.id !== chrome.runtime.id));
  });
}

function setAllExtensionsEnabled(enabled) {
  getAllManagedExtensions((exts) => {
    const targets = exts.filter(e => e.enabled !== enabled);
    if (targets.length === 0) {
      flashBadge(enabled ? '✓' : '—');
      return;
    }
    let remaining = targets.length;
    targets.forEach(ext => {
      chrome.management.setEnabled(ext.id, enabled, () => {
        remaining -= 1;
        if (remaining === 0) flashBadge(String(targets.length));
      });
    });
  });
}

function runSpeedModeShortcut() {
  chrome.storage.local.get(['isPaid', 'settings'], (res) => {
    if (!res.isPaid) { flashBadge('🔒', '#c0392b'); return; }
    const essential = (res.settings && res.settings.essentialExtensionIds) || [];
    getAllManagedExtensions((exts) => {
      const targets = exts.filter(e => e.enabled && !essential.includes(e.id));
      if (targets.length === 0) { flashBadge('✓'); return; }
      let remaining = targets.length;
      targets.forEach(ext => {
        chrome.management.setEnabled(ext.id, false, () => {
          remaining -= 1;
          if (remaining === 0) flashBadge(String(targets.length));
        });
      });
    });
  });
}

function applyLastProfileShortcut() {
  chrome.storage.local.get(['isPaid', 'settings', 'profiles'], (res) => {
    if (!res.isPaid) { flashBadge('🔒', '#c0392b'); return; }
    const lastId = res.settings && res.settings.lastAppliedProfileId;
    const profiles = Array.isArray(res.profiles) ? res.profiles : [];
    const profile = profiles.find(p => p.id === lastId);
    if (!profile || !Array.isArray(profile.state)) { flashBadge('—'); return; }
    profile.state.forEach(item => chrome.management.setEnabled(item.id, item.enabled));
    recordTimelineEvent('profileApplied', { name: profile.name, source: 'shortcut' });
    flashBadge('✓', '#2e7d5b');
  });
}

// Opens the popup (if Chrome allows it from this gesture) and tells
// popup.js to show the Command Palette overlay. We can't call into the
// popup's DOM directly from the service worker, so we hand off through two
// channels: a short-lived storage flag popup.js checks on load (covers the
// "popup wasn't open yet" case), and a runtime message (covers the "popup
// is already open" case). Either one is enough; both are best-effort.
function openCommandPaletteShortcut() {
  chrome.storage.session.set({ openPaletteOnLoad: true }, () => {
    if (chrome.action && chrome.action.openPopup) {
      chrome.action.openPopup().catch(() => {
        // No active window / not focused — the storage flag still covers
        // the next time the user opens the popup manually.
      });
    }
  });
  chrome.runtime.sendMessage({ type: 'openCommandPalette' }).catch(() => {
    // Popup isn't open to receive it — fine, openPopup()/the flag above
    // handles that case.
  });
}

chrome.commands.onCommand.addListener((command) => {
  if (command === 'enable-all-extensions') { tagNextAnalyticsSource('shortcut'); setAllExtensionsEnabled(true); }
  if (command === 'disable-all-extensions') { tagNextAnalyticsSource('shortcut'); setAllExtensionsEnabled(false); }
  if (command === 'speed-mode') { tagNextAnalyticsSource('speedMode'); runSpeedModeShortcut(); }
  if (command === 'apply-last-profile') { tagNextAnalyticsSource('profile'); applyLastProfileShortcut(); }
  if (command === 'open-command-palette') { openCommandPaletteShortcut(); }
});

// ---------- Smart Website Automation (Pro) ----------
// Rules: [{ id, pattern, profileId, enabled }], checked in order — first match wins.
// pattern supports an exact hostname ("github.com") or a leading "*."
// wildcard for subdomains ("*.google.com" matches mail.google.com and google.com).

function hostnameFromUrl(url) {
  try {
    const u = new URL(url);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
    return u.hostname.toLowerCase();
  } catch (e) {
    return null;
  }
}

function matchesPattern(hostname, pattern) {
  const p = pattern.trim().toLowerCase();
  if (p.startsWith('*.')) {
    const base = p.slice(2);
    return hostname === base || hostname.endsWith('.' + base);
  }
  return hostname === p;
}

function findMatchingRule(hostname, rules) {
  for (const rule of rules) {
    if (rule.enabled && matchesPattern(hostname, rule.pattern)) return rule;
  }
  return null;
}

let lastAutomationHostname = null;

function runAutomationForUrl(url) {
  const hostname = hostnameFromUrl(url);
  if (!hostname || hostname === lastAutomationHostname) return;

  chrome.storage.local.get(['settings', 'automationRules', 'profiles', 'isPaid'], (res) => {
    if (!res.isPaid || !res.settings || !res.settings.automationEnabled) return;
    const rules = Array.isArray(res.automationRules) ? res.automationRules : [];
    const profiles = Array.isArray(res.profiles) ? res.profiles : [];
    if (rules.length === 0) return;

    const rule = findMatchingRule(hostname, rules);
    if (!rule) return;
    const profile = profiles.find(p => p.id === rule.profileId);
    if (!profile || !Array.isArray(profile.state)) return;

    lastAutomationHostname = hostname;
    tagNextAnalyticsSource('automation');
    profile.state.forEach(item => chrome.management.setEnabled(item.id, item.enabled));
    recordTimelineEvent('profileApplied', { name: profile.name, source: 'automation' });
  });
}

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.active && tab.url) {
    runAutomationForUrl(tab.url);
  }
});

chrome.tabs.onActivated.addListener(({ tabId }) => {
  chrome.tabs.get(tabId, (tab) => {
    if (chrome.runtime.lastError || !tab || !tab.url) return;
    runAutomationForUrl(tab.url);
  });
});

// ---------- Auto Sleep (Pro) ----------
// Periodically disables extensions that haven't been switched on in a
// while, per the threshold in settings.autoSleepDays. Decision logic lives
// in analytics.js (computeAutoSleepCandidates) so this stays in sync with
// the manual "Check now" button in popup.js.
const AUTO_SLEEP_ALARM = 'autoSleepCheck';
const AUTO_SLEEP_PERIOD_MINUTES = 720; // twice a day

function runAutoSleepCheck() {
  chrome.storage.local.get(['settings', 'isPaid'], (res) => {
    const settings = res.settings || {};
    if (!res.isPaid || !settings.autoSleepEnabled) return;

    const thresholdDays = settings.autoSleepDays || 14;
    const essential = settings.essentialExtensionIds || [];

    getAllManagedExtensions((exts) => {
      getAnalyticsEvents((events) => {
        const toSleep = computeAutoSleepCandidates(exts, events, essential, thresholdDays);
        if (toSleep.length === 0) return;

        tagNextAnalyticsSource('autoSleep');
        toSleep.forEach(ext => chrome.management.setEnabled(ext.id, false));
        addNotification('autoSleep', { count: toSleep.length });
        recordTimelineEvent('autoSleepRan', { count: toSleep.length });

        chrome.storage.local.get(['autoSleepLog'], (r2) => {
          const log = Array.isArray(r2.autoSleepLog) ? r2.autoSleepLog : [];
          log.push({ ts: Date.now(), items: toSleep.map(e => ({ id: e.id, name: e.name })) });
          chrome.storage.local.set({ autoSleepLog: log.slice(-30) });
        });
      });
    });
  });
}

chrome.alarms.create(AUTO_SLEEP_ALARM, { periodInMinutes: AUTO_SLEEP_PERIOD_MINUTES });
chrome.runtime.onInstalled.addListener(() => {
  chrome.alarms.create(AUTO_SLEEP_ALARM, { periodInMinutes: AUTO_SLEEP_PERIOD_MINUTES });
});

// ---------- Scheduler (Pro) ----------
// Checks every minute whether any enabled schedule matches the current
// local day + time, and applies the linked profile via chrome.management.
// lastRunDate guards against firing more than once within the same minute
// window / if the alarm fires slightly late.
const SCHEDULER_ALARM = 'schedulerCheck';
const SCHEDULER_PERIOD_MINUTES = 1;

function pad2(n) { return String(n).padStart(2, '0'); }

function runSchedulerCheck() {
  chrome.storage.local.get(['settings', 'isPaid', 'schedules', 'profiles'], (res) => {
    const settings = res.settings || {};
    if (!res.isPaid || !settings.schedulerEnabled) return;

    const schedules = Array.isArray(res.schedules) ? res.schedules : [];
    if (schedules.length === 0) return;
    const profiles = Array.isArray(res.profiles) ? res.profiles : [];

    const now = new Date();
    const currentDay = now.getDay();
    const currentHM = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
    const todayStr = now.toISOString().slice(0, 10);

    let changed = false;
    schedules.forEach((schedule) => {
      if (!schedule.enabled) return;
      if (!Array.isArray(schedule.days) || !schedule.days.includes(currentDay)) return;
      if (schedule.time !== currentHM) return;
      if (schedule.lastRunDate === todayStr) return;

      const profile = profiles.find(p => p.id === schedule.profileId);
      if (!profile || !Array.isArray(profile.state)) return;

      tagNextAnalyticsSource('scheduler');
      profile.state.forEach(item => chrome.management.setEnabled(item.id, item.enabled));
      addNotification('schedulerApplied', { profileName: profile.name });
      recordTimelineEvent('profileApplied', { name: profile.name, source: 'scheduler' });
      schedule.lastRunDate = todayStr;
      changed = true;
    });

    if (changed) chrome.storage.local.set({ schedules });
  });
}

chrome.alarms.create(SCHEDULER_ALARM, { periodInMinutes: SCHEDULER_PERIOD_MINUTES });
chrome.runtime.onInstalled.addListener(() => {
  chrome.alarms.create(SCHEDULER_ALARM, { periodInMinutes: SCHEDULER_PERIOD_MINUTES });
});

// ---------- Smart Recommendations Engine ----------
// Heavy analysis (scanning every installed extension + the full analytics
// event log) runs here, on a periodic alarm, instead of on every popup
// open. popup.js only ever reads the cached `recommendations` list, and can
// ask for an on-demand refresh via a message — same cache-then-refresh
// pattern as Auto Sleep and the Scheduler above. Pure computation lives in
// analytics.js (computeRecommendations / mergeRecommendations) so this
// function is just wiring: gather data, compute, merge, store.
const RECOMMENDATIONS_ALARM = 'recommendationsRefresh';
const RECOMMENDATIONS_PERIOD_MINUTES = 360; // four times a day

function runRecommendationsRefresh(callback) {
  getAllManagedExtensions((exts) => {
    chrome.storage.local.get(['settings', 'profiles', 'recommendations'], (res) => {
      const settings = res.settings || {};
      const profiles = Array.isArray(res.profiles) ? res.profiles : [];
      const essentialIds = settings.essentialExtensionIds || [];
      const existing = Array.isArray(res.recommendations) ? res.recommendations : [];

      getAnalyticsEvents((events) => {
        const fresh = computeRecommendations(exts, events, profiles, essentialIds, Date.now());
        const merged = mergeRecommendations(existing, fresh, Date.now());
        chrome.storage.local.set({ recommendations: merged }, () => callback && callback(merged));
      });
    });
  });
}

chrome.alarms.create(RECOMMENDATIONS_ALARM, { periodInMinutes: RECOMMENDATIONS_PERIOD_MINUTES });
chrome.runtime.onInstalled.addListener(() => {
  chrome.alarms.create(RECOMMENDATIONS_ALARM, { periodInMinutes: RECOMMENDATIONS_PERIOD_MINUTES });
  runRecommendationsRefresh();
});
chrome.runtime.onStartup.addListener(() => runRecommendationsRefresh());

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === AUTO_SLEEP_ALARM) runAutoSleepCheck();
  if (alarm.name === SCHEDULER_ALARM) runSchedulerCheck();
  if (alarm.name === RECOMMENDATIONS_ALARM) runRecommendationsRefresh();
});
