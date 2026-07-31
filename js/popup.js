// ---------- Elements ----------
const mainView = document.getElementById('main-view');
const settingsView = document.getElementById('settings-view');
const listEl = document.getElementById('list');
const searchEl = document.getElementById('search');
const countLabel = document.getElementById('count-label');
const groupsBar = document.getElementById('groups-bar');
const themeToggle = document.getElementById('theme-toggle');
const enableAllBtn = document.getElementById('enable-all');
const disableAllBtn = document.getElementById('disable-all');
const saveProfileBtn = document.getElementById('save-profile');
const openSettingsBtn = document.getElementById('open-settings');
const closeSettingsBtn = document.getElementById('close-settings');
const languageSelect = document.getElementById('language-select');
const themeSegmented = document.getElementById('theme-segmented');
const toggleDesc = document.getElementById('toggle-desc');
const toggleConfirm = document.getElementById('toggle-confirm');
const toggleStartupProfile = document.getElementById('toggle-startup-profile');
const profilesList = document.getElementById('profiles-list');
const resetSettingsBtn = document.getElementById('reset-settings');
const itemTemplate = document.getElementById('item-template');
const profileTemplate = document.getElementById('profile-template');
const proBanner = document.getElementById('pro-banner');
const proBannerBtn = document.getElementById('pro-banner-btn');
const proStatusCard = document.getElementById('pro-status-card');
const proStatusDesc = document.getElementById('pro-status-desc');
const upgradeBtn = document.getElementById('upgrade-btn');
const startupProfileRow = document.getElementById('startup-profile-row');
const exportBtn = document.getElementById('export-profiles');
const importBtn = document.getElementById('import-profiles');
const importFileInput = document.getElementById('import-file-input');
const toggleAutomation = document.getElementById('toggle-automation');
const automationToggleRow = document.getElementById('automation-toggle-row');
const automationRulesSection = document.getElementById('automation-rules-section');
const automationRulesList = document.getElementById('automation-rules-list');
const automationPatternInput = document.getElementById('automation-pattern-input');
const automationProfileSelect = document.getElementById('automation-profile-select');
const automationAddRuleBtn = document.getElementById('automation-add-rule');
const automationRuleTemplate = document.getElementById('automation-rule-template');
const speedModeBtn = document.getElementById('speed-mode-btn');
const speedModeLock = document.getElementById('speed-mode-lock');
const toastEl = document.getElementById('toast');
const toastMsgEl = document.getElementById('toast-msg');
const toastUndoBtn = document.getElementById('toast-undo');
const pinView = document.getElementById('pin-view');
const pinCancelBtn = document.getElementById('pin-cancel');
const pinInput = document.getElementById('pin-input');
const pinSubmitBtn = document.getElementById('pin-submit');
const pinErrorEl = document.getElementById('pin-error');
const pinToggleRow = document.getElementById('pin-toggle-row');
const togglePin = document.getElementById('toggle-pin');
const changePinBtn = document.getElementById('change-pin-btn');
const openShortcutsBtn = document.getElementById('open-shortcuts-page');
const analyticsView = document.getElementById('analytics-view');
const openAnalyticsBtn = document.getElementById('open-analytics');
const closeAnalyticsBtn = document.getElementById('close-analytics');
const clearAnalyticsBtn = document.getElementById('clear-analytics');
const toggleAutoSleep = document.getElementById('toggle-auto-sleep');
const autoSleepToggleRow = document.getElementById('auto-sleep-toggle-row');
const autoSleepOptionsSection = document.getElementById('auto-sleep-options-section');
const autoSleepDaysSelect = document.getElementById('auto-sleep-days-select');
const autoSleepCheckNowBtn = document.getElementById('auto-sleep-check-now');
const AUTO_SLEEP_DAY_OPTIONS = [7, 14, 30, 60];
const selectModeBtn = document.getElementById('select-mode-btn');
const batchBar = document.getElementById('batch-bar');
const batchCountEl = document.getElementById('batch-count');
const batchEnableBtn = document.getElementById('batch-enable');
const batchDisableBtn = document.getElementById('batch-disable');
const batchGroupSelect = document.getElementById('batch-group-select');
const batchAssignGroupBtn = document.getElementById('batch-assign-group');
const batchTagSelect = document.getElementById('batch-tag-select');
const batchAssignTagBtn = document.getElementById('batch-assign-tag');
const batchUninstallBtn = document.getElementById('batch-uninstall');
const batchClearBtn = document.getElementById('batch-clear');
const groupsList = document.getElementById('groups-list');
const tagsList = document.getElementById('tags-list');
const groupNameInput = document.getElementById('group-name-input');
const groupAddBtn = document.getElementById('group-add-btn');
const tagNameInput = document.getElementById('tag-name-input');
const tagAddBtn = document.getElementById('tag-add-btn');
const groupRowTemplate = document.getElementById('group-row-template');
const tagRowTemplate = document.getElementById('tag-row-template');
const assignPopoverTemplate = document.getElementById('assign-popover-template');
const toggleScheduler = document.getElementById('toggle-scheduler');
const schedulerToggleRow = document.getElementById('scheduler-toggle-row');
const schedulerSection = document.getElementById('scheduler-section');
const schedulerList = document.getElementById('scheduler-list');
const scheduleTimeInput = document.getElementById('schedule-time-input');
const scheduleProfileSelect = document.getElementById('schedule-profile-select');
const scheduleDayPicker = document.getElementById('schedule-day-picker');
const scheduleAddBtn = document.getElementById('schedule-add-btn');
const scheduleRowTemplate = document.getElementById('schedule-row-template');
const openNotificationsBtn = document.getElementById('open-notifications');
const closeNotificationsBtn = document.getElementById('close-notifications');
const notifBadge = document.getElementById('notif-badge');
const notificationsView = document.getElementById('notifications-view');
const notificationsListEl = document.getElementById('notifications-list');
const clearNotificationsBtn = document.getElementById('clear-notifications');
const notificationRowTemplate = document.getElementById('notification-row-template');
const openTimelineBtn = document.getElementById('open-timeline');
const closeTimelineBtn = document.getElementById('close-timeline');
const timelineView = document.getElementById('timeline-view');
const timelineListEl = document.getElementById('timeline-list');
const clearTimelineBtn = document.getElementById('clear-timeline');
const timelineRowTemplate = document.getElementById('timeline-row-template');
const openRecommendationsBtn = document.getElementById('open-recommendations');
const closeRecommendationsBtn = document.getElementById('close-recommendations');
const recommendationsView = document.getElementById('recommendations-view');
const recommendationsListEl = document.getElementById('recommendations-list');
const clearRecommendationsBtn = document.getElementById('clear-recommendations');
const recommendationCardTemplate = document.getElementById('recommendation-card-template');
const recoBadge = document.getElementById('reco-badge');
const openBundleLibraryBtn = document.getElementById('open-bundle-library');
const bundleView = document.getElementById('bundle-view');
const closeBundlesBtn = document.getElementById('close-bundles');
const createBundleBtn = document.getElementById('create-bundle-btn');
const importBundleBtn = document.getElementById('import-bundle-btn');
const importBundleFileInput = document.getElementById('import-bundle-file-input');
const bundleSearchInput = document.getElementById('bundle-search');
const bundleListEl = document.getElementById('bundle-list');
const bundleCardTemplate = document.getElementById('bundle-card-template');
const bundleVersionRowTemplate = document.getElementById('bundle-version-row-template');
const bundleImportPreviewView = document.getElementById('bundle-import-preview-view');
const closeBundleImportPreviewBtn = document.getElementById('close-bundle-import-preview');
const bundleImportSummaryEl = document.getElementById('bundle-import-summary');
const bundleImportModeSegmented = document.getElementById('bundle-import-mode-segmented');
const bundleImportCancelBtn = document.getElementById('bundle-import-cancel-btn');
const bundleImportApplyBtn = document.getElementById('bundle-import-apply-btn');

const FREE_PROFILE_LIMIT = 1;

// ---------- State ----------
let allExtensions = [];
let currentGroup = 'all';
let currentQuery = '';
let isPaid = false;
let settings = {
  theme: 'light',
  lang: 'en',
  showDesc: true,
  confirmDisable: true,
  startupProfileEnabled: false,
  startupProfileName: null,
  automationEnabled: false,
  essentialExtensionIds: [],
  pinEnabled: false,
  pinHash: null,
  lastAppliedProfileId: null,
  autoSleepEnabled: false,
  autoSleepDays: 14,
  schedulerEnabled: false,
};
let pinUnlockedThisSession = false;
let selectedAddDays = new Set();
let extensionGroups = [];             // [{id, name}]  — one group per extension (folder-style)
let extensionTags = [];               // [{id, name}]  — many tags per extension
let groupAssignments = {};            // { extId: groupId }
let tagAssignments = {};              // { extId: [tagId, ...] }
let selectMode = false;
let selectedIds = new Set();
let openPopoverExtId = null;

// ---------- Extension Bundle state ----------
const BUNDLE_FORMAT_VERSION = 1;
let bundleSearchQuery = '';
let expandedBundleId = null;
let pendingImportBundle = null;   // sanitized bundle parsed from an imported file, awaiting Apply
let pendingImportMode = 'merge';  // 'merge' | 'replace'

// ---------- i18n ----------
function t(key, ...args) {
  const dict = TRANSLATIONS[settings.lang] || TRANSLATIONS.en;
  const val = dict[key] ?? TRANSLATIONS.en[key];
  return typeof val === 'function' ? val(...args) : val;
}

function applyTranslations() {
  document.documentElement.lang = settings.lang;
  document.documentElement.dir = settings.lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    el.title = t(el.dataset.i18nTitle);
  });
  updateCount();
}

function populateLanguageSelect() {
  languageSelect.innerHTML = '';
  SUPPORTED_LANGS.forEach(({ code, label, premium }) => {
    const opt = document.createElement('option');
    opt.value = code;
    opt.textContent = premium && !isPaid ? `${label} \uD83D\uDD12` : label;
    languageSelect.appendChild(opt);
  });
  languageSelect.value = settings.lang;
}

// ---------- Profiles data (id-based, ordered array) ----------
// Legacy format was: { profileName: [{id,enabled}, ...] }
// New format is:     [{ id, name, state: [{id,enabled}, ...] }, ...]
function uid() {
  return 'p_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
}

function getProfiles(callback) {
  chrome.storage.local.get(['profiles'], (res) => {
    const raw = res.profiles;
    if (Array.isArray(raw)) {
      callback(raw);
      return;
    }
    if (raw && typeof raw === 'object') {
      // Migrate legacy object-shaped profiles once.
      const migrated = Object.keys(raw).map(name => ({ id: uid(), name, state: raw[name] }));
      chrome.storage.local.set({ profiles: migrated }, () => callback(migrated));
      return;
    }
    callback([]);
  });
}

function setProfiles(list, callback) {
  chrome.storage.local.set({ profiles: list }, () => callback && callback(list));
}

// ---------- Automation rules (id-based, ordered array — first match wins) ----------
// { id, pattern, profileId, enabled }
function getAutomationRules(callback) {
  chrome.storage.local.get(['automationRules'], (res) => {
    callback(Array.isArray(res.automationRules) ? res.automationRules : []);
  });
}

function setAutomationRules(list, callback) {
  chrome.storage.local.set({ automationRules: list }, () => callback && callback(list));
}

// ---------- Scheduler rules (id-based, unordered) ----------
// { id, profileId, time: "HH:MM", days: [0-6] (0=Sun), enabled, lastRunDate }
function getSchedules(callback) {
  chrome.storage.local.get(['schedules'], (res) => {
    callback(Array.isArray(res.schedules) ? res.schedules : []);
  });
}
function setSchedules(list, callback) {
  chrome.storage.local.set({ schedules: list }, () => callback && callback(list));
}

// ---------- Groups & Tags (id-based lists) + assignment maps ----------
function getGroups(callback) {
  chrome.storage.local.get(['extensionGroups'], (res) => {
    callback(Array.isArray(res.extensionGroups) ? res.extensionGroups : []);
  });
}
function setGroups(list, callback) {
  chrome.storage.local.set({ extensionGroups: list }, () => callback && callback(list));
}
function getTags(callback) {
  chrome.storage.local.get(['extensionTags'], (res) => {
    callback(Array.isArray(res.extensionTags) ? res.extensionTags : []);
  });
}
function setTags(list, callback) {
  chrome.storage.local.set({ extensionTags: list }, () => callback && callback(list));
}
function getGroupAssignments(callback) {
  chrome.storage.local.get(['groupAssignments'], (res) => {
    callback(res.groupAssignments && typeof res.groupAssignments === 'object' ? res.groupAssignments : {});
  });
}
function setGroupAssignments(map, callback) {
  chrome.storage.local.set({ groupAssignments: map }, () => callback && callback(map));
}
function getTagAssignments(callback) {
  chrome.storage.local.get(['tagAssignments'], (res) => {
    callback(res.tagAssignments && typeof res.tagAssignments === 'object' ? res.tagAssignments : {});
  });
}
function setTagAssignments(map, callback) {
  chrome.storage.local.set({ tagAssignments: map }, () => callback && callback(map));
}

function loadGroupsAndTags(callback) {
  getGroups((g) => {
    extensionGroups = g;
    getTags((tg) => {
      extensionTags = tg;
      getGroupAssignments((ga) => {
        groupAssignments = ga;
        getTagAssignments((ta) => {
          tagAssignments = ta;
          callback && callback();
        });
      });
    });
  });
}

// ---------- Settings persistence ----------
function saveSettings() {
  chrome.storage.local.set({ settings });
}

function loadSettings(callback) {
  chrome.storage.local.get(['settings', 'isPaid'], (res) => {
    if (res.settings) settings = { ...settings, ...res.settings };
    isPaid = !!res.isPaid;
    callback();
  });
}

function applyTheme() {
  document.body.setAttribute('data-theme', settings.theme);
  document.querySelectorAll('#theme-segmented .seg-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.value === settings.theme);
  });
}

// ---------- Pro / paywall UI ----------
function requestUpgrade() {
  chrome.runtime.sendMessage({ type: 'openPaymentPage' });
}

function applyProUI() {
  proBanner.classList.toggle('hidden', isPaid);
  startupProfileRow.classList.toggle('locked', !isPaid);
  toggleStartupProfile.disabled = !isPaid;
  automationToggleRow.classList.toggle('locked', !isPaid);
  toggleAutomation.disabled = !isPaid;
  automationRulesSection.classList.toggle('hidden', !isPaid);
  speedModeLock.classList.toggle('hidden', isPaid);
  pinToggleRow.classList.toggle('locked', !isPaid);
  togglePin.disabled = !isPaid;
  autoSleepToggleRow.classList.toggle('locked', !isPaid);
  toggleAutoSleep.disabled = !isPaid;
  autoSleepOptionsSection.classList.toggle('hidden', !isPaid);
  schedulerToggleRow.classList.toggle('locked', !isPaid);
  toggleScheduler.disabled = !isPaid;
  schedulerSection.classList.toggle('hidden', !isPaid);
  document.getElementById('bundle-library-row').classList.toggle('locked', !isPaid);

  if (isPaid) {
    proStatusCard.classList.add('is-paid');
    proStatusDesc.removeAttribute('data-i18n');
    proStatusDesc.textContent = t('proStatusPaid');
    upgradeBtn.classList.add('hidden');
  } else {
    proStatusCard.classList.remove('is-paid');
    proStatusDesc.setAttribute('data-i18n', 'proStatusFree');
    proStatusDesc.textContent = t('proStatusFree');
    upgradeBtn.classList.remove('hidden');
  }
}

// ---------- Extension list rendering ----------
function render() {
  const q = currentQuery.trim().toLowerCase();
  let items = allExtensions.filter(e => e.id !== chrome.runtime.id);

  if (currentGroup === 'enabled') items = items.filter(e => e.enabled);
  else if (currentGroup === 'disabled') items = items.filter(e => !e.enabled);
  else if (currentGroup.startsWith('grp:')) {
    const gid = currentGroup.slice(4);
    items = items.filter(e => groupAssignments[e.id] === gid);
  }
  if (q) items = items.filter(e => e.name.toLowerCase().includes(q));

  items.sort((a, b) => a.name.localeCompare(b.name));

  listEl.innerHTML = '';
  listEl.classList.toggle('select-mode', selectMode);
  if (items.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = t('emptyState');
    listEl.appendChild(empty);
  }

  const groupById = new Map(extensionGroups.map(g => [g.id, g]));
  const tagById = new Map(extensionTags.map(tg => [tg.id, tg]));

  for (const ext of items) {
    const node = itemTemplate.content.cloneNode(true);
    const itemDiv = node.querySelector('.item');
    const icon = node.querySelector('.item-icon');
    const name = node.querySelector('.item-name');
    const desc = node.querySelector('.item-desc');
    const badges = node.querySelector('.item-badges');
    const checkbox = node.querySelector('label.switch input');
    const selectCheckbox = node.querySelector('.item-select-checkbox');
    const starBtn = node.querySelector('.star-btn');
    const groupBtn = node.querySelector('.group-btn');

    const iconUrl = (ext.icons && ext.icons.length)
      ? ext.icons[ext.icons.length - 1].url
      : 'icons/icon48.png';
    icon.src = iconUrl;
    name.textContent = ext.name;
    desc.textContent = ext.description || '';
    desc.style.display = settings.showDesc ? '' : 'none';
    checkbox.checked = ext.enabled;
    itemDiv.classList.toggle('disabled', !ext.enabled);
    starBtn.classList.toggle('active', settings.essentialExtensionIds.includes(ext.id));

    // Group / tag badges
    badges.innerHTML = '';
    const gid = groupAssignments[ext.id];
    const group = gid ? groupById.get(gid) : null;
    if (group) {
      const chip = document.createElement('span');
      chip.className = 'badge-chip badge-group';
      chip.textContent = group.name;
      badges.appendChild(chip);
    }
    (tagAssignments[ext.id] || []).forEach(tid => {
      const tagObj = tagById.get(tid);
      if (!tagObj) return;
      const chip = document.createElement('span');
      chip.className = 'badge-chip';
      chip.textContent = tagObj.name;
      badges.appendChild(chip);
    });
    groupBtn.classList.toggle('has-assignment', !!group || (tagAssignments[ext.id] || []).length > 0);

    selectCheckbox.checked = selectedIds.has(ext.id);
    selectCheckbox.addEventListener('change', () => {
      if (selectCheckbox.checked) selectedIds.add(ext.id);
      else selectedIds.delete(ext.id);
      updateBatchBar();
    });

    starBtn.addEventListener('click', () => {
      const idx = settings.essentialExtensionIds.indexOf(ext.id);
      if (idx === -1) settings.essentialExtensionIds.push(ext.id);
      else settings.essentialExtensionIds.splice(idx, 1);
      starBtn.classList.toggle('active', idx === -1);
      saveSettings();
    });

    groupBtn.addEventListener('click', () => {
      toggleAssignPopover(ext, itemDiv);
    });

    checkbox.addEventListener('change', () => {
      chrome.management.setEnabled(ext.id, checkbox.checked, () => {
        ext.enabled = checkbox.checked;
        itemDiv.classList.toggle('disabled', !checkbox.checked);
        updateCount();
      });
    });

    listEl.appendChild(node);

    if (openPopoverExtId === ext.id) {
      buildAssignPopover(ext, itemDiv);
    }
  }
  updateCount();
}

// ---------- Group filter chips (dynamic) ----------
function renderGroupsBar() {
  groupsBar.querySelectorAll('.dynamic-chip').forEach(el => el.remove());
  extensionGroups.forEach(g => {
    const chip = document.createElement('button');
    chip.className = 'group-chip dynamic-chip';
    chip.dataset.group = 'grp:' + g.id;
    chip.textContent = g.name;
    chip.classList.toggle('active', currentGroup === chip.dataset.group);
    groupsBar.appendChild(chip);
  });
}

// ---------- Assign popover (per-item group + tags) ----------
function toggleAssignPopover(ext, itemDiv) {
  const existing = itemDiv.parentElement.querySelector('.assign-popover');
  if (existing) existing.remove();
  if (openPopoverExtId === ext.id) {
    openPopoverExtId = null;
    return;
  }
  openPopoverExtId = ext.id;
  buildAssignPopover(ext, itemDiv);
}

function buildAssignPopover(ext, itemDiv) {
  const node = assignPopoverTemplate.content.cloneNode(true);
  const popover = node.querySelector('.assign-popover');
  const groupSelect = node.querySelector('.assign-group-select');
  const tagsListEl = node.querySelector('.assign-tags-list');
  const emptyHint = node.querySelector('.assign-empty-hint');

  groupSelect.innerHTML = '';
  const noneOpt = document.createElement('option');
  noneOpt.value = '';
  noneOpt.textContent = t('noGroupOption');
  groupSelect.appendChild(noneOpt);
  extensionGroups.forEach(g => {
    const opt = document.createElement('option');
    opt.value = g.id;
    opt.textContent = g.name;
    groupSelect.appendChild(opt);
  });
  groupSelect.value = groupAssignments[ext.id] || '';

  groupSelect.addEventListener('change', () => {
    if (groupSelect.value) groupAssignments[ext.id] = groupSelect.value;
    else delete groupAssignments[ext.id];
    setGroupAssignments(groupAssignments, () => render());
  });

  tagsListEl.innerHTML = '';
  const currentTags = new Set(tagAssignments[ext.id] || []);
  extensionTags.forEach(tg => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'assign-tag-chip';
    chip.textContent = tg.name;
    chip.classList.toggle('active', currentTags.has(tg.id));
    chip.addEventListener('click', () => {
      const list = new Set(tagAssignments[ext.id] || []);
      if (list.has(tg.id)) list.delete(tg.id);
      else list.add(tg.id);
      tagAssignments[ext.id] = Array.from(list);
      setTagAssignments(tagAssignments, () => render());
    });
    tagsListEl.appendChild(chip);
  });

  emptyHint.classList.toggle('hidden', !(extensionGroups.length === 0 && extensionTags.length === 0));

  itemDiv.insertAdjacentElement('afterend', popover);
}

// ---------- Select mode / batch operations ----------
function updateBatchBar() {
  const count = selectedIds.size;
  batchBar.classList.toggle('hidden', !selectMode || count === 0);
  batchCountEl.textContent = t('batchCountLabel', count);
}

function populateBatchSelects() {
  batchGroupSelect.innerHTML = '';
  extensionGroups.forEach(g => {
    const opt = document.createElement('option');
    opt.value = g.id;
    opt.textContent = g.name;
    batchGroupSelect.appendChild(opt);
  });
  batchTagSelect.innerHTML = '';
  extensionTags.forEach(tg => {
    const opt = document.createElement('option');
    opt.value = tg.id;
    opt.textContent = tg.name;
    batchTagSelect.appendChild(opt);
  });
}

selectModeBtn.addEventListener('click', () => {
  selectMode = !selectMode;
  selectModeBtn.classList.toggle('active', selectMode);
  selectedIds.clear();
  openPopoverExtId = null;
  updateBatchBar();
  render();
});

batchClearBtn.addEventListener('click', () => {
  selectMode = false;
  selectModeBtn.classList.remove('active');
  selectedIds.clear();
  updateBatchBar();
  render();
});

batchEnableBtn.addEventListener('click', () => {
  const ids = Array.from(selectedIds);
  if (ids.length === 0) { showToast(t('batchNoneSelected')); return; }
  let remaining = ids.length;
  ids.forEach(id => {
    chrome.management.setEnabled(id, true, () => {
      const ext = allExtensions.find(e => e.id === id);
      if (ext) ext.enabled = true;
      remaining -= 1;
      if (remaining === 0) { render(); recordTimelineEvent('batchEnabled', { count: ids.length }); }
    });
  });
});

batchDisableBtn.addEventListener('click', () => {
  const ids = Array.from(selectedIds);
  if (ids.length === 0) { showToast(t('batchNoneSelected')); return; }
  let remaining = ids.length;
  ids.forEach(id => {
    chrome.management.setEnabled(id, false, () => {
      const ext = allExtensions.find(e => e.id === id);
      if (ext) ext.enabled = false;
      remaining -= 1;
      if (remaining === 0) { render(); recordTimelineEvent('batchDisabled', { count: ids.length }); }
    });
  });
});

batchAssignGroupBtn.addEventListener('click', () => {
  const ids = Array.from(selectedIds);
  if (ids.length === 0) { showToast(t('batchNoneSelected')); return; }
  const gid = batchGroupSelect.value;
  if (!gid) return;
  ids.forEach(id => { groupAssignments[id] = gid; });
  setGroupAssignments(groupAssignments, () => {
    showToast(t('batchGroupApplied', ids.length));
    render();
  });
});

batchAssignTagBtn.addEventListener('click', () => {
  const ids = Array.from(selectedIds);
  if (ids.length === 0) { showToast(t('batchNoneSelected')); return; }
  const tid = batchTagSelect.value;
  if (!tid) return;
  ids.forEach(id => {
    const list = new Set(tagAssignments[id] || []);
    list.add(tid);
    tagAssignments[id] = Array.from(list);
  });
  setTagAssignments(tagAssignments, () => {
    showToast(t('batchTagApplied', ids.length));
    render();
  });
});

batchUninstallBtn.addEventListener('click', () => {
  const ids = Array.from(selectedIds);
  if (ids.length === 0) { showToast(t('batchNoneSelected')); return; }
  const ok = confirm(t('batchUninstallConfirm', ids.length));
  if (!ok) return;
  let remaining = ids.length;
  ids.forEach(id => {
    chrome.management.uninstall(id, { showConfirmDialog: false }, () => {
      remaining -= 1;
      if (remaining === 0) {
        recordTimelineEvent('batchUninstalled', { count: ids.length });
        selectedIds.clear();
        loadExtensions();
        updateBatchBar();
      }
    });
  });
});

function updateCount() {
  const total = allExtensions.filter(e => e.id !== chrome.runtime.id).length;
  const enabled = allExtensions.filter(e => e.id !== chrome.runtime.id && e.enabled).length;
  countLabel.textContent = t('countLabel', enabled, total);
}

function loadExtensions() {
  chrome.management.getAll((exts) => {
    allExtensions = exts.filter(e => e.type === 'extension');
    render();
  });
}

function setAllEnabled(enabled) {
  const targets = allExtensions.filter(e => e.id !== chrome.runtime.id && e.enabled !== enabled);
  if (targets.length === 0) return;
  tagNextAnalyticsSource(enabled ? 'enableAll' : 'disableAll');
  let remaining = targets.length;
  targets.forEach(ext => {
    chrome.management.setEnabled(ext.id, enabled, () => {
      ext.enabled = enabled;
      remaining -= 1;
      if (remaining === 0) render();
    });
  });
}

// ---------- Main view interactions ----------
searchEl.addEventListener('input', (e) => {
  currentQuery = e.target.value;
  render();
});

groupsBar.addEventListener('click', (e) => {
  const btn = e.target.closest('.group-chip');
  if (!btn) return;
  document.querySelectorAll('.group-chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  currentGroup = btn.dataset.group;
  render();
});

enableAllBtn.addEventListener('click', () => setAllEnabled(true));

disableAllBtn.addEventListener('click', () => {
  const targets = allExtensions.filter(e => e.id !== chrome.runtime.id && e.enabled);
  if (targets.length === 0) return;
  if (settings.confirmDisable) {
    const ok = confirm(t('disableAllTitle') + '?');
    if (!ok) return;
  }
  setAllEnabled(false);
});

themeToggle.addEventListener('click', () => {
  settings.theme = settings.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  saveSettings();
});

proBannerBtn.addEventListener('click', requestUpgrade);
upgradeBtn.addEventListener('click', requestUpgrade);

// ---------- Toast / Undo ----------
let toastTimer = null;
function showToast(message, onUndo) {
  clearTimeout(toastTimer);
  toastMsgEl.textContent = message;
  toastUndoBtn.classList.toggle('hidden', !onUndo);
  toastUndoBtn.onclick = () => {
    if (onUndo) onUndo();
    hideToast();
  };
  toastEl.classList.remove('hidden');
  toastTimer = setTimeout(hideToast, 6000);
}
function hideToast() {
  toastEl.classList.add('hidden');
  clearTimeout(toastTimer);
}

// ---------- Speed Mode (Pro) ----------
const MB_PER_EXTENSION_ESTIMATE = 30; // rough estimate, shown to the user as approximate

speedModeBtn.addEventListener('click', () => {
  if (!isPaid) { requestUpgrade(); return; }

  const targets = allExtensions.filter(e =>
    e.id !== chrome.runtime.id &&
    e.enabled &&
    !settings.essentialExtensionIds.includes(e.id)
  );

  if (targets.length === 0) {
    showToast(t('speedModeNoneToDisable'));
    return;
  }

  const previouslyEnabledIds = targets.map(e => e.id);
  let remaining = targets.length;
  targets.forEach(ext => {
    chrome.management.setEnabled(ext.id, false, () => {
      ext.enabled = false;
      remaining -= 1;
      if (remaining === 0) {
        render();
        recordTimelineEvent('speedModeActivated', { count: previouslyEnabledIds.length });
        const estimatedMb = previouslyEnabledIds.length * MB_PER_EXTENSION_ESTIMATE;
        showToast(t('speedModeResult', previouslyEnabledIds.length, estimatedMb), () => {
          let restoring = previouslyEnabledIds.length;
          previouslyEnabledIds.forEach(id => {
            chrome.management.setEnabled(id, true, () => {
              const restoredExt = allExtensions.find(e => e.id === id);
              if (restoredExt) restoredExt.enabled = true;
              restoring -= 1;
              if (restoring === 0) render();
            });
          });
        });
      }
    });
  });
});

saveProfileBtn.addEventListener('click', () => {
  getProfiles((profiles) => {
    if (!isPaid && profiles.length >= FREE_PROFILE_LIMIT) {
      requestUpgrade();
      return;
    }

    const state = allExtensions
      .filter(e => e.id !== chrome.runtime.id)
      .map(e => ({ id: e.id, enabled: e.enabled }));
    const profileName = new Date().toLocaleString();
    const newProfile = { id: uid(), name: profileName, state };
    profiles.push(newProfile);
    if (isPaid && settings.startupProfileEnabled) {
      settings.startupProfileName = newProfile.id;
      saveSettings();
    }
    setProfiles(profiles, () => {
      recordTimelineEvent('profileSaved', { name: profileName });
      const original = t('saveProfile');
      saveProfileBtn.textContent = t('saveProfileDone');
      setTimeout(() => { saveProfileBtn.textContent = original; }, 1500);
      renderProfiles();
    });
  });
});

// ---------- Settings view ----------
// ---------- PIN protection (Pro) ----------
async function hashPin(pin) {
  const enc = new TextEncoder().encode('plugly-pin-salt-' + pin);
  const digest = await crypto.subtle.digest('SHA-256', enc);
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function isValidPinFormat(pin) {
  return /^\d{4,6}$/.test(pin || '');
}

function openSettings() {
  mainView.classList.add('hidden');
  settingsView.classList.remove('hidden');
  renderProfiles();
  renderAutomationRules();
  renderSchedules();
  renderGroups();
  renderTags();
}

// ---------- Groups management (settings view) ----------
function renderGroups() {
  groupsList.innerHTML = '';
  if (extensionGroups.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'no-profiles';
    empty.textContent = t('noGroups');
    groupsList.appendChild(empty);
    return;
  }

  extensionGroups.forEach((group) => {
    const node = groupRowTemplate.content.cloneNode(true);
    node.querySelector('.group-row-name').textContent = group.name;

    node.querySelector('.rename-btn').addEventListener('click', () => {
      const name = prompt(t('groupNamePlaceholder'), group.name);
      if (!name || !name.trim()) return;
      group.name = name.trim();
      setGroups(extensionGroups, () => { renderGroups(); renderGroupsBar(); populateBatchSelects(); render(); });
    });

    node.querySelector('.delete-btn').addEventListener('click', () => {
      extensionGroups = extensionGroups.filter(g => g.id !== group.id);
      Object.keys(groupAssignments).forEach(extId => {
        if (groupAssignments[extId] === group.id) delete groupAssignments[extId];
      });
      if (currentGroup === 'grp:' + group.id) currentGroup = 'all';
      setGroups(extensionGroups, () => {
        setGroupAssignments(groupAssignments, () => {
          renderGroups();
          renderGroupsBar();
          populateBatchSelects();
          render();
        });
      });
    });

    groupsList.appendChild(node);
  });
}

groupAddBtn.addEventListener('click', () => {
  const name = groupNameInput.value.trim();
  if (!name) return;
  extensionGroups.push({ id: uid(), name });
  setGroups(extensionGroups, () => {
    groupNameInput.value = '';
    renderGroups();
    renderGroupsBar();
    populateBatchSelects();
  });
});

// ---------- Tags management (settings view) ----------
function renderTags() {
  tagsList.innerHTML = '';
  if (extensionTags.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'no-profiles';
    empty.textContent = t('noTags');
    tagsList.appendChild(empty);
    return;
  }

  extensionTags.forEach((tag) => {
    const node = tagRowTemplate.content.cloneNode(true);
    node.querySelector('.tag-row-name').textContent = tag.name;

    node.querySelector('.rename-btn').addEventListener('click', () => {
      const name = prompt(t('tagNamePlaceholder'), tag.name);
      if (!name || !name.trim()) return;
      tag.name = name.trim();
      setTags(extensionTags, () => { renderTags(); populateBatchSelects(); render(); });
    });

    node.querySelector('.delete-btn').addEventListener('click', () => {
      extensionTags = extensionTags.filter(tg => tg.id !== tag.id);
      Object.keys(tagAssignments).forEach(extId => {
        tagAssignments[extId] = (tagAssignments[extId] || []).filter(tid => tid !== tag.id);
      });
      setTags(extensionTags, () => {
        setTagAssignments(tagAssignments, () => {
          renderTags();
          populateBatchSelects();
          render();
        });
      });
    });

    tagsList.appendChild(node);
  });
}

tagAddBtn.addEventListener('click', () => {
  const name = tagNameInput.value.trim();
  if (!name) return;
  extensionTags.push({ id: uid(), name });
  setTags(extensionTags, () => {
    tagNameInput.value = '';
    renderTags();
    populateBatchSelects();
  });
});

// ---------- Analytics Dashboard ----------
function renderUsageChart(dayBuckets) {
  const chartEl = document.getElementById('usage-chart');
  chartEl.innerHTML = '';
  const max = Math.max(1, ...dayBuckets.map(d => d.count));
  dayBuckets.forEach(({ date, count }) => {
    const col = document.createElement('div');
    col.className = 'usage-chart-col';
    const bar = document.createElement('div');
    bar.className = 'usage-chart-bar';
    bar.style.height = `${Math.max(2, Math.round((count / max) * 56))}px`;
    bar.title = `${date.toLocaleDateString()}: ${count}`;
    const label = document.createElement('span');
    label.className = 'usage-chart-label';
    label.textContent = date.getDate();
    col.appendChild(bar);
    col.appendChild(label);
    chartEl.appendChild(col);
  });
}

function renderUsageRankList(containerId, items, emptyKey) {
  const el = document.getElementById(containerId);
  el.innerHTML = '';
  if (items.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'settings-hint';
    empty.textContent = t(emptyKey);
    el.appendChild(empty);
    return;
  }
  items.forEach(({ extName, extId, count }) => {
    const row = document.createElement('div');
    row.className = 'usage-rank-row';
    const name = document.createElement('span');
    name.className = 'usage-rank-name';
    name.textContent = extName || extId;
    const badge = document.createElement('span');
    badge.className = 'usage-rank-count';
    badge.textContent = count;
    row.appendChild(name);
    row.appendChild(badge);
    el.appendChild(row);
  });
}

function renderAnalyticsDashboard() {
  getAnalyticsEvents((events) => {
    const stats = computeAnalyticsStats(events);
    document.getElementById('stat-24h').textContent = stats.last24h;
    document.getElementById('stat-7d').textContent = stats.last7d;
    document.getElementById('stat-30d').textContent = stats.last30d;
    renderUsageChart(stats.dayBuckets);
    renderUsageRankList('most-used-list', stats.mostUsed, 'noUsageData');
    renderUsageRankList('least-used-list', stats.leastUsed, 'noUsageData');
  });
}

function openAnalytics() {
  mainView.classList.add('hidden');
  analyticsView.classList.remove('hidden');
  renderAnalyticsDashboard();
}

function closeAnalyticsView() {
  analyticsView.classList.add('hidden');
  mainView.classList.remove('hidden');
}

openAnalyticsBtn.addEventListener('click', openAnalytics);
closeAnalyticsBtn.addEventListener('click', closeAnalyticsView);

// ---------- Notifications Center ----------
function notificationMessage(n) {
  switch (n.type) {
    case 'schedulerApplied': return t('notifSchedulerApplied', n.params.profileName || '');
    case 'autoSleep': return t('notifAutoSleep', n.params.count || 0);
    case 'subscriptionActivated': return t('notifSubscriptionActivated');
    default: return '';
  }
}

function relativeTime(ts) {
  const diffMs = Date.now() - ts;
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return t('timeJustNow');
  if (mins < 60) return t('timeMinutesAgo', mins);
  const hours = Math.floor(mins / 60);
  if (hours < 24) return t('timeHoursAgo', hours);
  return t('timeDaysAgo', Math.floor(hours / 24));
}

function updateNotifBadge() {
  getNotifications((list) => {
    const unread = list.filter(n => !n.read).length;
    notifBadge.classList.toggle('hidden', unread === 0);
    notifBadge.textContent = unread > 9 ? '9+' : String(unread);
  });
}

function renderNotificationsList() {
  getNotifications((list) => {
    notificationsListEl.innerHTML = '';
    if (list.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'no-profiles';
      empty.textContent = t('notificationsEmpty');
      notificationsListEl.appendChild(empty);
      return;
    }
    list.forEach(n => {
      const node = notificationRowTemplate.content.cloneNode(true);
      const row = node.querySelector('.notification-row');
      row.classList.toggle('unread', !n.read);
      node.querySelector('.notification-msg').textContent = notificationMessage(n);
      node.querySelector('.notification-time').textContent = relativeTime(n.ts);
      notificationsListEl.appendChild(node);
    });
  });
}

function openNotifications() {
  mainView.classList.add('hidden');
  notificationsView.classList.remove('hidden');
  renderNotificationsList();
  markAllNotificationsRead(() => updateNotifBadge());
}

function closeNotificationsView() {
  notificationsView.classList.add('hidden');
  mainView.classList.remove('hidden');
}

openNotificationsBtn.addEventListener('click', openNotifications);
closeNotificationsBtn.addEventListener('click', closeNotificationsView);
clearNotificationsBtn.addEventListener('click', () => {
  clearNotifications(() => {
    renderNotificationsList();
    updateNotifBadge();
  });
});

// ---------- Activity Timeline ----------
function timelineMessage(e) {
  const p = e.params || {};
  switch (e.type) {
    case 'profileSaved': return t('timelineProfileSaved', p.name || '');
    case 'profileApplied': {
      const base = t('timelineProfileApplied', p.name || '');
      const suffix = p.source ? t('timelineSrc_' + p.source) : '';
      return suffix ? `${base} (${suffix})` : base;
    }
    case 'profileRenamed': return t('timelineProfileRenamed', p.oldName || '', p.newName || '');
    case 'profileDuplicated': return t('timelineProfileDuplicated', p.name || '');
    case 'profileDeleted': return t('timelineProfileDeleted', p.name || '');
    case 'profilesExported': return t('timelineProfilesExported', p.count || 0);
    case 'profilesImported': return t('timelineProfilesImported', p.count || 0);
    case 'automationRuleAdded': return t('timelineAutomationRuleAdded', p.pattern || '', p.profileName || '');
    case 'scheduleAdded': return t('timelineScheduleAdded', p.time || '', p.profileName || '');
    case 'autoSleepRan': return t('timelineAutoSleepRan', p.count || 0);
    case 'speedModeActivated': return t('timelineSpeedModeActivated', p.count || 0);
    case 'subscriptionActivated': return t('timelineSubscriptionActivated');
    case 'batchEnabled': return t('timelineBatchEnabled', p.count || 0);
    case 'batchDisabled': return t('timelineBatchDisabled', p.count || 0);
    case 'batchUninstalled': return t('timelineBatchUninstalled', p.count || 0);
    case 'bundleCreated': return t('timelineBundleCreated', p.name || '');
    case 'bundleExported': return t('timelineBundleExported', p.name || '');
    case 'bundleImportStarted': return t('timelineBundleImportStarted');
    case 'bundleImportCompleted': return t('timelineBundleImportCompleted', p.name || '');
    case 'bundleRestored': return t('timelineBundleRestored', p.name || '');
    case 'bundleDeleted': return t('timelineBundleDeleted', p.name || '');
    case 'bundleVersionCreated': return t('timelineBundleVersionCreated', p.name || '', p.label || '');
    case 'commandPaletteOpened': return t('timelineCommandPaletteOpened');
    case 'commandExecuted': return t('timelineCommandExecuted', p.name || '');
    case 'commandFailed': return t('timelineCommandFailed', p.name || '');
    default: return '';
  }
}

function renderTimelineList() {
  getTimelineEvents((events) => {
    timelineListEl.innerHTML = '';
    if (events.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'no-profiles';
      empty.textContent = t('timelineEmpty');
      timelineListEl.appendChild(empty);
      return;
    }
    events.forEach(e => {
      const node = timelineRowTemplate.content.cloneNode(true);
      node.querySelector('.notification-msg').textContent = timelineMessage(e);
      node.querySelector('.notification-time').textContent = relativeTime(e.ts);
      timelineListEl.appendChild(node);
    });
  });
}

function openTimeline() {
  analyticsView.classList.add('hidden');
  timelineView.classList.remove('hidden');
  renderTimelineList();
}

function closeTimelineView() {
  timelineView.classList.add('hidden');
  analyticsView.classList.remove('hidden');
}

openTimelineBtn.addEventListener('click', openTimeline);
closeTimelineBtn.addEventListener('click', closeTimelineView);
clearTimelineBtn.addEventListener('click', () => {
  clearTimelineEvents(renderTimelineList);
});
clearAnalyticsBtn.addEventListener('click', () => {
  clearAnalyticsEvents(renderAnalyticsDashboard);
});

function requestSettingsAccess() {
  if (isPaid && settings.pinEnabled && !pinUnlockedThisSession) {
    mainView.classList.add('hidden');
    pinView.classList.remove('hidden');
    pinErrorEl.classList.add('hidden');
    pinInput.value = '';
    pinInput.focus();
    return;
  }
  openSettings();
}

pinCancelBtn.addEventListener('click', () => {
  pinView.classList.add('hidden');
  mainView.classList.remove('hidden');
});

async function attemptPinUnlock() {
  const entered = pinInput.value.trim();
  const enteredHash = await hashPin(entered);
  if (enteredHash === settings.pinHash) {
    pinUnlockedThisSession = true;
    pinView.classList.add('hidden');
    openSettings();
  } else {
    pinErrorEl.classList.remove('hidden');
    pinInput.value = '';
    pinInput.focus();
  }
}

pinSubmitBtn.addEventListener('click', attemptPinUnlock);
pinInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') attemptPinUnlock();
});

togglePin.addEventListener('change', async () => {
  if (!isPaid) {
    togglePin.checked = false;
    requestUpgrade();
    return;
  }

  if (togglePin.checked) {
    const pin1 = prompt(t('pinSetPrompt'));
    if (!isValidPinFormat(pin1)) {
      alert(t('pinInvalidFormat'));
      togglePin.checked = false;
      return;
    }
    const pin2 = prompt(t('pinConfirmPrompt'));
    if (pin1 !== pin2) {
      alert(t('pinMismatch'));
      togglePin.checked = false;
      return;
    }
    settings.pinHash = await hashPin(pin1);
    settings.pinEnabled = true;
    pinUnlockedThisSession = true;
    saveSettings();
    changePinBtn.classList.remove('hidden');
  } else {
    const current = prompt(t('pinCurrentPrompt'));
    const currentHash = current === null ? null : await hashPin(current);
    if (currentHash !== settings.pinHash) {
      alert(t('pinCurrentWrong'));
      togglePin.checked = true;
      return;
    }
    settings.pinEnabled = false;
    settings.pinHash = null;
    saveSettings();
    changePinBtn.classList.add('hidden');
  }
});

changePinBtn.addEventListener('click', async () => {
  const current = prompt(t('pinCurrentPrompt'));
  const currentHash = current === null ? null : await hashPin(current);
  if (currentHash !== settings.pinHash) {
    alert(t('pinCurrentWrong'));
    return;
  }
  const newPin = prompt(t('pinNewPrompt'));
  if (!isValidPinFormat(newPin)) {
    alert(t('pinInvalidFormat'));
    return;
  }
  const confirmPin = prompt(t('pinConfirmPrompt'));
  if (newPin !== confirmPin) {
    alert(t('pinMismatch'));
    return;
  }
  settings.pinHash = await hashPin(newPin);
  saveSettings();
  alert(t('pinChanged'));
});

function closeSettingsView() {
  settingsView.classList.add('hidden');
  mainView.classList.remove('hidden');
  render();
}

openShortcutsBtn.addEventListener('click', () => {
  chrome.tabs.create({ url: 'chrome://extensions/shortcuts' });
});

openSettingsBtn.addEventListener('click', requestSettingsAccess);
closeSettingsBtn.addEventListener('click', closeSettingsView);

languageSelect.addEventListener('change', () => {
  const chosen = SUPPORTED_LANGS.find(l => l.code === languageSelect.value);
  if (chosen?.premium && !isPaid) {
    languageSelect.value = settings.lang; // revert
    requestUpgrade();
    return;
  }
  settings.lang = languageSelect.value;
  applyTranslations();
  populateLanguageSelect();
  renderProfiles();
  populateAutoSleepDaysSelect();
  saveSettings();
});

themeSegmented.addEventListener('click', (e) => {
  const btn = e.target.closest('.seg-btn');
  if (!btn) return;
  settings.theme = btn.dataset.value;
  applyTheme();
  saveSettings();
});

toggleDesc.addEventListener('change', () => {
  settings.showDesc = toggleDesc.checked;
  saveSettings();
  render();
});

toggleConfirm.addEventListener('change', () => {
  settings.confirmDisable = toggleConfirm.checked;
  saveSettings();
});

toggleStartupProfile.addEventListener('change', () => {
  if (!isPaid) {
    toggleStartupProfile.checked = false;
    requestUpgrade();
    return;
  }
  settings.startupProfileEnabled = toggleStartupProfile.checked;
  saveSettings();
});

exportBtn.addEventListener('click', () => {
  if (!isPaid) { requestUpgrade(); return; }
  getProfiles((profiles) => {
    const blob = new Blob([JSON.stringify(profiles, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'plugly-profiles.json';
    a.click();
    URL.revokeObjectURL(url);
    recordTimelineEvent('profilesExported', { count: profiles.length });
  });
});

importBtn.addEventListener('click', () => {
  if (!isPaid) { requestUpgrade(); return; }
  importFileInput.click();
});

importFileInput.addEventListener('change', () => {
  const file = importFileInput.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      // Accept both the new array format and legacy {name: state} exports.
      const incoming = Array.isArray(imported)
        ? imported.map(p => ({ id: p.id || uid(), name: p.name, state: p.state }))
        : Object.keys(imported).map(name => ({ id: uid(), name, state: imported[name] }));

      getProfiles((profiles) => {
        const existingIds = new Set(profiles.map(p => p.id));
        incoming.forEach(p => {
          if (existingIds.has(p.id)) p.id = uid();
          profiles.push(p);
        });
        recordTimelineEvent('profilesImported', { count: incoming.length });
        setProfiles(profiles, renderProfiles);
      });
    } catch (e) {
      alert('Invalid profile file.');
    }
  };
  reader.readAsText(file);
  importFileInput.value = '';
});

resetSettingsBtn.addEventListener('click', () => {
  settings = {
    theme: 'light', lang: 'en', showDesc: true,
    confirmDisable: true, startupProfileEnabled: false, startupProfileName: null,
    automationEnabled: false, essentialExtensionIds: [],
    pinEnabled: false, pinHash: null,
    autoSleepEnabled: false, autoSleepDays: 14,
  };
  pinUnlockedThisSession = false;
  chrome.storage.local.remove(['profiles', 'automationRules', 'autoSleepLog'], () => {
    saveSettings();
    applyTheme();
    applyTranslations();
    populateLanguageSelect();
    toggleDesc.checked = true;
    toggleConfirm.checked = true;
    toggleStartupProfile.checked = false;
    toggleAutomation.checked = false;
    toggleAutoSleep.checked = false;
    populateAutoSleepDaysSelect();
    renderProfiles();
    renderAutomationRules();
    render();
  });
});

function renderProfiles() {
  getProfiles((profiles) => {
    profilesList.innerHTML = '';
    if (profiles.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'no-profiles';
      empty.textContent = t('noProfiles');
      profilesList.appendChild(empty);
      return;
    }
    profiles.forEach((profile, index) => {
      const node = profileTemplate.content.cloneNode(true);
      const row = node.querySelector('.profile-row');
      const nameEl = node.querySelector('.profile-name');
      nameEl.textContent = profile.name;
      node.querySelector('.apply-btn').textContent = t('applyProfile');
      node.querySelector('.rename-btn').textContent = t('renameProfile');
      node.querySelector('.duplicate-btn').textContent = t('duplicateProfile');
      node.querySelector('.delete-btn').textContent = t('deleteProfile');

      const upBtn = node.querySelector('.up-btn');
      const downBtn = node.querySelector('.down-btn');
      upBtn.disabled = index === 0;
      downBtn.disabled = index === profiles.length - 1;

      upBtn.addEventListener('click', () => {
        if (index === 0) return;
        [profiles[index - 1], profiles[index]] = [profiles[index], profiles[index - 1]];
        setProfiles(profiles, renderProfiles);
      });
      downBtn.addEventListener('click', () => {
        if (index === profiles.length - 1) return;
        [profiles[index + 1], profiles[index]] = [profiles[index], profiles[index + 1]];
        setProfiles(profiles, renderProfiles);
      });

      node.querySelector('.apply-btn').addEventListener('click', () => {
        tagNextAnalyticsSource('profile');
        profile.state.forEach(item => {
          chrome.management.setEnabled(item.id, item.enabled, loadExtensions);
        });
        settings.lastAppliedProfileId = profile.id;
        saveSettings();
        recordTimelineEvent('profileApplied', { name: profile.name, source: 'manual' });
      });

      node.querySelector('.rename-btn').addEventListener('click', () => {
        const input = document.createElement('input');
        input.type = 'text';
        input.value = profile.name;
        input.className = 'profile-name-input';
        row.replaceChild(input, nameEl);
        input.focus();
        input.select();

        const commit = () => {
          const newName = input.value.trim();
          if (newName && newName !== profile.name) {
            recordTimelineEvent('profileRenamed', { oldName: profile.name, newName });
            profile.name = newName;
          }
          setProfiles(profiles, renderProfiles);
        };
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') commit();
          if (e.key === 'Escape') renderProfiles();
        });
        input.addEventListener('blur', commit);
      });

      node.querySelector('.duplicate-btn').addEventListener('click', () => {
        if (!isPaid && profiles.length >= FREE_PROFILE_LIMIT) {
          requestUpgrade();
          return;
        }
        const copy = {
          id: uid(),
          name: `${profile.name} (copy)`,
          state: profile.state.map(s => ({ ...s })),
        };
        profiles.splice(index + 1, 0, copy);
        recordTimelineEvent('profileDuplicated', { name: profile.name });
        setProfiles(profiles, renderProfiles);
      });

      node.querySelector('.delete-btn').addEventListener('click', () => {
        const remaining = profiles.filter(p => p.id !== profile.id);
        if (settings.startupProfileName === profile.id) {
          settings.startupProfileName = null;
          saveSettings();
        }
        recordTimelineEvent('profileDeleted', { name: profile.name });
        setProfiles(remaining, renderProfiles);
      });

      profilesList.appendChild(node);
    });
  });
}

// ---------- Automation rules UI ----------
function isValidPattern(pattern) {
  if (!pattern) return false;
  const p = pattern.trim().toLowerCase();
  if (p.length < 3 || p.includes(' ')) return false;
  // Must look like a domain, optionally with a single leading "*." wildcard.
  return /^(\*\.)?[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(p);
}

function populateAutomationProfileSelect(profiles) {
  automationProfileSelect.innerHTML = '';
  profiles.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = p.name;
    automationProfileSelect.appendChild(opt);
  });
}

function renderAutomationRules() {
  getProfiles((profiles) => {
    populateAutomationProfileSelect(profiles);
    const profileById = new Map(profiles.map(p => [p.id, p]));

    getAutomationRules((rules) => {
      automationRulesList.innerHTML = '';
      if (rules.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'no-profiles';
        empty.textContent = profiles.length === 0 ? t('automationNoProfilesNote') : t('automationNoRules');
        automationRulesList.appendChild(empty);
        return;
      }

      rules.forEach((rule, index) => {
        const node = automationRuleTemplate.content.cloneNode(true);
        const profile = profileById.get(rule.profileId);

        node.querySelector('.rule-pattern').textContent = rule.pattern;
        node.querySelector('.rule-profile').textContent = profile ? profile.name : '(deleted profile)';
        node.querySelector('.rule-enabled-toggle').checked = !!rule.enabled;
        node.querySelector('.delete-btn').textContent = t('deleteProfile');

        const upBtn = node.querySelector('.up-btn');
        const downBtn = node.querySelector('.down-btn');
        upBtn.disabled = index === 0;
        downBtn.disabled = index === rules.length - 1;

        upBtn.addEventListener('click', () => {
          if (index === 0) return;
          [rules[index - 1], rules[index]] = [rules[index], rules[index - 1]];
          setAutomationRules(rules, renderAutomationRules);
        });
        downBtn.addEventListener('click', () => {
          if (index === rules.length - 1) return;
          [rules[index + 1], rules[index]] = [rules[index], rules[index + 1]];
          setAutomationRules(rules, renderAutomationRules);
        });

        node.querySelector('.rule-enabled-toggle').addEventListener('change', (e) => {
          rule.enabled = e.target.checked;
          setAutomationRules(rules, () => {});
        });

        node.querySelector('.delete-btn').addEventListener('click', () => {
          const remaining = rules.filter(r => r.id !== rule.id);
          setAutomationRules(remaining, renderAutomationRules);
        });

        automationRulesList.appendChild(node);
      });
    });
  });
}

automationAddRuleBtn.addEventListener('click', () => {
  if (!isPaid) { requestUpgrade(); return; }
  const pattern = automationPatternInput.value.trim().toLowerCase();
  const profileId = automationProfileSelect.value;
  if (!isValidPattern(pattern)) {
    alert(t('automationInvalidPattern'));
    return;
  }
  if (!profileId) return;

  getAutomationRules((rules) => {
    rules.push({ id: uid(), pattern, profileId, enabled: true });
    setAutomationRules(rules, () => {
      const profile = (automationProfileSelect.selectedOptions[0] || {}).textContent || '';
      recordTimelineEvent('automationRuleAdded', { pattern, profileName: profile });
      automationPatternInput.value = '';
      renderAutomationRules();
    });
  });
});

toggleAutomation.addEventListener('change', () => {
  if (!isPaid) {
    toggleAutomation.checked = false;
    requestUpgrade();
    return;
  }
  settings.automationEnabled = toggleAutomation.checked;
  saveSettings();
});

// ---------- Scheduler (Pro) ----------
function dayLabel(dayNum) {
  return t('day' + dayNum);
}

function formatDays(days) {
  if (!days || days.length === 0) return '';
  if (days.length === 7) return t('schedulerEveryday');
  return [...days].sort((a, b) => a - b).map(dayLabel).join(' ');
}

function populateScheduleProfileSelect(profiles) {
  scheduleProfileSelect.innerHTML = '';
  profiles.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = p.name;
    scheduleProfileSelect.appendChild(opt);
  });
}

function renderSchedules() {
  getProfiles((profiles) => {
    populateScheduleProfileSelect(profiles);
    const profileById = new Map(profiles.map(p => [p.id, p]));

    getSchedules((schedules) => {
      schedulerList.innerHTML = '';
      if (schedules.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'no-profiles';
        empty.textContent = profiles.length === 0 ? t('schedulerNoProfilesNote') : t('schedulerNoSchedules');
        schedulerList.appendChild(empty);
        return;
      }

      schedules
        .slice()
        .sort((a, b) => a.time.localeCompare(b.time))
        .forEach((schedule) => {
          const node = scheduleRowTemplate.content.cloneNode(true);
          const profile = profileById.get(schedule.profileId);

          node.querySelector('.schedule-row-time').textContent = schedule.time;
          node.querySelector('.schedule-row-days').textContent = formatDays(schedule.days);
          node.querySelector('.schedule-row-profile').textContent = profile ? profile.name : '(deleted profile)';
          node.querySelector('.schedule-enabled-toggle').checked = !!schedule.enabled;

          node.querySelector('.schedule-enabled-toggle').addEventListener('change', (e) => {
            schedule.enabled = e.target.checked;
            setSchedules(schedules, () => {});
          });

          node.querySelector('.delete-btn').addEventListener('click', () => {
            const remaining = schedules.filter(s => s.id !== schedule.id);
            setSchedules(remaining, renderSchedules);
          });

          schedulerList.appendChild(node);
        });
    });
  });
}

scheduleDayPicker.addEventListener('click', (e) => {
  const chip = e.target.closest('.day-chip');
  if (!chip) return;
  const day = parseInt(chip.dataset.day, 10);
  if (selectedAddDays.has(day)) selectedAddDays.delete(day);
  else selectedAddDays.add(day);
  chip.classList.toggle('active', selectedAddDays.has(day));
});

scheduleAddBtn.addEventListener('click', () => {
  if (!isPaid) { requestUpgrade(); return; }
  const time = scheduleTimeInput.value;
  const profileId = scheduleProfileSelect.value;
  if (!time || selectedAddDays.size === 0) {
    alert(t('schedulerPickDays'));
    return;
  }
  if (!profileId) {
    alert(t('schedulerPickProfile'));
    return;
  }

  getSchedules((schedules) => {
    schedules.push({
      id: uid(),
      profileId,
      time,
      days: Array.from(selectedAddDays).sort((a, b) => a - b),
      enabled: true,
      lastRunDate: null,
    });
    setSchedules(schedules, () => {
      const profileName = (scheduleProfileSelect.selectedOptions[0] || {}).textContent || '';
      recordTimelineEvent('scheduleAdded', { time, profileName });
      scheduleTimeInput.value = '';
      selectedAddDays.clear();
      scheduleDayPicker.querySelectorAll('.day-chip.active').forEach(c => c.classList.remove('active'));
      renderSchedules();
    });
  });
});

toggleScheduler.addEventListener('change', () => {
  if (!isPaid) {
    toggleScheduler.checked = false;
    requestUpgrade();
    return;
  }
  settings.schedulerEnabled = toggleScheduler.checked;
  saveSettings();
});

// ---------- Auto Sleep (Pro) ----------
function populateAutoSleepDaysSelect() {
  autoSleepDaysSelect.innerHTML = '';
  AUTO_SLEEP_DAY_OPTIONS.forEach(days => {
    const opt = document.createElement('option');
    opt.value = days;
    opt.textContent = t('autoSleepDaysOption', days);
    autoSleepDaysSelect.appendChild(opt);
  });
  autoSleepDaysSelect.value = settings.autoSleepDays;
}

toggleAutoSleep.addEventListener('change', () => {
  if (!isPaid) {
    toggleAutoSleep.checked = false;
    requestUpgrade();
    return;
  }
  settings.autoSleepEnabled = toggleAutoSleep.checked;
  saveSettings();
});

autoSleepDaysSelect.addEventListener('change', () => {
  settings.autoSleepDays = parseInt(autoSleepDaysSelect.value, 10) || 14;
  saveSettings();
});

autoSleepCheckNowBtn.addEventListener('click', () => {
  if (!isPaid) { requestUpgrade(); return; }

  const essential = settings.essentialExtensionIds || [];
  const exts = allExtensions.filter(e => e.id !== chrome.runtime.id);

  getAnalyticsEvents((events) => {
    const toSleep = computeAutoSleepCandidates(exts, events, essential, settings.autoSleepDays);
    if (toSleep.length === 0) {
      showToast(t('autoSleepNoneToSleep'));
      return;
    }

    const sleptIds = toSleep.map(e => e.id);
    tagNextAnalyticsSource('autoSleep');
    let remaining = toSleep.length;
    toSleep.forEach(ext => {
      chrome.management.setEnabled(ext.id, false, () => {
        ext.enabled = false;
        remaining -= 1;
        if (remaining === 0) {
          render();
          showToast(t('autoSleepResult', sleptIds.length), () => {
            let restoring = sleptIds.length;
            sleptIds.forEach(id => {
              chrome.management.setEnabled(id, true, () => {
                const restoredExt = allExtensions.find(e => e.id === id);
                if (restoredExt) restoredExt.enabled = true;
                restoring -= 1;
                if (restoring === 0) render();
              });
            });
          });
        }
      });
    });
  });
});


// ---------- Extension Bundle Library (Pro) ----------
// Storage key: extensionBundles — an array of bundle objects, each holding
// its own version history. Uses the same chrome.storage.local area as
// everything else; no separate database.
// Bundle shape:
// { id, name, description, tags: [], createdAt, updatedAt,
//   versions: [ { id, label, createdAt, pluglyVersion, data: {...snapshot} } ] }
function getBundles(callback) {
  chrome.storage.local.get(['extensionBundles'], (res) => {
    callback(Array.isArray(res.extensionBundles) ? res.extensionBundles : []);
  });
}

function setBundles(list, callback) {
  chrome.storage.local.set({ extensionBundles: list }, () => {
    if (chrome.runtime.lastError) {
      showToast(t('bundleImportStorageFull'));
      callback && callback(false);
      return;
    }
    callback && callback(true);
  });
}

function pluglyVersion() {
  try { return chrome.runtime.getManifest().version; } catch (e) { return '1.0.0'; }
}

// Snapshot everything a bundle should contain, per the feature spec — never
// PIN hash, payment/premium state, or other sensitive data.
function collectBundleSnapshot(callback) {
  getProfiles((profiles) => {
    getAutomationRules((automationRules) => {
      getSchedules((schedules) => {
        loadGroupsAndTags(() => {
          callback({
            profiles,
            automationRules,
            schedules,
            extensionGroups: [...extensionGroups],
            extensionTags: [...extensionTags],
            groupAssignments: { ...groupAssignments },
            tagAssignments: { ...tagAssignments },
            settings: {
              theme: settings.theme,
              showDesc: settings.showDesc,
              confirmDisable: settings.confirmDisable,
              automationEnabled: settings.automationEnabled,
              essentialExtensionIds: [...(settings.essentialExtensionIds || [])],
              autoSleepEnabled: settings.autoSleepEnabled,
              autoSleepDays: settings.autoSleepDays,
              schedulerEnabled: settings.schedulerEnabled,
            },
          });
        });
      });
    });
  });
}

function latestVersion(bundle) {
  return bundle.versions[bundle.versions.length - 1];
}

function fmtDate(ts) {
  return new Date(ts).toLocaleDateString();
}

function nextVersionLabel(bundle) {
  return t('bundleVersionLabel', bundle.versions.length + 1);
}

// ---------- Applying bundle data back into live storage ----------
function applyBundleData(data, mode, callback) {
  const safeProfiles = Array.isArray(data.profiles) ? data.profiles : [];
  const safeRules = Array.isArray(data.automationRules) ? data.automationRules : [];
  const safeSchedules = Array.isArray(data.schedules) ? data.schedules : [];
  const safeGroups = Array.isArray(data.extensionGroups) ? data.extensionGroups : [];
  const safeTags = Array.isArray(data.extensionTags) ? data.extensionTags : [];
  const safeGroupAssignments = data.groupAssignments && typeof data.groupAssignments === 'object' ? data.groupAssignments : {};
  const safeTagAssignments = data.tagAssignments && typeof data.tagAssignments === 'object' ? data.tagAssignments : {};
  const incomingSettings = data.settings && typeof data.settings === 'object' ? data.settings : {};

  if (mode === 'replace') {
    setProfiles(safeProfiles.map(p => ({ ...p })), () => {
      setAutomationRules(safeRules.map(r => ({ ...r })), () => {
        setSchedules(safeSchedules.map(s => ({ ...s })), () => {
          setGroups(safeGroups.map(g => ({ ...g })), () => {
            setTags(safeTags.map(tg => ({ ...tg })), () => {
              setGroupAssignments({ ...safeGroupAssignments }, () => {
                setTagAssignments({ ...safeTagAssignments }, () => {
                  settings = {
                    ...settings,
                    theme: incomingSettings.theme ?? settings.theme,
                    showDesc: incomingSettings.showDesc ?? settings.showDesc,
                    confirmDisable: incomingSettings.confirmDisable ?? settings.confirmDisable,
                    automationEnabled: isPaid ? (incomingSettings.automationEnabled ?? settings.automationEnabled) : settings.automationEnabled,
                    essentialExtensionIds: Array.isArray(incomingSettings.essentialExtensionIds) ? incomingSettings.essentialExtensionIds : settings.essentialExtensionIds,
                    autoSleepEnabled: isPaid ? (incomingSettings.autoSleepEnabled ?? settings.autoSleepEnabled) : settings.autoSleepEnabled,
                    autoSleepDays: incomingSettings.autoSleepDays ?? settings.autoSleepDays,
                    schedulerEnabled: isPaid ? (incomingSettings.schedulerEnabled ?? settings.schedulerEnabled) : settings.schedulerEnabled,
                  };
                  saveSettings();
                  callback && callback();
                });
              });
            });
          });
        });
      });
    });
    return;
  }

  // merge: append incoming records with fresh ids to avoid collisions;
  // leave the person's current settings and theme untouched.
  getProfiles((profiles) => {
    const existingProfileIds = new Set(profiles.map(p => p.id));
    const mergedProfiles = profiles.concat(safeProfiles.map(p => ({
      ...p,
      id: existingProfileIds.has(p.id) ? uid() : (p.id || uid()),
    })));
    setProfiles(mergedProfiles, () => {
      getAutomationRules((rules) => {
        const existingRuleIds = new Set(rules.map(r => r.id));
        const mergedRules = rules.concat(safeRules.map(r => ({
          ...r,
          id: existingRuleIds.has(r.id) ? uid() : (r.id || uid()),
        })));
        setAutomationRules(mergedRules, () => {
          getSchedules((schedules) => {
            const existingScheduleIds = new Set(schedules.map(s => s.id));
            const mergedSchedules = schedules.concat(safeSchedules.map(s => ({
              ...s,
              id: existingScheduleIds.has(s.id) ? uid() : (s.id || uid()),
            })));
            setSchedules(mergedSchedules, () => {
              const existingGroupNames = new Set(extensionGroups.map(g => g.name));
              const mergedGroups = extensionGroups.concat(safeGroups.filter(g => !existingGroupNames.has(g.name)).map(g => ({ ...g, id: uid() })));
              const existingTagNames = new Set(extensionTags.map(tg => tg.name));
              const mergedTags = extensionTags.concat(safeTags.filter(tg => !existingTagNames.has(tg.name)).map(tg => ({ ...tg, id: uid() })));
              setGroups(mergedGroups, () => {
                setTags(mergedTags, () => {
                  const mergedEssential = Array.from(new Set([
                    ...(settings.essentialExtensionIds || []),
                    ...(Array.isArray(incomingSettings.essentialExtensionIds) ? incomingSettings.essentialExtensionIds : []),
                  ]));
                  settings = { ...settings, essentialExtensionIds: mergedEssential };
                  saveSettings();
                  callback && callback();
                });
              });
            });
          });
        });
      });
    });
  });
}

function refreshAfterBundleApply() {
  loadSettings(() => {
    applyTheme();
    applyProUI();
    toggleAutomation.checked = isPaid && settings.automationEnabled;
    toggleScheduler.checked = isPaid && settings.schedulerEnabled;
    toggleAutoSleep.checked = isPaid && settings.autoSleepEnabled;
    loadGroupsAndTags(() => {
      renderGroupsBar();
      populateBatchSelects();
      renderProfiles();
      renderAutomationRules();
      renderSchedules();
      renderGroups();
      renderTags();
    });
  });
}

// ---------- Bundle Library view ----------
function openBundleLibrary() {
  if (!isPaid) { requestUpgrade(); return; }
  settingsView.classList.add('hidden');
  bundleView.classList.remove('hidden');
  bundleSearchQuery = '';
  bundleSearchInput.value = '';
  expandedBundleId = null;
  renderBundleList();
}

function closeBundleView() {
  bundleView.classList.add('hidden');
  settingsView.classList.remove('hidden');
}

openBundleLibraryBtn.addEventListener('click', openBundleLibrary);
closeBundlesBtn.addEventListener('click', closeBundleView);

bundleSearchInput.addEventListener('input', () => {
  bundleSearchQuery = bundleSearchInput.value;
  renderBundleList();
});

function renderBundleVersions(bundle, versionsListEl) {
  versionsListEl.innerHTML = '';
  bundle.versions.forEach((version) => {
    const node = bundleVersionRowTemplate.content.cloneNode(true);
    node.querySelector('.bundle-version-name').textContent = `${version.label} — ${fmtDate(version.createdAt)}`;

    node.querySelector('.bundle-version-restore-btn').addEventListener('click', () => {
      if (!confirm(t('bundleVersionRestoreConfirm'))) return;
      applyBundleData(version.data, 'replace', () => {
        refreshAfterBundleApply();
        recordTimelineEvent('bundleRestored', { name: bundle.name });
        showToast(t('bundleRestoredToast'));
      });
    });

    node.querySelector('.bundle-version-rename-btn').addEventListener('click', () => {
      const label = prompt(t('bundleVersionRenamePrompt'), version.label);
      if (!label || !label.trim()) return;
      version.label = label.trim();
      getBundles((bundles) => {
        const idx = bundles.findIndex(b => b.id === bundle.id);
        if (idx === -1) return;
        bundles[idx] = bundle;
        setBundles(bundles, () => renderBundleList());
      });
    });

    node.querySelector('.bundle-version-delete-btn').addEventListener('click', () => {
      if (bundle.versions.length <= 1) {
        showToast(t('bundleCantDeleteLastVersion'));
        return;
      }
      if (!confirm(t('bundleVersionDeleteConfirm'))) return;
      bundle.versions = bundle.versions.filter(v => v.id !== version.id);
      getBundles((bundles) => {
        const idx = bundles.findIndex(b => b.id === bundle.id);
        if (idx === -1) return;
        bundles[idx] = bundle;
        setBundles(bundles, () => renderBundleList());
      });
    });

    versionsListEl.appendChild(node);
  });
}

function exportBundleFile(bundle) {
  const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `plugly-bundle-${bundle.name.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  recordTimelineEvent('bundleExported', { name: bundle.name });
}

function renderBundleList() {
  getBundles((bundles) => {
    const q = bundleSearchQuery.trim().toLowerCase();
    const filtered = q ? bundles.filter(b => b.name.toLowerCase().includes(q)) : bundles;

    bundleListEl.innerHTML = '';
    if (bundles.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'no-profiles';
      empty.textContent = t('noBundles');
      bundleListEl.appendChild(empty);
      return;
    }
    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'no-profiles';
      empty.textContent = t('noBundlesMatch');
      bundleListEl.appendChild(empty);
      return;
    }

    filtered.forEach((bundle) => {
      const node = bundleCardTemplate.content.cloneNode(true);
      const card = node.querySelector('.bundle-card');
      node.querySelector('.bundle-card-name').textContent = bundle.name;
      node.querySelector('.bundle-card-version-count').textContent = t('bundleVersionsCount', bundle.versions.length);
      node.querySelector('.bundle-card-date').textContent =
        `${t('bundleCreatedDate', fmtDate(bundle.createdAt))} · ${t('bundleUpdatedDate', fmtDate(bundle.updatedAt))}`;

      const versionsWrap = node.querySelector('.bundle-versions');
      const versionsListEl = node.querySelector('.bundle-versions-list');
      const isExpanded = expandedBundleId === bundle.id;
      versionsWrap.classList.toggle('hidden', !isExpanded);
      if (isExpanded) renderBundleVersions(bundle, versionsListEl);

      node.querySelector('.bundle-open-btn').addEventListener('click', () => {
        expandedBundleId = isExpanded ? null : bundle.id;
        renderBundleList();
      });

      node.querySelector('.bundle-restore-btn').addEventListener('click', () => {
        if (!confirm(t('bundleRestoreConfirm', bundle.name))) return;
        applyBundleData(latestVersion(bundle).data, 'replace', () => {
          refreshAfterBundleApply();
          recordTimelineEvent('bundleRestored', { name: bundle.name });
          showToast(t('bundleRestoredToast'));
        });
      });

      node.querySelector('.bundle-export-btn').addEventListener('click', () => exportBundleFile(bundle));

      node.querySelector('.bundle-duplicate-btn').addEventListener('click', () => {
        getBundles((bundles) => {
          const copy = {
            ...bundle,
            id: uid(),
            name: `${bundle.name} (copy)`,
            createdAt: Date.now(),
            updatedAt: Date.now(),
            versions: bundle.versions.map(v => ({ ...v, id: uid() })),
          };
          bundles.push(copy);
          setBundles(bundles, () => {
            renderBundleList();
            showToast(t('bundleDuplicatedToast'));
          });
        });
      });

      node.querySelector('.bundle-rename-btn').addEventListener('click', () => {
        const name = prompt(t('bundleRenamePrompt'), bundle.name);
        if (!name || !name.trim()) return;
        getBundles((bundles) => {
          const idx = bundles.findIndex(b => b.id === bundle.id);
          if (idx === -1) return;
          bundles[idx] = { ...bundles[idx], name: name.trim(), updatedAt: Date.now() };
          setBundles(bundles, () => renderBundleList());
        });
      });

      node.querySelector('.bundle-delete-btn').addEventListener('click', () => {
        if (!confirm(t('bundleDeleteConfirm', bundle.name))) return;
        getBundles((bundles) => {
          const remaining = bundles.filter(b => b.id !== bundle.id);
          setBundles(remaining, () => {
            recordTimelineEvent('bundleDeleted', { name: bundle.name });
            showToast(t('bundleDeletedToast'));
            renderBundleList();
          });
        });
      });

      node.querySelector('.bundle-new-version-btn').addEventListener('click', () => {
        const label = prompt(t('bundleNewVersionPrompt'), nextVersionLabel(bundle));
        if (!label || !label.trim()) return;
        collectBundleSnapshot((data) => {
          getBundles((bundles) => {
            const idx = bundles.findIndex(b => b.id === bundle.id);
            if (idx === -1) return;
            bundles[idx].versions.push({
              id: uid(),
              label: label.trim(),
              createdAt: Date.now(),
              pluglyVersion: pluglyVersion(),
              data,
            });
            bundles[idx].updatedAt = Date.now();
            setBundles(bundles, () => {
              recordTimelineEvent('bundleVersionCreated', { name: bundle.name, label: label.trim() });
              showToast(t('bundleSavedVersionToast'));
              renderBundleList();
            });
          });
        });
      });

      bundleListEl.appendChild(card);
    });
  });
}

createBundleBtn.addEventListener('click', () => {
  const name = prompt(t('createBundlePrompt'));
  if (!name || !name.trim()) return;
  const description = prompt(t('bundleDescPrompt')) || '';
  collectBundleSnapshot((data) => {
    const now = Date.now();
    const bundle = {
      id: uid(),
      name: name.trim(),
      description: description.trim(),
      tags: [],
      createdAt: now,
      updatedAt: now,
      versions: [{
        id: uid(),
        label: t('bundleVersionLabel', 1),
        createdAt: now,
        pluglyVersion: pluglyVersion(),
        data,
      }],
    };
    getBundles((bundles) => {
      bundles.push(bundle);
      setBundles(bundles, () => {
        recordTimelineEvent('bundleCreated', { name: bundle.name });
        showToast(t('bundleCreatedToast'));
        renderBundleList();
      });
    });
  });
});

// ---------- Bundle Import flow ----------
// Step 1: read file. Step 2: validate. Step 3: preview counts. Step 4/5:
// person picks replace/merge, then Apply performs the import.
importBundleBtn.addEventListener('click', () => importBundleFileInput.click());

function validateImportedBundle(raw) {
  if (!raw || typeof raw !== 'object' || typeof raw.name !== 'string' || !Array.isArray(raw.versions) || raw.versions.length === 0) {
    return { ok: false, reason: 'bundleImportInvalidFile' };
  }
  const version = raw.versions[raw.versions.length - 1];
  if (!version || !version.data || typeof version.data !== 'object') {
    return { ok: false, reason: 'bundleImportMissingData' };
  }
  if (typeof version.formatVersion === 'number' && version.formatVersion > BUNDLE_FORMAT_VERSION) {
    return { ok: false, reason: 'bundleImportUnsupportedVersion' };
  }
  return { ok: true };
}

// Strip anything that must never come from an imported file, regardless of
// what the file claims.
function sanitizeImportedBundle(raw) {
  const sanitized = {
    id: uid(),
    name: String(raw.name).slice(0, 200),
    description: typeof raw.description === 'string' ? raw.description.slice(0, 2000) : '',
    tags: Array.isArray(raw.tags) ? raw.tags.filter(x => typeof x === 'string') : [],
    createdAt: Number.isFinite(raw.createdAt) ? raw.createdAt : Date.now(),
    updatedAt: Date.now(),
    versions: raw.versions.map(v => {
      const d = (v && v.data) || {};
      return {
        id: uid(),
        label: (v && typeof v.label === 'string') ? v.label : t('bundleVersionLabel', 1),
        createdAt: Number.isFinite(v && v.createdAt) ? v.createdAt : Date.now(),
        pluglyVersion: (v && v.pluglyVersion) || 'unknown',
        data: {
          profiles: Array.isArray(d.profiles) ? d.profiles : [],
          automationRules: Array.isArray(d.automationRules) ? d.automationRules : [],
          schedules: Array.isArray(d.schedules) ? d.schedules : [],
          extensionGroups: Array.isArray(d.extensionGroups) ? d.extensionGroups : [],
          extensionTags: Array.isArray(d.extensionTags) ? d.extensionTags : [],
          groupAssignments: (d.groupAssignments && typeof d.groupAssignments === 'object') ? d.groupAssignments : {},
          tagAssignments: (d.tagAssignments && typeof d.tagAssignments === 'object') ? d.tagAssignments : {},
          // Deliberately never carried over from an import: isPaid, pinHash,
          // pinEnabled, payment/premium state — none of those live here.
          settings: (d.settings && typeof d.settings === 'object') ? {
            theme: d.settings.theme,
            showDesc: d.settings.showDesc,
            confirmDisable: d.settings.confirmDisable,
            automationEnabled: d.settings.automationEnabled,
            essentialExtensionIds: Array.isArray(d.settings.essentialExtensionIds) ? d.settings.essentialExtensionIds : [],
            autoSleepEnabled: d.settings.autoSleepEnabled,
            autoSleepDays: d.settings.autoSleepDays,
            schedulerEnabled: d.settings.schedulerEnabled,
          } : {},
        },
      };
    }),
  };
  return sanitized;
}

importBundleFileInput.addEventListener('change', () => {
  const file = importBundleFileInput.files[0];
  if (!file) return;
  if (!isPaid) { requestUpgrade(); importBundleFileInput.value = ''; return; }

  recordTimelineEvent('bundleImportStarted', {});

  const reader = new FileReader();
  reader.onload = () => {
    let raw;
    try {
      raw = JSON.parse(reader.result);
    } catch (e) {
      showToast(t('bundleImportInvalidFile'));
      importBundleFileInput.value = '';
      return;
    }

    const validation = validateImportedBundle(raw);
    if (!validation.ok) {
      showToast(t(validation.reason));
      importBundleFileInput.value = '';
      return;
    }

    pendingImportBundle = sanitizeImportedBundle(raw);
    pendingImportMode = 'merge';
    bundleImportModeSegmented.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b.dataset.value === 'merge'));
    renderBundleImportSummary();
    bundleView.classList.add('hidden');
    bundleImportPreviewView.classList.remove('hidden');
    importBundleFileInput.value = '';
  };
  reader.readAsText(file);
});

function renderBundleImportSummary() {
  bundleImportSummaryEl.innerHTML = '';
  const version = latestVersion(pendingImportBundle);
  const rows = [
    `✓ ${t('bundleImportProfilesCount', version.data.profiles.length)}`,
    `✓ ${t('bundleImportRulesCount', version.data.automationRules.length)}`,
    `✓ ${t('bundleImportSettingsCount')}`,
  ];
  rows.forEach(text => {
    const row = document.createElement('div');
    row.textContent = text;
    bundleImportSummaryEl.appendChild(row);
  });
}

bundleImportModeSegmented.addEventListener('click', (e) => {
  const btn = e.target.closest('.seg-btn');
  if (!btn) return;
  pendingImportMode = btn.dataset.value;
  bundleImportModeSegmented.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b === btn));
});

closeBundleImportPreviewBtn.addEventListener('click', () => {
  pendingImportBundle = null;
  bundleImportPreviewView.classList.add('hidden');
  bundleView.classList.remove('hidden');
});

bundleImportCancelBtn.addEventListener('click', () => {
  pendingImportBundle = null;
  bundleImportPreviewView.classList.add('hidden');
  bundleView.classList.remove('hidden');
});

bundleImportApplyBtn.addEventListener('click', () => {
  if (!pendingImportBundle) return;
  const bundle = pendingImportBundle;
  const version = latestVersion(bundle);

  applyBundleData(version.data, pendingImportMode, () => {
    getBundles((bundles) => {
      bundles.push(bundle);
      setBundles(bundles, () => {
        refreshAfterBundleApply();
        recordTimelineEvent('bundleImportCompleted', { name: bundle.name });
        showToast(t('bundleImportedToast'));
        pendingImportBundle = null;
        bundleImportPreviewView.classList.add('hidden');
        bundleView.classList.remove('hidden');
        renderBundleList();
      });
    });
  });
});

// ---------- Smart Recommendations Engine (UI) ----------
// Heavy analysis runs in background.js on a periodic alarm; this file only
// ever reads the cached `recommendations` list and asks background.js for
// an on-demand refresh (same cache-then-refresh split as Auto Sleep).
function requestRecommendationsRefresh(callback) {
  chrome.runtime.sendMessage({ type: 'refreshRecommendations' }, (res) => {
    callback && callback((res && res.recommendations) || null);
  });
}

function updateRecoBadge() {
  getRecommendations((list) => {
    const unread = list.filter(r => r.status === 'new').length;
    recoBadge.classList.toggle('hidden', unread === 0);
    recoBadge.textContent = unread > 9 ? '9+' : String(unread);
  });
}

function recommendationTitle(r) {
  const p = r.params || {};
  switch (r.type) {
    case 'unusedExtension': return t('recoUnusedTitle', p.name || '');
    case 'heavyToggling': return t('recoHeavyTitle', p.name || '');
    case 'profileSuggestion': return t('recoProfileTitle');
    case 'duplicatePurpose': return t('recoDuplicateTitle', t('recoCategory_' + p.category) || p.category);
    case 'cleanupSuggestion': return t('recoCleanupTitle');
    default: return '';
  }
}

function recommendationDesc(r) {
  const p = r.params || {};
  switch (r.type) {
    case 'unusedExtension': return t('recoUnusedDesc', p.days || 30);
    case 'heavyToggling': return t('recoHeavyDesc', p.count || 0);
    case 'profileSuggestion': return t('recoProfileDesc', (p.names || []).join(', '));
    case 'duplicatePurpose': return t('recoDuplicateDesc', (p.names || []).join(', '));
    case 'cleanupSuggestion': return t('recoCleanupDesc', p.unusedCount || 0, p.duplicateCount || 0);
    default: return '';
  }
}

function markRecommendationStatus(id, status, callback) {
  getRecommendations((list) => {
    const updated = list.map(r => (r.id === id ? { ...r, status } : r));
    setRecommendations(updated, () => {
      updateRecoBadge();
      callback && callback();
    });
  });
}

function findProfileForIds(profiles, ids) {
  return (profiles || []).find(p => {
    const enabledIds = new Set((p.state || []).filter(s => s.enabled).map(s => s.id));
    return ids.every(id => enabledIds.has(id));
  });
}

function renderRecommendationActions(r, actionsEl) {
  actionsEl.innerHTML = '';
  const p = r.params || {};

  function addBtn(labelKey, onClick) {
    const btn = document.createElement('button');
    btn.className = 'mini-btn';
    btn.textContent = t(labelKey);
    btn.addEventListener('click', () => {
      recordAnalyticsEvent(r.extensionId || r.type, r.extensionName || '', 'recommendation_clicked', r.type);
      onClick();
    });
    actionsEl.appendChild(btn);
  }

  if (r.type === 'unusedExtension') {
    addBtn('recoDisableBtn', () => {
      chrome.management.setEnabled(r.extensionId, false, () => {
        const ext = allExtensions.find(e => e.id === r.extensionId);
        if (ext) ext.enabled = false;
        render();
        recordAnalyticsEvent(r.extensionId, r.extensionName, 'recommendation_action_completed', r.type);
        markRecommendationStatus(r.id, 'dismissed', () => {
          showToast(t('recoDisabledToast'));
          renderRecommendationsList();
        });
      });
    });
  }

  if (r.type === 'heavyToggling') {
    addBtn('recoOpenAnalyticsBtn', () => {
      closeRecommendationsView();
      openAnalytics();
    });
  }

  if (r.type === 'profileSuggestion') {
    addBtn('recoCreateProfileBtn', () => {
      getProfiles((profiles) => {
        if (!isPaid && profiles.length >= FREE_PROFILE_LIMIT) { requestUpgrade(); return; }
        const idSet = new Set(p.ids || []);
        const state = allExtensions
          .filter(e => e.id !== chrome.runtime.id)
          .map(e => ({ id: e.id, enabled: idSet.has(e.id) ? true : e.enabled }));
        const newProfile = { id: uid(), name: t('recoNewProfileName'), state };
        profiles.push(newProfile);
        setProfiles(profiles, () => {
          recordTimelineEvent('profileSaved', { name: newProfile.name });
          recordAnalyticsEvent(r.extensionId || r.type, '', 'recommendation_action_completed', r.type);
          markRecommendationStatus(r.id, 'dismissed', () => {
            showToast(t('recoProfileCreatedToast'));
            renderProfiles();
            renderRecommendationsList();
          });
        });
      });
    });
  }

  if (r.type === 'duplicatePurpose') {
    addBtn('recoDisableBtn', () => {
      const targetId = p.suggestedDisableId;
      if (!targetId) return;
      chrome.management.setEnabled(targetId, false, () => {
        const ext = allExtensions.find(e => e.id === targetId);
        if (ext) ext.enabled = false;
        render();
        recordAnalyticsEvent(targetId, '', 'recommendation_action_completed', r.type);
        markRecommendationStatus(r.id, 'dismissed', () => {
          showToast(t('recoDisabledToast'));
          renderRecommendationsList();
        });
      });
    });
  }

  addBtn('recoIgnoreBtn', () => {
    recordAnalyticsEvent(r.extensionId || r.type, r.extensionName || '', 'recommendation_dismissed', r.type);
    markRecommendationStatus(r.id, 'dismissed', renderRecommendationsList);
  });
}

function renderRecommendationsList() {
  getRecommendations((list) => {
    const visible = list.filter(r => r.status !== 'dismissed');
    recommendationsListEl.innerHTML = '';
    if (visible.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'no-profiles';
      empty.textContent = t('recommendationsEmpty');
      recommendationsListEl.appendChild(empty);
      return;
    }
    visible.forEach(r => {
      const node = recommendationCardTemplate.content.cloneNode(true);
      node.querySelector('.reco-title').textContent = recommendationTitle(r);
      node.querySelector('.reco-desc').textContent = recommendationDesc(r);
      renderRecommendationActions(r, node.querySelector('.reco-actions'));
      recommendationsListEl.appendChild(node);
    });
  });
}

function markAllRecommendationsRead(callback) {
  getRecommendations((list) => {
    const updated = list.map(r => (r.status === 'new' ? { ...r, status: 'read' } : r));
    setRecommendations(updated, () => callback && callback(updated));
  });
}

function openRecommendations() {
  mainView.classList.add('hidden');
  recommendationsView.classList.remove('hidden');
  renderRecommendationsList();
  markAllRecommendationsRead(() => updateRecoBadge());
  // Cheap on-demand refresh so recently-changed usage patterns show up
  // without waiting for the next periodic alarm; heavy work stays in
  // background.js either way.
  requestRecommendationsRefresh((fresh) => {
    if (fresh) {
      const newCount = fresh.filter(r => r.status === 'new').length;
      recordAnalyticsEvent('recommendationsEngine', '', 'recommendation_generated', 'refresh');
      if (newCount === 0) return;
      renderRecommendationsList();
    }
  });
}

function closeRecommendationsView() {
  recommendationsView.classList.add('hidden');
  mainView.classList.remove('hidden');
}

openRecommendationsBtn.addEventListener('click', openRecommendations);
closeRecommendationsBtn.addEventListener('click', closeRecommendationsView);
clearRecommendationsBtn.addEventListener('click', () => {
  getRecommendations((list) => {
    list.forEach(r => recordAnalyticsEvent(r.extensionId || r.type, r.extensionName || '', 'recommendation_dismissed', r.type));
    clearRecommendations(() => {
      updateRecoBadge();
      renderRecommendationsList();
    });
  });
});

// ---------- Command Palette ----------
// VS Code-style "do anything from one box" overlay. Sits outside the normal
// main-view/settings-view/etc. stack (see .command-palette in popup.html)
// so it can float above whichever view happens to be open. Commands
// themselves live in commands.js (buildCommandRegistry); this section is
// just the UI: open/close, search/filter, keyboard nav, recent commands,
// and the `paletteActions` bindings that hook commands up to the app's
// existing, already-wired functionality (mostly by reusing the same
// buttons/handlers a manual click would use, so behavior — including PIN
// and Pro gating — never diverges from the rest of the app).
const commandPaletteEl = document.getElementById('command-palette');
const commandPaletteBackdrop = document.getElementById('command-palette-backdrop');
const commandPaletteInput = document.getElementById('command-palette-input');
const commandPaletteList = document.getElementById('command-palette-list');
const commandPaletteEmpty = document.getElementById('command-palette-empty');
const commandPaletteItemTemplate = document.getElementById('command-palette-item-template');

const commandPaletteSoundToggle = document.getElementById('command-palette-sound-toggle');

const COMMAND_PALETTE_RECENT_KEY = 'recentCommands';
const COMMAND_PALETTE_SOUND_KEY = 'paletteSoundEnabled';
const COMMAND_PALETTE_MAX_RECENT = 5;

let paletteCommands = [];
let paletteFiltered = [];
let paletteActiveIndex = 0;
let paletteRecentIds = [];
let paletteSoundEnabled = true;

// ---------- Tiny WebAudio sound design ----------
// No audio files shipped — every cue is synthesized on the fly with a
// couple of oscillators, so there's nothing extra to bundle or load.
// The AudioContext is created lazily on first use (first real user
// gesture, e.g. the keyboard shortcut or a click), which keeps Chrome
// from complaining about autoplay before any interaction has happened.
let paletteAudioCtx = null;
function getPaletteAudioCtx() {
  if (!paletteAudioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    paletteAudioCtx = new Ctx();
  }
  if (paletteAudioCtx.state === 'suspended') paletteAudioCtx.resume();
  return paletteAudioCtx;
}

function playTone(freq, startOffset, duration, opts) {
  const ctx = getPaletteAudioCtx();
  if (!ctx) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = (opts && opts.type) || 'sine';
  o.frequency.value = freq;
  const vol = (opts && opts.vol) || 0.05;
  const t0 = ctx.currentTime + startOffset;
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  o.connect(g).connect(ctx.destination);
  o.start(t0);
  o.stop(t0 + duration + 0.02);
}

function playPaletteSound(kind) {
  if (!paletteSoundEnabled) return;
  try {
    if (kind === 'open') { playTone(520, 0, 0.09, { vol: 0.045 }); playTone(760, 0.05, 0.11, { vol: 0.045 }); }
    else if (kind === 'close') { playTone(600, 0, 0.08, { vol: 0.035 }); playTone(420, 0.04, 0.09, { vol: 0.035 }); }
    else if (kind === 'move') { playTone(900, 0, 0.035, { vol: 0.025, type: 'triangle' }); }
    else if (kind === 'success') { playTone(660, 0, 0.09, { vol: 0.05 }); playTone(990, 0.06, 0.14, { vol: 0.05 }); }
    else if (kind === 'error') { playTone(220, 0, 0.16, { vol: 0.05, type: 'square' }); playTone(160, 0.08, 0.18, { vol: 0.04, type: 'square' }); }
  } catch (err) {
    // Audio is a nice-to-have — never let it break a command.
  }
}

function applyPaletteSoundIcon() {
  commandPaletteSoundToggle.classList.toggle('is-muted', !paletteSoundEnabled);
}

commandPaletteSoundToggle.addEventListener('click', () => {
  paletteSoundEnabled = !paletteSoundEnabled;
  applyPaletteSoundIcon();
  chrome.storage.local.set({ [COMMAND_PALETTE_SOUND_KEY]: paletteSoundEnabled });
  if (paletteSoundEnabled) playPaletteSound('move');
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Wraps the first match of `query` inside `text` in <mark> for the
// highlighted-search-hit effect. Text is HTML-escaped first since command
// titles can include user-entered profile names.
function highlightMatch(text, query) {
  const safe = escapeHtml(text);
  if (!query) return safe;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return safe;
  const before = escapeHtml(text.slice(0, idx));
  const match = escapeHtml(text.slice(idx, idx + query.length));
  const after = escapeHtml(text.slice(idx + query.length));
  return `${before}<mark>${match}</mark>${after}`;
}

// Hides every view (including main) so a palette action can land on
// exactly the view it needs, regardless of which view was open when the
// palette was invoked.
function showOnlyView(view) {
  document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
  if (view) view.classList.remove('hidden');
}

// True if navigating into Settings would land the user in Settings itself
// rather than the PIN screen — mirrors the exact check requestSettingsAccess
// uses, so palette navigation never bypasses PIN protection.
function paletteReachesSettingsDirectly() {
  return !(isPaid && settings.pinEnabled && !pinUnlockedThisSession);
}

const paletteActions = {
  enableAll: () => enableAllBtn.click(),
  disableAll: () => disableAllBtn.click(),
  toggleTheme: () => themeToggle.click(),
  saveProfile: () => saveProfileBtn.click(),
  openSettings: () => { showOnlyView(null); openSettingsBtn.click(); },
  openAnalytics: () => { showOnlyView(null); openAnalyticsBtn.click(); },
  openNotifications: () => { showOnlyView(null); openNotificationsBtn.click(); },
  openRecommendations: () => { showOnlyView(null); openRecommendationsBtn.click(); },
  openBundles: () => {
    showOnlyView(null);
    const reachesSettings = paletteReachesSettingsDirectly();
    openSettingsBtn.click();
    if (reachesSettings) openBundleLibraryBtn.click();
  },
  exportBundle: () => {
    showOnlyView(null);
    const reachesSettings = paletteReachesSettingsDirectly();
    openSettingsBtn.click();
    if (reachesSettings) {
      openBundleLibraryBtn.click();
      if (isPaid) showToast(t('cmdExportBundle'));
    }
  },
  importBundle: () => {
    showOnlyView(null);
    const reachesSettings = paletteReachesSettingsDirectly();
    openSettingsBtn.click();
    if (reachesSettings) {
      openBundleLibraryBtn.click();
      if (isPaid) importBundleBtn.click();
    }
  },
  applyProfile: (profile) => {
    tagNextAnalyticsSource('profile');
    profile.state.forEach(item => chrome.management.setEnabled(item.id, item.enabled, loadExtensions));
    settings.lastAppliedProfileId = profile.id;
    saveSettings();
    recordTimelineEvent('profileApplied', { name: profile.name, source: 'commandPalette' });
  },
  duplicateProfile: (profile) => {
    getProfiles((profiles) => {
      if (!isPaid && profiles.length >= FREE_PROFILE_LIMIT) { requestUpgrade(); return; }
      const idx = profiles.findIndex(p => p.id === profile.id);
      const copy = { id: uid(), name: `${profile.name} (copy)`, state: profile.state.map(s => ({ ...s })) };
      profiles.splice((idx === -1 ? profiles.length - 1 : idx) + 1, 0, copy);
      recordTimelineEvent('profileDuplicated', { name: profile.name });
      setProfiles(profiles, renderProfiles);
    });
  },
};

function pushRecentCommand(id) {
  chrome.storage.local.get([COMMAND_PALETTE_RECENT_KEY], (res) => {
    const existing = Array.isArray(res[COMMAND_PALETTE_RECENT_KEY]) ? res[COMMAND_PALETTE_RECENT_KEY] : [];
    const next = [id, ...existing.filter(x => x !== id)].slice(0, COMMAND_PALETTE_MAX_RECENT);
    chrome.storage.local.set({ [COMMAND_PALETTE_RECENT_KEY]: next });
  });
}

function setPaletteActive(index, opts) {
  paletteActiveIndex = index;
  const items = commandPaletteList.querySelectorAll('.command-palette-item');
  items.forEach((el, i) => el.classList.toggle('is-active', i === index));
  if (items[index]) items[index].scrollIntoView({ block: 'nearest' });
  if (opts && opts.sound) playPaletteSound('move');
}

// itemEl (optional) is the DOM node that was activated, used to show a
// brief success/error flash right where the user's attention already is
// before the palette closes.
function executeCommand(cmd, itemEl) {
  const el = itemEl || commandPaletteList.querySelector('.command-palette-item.is-active');
  let ok = true;
  try {
    cmd.action();
  } catch (err) {
    ok = false;
  }

  playPaletteSound(ok ? 'success' : 'error');
  if (el) el.classList.add(ok ? 'flash-success' : 'flash-error');

  if (ok) {
    recordTimelineEvent('commandExecuted', { name: cmd.title });
  } else {
    recordTimelineEvent('commandFailed', { name: cmd.title });
    showToast(t('cmdFailedToast'));
  }
  pushRecentCommand(cmd.id);

  setTimeout(closeCommandPalette, ok ? 130 : 280);
}

function renderPaletteList(query) {
  const q = query.trim().toLowerCase();
  let list;
  if (!q) {
    const recent = paletteRecentIds
      .map(id => paletteCommands.find(c => c.id === id))
      .filter(Boolean);
    const rest = paletteCommands.filter(c => !paletteRecentIds.includes(c.id));
    list = recent.concat(rest);
  } else {
    list = paletteCommands.filter(c =>
      c.title.toLowerCase().includes(q) ||
      (c.keywords || '').toLowerCase().includes(q) ||
      (c.category || '').toLowerCase().includes(q)
    );
  }

  paletteFiltered = list;
  paletteActiveIndex = 0;
  commandPaletteList.innerHTML = '';
  commandPaletteEmpty.classList.toggle('hidden', list.length > 0);

  list.forEach((cmd, i) => {
    const node = commandPaletteItemTemplate.content.cloneNode(true);
    const btn = node.querySelector('.command-palette-item');
    const keyBadge = btn.querySelector('.command-palette-item-key');
    if (i < 9 && list.length > 1) {
      keyBadge.textContent = `⌥${i + 1}`;
      keyBadge.classList.remove('hidden');
    }
    btn.querySelector('.command-palette-item-title').innerHTML = highlightMatch(cmd.title, q);
    btn.querySelector('.command-palette-item-category').textContent = cmd.category;
    btn.classList.toggle('is-active', i === 0);
    btn.style.animationDelay = `${Math.min(i, 10) * 16}ms`;
    btn.addEventListener('click', () => executeCommand(cmd, btn));
    btn.addEventListener('mouseenter', () => setPaletteActive(i));
    commandPaletteList.appendChild(btn);
  });
}

function openCommandPalette() {
  recordTimelineEvent('commandPaletteOpened');
  playPaletteSound('open');
  getProfiles((profiles) => {
    chrome.storage.local.get([COMMAND_PALETTE_RECENT_KEY, COMMAND_PALETTE_SOUND_KEY], (res) => {
      paletteRecentIds = Array.isArray(res[COMMAND_PALETTE_RECENT_KEY]) ? res[COMMAND_PALETTE_RECENT_KEY] : [];
      paletteSoundEnabled = res[COMMAND_PALETTE_SOUND_KEY] !== false;
      applyPaletteSoundIcon();
      paletteCommands = buildCommandRegistry(paletteActions, profiles);
      commandPaletteEl.classList.remove('hidden');
      commandPaletteInput.value = '';
      renderPaletteList('');
      commandPaletteInput.focus();
    });
  });
}

function closeCommandPalette() {
  if (commandPaletteEl.classList.contains('hidden')) return;
  commandPaletteEl.classList.add('hidden');
  playPaletteSound('close');
}

commandPaletteInput.addEventListener('input', () => renderPaletteList(commandPaletteInput.value));
commandPaletteInput.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    setPaletteActive(Math.min(paletteActiveIndex + 1, paletteFiltered.length - 1), { sound: true });
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    setPaletteActive(Math.max(paletteActiveIndex - 1, 0), { sound: true });
  } else if (e.key === 'Enter') {
    e.preventDefault();
    const cmd = paletteFiltered[paletteActiveIndex];
    if (cmd) executeCommand(cmd);
  } else if (e.key === 'Escape') {
    e.preventDefault();
    closeCommandPalette();
  } else if (e.altKey && /^[1-9]$/.test(e.key)) {
    e.preventDefault();
    const idx = Number(e.key) - 1;
    const cmd = paletteFiltered[idx];
    if (cmd) {
      setPaletteActive(idx);
      executeCommand(cmd);
    }
  }
});
commandPaletteBackdrop.addEventListener('click', closeCommandPalette);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !commandPaletteEl.classList.contains('hidden')) closeCommandPalette();
});

// Small "legendary" touch: spin the theme icon on toggle instead of an
// instant swap. Purely presentational — applyTheme() still does the real
// work, this just adds motion around the existing click.
themeToggle.addEventListener('click', () => {
  themeToggle.classList.remove('spin');
  void themeToggle.offsetWidth; // restart the animation if clicked rapidly
  themeToggle.classList.add('spin');
});

// Ctrl+Shift+Space is registered as a chrome.commands shortcut in
// background.js (no new shortcut system — same mechanism the other
// shortcuts already use). The service worker can't reach into the popup's
// DOM directly, so it hands off through whichever of these fires: this
// runtime message (popup already open) or the storage flag below (popup
// opened fresh via chrome.action.openPopup()).
chrome.runtime.onMessage.addListener((message) => {
  if (message?.type === 'openCommandPalette') openCommandPalette();
});
chrome.storage.session.get(['openPaletteOnLoad'], (res) => {
  if (res.openPaletteOnLoad) {
    chrome.storage.session.remove('openPaletteOnLoad');
    openCommandPalette();
  }
});

loadSettings(() => {
  applyTheme();
  applyTranslations();
  populateLanguageSelect();
  applyProUI();
  toggleDesc.checked = settings.showDesc;
  toggleConfirm.checked = settings.confirmDisable;
  toggleStartupProfile.checked = isPaid && settings.startupProfileEnabled;
  toggleAutomation.checked = isPaid && settings.automationEnabled;
  toggleScheduler.checked = isPaid && settings.schedulerEnabled;
  togglePin.checked = isPaid && settings.pinEnabled;
  changePinBtn.classList.toggle('hidden', !(isPaid && settings.pinEnabled));
  populateAutoSleepDaysSelect();
  toggleAutoSleep.checked = isPaid && settings.autoSleepEnabled;
  loadGroupsAndTags(() => {
    renderGroupsBar();
    populateBatchSelects();
    loadExtensions();
  });
  updateNotifBadge();
  updateRecoBadge();
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'local' && changes.isPaid) {
    isPaid = !!changes.isPaid.newValue;
    populateLanguageSelect();
    applyProUI();
  }
  if (area === 'local' && changes.notifications) {
    updateNotifBadge();
    if (!notificationsView.classList.contains('hidden')) renderNotificationsList();
  }
});

chrome.management.onEnabled.addListener(loadExtensions);
chrome.management.onDisabled.addListener(loadExtensions);
chrome.management.onInstalled.addListener(loadExtensions);
chrome.management.onUninstalled.addListener(loadExtensions);
