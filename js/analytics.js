// ---------- Analytics ----------
// Shared module: loaded via importScripts() in background.js and via
// <script> in popup.html. No DOM access here — storage only — so it works
// in both contexts. Reuses chrome.storage.local, the same storage area
// used by profiles/settings/automationRules.

const ANALYTICS_MAX_EVENTS = 8000;
const ANALYTICS_RETENTION_DAYS = 120;
const DAY_MS = 24 * 60 * 60 * 1000;

// Tags the *next* batch of management.setEnabled calls with a source label
// so the single onEnabled/onDisabled listener in background.js can record
// *why* a toggle happened (manual click vs profile/automation/speed mode/
// shortcut). Uses chrome.storage.session so both the popup and the
// background service worker — separate JS contexts — can share it.
// Expires quickly so a stale tag never mislabels a later manual toggle.
function tagNextAnalyticsSource(source) {
  chrome.storage.session.set({ analyticsPendingSource: { source, expiresAt: Date.now() + 4000 } });
}

function consumeAnalyticsSource(callback) {
  chrome.storage.session.get(['analyticsPendingSource'], (res) => {
    const pending = res.analyticsPendingSource;
    if (pending && pending.expiresAt > Date.now()) {
      callback(pending.source);
    } else {
      callback('manual');
    }
  });
}

// Event shape: { ts, extId, extName, action: 'enabled'|'disabled', source }
// source: 'manual' | 'enableAll' | 'disableAll' | 'speedMode' | 'profile' | 'automation' | 'shortcut' | 'autoSleep' | 'scheduler'
function recordAnalyticsEvent(extId, extName, action, source) {
  chrome.storage.local.get(['analyticsEvents'], (res) => {
    const events = Array.isArray(res.analyticsEvents) ? res.analyticsEvents : [];
    events.push({ ts: Date.now(), extId, extName, action, source: source || 'manual' });

    const cutoff = Date.now() - ANALYTICS_RETENTION_DAYS * DAY_MS;
    let pruned = events.filter(e => e.ts >= cutoff);
    if (pruned.length > ANALYTICS_MAX_EVENTS) {
      pruned = pruned.slice(pruned.length - ANALYTICS_MAX_EVENTS);
    }
    chrome.storage.local.set({ analyticsEvents: pruned });
  });
}

function getAnalyticsEvents(callback) {
  chrome.storage.local.get(['analyticsEvents'], (res) => {
    callback(Array.isArray(res.analyticsEvents) ? res.analyticsEvents : []);
  });
}

function clearAnalyticsEvents(callback) {
  chrome.storage.local.set({ analyticsEvents: [] }, () => callback && callback());
}

// Builds the full stats object the dashboard renders from.
function computeAnalyticsStats(events, now) {
  now = now || Date.now();
  const startOfToday = new Date(now);
  startOfToday.setHours(0, 0, 0, 0);

  const dayBuckets = []; // last 14 days, oldest first: { label, date, count }
  for (let i = 13; i >= 0; i--) {
    const d = new Date(startOfToday.getTime() - i * DAY_MS);
    dayBuckets.push({ date: d, count: 0 });
  }
  const bucketStart = dayBuckets[0].date.getTime();

  events.forEach(e => {
    if (e.ts >= bucketStart) {
      const idx = Math.floor((e.ts - bucketStart) / DAY_MS);
      if (dayBuckets[idx]) dayBuckets[idx].count += 1;
    }
  });

  const last24h = events.filter(e => e.ts >= now - DAY_MS).length;
  const last7d = events.filter(e => e.ts >= now - 7 * DAY_MS).length;
  const last30d = events.filter(e => e.ts >= now - 30 * DAY_MS).length;

  // Usage ranking: count of "enabled" events per extension in the last 30 days,
  // used as an activity proxy (how often the person turns it back on).
  const usage = {}; // extId -> { extName, count }
  events.forEach(e => {
    if (e.action !== 'enabled' || e.ts < now - 30 * DAY_MS) return;
    if (!usage[e.extId]) usage[e.extId] = { extId: e.extId, extName: e.extName, count: 0 };
    usage[e.extId].count += 1;
    usage[e.extId].extName = e.extName || usage[e.extId].extName;
  });
  const ranked = Object.values(usage).sort((a, b) => b.count - a.count);

  return {
    dayBuckets,
    last24h,
    last7d,
    last30d,
    totalEvents: events.length,
    mostUsed: ranked.slice(0, 5),
    leastUsed: ranked.slice(-5).reverse(),
  };
}

// ---------- Notifications Center ----------
// Shared, chrome.storage.local-backed event log. background.js pushes
// entries (scheduler runs, auto sleep runs, subscription changes); popup.js
// renders them. Kept type + params only (no display text) so message
// wording stays in i18n.js / popup.js and this module needs no DOM/i18n.
const NOTIFICATIONS_MAX = 50;

function addNotification(type, params) {
  chrome.storage.local.get(['notifications'], (res) => {
    const list = Array.isArray(res.notifications) ? res.notifications : [];
    list.unshift({
      id: 'ntf_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8),
      type,
      params: params || {},
      ts: Date.now(),
      read: false,
    });
    chrome.storage.local.set({ notifications: list.slice(0, NOTIFICATIONS_MAX) });
  });
}

function getNotifications(callback) {
  chrome.storage.local.get(['notifications'], (res) => {
    callback(Array.isArray(res.notifications) ? res.notifications : []);
  });
}

function markAllNotificationsRead(callback) {
  getNotifications((list) => {
    const updated = list.map(n => (n.read ? n : { ...n, read: true }));
    chrome.storage.local.set({ notifications: updated }, () => callback && callback(updated));
  });
}

function clearNotifications(callback) {
  chrome.storage.local.set({ notifications: [] }, () => callback && callback());
}

// ---------- Activity Timeline ----------
// A broader, higher-level event log than analyticsEvents (which only
// tracks individual extension enable/disable). Covers profile lifecycle,
// import/export, automation & scheduler rule changes, and other milestone
// actions across every feature — "what happened and why", browsable in one
// place. Shares the same storage area and id/params-only shape as
// Notifications so message wording stays in i18n.js / popup.js.
const TIMELINE_MAX = 300;
const TIMELINE_RETENTION_DAYS = 120;

function recordTimelineEvent(type, params) {
  chrome.storage.local.get(['timelineEvents'], (res) => {
    const events = Array.isArray(res.timelineEvents) ? res.timelineEvents : [];
    events.unshift({
      id: 'tl_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8),
      type,
      params: params || {},
      ts: Date.now(),
    });
    const cutoff = Date.now() - TIMELINE_RETENTION_DAYS * DAY_MS;
    let pruned = events.filter(e => e.ts >= cutoff);
    if (pruned.length > TIMELINE_MAX) pruned = pruned.slice(0, TIMELINE_MAX);
    chrome.storage.local.set({ timelineEvents: pruned });
  });
}

function getTimelineEvents(callback) {
  chrome.storage.local.get(['timelineEvents'], (res) => {
    callback(Array.isArray(res.timelineEvents) ? res.timelineEvents : []);
  });
}

function clearTimelineEvents(callback) {
  chrome.storage.local.set({ timelineEvents: [] }, () => callback && callback());
}

// ---------- Auto Sleep ----------
// Pure decision logic — no chrome.* calls — so background.js (periodic
// alarm) and popup.js (manual "Check now" button) both call this instead of
// each implementing its own "what counts as unused" rule.
//
// An extension is a sleep candidate when it's currently enabled, isn't
// marked essential (the same essentialExtensionIds used by Speed Mode), and
// its most recent 'enabled' analytics event is older than thresholdDays.
// Extensions with no 'enabled' event on record are left alone — with no
// data we can't tell whether they're unused or simply predate analytics.
function computeAutoSleepCandidates(extensions, events, essentialIds, thresholdDays, now) {
  now = now || Date.now();
  const cutoff = now - thresholdDays * DAY_MS;

  const lastEnabledById = {};
  events.forEach(e => {
    if (e.action === 'enabled' && (!lastEnabledById[e.extId] || e.ts > lastEnabledById[e.extId])) {
      lastEnabledById[e.extId] = e.ts;
    }
  });

  return extensions.filter(ext => {
    if (!ext.enabled || essentialIds.includes(ext.id)) return false;
    const last = lastEnabledById[ext.id];
    return last !== undefined && last < cutoff;
  });
}

// ---------- Smart Recommendations Engine ----------
// Shared, chrome.storage.local-backed recommendation list. Pure analysis
// functions live here (no chrome.* calls) so background.js (periodic
// alarm) and popup.js (manual refresh) both compute the same way, reusing
// getAnalyticsEvents/computeAnalyticsStats/computeAutoSleepCandidates and
// the existing profiles/groups/tags data instead of any new tracking or
// storage system. Everything is computed from data already on the device —
// nothing is ever sent anywhere.
const RECOMMENDATIONS_MAX = 20;
const RECO_DISMISSED_RETENTION_DAYS = 30;
const RECO_UNUSED_THRESHOLD_DAYS = 30;
const RECO_HEAVY_TOGGLE_THRESHOLD = 8;   // toggles in the last 14 days
const RECO_HEAVY_TOGGLE_WINDOW_DAYS = 14;

// Lightweight keyword categories for duplicate-purpose detection. Matched
// against extension name + description (case-insensitive substring match).
const RECO_CATEGORIES = [
  { key: 'adblock', keywords: ['ad block', 'adblock', 'ad blocker'] },
  { key: 'vpn', keywords: ['vpn', 'proxy'] },
  { key: 'password', keywords: ['password manager', 'password vault'] },
  { key: 'screenshot', keywords: ['screenshot', 'screen capture'] },
  { key: 'pdf', keywords: ['pdf'] },
  { key: 'translator', keywords: ['translate', 'translator'] },
  { key: 'theme', keywords: ['dark mode', 'dark theme', 'night mode'] },
  { key: 'notes', keywords: ['note taking', 'notes', 'sticky notes'] },
  { key: 'tabs', keywords: ['tab manager', 'tab suspender'] },
  { key: 'grammar', keywords: ['grammar', 'writing assistant'] },
];

function getRecommendations(callback) {
  chrome.storage.local.get(['recommendations'], (res) => {
    callback(Array.isArray(res.recommendations) ? res.recommendations : []);
  });
}

function setRecommendations(list, callback) {
  chrome.storage.local.set({ recommendations: list }, () => callback && callback(list));
}

function matchRecoCategory(ext) {
  const haystack = `${ext.name || ''} ${ext.description || ''}`.toLowerCase();
  for (const cat of RECO_CATEGORIES) {
    if (cat.keywords.some(k => haystack.includes(k))) return cat.key;
  }
  return null;
}

// Pure: given the current extension list, analytics events, saved profiles,
// and essential ids, computes the *current* set of recommendations that
// should exist. Merging with previously-stored recommendations (to
// preserve read/dismissed status and createdAt) happens in
// mergeRecommendations, below.
function computeRecommendations(extensions, events, profiles, essentialIds, now) {
  now = now || Date.now();
  const managed = extensions.filter(e => e.type === 'extension');
  const stats = computeAnalyticsStats(events, now);
  const fresh = [];

  // 1. Unused extensions — reuses the same "last enabled" logic as Auto Sleep.
  const unused = computeAutoSleepCandidates(managed, events, essentialIds || [], RECO_UNUSED_THRESHOLD_DAYS, now);
  unused.slice(0, 5).forEach(ext => {
    fresh.push({
      id: `unusedExtension:${ext.id}`,
      type: 'unusedExtension',
      extensionId: ext.id,
      extensionName: ext.name,
      params: { name: ext.name, days: RECO_UNUSED_THRESHOLD_DAYS },
      createdAt: now,
      status: 'new',
    });
  });

  // 2. Heavy toggling — total enable+disable events per extension in the window.
  const windowStart = now - RECO_HEAVY_TOGGLE_WINDOW_DAYS * DAY_MS;
  const toggleCounts = {};
  events.forEach(e => {
    if (e.ts < windowStart) return;
    toggleCounts[e.extId] = (toggleCounts[e.extId] || 0) + 1;
  });
  Object.keys(toggleCounts)
    .filter(id => toggleCounts[id] >= RECO_HEAVY_TOGGLE_THRESHOLD)
    .slice(0, 5)
    .forEach(extId => {
      const ext = managed.find(e => e.id === extId);
      const name = (ext && ext.name) || (events.find(e => e.extId === extId) || {}).extName || extId;
      fresh.push({
        id: `heavyToggling:${extId}`,
        type: 'heavyToggling',
        extensionId: extId,
        extensionName: name,
        params: { name, count: toggleCounts[extId] },
        createdAt: now,
        status: 'new',
      });
    });

  // 3. Profile suggestion — if the top used extensions aren't already
  // covered together (≥80%) by any single existing profile, suggest one.
  const topUsed = stats.mostUsed.filter(u => u.count >= 3).slice(0, 5);
  if (topUsed.length >= 3) {
    const topIds = topUsed.map(u => u.extId);
    const alreadyCovered = (profiles || []).some(p => {
      const enabledIds = new Set((p.state || []).filter(s => s.enabled).map(s => s.id));
      const overlap = topIds.filter(id => enabledIds.has(id)).length;
      return overlap / topIds.length >= 0.8;
    });
    if (!alreadyCovered) {
      fresh.push({
        id: `profileSuggestion:${topIds.slice().sort().join(',')}`,
        type: 'profileSuggestion',
        params: { ids: topIds, names: topUsed.map(u => u.extName || u.extId) },
        createdAt: now,
        status: 'new',
      });
    }
  }

  // 4. Duplicate purpose detection — group by keyword category.
  const byCategory = {};
  managed.forEach(ext => {
    const cat = matchRecoCategory(ext);
    if (!cat) return;
    (byCategory[cat] = byCategory[cat] || []).push(ext);
  });
  const usageCount = {};
  stats.mostUsed.concat(stats.leastUsed).forEach(u => { usageCount[u.extId] = u.count; });
  let duplicateGroups = 0;
  Object.keys(byCategory).forEach(cat => {
    const group = byCategory[cat];
    if (group.length < 2) return;
    duplicateGroups += 1;
    const sortedByUsage = group.slice().sort((a, b) => (usageCount[a.id] || 0) - (usageCount[b.id] || 0));
    fresh.push({
      id: `duplicatePurpose:${cat}`,
      type: 'duplicatePurpose',
      params: { category: cat, names: group.map(e => e.name), suggestedDisableId: sortedByUsage[0].id },
      createdAt: now,
      status: 'new',
    });
  });

  // 5. Cleanup suggestion — a single aggregate nudge once things pile up.
  if (unused.length + duplicateGroups >= 3) {
    fresh.push({
      id: 'cleanupSuggestion',
      type: 'cleanupSuggestion',
      params: { unusedCount: unused.length, duplicateCount: duplicateGroups },
      createdAt: now,
      status: 'new',
    });
  }

  return fresh;
}

// Combines freshly computed recommendations with what's already stored:
// keeps existing status/createdAt for ids still present, drops ids that no
// longer apply, adds new ones, prunes old dismissed entries, and caps size.
function mergeRecommendations(existing, fresh, now) {
  now = now || Date.now();
  const existingById = {};
  existing.forEach(r => { existingById[r.id] = r; });

  const merged = fresh.map(r => {
    const prev = existingById[r.id];
    if (!prev) return r;
    return { ...r, status: prev.status, createdAt: prev.createdAt };
  });

  const cutoff = now - RECO_DISMISSED_RETENTION_DAYS * DAY_MS;
  const stillDismissedRecent = existing.filter(r =>
    r.status === 'dismissed' &&
    !merged.some(m => m.id === r.id) &&
    r.createdAt >= cutoff
  );

  const combined = merged.concat(stillDismissedRecent);
  return combined.slice(0, RECOMMENDATIONS_MAX);
}

function clearRecommendations(callback) {
  chrome.storage.local.set({ recommendations: [] }, () => callback && callback());
}

