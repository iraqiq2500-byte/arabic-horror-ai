import type { Language } from './types';

export interface Translations {
  appName: string;
  langSwitchLabel: string;
  navHome: string;
  navFavorites: string;
  navAdmin: string;
  navAds: string;
  navSettings: string;
  heroLabel: string;
  heroPlayTrailer: string;
  heroDetails: string;
  allFilms: string;
  favoritesTitle: string;
  favoritesEmptyTitle: string;
  favoritesEmptyDesc: string;
  browseFilms: string;
  searchPlaceholder: string;
  noSearchResults: string;
  clearSearch: string;
  unlockedBadge: string;
  lockedLabel: string;
  freeLabel: string;
  addToFavorites: string;
  removeFromFavorites: string;
  back: string;
  durationLabel: string;
  directorLabel: string;
  yearLabel: string;
  synopsisHeading: string;
  watchFreeTrailer: string;
  watchAdToUnlock: string;
  watchFullMovie: string;
  movieUnlockedToast: string;
  likeFilm: string;
  unlikeFilm: string;
  likesLabel: string;
  adOverlayTitle: string;
  adRewardLabel: string;
  adSecondsLeft: string;
  adSkipWarning: string;
  adKeepWatching: string;
  adCancel: string;
  adCompletedUnlocking: string;
  adSourceVastLabel: string;
  adSourceScriptLabel: string;
  adSourcePreviewLabel: string;
  adVisitAdvertiser: string;
  adBadgeLabel: string;
  playerTrailerMode: string;
  playerMovieMode: string;
  playerPlay: string;
  playerPause: string;
  playerRewind10: string;
  playerForward10: string;
  playerMute: string;
  playerUnmute: string;
  playerFullscreen: string;
  playerExitFullscreen: string;
  playerCcOn: string;
  playerCcOff: string;
  playerCcTooltip: string;
  playerClose: string;
  playerDemoPlaybackNotice: string;
  pinTitleAdmin: string;
  pinTitleAds: string;
  pinSubtitle: string;
  pinPlaceholder: string;
  pinUnlockBtn: string;
  pinError: string;
  pinLockBtn: string;
  adminHeading: string;
  adminSubtitle: string;
  adminAddSection: string;
  adminCatalogSection: string;
  adminFieldTitle: string;
  adminFieldTitleAr: string;
  adminFieldSynopsis: string;
  adminFieldSynopsisAr: string;
  adminFieldDuration: string;
  adminFieldDirector: string;
  adminFieldPosterUrl: string;
  adminFieldTrailerUrl: string;
  adminFieldMovieUrl: string;
  adminFieldSubtitleUrl: string;
  adminFieldOptional: string;
  adminAddBtn: string;
  adminDeleteBtn: string;
  adminConfirmDelete: string;
  adminResetDemo: string;
  adminAddedSuccess: string;
  adminDeletedSuccess: string;
  adminValidationRequired: string;
  adminValidationUrl: string;
  adminValidationDuration: string;
  adminCountSuffix: string;
  adsHeading: string;
  adsSubtitle: string;
  adsEnableLabel: string;
  adsEnableDesc: string;
  adsEnabledStatus: string;
  adsDisabledStatus: string;
  adsVideoSection: string;
  adsModeVast: string;
  adsModeScript: string;
  adsVastUrlField: string;
  adsVastUrlPlaceholder: string;
  adsVastHint: string;
  adsScriptCodeField: string;
  adsScriptCodePlaceholder: string;
  adsScriptHint: string;
  adsInvalidVastUrl: string;
  adsBannerSection: string;
  adsBannerToggleLabel: string;
  adsBannerToggleDesc: string;
  adsBannerPlacementLabel: string;
  adsBannerTop: string;
  adsBannerBottom: string;
  adsBannerCodeField: string;
  adsBannerCodePlaceholder: string;
  adsSandboxNote: string;
  adsSaveBtn: string;
  adsRestoreDefaultsBtn: string;
  adsSavedSuccess: string;
  settingsHeading: string;
  settingsLanguageTitle: string;
  settingsLanguageDesc: string;
  settingsNotificationsTitle: string;
  settingsNotificationsDesc: string;
  settingsNotificationsEnabled: string;
  settingsNotificationsDisabled: string;
  settingsNotificationsNote: string;
  settingsPrivacyTitle: string;
  settingsPrivacyDesc: string;
  settingsContactTitle: string;
  settingsContactDesc: string;
  settingsStorageNoticeTitle: string;
  settingsStorageNoticeDesc: string;
  privacyModalTitle: string;
  privacyUpdated: string;
  privacySections: { heading: string; body: string }[];
  contactModalTitle: string;
  contactEmailLabel: string;
  contactCategoryLabel: string;
  contactCatBug: string;
  contactCatPlayback: string;
  contactCatContent: string;
  contactCatGeneral: string;
  contactMessageLabel: string;
  contactMessagePlaceholder: string;
  contactSubmitBtn: string;
  contactSuccess: string;
  contactErrorRequired: string;
  closeBtn: string;
  offlineTitle: string;
  offlineMessage: string;
  offlineRetry: string;
  offlineStillOffline: string;
  filmsCount: string;
}

const en: Translations = {
  appName: 'AI Horror Cinema',
  langSwitchLabel: 'عربي',
  navHome: 'Films',
  navFavorites: 'Favorites',
  navAdmin: 'Admin',
  navAds: 'Ads',
  navSettings: 'Settings',
  heroLabel: 'Featured Short Film',
  heroPlayTrailer: 'Watch Free Trailer',
  heroDetails: 'Film Details',
  allFilms: 'Short Horror Collection',
  favoritesTitle: 'Saved Favorites',
  favoritesEmptyTitle: 'No saved films yet',
  favoritesEmptyDesc: 'Tap the heart icon on any film to save it on this device without signing in.',
  browseFilms: 'Explore Films',
  searchPlaceholder: 'Search horror shorts...',
  noSearchResults: 'No films match your search.',
  clearSearch: 'Clear search',
  unlockedBadge: 'Unlocked',
  lockedLabel: 'Web Ad',
  freeLabel: 'Free',
  addToFavorites: 'Add to favorites',
  removeFromFavorites: 'Remove from favorites',
  back: 'Back',
  durationLabel: 'Duration',
  directorLabel: 'Director',
  yearLabel: 'Year',
  synopsisHeading: 'Synopsis',
  watchFreeTrailer: 'Watch Free Trailer',
  watchAdToUnlock: 'Watch Ad to Unlock Movie',
  watchFullMovie: 'Watch Full Movie',
  movieUnlockedToast: 'Full movie unlocked on this device.',
  likeFilm: 'Like this film',
  unlikeFilm: 'Remove like',
  likesLabel: 'Likes',
  adOverlayTitle: 'Web Video Ad',
  adRewardLabel: 'Finish watching to unlock the full movie',
  adSecondsLeft: 'seconds remaining',
  adSkipWarning: 'Closing now will cancel unlocking the full movie.',
  adKeepWatching: 'Keep Watching',
  adCancel: 'Close Ad',
  adCompletedUnlocking: 'Ad complete! Opening full movie...',
  adSourceVastLabel: 'VAST Video Ad',
  adSourceScriptLabel: 'Sponsored Web Ad',
  adSourcePreviewLabel: 'Sponsored Web Preview',
  adVisitAdvertiser: 'Learn More',
  adBadgeLabel: 'Ad',
  playerTrailerMode: 'Free Trailer',
  playerMovieMode: 'Full Movie',
  playerPlay: 'Play',
  playerPause: 'Pause',
  playerRewind10: 'Back 10s',
  playerForward10: 'Forward 10s',
  playerMute: 'Mute',
  playerUnmute: 'Unmute',
  playerFullscreen: 'Fullscreen',
  playerExitFullscreen: 'Exit fullscreen',
  playerCcOn: 'Hide subtitles (CC)',
  playerCcOff: 'Show subtitles (CC)',
  playerCcTooltip: 'Subtitles',
  playerClose: 'Close player',
  playerDemoPlaybackNotice: 'Stream unavailable in this environment — preview timer active.',
  pinTitleAdmin: 'Admin Panel Locked',
  pinTitleAds: 'Ads Settings Locked',
  pinSubtitle: 'Enter the administrator passcode to continue.',
  pinPlaceholder: 'Enter passcode',
  pinUnlockBtn: 'Unlock Panel',
  pinError: 'Incorrect passcode. Access denied.',
  pinLockBtn: 'Lock Panel',
  adminHeading: 'Film Management',
  adminSubtitle: 'Add or remove horror short films stored in your catalog.',
  adminAddSection: 'Add New Film',
  adminCatalogSection: 'Current Catalog',
  adminFieldTitle: 'Film Title (English)',
  adminFieldTitleAr: 'Film Title (Arabic)',
  adminFieldSynopsis: 'Synopsis (English)',
  adminFieldSynopsisAr: 'Synopsis (Arabic)',
  adminFieldDuration: 'Duration (mm:ss)',
  adminFieldDirector: 'Director',
  adminFieldPosterUrl: 'Poster Image URL',
  adminFieldTrailerUrl: 'Free Trailer Video URL',
  adminFieldMovieUrl: 'Full Movie Video URL',
  adminFieldSubtitleUrl: 'Subtitle File URL (.vtt / .srt)',
  adminFieldOptional: 'Optional',
  adminAddBtn: 'Add Film',
  adminDeleteBtn: 'Delete',
  adminConfirmDelete: 'Remove this film from the catalog?',
  adminResetDemo: 'Restore Demo Catalog',
  adminAddedSuccess: 'Film added to the catalog.',
  adminDeletedSuccess: 'Film removed from the catalog.',
  adminValidationRequired: 'Required field',
  adminValidationUrl: 'Enter a valid http(s) or local path URL',
  adminValidationDuration: 'Use format mm:ss (e.g. 12:30)',
  adminCountSuffix: 'films',
  adsHeading: 'Web Ads Settings',
  adsSubtitle: 'Configure VAST video tags, HTML/JS ad scripts, and optional banner slots.',
  adsEnableLabel: 'Enable Web Ads',
  adsEnableDesc: 'When disabled, visitors can play full movies directly without waiting for an ad.',
  adsEnabledStatus: 'Active',
  adsDisabledStatus: 'Disabled',
  adsVideoSection: 'Unlock Video Ad (30s)',
  adsModeVast: 'VAST Tag URL',
  adsModeScript: 'HTML / JS Script',
  adsVastUrlField: 'VAST Ad Tag URL',
  adsVastUrlPlaceholder: 'https://your-ad-network.com/vast.xml',
  adsVastHint: 'Supports standard VAST XML video tags returning an MP4 or WebM media file. Leave blank to show the default 30s sponsor screen.',
  adsScriptCodeField: 'Ad Script Code (HTML / JavaScript)',
  adsScriptCodePlaceholder: '<script src="https://..."></script>',
  adsScriptHint: 'Paste your web ad network HTML or JavaScript snippet for the 30s unlock modal.',
  adsInvalidVastUrl: 'Enter a valid http:// or https:// VAST Tag URL',
  adsBannerSection: 'Optional Banner Ad',
  adsBannerToggleLabel: 'Show Banner Ad',
  adsBannerToggleDesc: 'Display an extra banner slot to increase revenue across catalog pages.',
  adsBannerPlacementLabel: 'Banner Placement',
  adsBannerTop: 'Top (below header)',
  adsBannerBottom: 'Bottom (above nav bar)',
  adsBannerCodeField: 'Banner Ad Code (HTML / JavaScript)',
  adsBannerCodePlaceholder: '<a href="https://..."><img src="https://.../banner.jpg" alt="Ad" /></a>',
  adsSandboxNote: 'Custom HTML/JavaScript ad snippets run safely inside an isolated sandboxed frame so they cannot access site data or admin controls.',
  adsSaveBtn: 'Save Web Ad Settings',
  adsRestoreDefaultsBtn: 'Clear / Reset',
  adsSavedSuccess: 'Web ad settings saved.',
  settingsHeading: 'Settings',
  settingsLanguageTitle: 'Language & Direction',
  settingsLanguageDesc: 'Switch between English (LTR) and Arabic (RTL).',
  settingsNotificationsTitle: 'New Release Alerts',
  settingsNotificationsDesc: 'Receive alerts when new horror shorts arrive.',
  settingsNotificationsEnabled: 'Enabled',
  settingsNotificationsDisabled: 'Disabled',
  settingsNotificationsNote: 'Preference saved on this device.',
  settingsPrivacyTitle: 'Privacy Policy',
  settingsPrivacyDesc: 'Review how favorites, likes, and ad settings are handled.',
  settingsContactTitle: 'Contact Us / Report Issue',
  settingsContactDesc: 'Report broken playback, subtitles, or catalog issues.',
  settingsStorageNoticeTitle: 'Device Storage Mode',
  settingsStorageNoticeDesc: 'Favorites, unlocked films, likes, catalog edits, and Web Ad settings are saved locally on this device.',
  privacyModalTitle: 'Privacy Policy',
  privacyUpdated: 'Last updated: December 2026',
  privacySections: [
    {
      heading: '1. No Account Required',
      body: 'AI Horror Cinema lets you browse films, watch free trailers, unlock full movies, save favorites, and like films without creating an account or signing in.',
    },
    {
      heading: '2. On-Device Storage',
      body: 'Your favorites, unlocked movies, liked status, language selection, and notification preferences are stored in your device local storage so they remain available across visits.',
    },
    {
      heading: '3. Web Video & Banner Advertising',
      body: 'Full horror shorts unlock after a 30-second web ad slot (supporting VAST video tags or sandboxed HTML/JavaScript ad scripts). Free trailers never trigger advertisements.',
    },
    {
      heading: '4. Contact Reports',
      body: 'Messages submitted through the Contact / Report Issue form are saved only for issue tracking and contain only the email and details you voluntarily provide.',
    },
  ],
  contactModalTitle: 'Contact Us / Report Issue',
  contactEmailLabel: 'Your Email',
  contactCategoryLabel: 'Issue Type',
  contactCatBug: 'App Bug',
  contactCatPlayback: 'Video Playback / Subtitles',
  contactCatContent: 'Film Content',
  contactCatGeneral: 'General Feedback',
  contactMessageLabel: 'Details',
  contactMessagePlaceholder: 'Describe the issue or film title...',
  contactSubmitBtn: 'Submit Report',
  contactSuccess: 'Thank you. Your report has been recorded.',
  contactErrorRequired: 'Please enter a valid email and message.',
  closeBtn: 'Close',
  offlineTitle: 'No Internet Connection',
  offlineMessage: 'Unable to reach AI Horror Cinema. Check your connection and try again.',
  offlineRetry: 'Retry',
  offlineStillOffline: 'Still offline. Please verify your network connection.',
  filmsCount: 'films',
};

const ar: Translations = {
  appName: 'AI Horror Cinema',
  langSwitchLabel: 'English',
  navHome: 'الأفلام',
  navFavorites: 'المفضلة',
  navAdmin: 'الإدارة',
  navAds: 'الإعلانات',
  navSettings: 'الإعدادات',
  heroLabel: 'فيلم قصير مميز',
  heroPlayTrailer: 'مشاهدة الإعلان التشويقي مجاناً',
  heroDetails: 'تفاصيل الفيلم',
  allFilms: 'مجموعة أفلام الرعب القصيرة',
  favoritesTitle: 'الأفلام المفضلة',
  favoritesEmptyTitle: 'لا توجد أفلام محفوظة بعد',
  favoritesEmptyDesc: 'اضغط على أيقونة القلب على أي فيلم لحفظه تلقائياً في جهازك دون تسجيل دخول.',
  browseFilms: 'استكشاف الأفلام',
  searchPlaceholder: 'ابحث عن أفلام الرعب...',
  noSearchResults: 'لا توجد أفلام مطابقة للبحث.',
  clearSearch: 'مسح البحث',
  unlockedBadge: 'مفتوح',
  lockedLabel: 'إعلان ويب',
  freeLabel: 'مجاني',
  addToFavorites: 'إضافة إلى المفضلة',
  removeFromFavorites: 'إزالة من المفضلة',
  back: 'رجوع',
  durationLabel: 'المدة',
  directorLabel: 'المخرج',
  yearLabel: 'السنة',
  synopsisHeading: 'القصة',
  watchFreeTrailer: 'مشاهدة الإعلان التشويقي مجاناً',
  watchAdToUnlock: 'شاهد إعلاناً لمشاهدة الفيلم',
  watchFullMovie: 'مشاهدة الفيلم الكامل',
  movieUnlockedToast: 'تم فتح الفيلم الكامل وحفظه على جهازك.',
  likeFilm: 'أعجبني الفيلم',
  unlikeFilm: 'إلغاء الإعجاب',
  likesLabel: 'إعجاب',
  adOverlayTitle: 'إعلان فيديو للمواقع',
  adRewardLabel: 'أكمل المشاهدة لفتح الفيلم الكامل',
  adSecondsLeft: 'ثانية متبقية',
  adSkipWarning: 'إغلاق الإعلان الآن سيلغي فتح الفيلم الكامل.',
  adKeepWatching: 'مواصلة المشاهدة',
  adCancel: 'إغلاق الإعلان',
  adCompletedUnlocking: 'انتهى الإعلان! جارٍ فتح الفيلم الكامل...',
  adSourceVastLabel: 'إعلان فيديو VAST',
  adSourceScriptLabel: 'إعلان ويب برمجي',
  adSourcePreviewLabel: 'مساحة إعلان ترويجية',
  adVisitAdvertiser: 'المزيد من التفاصيل',
  adBadgeLabel: 'إعلان',
  playerTrailerMode: 'إعلان تشويقي مجاني',
  playerMovieMode: 'الفيلم الكامل',
  playerPlay: 'تشغيل',
  playerPause: 'إيقاف مؤقت',
  playerRewind10: 'تأخير 10 ثوانٍ',
  playerForward10: 'تقديم 10 ثوانٍ',
  playerMute: 'كتم الصوت',
  playerUnmute: 'تشغيل الصوت',
  playerFullscreen: 'ملء الشاشة',
  playerExitFullscreen: 'إنهاء ملء الشاشة',
  playerCcOn: 'إخفاء الترجمة (CC)',
  playerCcOff: 'إظهار الترجمة (CC)',
  playerCcTooltip: 'الترجمة',
  playerClose: 'إغلاق المشغل',
  playerDemoPlaybackNotice: 'تعذّر تحميل البث حالياً — يعمل مؤقّت المعاينة البديل.',
  pinTitleAdmin: 'لوحة الإدارة محمية',
  pinTitleAds: 'إعدادات الإعلانات محمية',
  pinSubtitle: 'أدخل الرمز السري للمدير للمتابعة.',
  pinPlaceholder: 'أدخل الرمز السري',
  pinUnlockBtn: 'فتح اللوحة',
  pinError: 'الرمز السري غير صحيح. تم رفض الدخول.',
  pinLockBtn: 'قفل اللوحة',
  adminHeading: 'إدارة الأفلام',
  adminSubtitle: 'أضف أو احذف أفلام الرعب القصيرة في قائمتك.',
  adminAddSection: 'إضافة فيلم جديد',
  adminCatalogSection: 'القائمة الحالية',
  adminFieldTitle: 'عنوان الفيلم (بالإنجليزية)',
  adminFieldTitleAr: 'عنوان الفيلم (بالعربية)',
  adminFieldSynopsis: 'النبذة (بالإنجليزية)',
  adminFieldSynopsisAr: 'النبذة (بالعربية)',
  adminFieldDuration: 'مدة الفيلم (دقيقة:ثانية)',
  adminFieldDirector: 'المخرج',
  adminFieldPosterUrl: 'رابط صورة البوستر',
  adminFieldTrailerUrl: 'رابط الإعلان التشويقي المجاني',
  adminFieldMovieUrl: 'رابط الفيلم الكامل',
  adminFieldSubtitleUrl: 'رابط ملف الترجمة (.vtt / .srt)',
  adminFieldOptional: 'اختياري',
  adminAddBtn: 'إضافة الفيلم',
  adminDeleteBtn: 'حذف',
  adminConfirmDelete: 'هل تريد حذف هذا الفيلم من القائمة؟',
  adminResetDemo: 'استعادة الأفلام التجريبية',
  adminAddedSuccess: 'تمت إضافة الفيلم إلى القائمة.',
  adminDeletedSuccess: 'تم حذف الفيلم من القائمة.',
  adminValidationRequired: 'حقل مطلوب',
  adminValidationUrl: 'أدخل رابطاً صالحاً يبدأ بـ http(s) أو مساراً محلياً',
  adminValidationDuration: 'استخدم الصيغة mm:ss (مثال: 12:30)',
  adminCountSuffix: 'أفلام',
  adsHeading: 'إعدادات إعلانات المواقع (Web Ads)',
  adsSubtitle: 'إدارة روابط فيديو VAST وأكواد HTML/JavaScript وإعلان البانر الاختياري.',
  adsEnableLabel: 'تفعيل الإعلانات',
  adsEnableDesc: 'عند الإيقاف، تُفتح الأفلام الكاملة مباشرة للزوار بدون عرض إعلان.',
  adsEnabledStatus: 'مفعّلة',
  adsDisabledStatus: 'متوقفة',
  adsVideoSection: 'إعلان فتح الفيلم (30 ثانية)',
  adsModeVast: 'رابط VAST Tag URL',
  adsModeScript: 'كود HTML / JS',
  adsVastUrlField: 'رابط إعلان الفيديو (VAST Ad Tag URL)',
  adsVastUrlPlaceholder: 'https://your-ad-network.com/vast.xml',
  adsVastHint: 'يدعم روابط VAST XML القياسية التي تُرجع فيديو MP4 أو WebM. اتركه فارغاً لعرض شاشة الإعلان الافتراضية لمدة 30 ثانية.',
  adsScriptCodeField: 'كود الإعلان النصي/البرمجي (Ad Script Code)',
  adsScriptCodePlaceholder: '<script src="https://..."></script>',
  adsScriptHint: 'ألصق كود HTML أو JavaScript الخاص بشبكة إعلانات المواقع لعرضه داخل نافذة الـ 30 ثانية.',
  adsInvalidVastUrl: 'أدخل رابط VAST صالحاً يبدأ بـ http:// أو https://',
  adsBannerSection: 'إعلان بانر اختياري (Banner Ad)',
  adsBannerToggleLabel: 'إظهار إعلان البانر',
  adsBannerToggleDesc: 'عرض مساحة بانر إضافية لزيادة الأرباح في صفحات الموقع.',
  adsBannerPlacementLabel: 'مكان ظهور البانر',
  adsBannerTop: 'علوي (أسفل الشريط العلوي)',
  adsBannerBottom: 'سفلي (أعلى شريط التنقل)',
  adsBannerCodeField: 'كود إعلان البانر (Banner Ad Code)',
  adsBannerCodePlaceholder: '<a href="https://..."><img src="https://.../banner.jpg" alt="Ad" /></a>',
  adsSandboxNote: 'يتم تشغيل أكواد HTML/JavaScript الإعلانية داخل إطار معزول وآمن (Sandboxed Frame) حتى لا تتمكن من الوصول إلى بيانات الموقع أو لوحة التحكم.',
  adsSaveBtn: 'حفظ إعدادات الإعلانات',
  adsRestoreDefaultsBtn: 'مسح / إعادة ضبط',
  adsSavedSuccess: 'تم حفظ إعدادات إعلانات المواقع بنجاح.',
  settingsHeading: 'الإعدادات',
  settingsLanguageTitle: 'اللغة واتجاه الشاشة',
  settingsLanguageDesc: 'التبديل بين الإنجليزية (LTR) والعربية (RTL).',
  settingsNotificationsTitle: 'تنبيهات الأفلام الجديدة',
  settingsNotificationsDesc: 'استلام إشعار عند إضافة أفلام رعب جديدة.',
  settingsNotificationsEnabled: 'مفعّلة',
  settingsNotificationsDisabled: 'متوقفة',
  settingsNotificationsNote: 'تم حفظ التفضيل على هذا الجهاز.',
  settingsPrivacyTitle: 'سياسة الخصوصية',
  settingsPrivacyDesc: 'اطلع على كيفية حفظ المفضلة والإعجابات وإعدادات الإعلانات.',
  settingsContactTitle: 'تواصل معنا / الإبلاغ عن مشكلة',
  settingsContactDesc: 'أبلغ عن أي مشكلة في التشغيل أو الترجمة أو المحتوى.',
  settingsStorageNoticeTitle: 'وضع التخزين المحلي',
  settingsStorageNoticeDesc: 'يتم حفظ المفضلة والأفلام المفتوحة والإعجابات وتعديلات الإدارة وإعدادات إعلانات المواقع محلياً على هذا الجهاز.',
  privacyModalTitle: 'سياسة الخصوصية',
  privacyUpdated: 'آخر تحديث: ديسمبر 2026',
  privacySections: [
    {
      heading: '1. بدون تسجيل دخول',
      body: 'يتيح تطبيق AI Horror Cinema تصفح الأفلام ومشاهدة الإعلانات التشويقية المجانية وفتح الأفلام الكاملة وحفظ المفضلة والإعجاب دون إنشاء حساب.',
    },
    {
      heading: '2. التخزين على الجهاز',
      body: 'تُحفظ المفضلة والأفلام المفتوحة وحالة الإعجاب واللغة وتفضيل الإشعارات في ذاكرة الجهاز المحلية لتظل متاحة دائماً.',
    },
    {
      heading: '3. إعلانات المواقع (فيديو وبانر)',
      body: 'تُفتح الأفلام الكاملة بعد مشاهدة إعلان ويب مدته 30 ثانية (يدعم روابط VAST أو أكواد HTML/JavaScript داخل إطار معزول). الإعلانات التشويقية مجانية دائماً بدون أي إعلان.',
    },
    {
      heading: '4. بلاغات التواصل',
      body: 'الرسائل المرسلة عبر نموذج تواصل معنا تُحفظ لغرض متابعة المشاكل فقط وتقتصر على البريد والتفاصيل التي تُدخلها طوعياً.',
    },
  ],
  contactModalTitle: 'تواصل معنا / الإبلاغ عن مشكلة',
  contactEmailLabel: 'بريدك الإلكتروني',
  contactCategoryLabel: 'نوع المشكلة',
  contactCatBug: 'خطأ في التطبيق',
  contactCatPlayback: 'تشغيل الفيديو / الترجمة',
  contactCatContent: 'محتوى فيلم',
  contactCatGeneral: 'ملاحظات عامة',
  contactMessageLabel: 'التفاصيل',
  contactMessagePlaceholder: 'اكتب وصف المشكلة أو اسم الفيلم...',
  contactSubmitBtn: 'إرسال البلاغ',
  contactSuccess: 'شكراً لك، تم تسجيل بلاغك بنجاح.',
  contactErrorRequired: 'يرجى إدخال بريد إلكتروني صالح ونص الرسالة.',
  closeBtn: 'إغلاق',
  offlineTitle: 'انقطع الاتصال بالإنترنت',
  offlineMessage: 'تعذّر الاتصال بتطبيق AI Horror Cinema. تحقق من اتصالك بالشبكة ثم أعد المحاولة.',
  offlineRetry: 'إعادة المحاولة',
  offlineStillOffline: 'لا يزال الجهاز غير متصل بالإنترنت.',
  filmsCount: 'أفلام',
};

export const translations: Record<Language, Translations> = { en, ar };
