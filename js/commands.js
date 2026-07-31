// ---------- Command Palette: central command registry ----------
// Pure data module — no DOM access here, loaded via <script> in popup.html.
// popup.js supplies `actions` (bound functions that do the real work) and
// `profiles` (the current saved-profiles list) and gets back a flat array
// of command objects the palette can search and execute.
//
// Command shape: { id, title, category, keywords, shortcut, action() }
// Keeping commands out of popup.html means every command lives in exactly
// one place and can be searched/tested/extended without touching markup.

function buildCommandRegistry(actions, profiles) {
  const commands = [
    {
      id: 'enable-all-extensions',
      title: t('cmdEnableAll'),
      category: t('cmdCategoryExtensions'),
      keywords: 'enable turn on all extensions تفعيل تشغيل الكل',
      shortcut: 'Ctrl+Shift+E',
      action: () => actions.enableAll(),
    },
    {
      id: 'disable-all-extensions',
      title: t('cmdDisableAll'),
      category: t('cmdCategoryExtensions'),
      keywords: 'disable turn off all extensions تعطيل ايقاف الكل',
      shortcut: 'Ctrl+Shift+D',
      action: () => actions.disableAll(),
    },
    {
      id: 'toggle-dark-mode',
      title: t('cmdToggleTheme'),
      category: t('cmdCategoryTheme'),
      keywords: 'dark light theme mode appearance وضع داكن مظلم فاتح مظهر',
      action: () => actions.toggleTheme(),
    },
    {
      id: 'open-settings',
      title: t('cmdOpenSettings'),
      category: t('cmdCategoryNavigation'),
      keywords: 'settings preferences options اعدادات تفضيلات',
      action: () => actions.openSettings(),
    },
    {
      id: 'open-analytics',
      title: t('cmdOpenAnalytics'),
      category: t('cmdCategoryNavigation'),
      keywords: 'analytics stats usage dashboard احصائيات تحليلات',
      action: () => actions.openAnalytics(),
    },
    {
      id: 'open-notifications',
      title: t('cmdOpenNotifications'),
      category: t('cmdCategoryNavigation'),
      keywords: 'notifications alerts اشعارات تنبيهات',
      action: () => actions.openNotifications(),
    },
    {
      id: 'open-recommendations',
      title: t('cmdOpenRecommendations'),
      category: t('cmdCategoryNavigation'),
      keywords: 'recommendations suggestions توصيات اقتراحات',
      action: () => actions.openRecommendations(),
    },
    {
      id: 'open-bundles',
      title: t('cmdOpenBundles'),
      category: t('cmdCategoryNavigation'),
      keywords: 'bundles library باقات حزم مكتبة',
      action: () => actions.openBundles(),
    },
    {
      id: 'export-bundle',
      title: t('cmdExportBundle'),
      category: t('cmdCategoryBundle'),
      keywords: 'export bundle save تصدير حزمة',
      action: () => actions.exportBundle(),
    },
    {
      id: 'import-bundle',
      title: t('cmdImportBundle'),
      category: t('cmdCategoryBundle'),
      keywords: 'import bundle load استيراد حزمة',
      action: () => actions.importBundle(),
    },
    {
      id: 'save-profile',
      title: t('cmdSaveProfile'),
      category: t('cmdCategoryProfiles'),
      keywords: 'save profile current state حفظ بروفايل ملف تعريف',
      action: () => actions.saveProfile(),
    },
  ];

  (profiles || []).forEach((p) => {
    commands.push({
      id: `apply-profile-${p.id}`,
      title: `${t('cmdApplyProfilePrefix')} ${p.name}`,
      category: t('cmdCategoryProfiles'),
      keywords: `apply profile ${p.name} تطبيق بروفايل ملف تعريف`,
      action: () => actions.applyProfile(p),
    });
    commands.push({
      id: `duplicate-profile-${p.id}`,
      title: `${t('cmdDuplicateProfilePrefix')} ${p.name}`,
      category: t('cmdCategoryProfiles'),
      keywords: `duplicate profile ${p.name} نسخ بروفايل ملف تعريف`,
      action: () => actions.duplicateProfile(p),
    });
  });

  return commands;
}
