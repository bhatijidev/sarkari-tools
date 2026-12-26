/* ═══════════════════════════════════════════════════
   ALLTOOLSINONE — Main Application JS
   ═══════════════════════════════════════════════════ */

(function() {
  'use strict';

  const SITE_UI_VERSION = '3.10';
  let snowAnimId = null;
  let cursorTrailHandler = null;
  let winterPlaygroundCleanup = null;
  let globalSkyCleanup = null;
  let snowPointerCleanup = null;
  let snowPointer = { x: -999, y: -999, vx: 0, vy: 0, down: false };
  const winterGlobalState = { cheer: 0, giftsCaught: 0, soundOn: true, audioCtx: null };

  function ensureFreshUiCache() {
    try {
      const prevVer = localStorage.getItem('alltoolsinone_ui_version');
      if (prevVer !== SITE_UI_VERSION) {
        if ('serviceWorker' in navigator && navigator.serviceWorker.getRegistrations) {
          navigator.serviceWorker.getRegistrations().then(regs => regs.forEach(r => r.unregister())).catch(() => {});
        }
        if ('caches' in window && window.caches.keys) {
          window.caches.keys().then(keys => keys.forEach(k => window.caches.delete(k))).catch(() => {});
        }
        if (!prevVer || prevVer < '3.2') {
          try { localStorage.removeItem('alltoolsinone_seasonal_theme_pref'); } catch (err) {}
        }
        document.querySelectorAll('link[rel="stylesheet"]').forEach(link => {
          const href = link.getAttribute('href') || '';
          if ((href.includes('style.css') || href.includes('tools.css')) && !href.includes(`v=${SITE_UI_VERSION}`)) {
            link.setAttribute('href', href.split('?')[0] + `?v=${SITE_UI_VERSION}`);
          }
        });
        localStorage.setItem('alltoolsinone_ui_version', SITE_UI_VERSION);
      }
    } catch (e) {}

    window.addEventListener('load', () => {
      setTimeout(() => {
        try {
          if (location.protocol === 'file:') return;
          fetch(`/version.json?cb=${Date.now()}`, { cache: 'no-store' })
            .then(r => (r.ok ? r.json() : null))
            .then(data => {
              if (!data || !data.uiVersion || data.uiVersion === SITE_UI_VERSION) return;
              if (sessionStorage.getItem('alltoolsinone_reloaded_v') === data.uiVersion) return;
              sessionStorage.setItem('alltoolsinone_reloaded_v', data.uiVersion);
              const finish = () => window.location.reload();
              if ('caches' in window && window.caches.keys) {
                window.caches.keys().then(ks => Promise.all(ks.map(k => window.caches.delete(k)))).then(finish).catch(finish);
              } else {
                finish();
              }
            })
            .catch(() => {});
        } catch (err) {}
      }, 650);
    }, { once: true });
  }
  ensureFreshUiCache();

  /* ───────── CRISP VECTOR SVG ICON SYSTEM (ZERO EMOJI CLUTTER) ───────── */
  const SVG_PATHS = {
    shoppingBag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    wand: '<path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72Z"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M10 2v2"/><path d="M7 8H3"/><path d="M21 16h-4"/><path d="M11 3H9"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>',
    barcode: '<path d="M3 5v14"/><path d="M8 5v14"/><path d="M12 5v14"/><path d="M17 5v14"/><path d="M21 5v14"/>',
    receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/>',
    fileText: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    minimize: '<polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
    palette: '<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    crop: '<path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/>',
    film: '<rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    calculator: '<rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="14" x2="16" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
    trendingUp: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
    globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    qrCode: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3z"/><path d="M17 17h4v4h-4z"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>',
    gamepad: '<line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="15" y1="13" x2="15.01" y2="13"/><line x1="18" y1="11" x2="18.01" y2="11"/><rect x="2" y="6" width="20" height="12" rx="4"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
    treePine: '<path d="m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z"/><path d="M12 22v-3"/>',
    snowflake: '<line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/>',
    sparkles: '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    refreshCw: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
    keyboard: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 8h.001"/><path d="M10 8h.001"/><path d="M14 8h.001"/><path d="M18 8h.001"/><path d="M8 12h.001"/><path d="M12 12h.001"/><path d="M16 12h.001"/><path d="M7 16h10"/>',
    graduationCap: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    volume2: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    volumeX: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'
  };

  function getUiSvg(name, cls) {
    const p = SVG_PATHS[name] || SVG_PATHS.wrench;
    return `<svg class="ui-icon ${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  }

  function resolveToolIconKey(toolId, cat) {
    const id = String(toolId || '').toLowerCase();
    if (id.includes('wedding') || id.includes('marriage')) return 'sparkles';
    if (id.includes('love-code') || id.includes('girlfriend') || id.includes('romantic')) return 'heart';
    if (id.includes('santa') || id.includes('gift')) return 'gift';
    if (id.includes('christmas-tree')) return 'treePine';
    if (id.includes('wheel') || id.includes('game')) return 'gamepad';
    if (id.includes('profit') || id.includes('roas') || id.includes('research') || id.includes('gst') || id.includes('emi') || id.includes('mortgage') || id.includes('paycheck') || id.includes('tip')) return 'trendingUp';
    if (id.includes('ecommerce-image') || id.includes('studio') || id.includes('screenshot')) return 'camera';
    if (id.includes('metadata') || id.includes('enhancer')) return 'wand';
    if (id.includes('keyword-research')) return 'search';
    if (id.includes('listing-seo') || id.includes('tag') || id.includes('utm')) return 'tag';
    if (id.includes('bg-remover') || id.includes('crop') || id.includes('slicer')) return 'scissors';
    if (id.includes('barcode')) return 'barcode';
    if (id.includes('invoice')) return 'receipt';
    if (id.includes('compress')) return 'minimize';
    if (id.includes('pdf') || id.includes('policy') || id.includes('resume') || id.includes('biodata') || id.includes('letter')) return 'fileText';
    if (id.includes('lock') || id.includes('password') || id.includes('hash') || id.includes('jwt') || id.includes('safety')) return 'lock';
    if (id.includes('qr')) return 'qrCode';
    if (id.includes('color') || id.includes('palette')) return 'palette';
    if (id.includes('video') || id.includes('heic') || id.includes('webcam')) return 'film';
    if (id.includes('voice') || id.includes('audio')) return 'music';
    if (id.includes('tdee') || id.includes('age') || id.includes('sleep') || id.includes('attendance')) return 'calculator';
    if (id.includes('gpa')) return 'graduationCap';
    if (id.includes('typing') || id.includes('krutidev')) return 'keyboard';
    if (id.includes('ssc') || id.includes('upsc') || id.includes('railway') || id.includes('police') || id.includes('exam') || id.includes('passport') || id.includes('photo-signature')) return 'award';
    if (id.includes('whois') || id.includes('domain') || id.includes('time-zone') || id.includes('speed') || id.includes('serp')) return 'globe';
    if (id.includes('code') || id.includes('json') || id.includes('regex') || id.includes('base64') || id.includes('url-html') || id.includes('css-') || id.includes('schema') || id.includes('robots')) return 'code';
    if (id.includes('chat') || id.includes('tweet') || id.includes('whatsapp') || id.includes('instagram')) return 'message';
    if (id.includes('image') || id.includes('aspect')) return 'image';

    switch (cat) {
      case 'ecommerce': return 'shoppingBag';
      case 'gifts': return 'heart';
      case 'games': case 'seasonal': return 'gamepad';
      case 'pdf': return 'fileText';
      case 'image': return 'image';
      case 'video': return 'film';
      case 'calculator': return 'calculator';
      case 'exam': return 'award';
      case 'seo': return 'globe';
      case 'social': return 'share';
      case 'document': return 'fileText';
      case 'global': return 'globe';
      case 'utility': return 'sliders';
      default: return 'wrench';
    }
  }

  function getToolIconSvg(toolId, cat) {
    return getUiSvg(resolveToolIconKey(toolId, cat));
  }

  window.ALLTOOLSINONE_ICON = getUiSvg;
  window.ALLTOOLSINONE_TOOL_SVG = getToolIconSvg;

  /* ───────── DYNAMIC SEASONAL THEME CONFIG ENGINE ───────── */
  // Change ONLY this config (or toggle in header) to switch themes across all 125+ pages!
  const SEASONAL_THEME_CONFIG = {
    mode: 'auto', // 'auto' (uses calendar schedule), 'christmas', 'classic'
    storageThemeKey: 'alltoolsinone_seasonal_theme_pref',
    storageSnowKey: 'alltoolsinone_snow_enabled',
    themes: {
      christmas: {
        id: 'christmas',
        label: 'Christmas',
        icon: '🎄',
        startMD: '12-15',
        endMD: '01-05',
        hasSnow: true,
        hasLights: true,
        hasSantaHero: true
      },
      classic: {
        id: 'classic',
        label: 'Classic',
        icon: '✨',
        hasSnow: false,
        hasLights: false,
        hasSantaHero: false
      }
    }
  };

  function isMonthDayInRange(md, startMD, endMD) {
    if (!startMD || !endMD) return false;
    if (startMD <= endMD) return md >= startMD && md <= endMD;
    return md >= startMD || md <= endMD; // handles Dec->Jan wraparound
  }

  function resolveActiveSeasonalTheme() {
    try {
      const params = new URLSearchParams(window.location.search);
      const qTheme = (params.get('seasonal') || params.get('theme') || '').toLowerCase();
      if (qTheme && SEASONAL_THEME_CONFIG.themes[qTheme]) return qTheme;
      const saved = localStorage.getItem(SEASONAL_THEME_CONFIG.storageThemeKey);
      if (saved && saved !== 'auto' && SEASONAL_THEME_CONFIG.themes[saved]) return saved;
    } catch (e) {}

    if (SEASONAL_THEME_CONFIG.mode !== 'auto' && SEASONAL_THEME_CONFIG.themes[SEASONAL_THEME_CONFIG.mode]) {
      return SEASONAL_THEME_CONFIG.mode;
    }

    const now = new Date();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const todayMD = `${mm}-${dd}`;
    for (const key of Object.keys(SEASONAL_THEME_CONFIG.themes)) {
      const t = SEASONAL_THEME_CONFIG.themes[key];
      if (t.startMD && isMonthDayInRange(todayMD, t.startMD, t.endMD)) {
        return t.id;
      }
    }
    return 'classic';
  }

  /* ───────── THEME (DARK MODE + SEASONAL) — applied before first paint ───────── */
  (function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem('skt-theme'); } catch (e) { /* private mode */ }
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
      document.body.classList.add('dark');
      document.documentElement.classList.add('dark');
    }
    document.documentElement.setAttribute('data-seasonal', resolveActiveSeasonalTheme());
  })();

  /* ───────── TOOL REGISTRY ───────── */
  const TOOLS = [
    {
      id: 'wedding-website-generator',
      name: 'Marriage & Wedding Website Generator (7 Royal Templates)',
      description: 'Build a scroll-triggered Indian or Western wedding invitation website with original watercolor art, Udaipur Lake Curtain Pavilions, Midnight Navy Gold Filigree, Pearl Curtain, Scratch Heart, 3D Temple Doors, Hindi Patrika & Palace Arc templates, custom song, Stay & Gifts cards, Google Maps, WhatsApp RSVP & standalone HTML export',
      category: 'gifts',
      categoryLabel: 'Fun Gifts & Surprises',
      icon: '💍',
      iconBg: 'gifts-tools',
      url: 'tools/wedding-website-generator.html',
      keywords: ['wedding website generator', 'marriage website generator', 'indian wedding invitation website', 'digital shaadi card', 'udaipur lake wedding invite', 'midnight navy gold wedding website', 'hindi wedding patrika website', 'scroll trigger wedding website', 'wax seal wedding invite', 'whatsapp rsvp wedding', 'download wedding html', 'fun gift'],
      badge: 'New'
    },
    {
      id: 'love-code-image-generator',
      name: 'Girlfriend Code Image Generator (62 Languages Love Portrait)',
      description: 'Turn any photo into thousands of glowing "I love you" phrases in 62 languages with camera pull-out reveal, touch spotlight glow, PNG poster, video reel & offline HTML gift',
      category: 'gifts',
      categoryLabel: 'Fun Gifts & Surprises',
      icon: '💝',
      iconBg: 'gifts-tools',
      url: 'tools/love-code-image-generator.html',
      keywords: ['girlfriend code image generator', 'love code portrait', 'i love you 60 languages', 'i love you 62 languages', 'romantic text portrait', 'fun gift', 'gift link generator', 'photo text mosaic', 'valentine gift generator', 'couple gift idea'],
      badge: 'New'
    },
    {
      id: 'santa-gift-dash',
      name: "Santa's Rooftop Gift Dash & Chimney Dropper",
      description: 'Steer Santa sleigh in snowy night skies to catch falling gifts & gold stars or drop presents down village chimneys — playable browser arcade',
      category: 'games',
      categoryLabel: 'Games & Holiday',
      icon: '🎅',
      iconBg: 'social-tools',
      url: 'tools/santa-gift-dash.html',
      keywords: ['santa game', 'christmas game', 'gift catcher', 'chimney dropper', 'reindeer sleigh arcade', 'holiday game', 'snow game'],
      badge: 'Christmas'
    },
    {
      id: 'christmas-tree-arcade',
      name: 'Christmas Tree Decorator, Memory Match & Snowball Pop',
      description: '3 festive games in one: flip holiday memory cards, decorate an animated pine tree with ornaments & export card PNG, and play 30s Snowball Pop',
      category: 'games',
      categoryLabel: 'Games & Holiday',
      icon: '🎄',
      iconBg: 'calc-tools',
      url: 'tools/christmas-tree-arcade.html',
      keywords: ['christmas memory match', 'decorate christmas tree', 'christmas card maker', 'snowball pop', 'holiday arcade game', 'santa game'],
      badge: 'Christmas'
    },
    {
      id: 'ebay-etsy-keyword-research',
      name: 'Etsy & eBay Keyword Research, 20 Title & 13-Tag Studio',
      description: 'Expand live buyer keywords, score Demand vs. Competition, build 20 eBay 75–80 char titles & generate 13 Etsy tags (≤20 chars)',
      category: 'ecommerce',
      categoryLabel: 'E-Commerce Tools',
      icon: '🔎',
      iconBg: 'ecommerce-tools',
      url: 'tools/ebay-etsy-keyword-research.html',
      keywords: ['etsy keyword research', 'ebay keyword research', 'ebay 80 char title generator', 'ebay 75 80 title studio', 'etsy 13 tag generator', 'etsy 140 char title', 'everbee alternative free', 'erank alternative free', 'cassini title optimizer', 'ecommerce keyword tool'],
      badge: 'New'
    },
    {
      id: 'marketplace-profit-calculator',
      name: 'Meesho, Flipkart, Amazon, Etsy & eBay Profit Calculator',
      description: 'Calculate net payout, GST ITC, COD RTO & return loss, breakeven ROAS, and target margin selling price across top marketplaces',
      category: 'ecommerce',
      categoryLabel: 'E-Commerce Tools',
      icon: '🛒',
      iconBg: 'ecommerce-tools',
      url: 'tools/marketplace-profit-calculator.html',
      keywords: ['meesho profit calculator', 'flipkart seller calculator', 'amazon seller fee calculator', 'etsy fee calculator', 'ebay final value fee', 'rto loss calculator', 'gst itc ecommerce', 'ecommerce profit'],
      badge: 'New'
    },
    {
      id: 'ecommerce-image-studio',
      name: 'Amazon, Flipkart, Meesho, Etsy & eBay Product Image Studio',
      description: 'Resize & pad product photos on pure white or studio backdrops (2000x2000, 3:4, 4:3), optimize KB size & export catalog ZIPs',
      category: 'ecommerce',
      categoryLabel: 'E-Commerce Tools',
      icon: '📸',
      iconBg: 'ecommerce-tools',
      url: 'tools/ecommerce-image-studio.html',
      keywords: ['amazon product image resizer', 'flipkart photo size', 'meesho image compressor', 'etsy listing photo', 'ebay white background', 'ecommerce image studio', 'batch catalog zip'],
      badge: 'New'
    },
    {
      id: 'marketplace-listing-seo',
      name: 'Etsy 13-Tag, Amazon 249-Byte SEO & Variant SKU Builder',
      description: 'Validate Etsy 13 tags (20-char rule), deduplicate Amazon backend keywords, lint Flipkart/Meesho titles & export SKU CSVs',
      category: 'ecommerce',
      categoryLabel: 'E-Commerce Tools',
      icon: '🏷️',
      iconBg: 'ecommerce-tools',
      url: 'tools/marketplace-listing-seo.html',
      keywords: ['etsy 13 tag checker', 'amazon 249 byte keywords', 'flipkart title seo', 'meesho listing optimizer', 'ebay 80 char title', 'variant sku generator csv', 'ecommerce seo'],
      badge: 'New'
    },
    {
      id: 'pdf-compressor',
      name: 'PDF Compressor & Target KB Optimizer',
      description: 'Reduce PDF size cleanly to 50KB, 100KB, 200KB, 500KB, or custom targets with grayscale and lossless modes in your browser',
      category: 'pdf',
      categoryLabel: 'PDF Tools',
      icon: '🗜️',
      iconBg: 'pdf-tools',
      url: 'tools/pdf-compressor.html',
      keywords: ['pdf compressor', 'compress pdf to 100kb', 'compress pdf to 200kb', 'compress pdf to 50kb', 'reduce pdf size', 'shrink pdf online'],
      badge: 'New'
    },
    {
      id: 'fake-chat-generator',
      name: 'Fake Chat Generator (WhatsApp, iMessage & IG DM)',
      description: 'Create realistic WhatsApp, iPhone iMessage, Instagram DM, and Discord chat mockups with reactions, light/dark mode & 2x PNG export',
      category: 'social',
      categoryLabel: 'Social Media',
      icon: '💬',
      iconBg: 'social-tools',
      url: 'tools/fake-chat-generator.html',
      keywords: ['fake chat generator', 'whatsapp chat generator', 'imessage generator', 'fake instagram dm', 'discord message mockup', 'chat screenshot'],
      badge: 'New'
    },
    {
      id: 'code-to-image-converter',
      name: 'Code to Image Converter (Ray.so Style)',
      description: 'Turn source code snippets into syntax-highlighted graphics with macOS window chrome, gradient backdrops, and 2x PNG or vector SVG export',
      category: 'social',
      categoryLabel: 'Social Media',
      icon: '💻',
      iconBg: 'social-tools',
      url: 'tools/code-to-image-converter.html',
      keywords: ['code to image', 'code screenshot', 'ray so alternative', 'carbon code', 'syntax image', 'share code snippet'],
      badge: 'New'
    },
    {
      id: 'screenshot-editor',
      name: 'Screenshot Beautifier & Mockup Studio',
      description: 'Upload or Ctrl+V paste screenshots to add macOS/Browser frames, luxury gradients, soft shadows, arrows, and privacy blur redaction',
      category: 'image',
      categoryLabel: 'Image Tools',
      icon: '🖼️',
      iconBg: 'image-tools',
      url: 'tools/screenshot-editor.html',
      keywords: ['screenshot beautifier', 'screenshot editor', 'shots so alternative', 'macos mockup', 'privacy blur screenshot', 'annotate screenshot'],
      badge: 'New'
    },
    {
      id: 'color-palette-extractor',
      name: 'Image Color Picker & Palette Extractor',
      description: 'Extract dominant color themes via K-Means clustering, inspect exact pixels with zoom loupe eyedropper, WCAG contrast & CSS vars export',
      category: 'image',
      categoryLabel: 'Image Tools',
      icon: '🎨',
      iconBg: 'image-tools',
      url: 'tools/color-palette-extractor.html',
      keywords: ['image color extractor', 'color palette from photo', 'image color picker', 'eyedropper hex', 'wcag contrast', 'tailwind colors'],
      badge: 'New'
    },
    {
      id: 'css-glassmorphism-generator',
      name: 'CSS Glassmorphism Generator',
      description: 'Generate Apple-style frosted glass UI cards with live backdrop-filter blur, opacity, saturation & 1-click CSS or Tailwind export',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '🧊',
      iconBg: 'utility-tools',
      url: 'tools/css-glassmorphism-generator.html',
      keywords: ['css glassmorphism generator', 'frosted glass css', 'backdrop filter blur', 'tailwind glassmorphism', 'glass ui card'],
      badge: 'New'
    },
    {
      id: 'css-shadow-gradient-generator',
      name: 'CSS Box Shadow & Gradient Studio',
      description: 'Build silky multi-layered smooth box shadows and custom linear, radial, or conic CSS gradients with 1080p PNG wallpaper export',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '✨',
      iconBg: 'utility-tools',
      url: 'tools/css-shadow-gradient-generator.html',
      keywords: ['css box shadow generator', 'smooth layered shadows', 'css gradient generator', 'conic gradient', 'gradient wallpaper png'],
      badge: 'New'
    },
    {
      id: 'jwt-decoder',
      name: 'JWT Decoder, Debugger & HMAC Signer',
      description: 'Decode JSON Web Tokens, inspect exp/iat human-readable timestamps, and verify or sign HS256/HS384/HS512 signatures with Web Crypto',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '🔑',
      iconBg: 'utility-tools',
      url: 'tools/jwt-decoder.html',
      keywords: ['jwt decoder', 'jwt debugger', 'json web token verify', 'hs256 signer', 'jwt expiration check'],
      badge: 'New'
    },
    {
      id: 'regex-tester',
      name: 'Live Regex Tester & Match Highlighter',
      description: 'Test JavaScript regular expressions in real time with match highlights, capture groups, find/replace, and Email/PAN/Aadhaar presets',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '🔎',
      iconBg: 'utility-tools',
      url: 'tools/regex-tester.html',
      keywords: ['regex tester', 'regular expression online', 'regex matcher', 'pan card regex', 'aadhaar regex', 'regex replace'],
      badge: 'New'
    },
    {
      id: 'video-watermark-remover',
      name: 'GPU AI Video Watermark Remover',
      description: 'Remove watermarks, logos, TikTok/Reels handles, text & timestamps cleanly using real WebGL2 GPU shaders with Before/After split & original audio',
      category: 'video',
      categoryLabel: 'Video & Audio',
      icon: '🪄',
      iconBg: 'utility-tools',
      url: 'tools/video-watermark-remover.html',
      keywords: ['video watermark remover', 'gpu watermark remover', 'remove logo from video', 'tiktok watermark remover', 'reels watermark remover', 'erase text from video', 'video object eraser', 'webgl2 inpaint'],
      badge: 'New'
    },
    {
      id: 'voice-studio',
      name: 'Voice Studio: Noise Reducer & Vocal Enhancer',
      description: 'Studio noise reduction for 1-hour video & audio: clean fan hum, room echo & hiss, boost vocal clarity, manage deep bass, and export in Mono or Stereo preserving 100% video quality',
      category: 'video',
      categoryLabel: 'Video & Audio',
      icon: '🎙️',
      iconBg: 'utility-tools',
      url: 'tools/voice-studio.html',
      keywords: ['voice studio', 'audio noise reduction', 'remove background noise from video', 'clean voice recording', 'vocal clarity booster', 'bass booster audio', '1 hour video noise reduction', 'clear voice studio', 'mono or stereo audio', 'video audio cleaner'],
      badge: 'New'
    },
    {
      id: 'heic-hevc-converter',
      name: 'iPhone HEIC & HEVC to Android Converter',
      description: 'Convert Apple HEIC photos to universal JPG/PNG and iPhone HEVC/MOV videos to standard MP4 for all Android phones',
      category: 'video',
      categoryLabel: 'iPhone & Media',
      icon: '📱',
      iconBg: 'utility-tools',
      url: 'tools/heic-hevc-converter.html',
      keywords: ['heic to jpg', 'hevc to mp4', 'iphone to android', 'apple heic converter', 'iphone video not playing on android', 'mov to mp4', 'convert heic to jpg', 'apple photos to android'],
      badge: 'New'
    },
    {
      id: 'video-to-audio-converter',
      name: 'Any Video to Audio Converter',
      description: 'Extract studio MP3, WAV, AAC & M4A from any video — unlimited duration, custom bitrates, volume booster & audio trimmer',
      category: 'video',
      categoryLabel: 'Video & Audio',
      icon: '🎵',
      iconBg: 'utility-tools',
      url: 'tools/video-to-audio-converter.html',
      keywords: ['video to audio', 'extract mp3 from video', 'mp4 to mp3', 'video to wav', 'convert video to audio', 'video audio extractor', 'video to m4a', 'extract sound from video'],
      badge: 'New'
    },
    {
      id: 'audio-remixer',
      name: 'Video Audio Remixer & Voiceover Studio',
      description: 'Mute or attenuate original vocals, add custom voiceovers, sync video speed cleanly, and export merged MP4 or MP3 in your browser',
      category: 'video',
      categoryLabel: 'Video & Audio',
      icon: '🎚️',
      iconBg: 'utility-tools',
      url: 'tools/audio-remixer.html',
      keywords: ['video audio remixer', 'vocal remover', 'add voiceover to video', 'mute video audio', 'pitch shifter', 'speed modifier', 'dubbing studio'],
      badge: 'Hot'
    },
    {
      id: 'image-enhancer',
      name: 'Ultra AI Image Enhancer & 4K Super-Resolution',
      description: 'Deep multi-stage photo enhancer: Edge-directed super-resolution (up to 8x), CLAHE local HDR tone mapping, bilateral de-noising, and micro-texture recovery',
      category: 'image',
      categoryLabel: 'Image Tools',
      icon: '💎',
      iconBg: 'image-tools',
      url: 'tools/image-enhancer.html',
      keywords: ['image enhancer', 'ai photo enhancer', 'unblur image', 'super resolution', 'upscale image', 'clahe photo enhancer', 'hd photo converter', 'old photo restore', 'sharpen image', 'photo quality enhancer', '4k upscaler'],
      badge: 'New'
    },
    {
      id: 'ai-video-remover',
      name: 'Video Metadata & Film Grain Studio',
      description: 'Inspect MP4/MOV container metadata, clean sensitive GPS/C2PA headers, embed camera profile labels, and blend optical CMOS grain & room tone',
      category: 'video',
      categoryLabel: 'Video & Media Tools',
      icon: '🎬',
      iconBg: 'media-tools',
      url: 'tools/ai-video-remover.html',
      keywords: ['video metadata editor', 'c2pa inspector', 'clean video metadata', 'cmos film grain', 'sony camera profile', 'iphone quicktime metadata'],
      badge: 'New'
    },
    {
      id: 'image-metadata-editor',
      name: 'Etsy Image Metadata & Optical Color Studio',
      description: 'Clean EXIF & GPS tags, convert wide-gamut product shots to Etsy-safe sRGB, stamp shop copyright EXIF, and blend optical film texture privately',
      category: 'ecommerce',
      categoryLabel: 'E-Commerce & Etsy Tools',
      icon: '🪄',
      iconBg: 'ecommerce-tools',
      url: 'tools/image-metadata-editor.html',
      keywords: ['etsy image metadata', 'etsy ai image', 'etsy photo exif cleaner', 'etsy srgb converter', 'image metadata', 'exif editor', 'delete exif', 'photo metadata', 'gps remover', 'camera exif', 'etsy jewelry mockup'],
      badge: 'Etsy Studio'
    },
    {
      id: 'image-extractor',
      name: 'Webpage Image Extractor',
      description: 'Extract and download all photos, SVGs, and background images from any website URL or HTML in bulk or ZIP',
      category: 'image',
      categoryLabel: 'Image Tools',
      icon: '📥',
      iconBg: 'image-tools',
      url: 'tools/image-extractor.html',
      keywords: ['image extractor', 'extract images', 'website image downloader', 'scrape images', 'bulk image download', 'zip images', 'save images from link', 'svg extractor', 'photo scraper'],
      badge: 'New'
    },
    {
      id: 'image-to-text',
      name: 'Image to Text (OCR)',
      description: 'Extract editable text from multiple images in English & Hindi with high accuracy',
      category: 'image',
      categoryLabel: 'Image Tools',
      icon: '🔤',
      iconBg: 'image-tools',
      url: 'tools/image-to-text.html',
      keywords: ['ocr', 'image to text', 'extract text', 'photo to text', 'hindi ocr', 'english ocr', 'scan to text', 'picture to text', 'text scanner', 'batch ocr'],
      badge: 'New'
    },
    {
      id: 'image-resizer',
      name: 'Image Resizer',
      description: 'Resize images by pixel, percentage or preset sizes for government forms',
      category: 'image',
      categoryLabel: 'Image Tools',
      icon: '🖼️',
      iconBg: 'image-tools',
      url: 'tools/image-resizer.html',
      keywords: ['resize', 'image', 'photo', 'pixel', 'dimension', 'size', 'crop', 'scale', 'kb', 'passport', 'form'],
      badge: 'Popular'
    },
    {
      id: 'image-converter',
      name: 'Image Format Converter',
      description: 'Convert images between JPG, PNG, WebP, BMP and more formats',
      category: 'image',
      categoryLabel: 'Image Tools',
      icon: '🔄',
      iconBg: 'image-tools',
      url: 'tools/image-converter.html',
      keywords: ['convert', 'format', 'jpg', 'jpeg', 'png', 'webp', 'bmp', 'gif', 'image']
    },
    {
      id: 'passport-photo',
      name: 'Passport Size Photo Maker',
      description: 'Create passport size photos with A4 print layout — 5 or 10 photos per sheet',
      category: 'image',
      categoryLabel: 'Image Tools',
      icon: '📷',
      iconBg: 'image-tools',
      url: 'tools/passport-photo.html',
      keywords: ['passport', 'photo', 'size', 'stamp', 'a4', 'print', 'sheet', 'id'],
      badge: 'Popular'
    },
    {
      id: 'bg-remover',
      name: 'Background Remover',
      description: 'Remove image background instantly and replace with custom colors',
      category: 'image',
      categoryLabel: 'Image Tools',
      icon: '✂️',
      iconBg: 'image-tools',
      url: 'tools/bg-remover.html',
      keywords: ['background', 'remove', 'transparent', 'cutout', 'erase', 'bg']
    },
    {
      id: 'photo-signature',
      name: 'Photo & Signature Joiner',
      description: 'Join photo and signature side by side for government application forms',
      category: 'image',
      categoryLabel: 'Image Tools',
      icon: '✍️',
      iconBg: 'image-tools',
      url: 'tools/photo-signature.html',
      keywords: ['photo', 'signature', 'join', 'combine', 'sarkari', 'form', 'government'],
      badge: 'Popular'
    },
    {
      id: 'name-date-photo',
      name: 'Name & Date on Photo',
      description: 'Add name, date or custom text below your passport photo',
      category: 'image',
      categoryLabel: 'Image Tools',
      icon: '🏷️',
      iconBg: 'image-tools',
      url: 'tools/name-date-photo.html',
      keywords: ['name', 'date', 'photo', 'text', 'watermark', 'label', 'stamp']
    },
    {
      id: 'bg-color-changer',
      name: 'Photo Background Color',
      description: 'Change photo background color to white, blue, red or any custom color',
      category: 'image',
      categoryLabel: 'Image Tools',
      icon: '🎨',
      iconBg: 'image-tools',
      url: 'tools/bg-color-changer.html',
      keywords: ['background', 'color', 'change', 'white', 'blue', 'red', 'photo']
    },
    {
      id: 'image-to-pdf',
      name: 'Image to PDF Converter',
      description: 'Convert images to PDF with headers, footers, watermark and page numbering',
      category: 'pdf',
      categoryLabel: 'PDF Tools',
      icon: '📄',
      iconBg: 'pdf-tools',
      url: 'tools/image-to-pdf.html',
      keywords: ['image', 'pdf', 'convert', 'document', 'merge', 'combine', 'page'],
      badge: 'Popular'
    },
    {
      id: 'pdf-to-image',
      name: 'PDF to Image Converter',
      description: 'Convert PDF pages into high-resolution JPG, PNG, or WebP images and download as a neat ZIP archive with custom folder organization',
      category: 'pdf',
      categoryLabel: 'PDF Tools',
      icon: '🖼️',
      iconBg: 'pdf-tools',
      url: 'tools/pdf-to-image.html',
      keywords: ['pdf to image', 'pdf to jpg', 'pdf to png', 'pdf to webp', 'convert pdf to photos', 'extract pdf pages as images', 'pdf image extractor', 'pdf to zip', 'pdf to images zip'],
      badge: 'New'
    },
    {
      id: 'pdf-editor',
      name: 'Advanced PDF Editor',
      description: 'Edit PDF in browser — add text, images & signatures, watermark, merge, rotate and reorder pages',
      category: 'pdf',
      categoryLabel: 'PDF Tools',
      icon: '📝',
      iconBg: 'pdf-tools',
      url: 'tools/pdf-editor.html',
      keywords: ['pdf editor', 'edit pdf', 'pdf', 'signature', 'sign pdf', 'watermark pdf', 'merge pdf', 'rotate pdf', 'delete pdf pages', 'reorder pdf', 'annotate pdf', 'pdf page numbers'],
      badge: 'New'
    },
    {
      id: 'video-subtitle-maker',
      name: 'AI Video Subtitle Maker',
      description: 'Auto-generate timed subtitles from video with on-device AI — Hindi, English & Hinglish, timeline editor, SRT/VTT export',
      category: 'video',
      categoryLabel: 'Video & Subtitles',
      icon: '🎬',
      iconBg: 'utility-tools',
      url: 'tools/video-subtitle-maker.html',
      keywords: ['video to subtitle', 'subtitle', 'subtitles', 'srt', 'vtt', 'whisper', 'ai subtitle', 'hindi subtitle', 'hinglish subtitle', 'english subtitle', 'caption', 'captions', 'subtitle editor', 'timeline', 'transcription', 'video caption maker'],
      badge: 'New'
    },
    {
      id: 'age-calculator',
      name: 'Age Calculator',
      description: 'Calculate exact age in years, months and days for government exam eligibility',
      category: 'calculator',
      categoryLabel: 'Calculators',
      icon: '📅',
      iconBg: 'calc-tools',
      url: 'tools/age-calculator.html',
      keywords: ['age', 'calculator', 'date', 'birth', 'exam', 'eligibility', 'years', 'months']
    },
    {
      id: 'typing-test',
      name: 'Typing Speed Test',
      description: 'Practice Hindi & English typing for SSC, CHSL and government typing exams',
      category: 'exam',
      categoryLabel: 'Exam Tools',
      icon: '⌨️',
      iconBg: 'exam-tools',
      url: 'tools/typing-test.html',
      keywords: ['typing', 'test', 'speed', 'wpm', 'hindi', 'english', 'ssc', 'chsl', 'practice'],
      badge: 'Popular'
    },
    {
      id: 'resume-maker',
      name: 'Resume / CV Maker',
      description: 'Create professional resumes with beautiful templates — download as PDF',
      category: 'document',
      categoryLabel: 'Document Tools',
      icon: '📝',
      iconBg: 'doc-tools',
      url: 'tools/resume-maker.html',
      keywords: ['resume', 'cv', 'maker', 'builder', 'template', 'job', 'professional', 'career']
    },
    {
      id: 'biodata-maker',
      name: 'Shadi / Marriage Biodata',
      description: 'Create beautiful marriage biodata with customizable templates in Hindi & English',
      category: 'document',
      categoryLabel: 'Document Tools',
      icon: '💍',
      iconBg: 'doc-tools',
      url: 'tools/biodata-maker.html',
      keywords: ['biodata', 'marriage', 'shadi', 'wedding', 'bio', 'data', 'template', 'hindi']
    },
    {
      id: 'letter-writer',
      name: 'Application & Letter Writer',
      description: 'Write formal letters and applications in Hindi, English or Hinglish with AI assistance',
      category: 'document',
      categoryLabel: 'Document Tools',
      icon: '✉️',
      iconBg: 'doc-tools',
      url: 'tools/letter-writer.html',
      keywords: ['letter', 'application', 'formal', 'write', 'hindi', 'english', 'official', 'ai']
    },
    {
      id: 'password-generator',
      name: 'Password Generator',
      description: 'Generate strong, secure passwords for your online accounts',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '🔐',
      iconBg: 'utility-tools',
      url: 'tools/password-generator.html',
      keywords: ['password', 'generator', 'secure', 'strong', 'random', 'safety']
    },
    {
      id: 'exam-studio',
      name: 'All-in-One Exam Studio',
      description: 'Unified studio to resize photo, crop signature, add name & date, and generate compliant files in 1 click',
      category: 'exam',
      categoryLabel: 'Exam Tools',
      icon: '⚡',
      iconBg: 'exam-tools',
      url: 'tools/exam-studio.html',
      keywords: ['exam', 'studio', 'ssc', 'upsc', 'ibps', 'rrb', 'police', 'signature', 'photo', 'all in one'],
      badge: 'Featured'
    },
    {
      id: 'ssc-photo-resizer',
      name: 'SSC Photo & Signature Resizer (20KB - 50KB)',
      description: 'Official 3.5×4.5 cm photo (20-50KB) and signature (10-20KB) with Name & DOP stamp for SSC CGL, CHSL, MTS, GD',
      category: 'exam',
      categoryLabel: 'Exam Tools',
      icon: '🎯',
      iconBg: 'exam-tools',
      url: 'tools/ssc-photo-resizer.html',
      keywords: ['ssc photo resizer', 'ssc photo 20 to 50 kb', 'ssc signature resizer', 'ssc cgl photo', 'ssc chsl', 'ssc gd', 'name date on photo'],
      badge: 'Trending'
    },
    {
      id: 'upsc-photo-resizer',
      name: 'UPSC OTR Photo & Signature Resizer (20KB - 300KB)',
      description: 'Square 350×350 px photo and signature for UPSC Civil Services (IAS/IPS), NDA, CDS with white background & DOP',
      category: 'exam',
      categoryLabel: 'Exam Tools',
      icon: '🏛️',
      iconBg: 'exam-tools',
      url: 'tools/upsc-photo-resizer.html',
      keywords: ['upsc photo resizer', 'upsc otr photo size', 'upsc signature resizer', 'upsc cse', 'ias photo resize', 'nda photo', 'cds photo'],
      badge: 'Hot'
    },
    {
      id: 'railway-photo-resizer',
      name: 'Railway RRB Photo & Signature Resizer (30KB - 70KB)',
      description: 'Official 35×45 mm photo (30-70KB) and signature for RRB NTPC, ALP, Technician, and Group D applications',
      category: 'exam',
      categoryLabel: 'Exam Tools',
      icon: '🚆',
      iconBg: 'exam-tools',
      url: 'tools/railway-photo-resizer.html',
      keywords: ['rrb photo resizer', 'railway photo size 30 to 70 kb', 'rrb ntpc photo', 'rrb alp photo signature', 'railway group d'],
      badge: 'New'
    },
    {
      id: 'up-police-photo-resizer',
      name: 'UP Police Photo & Signature Resizer (20KB - 50KB)',
      description: 'Official 35×45 mm photo (20-50KB) and signature (5-20KB) for UPPRPB Constable, SI, and PAC recruitment forms',
      category: 'exam',
      categoryLabel: 'Exam Tools',
      icon: '👮',
      iconBg: 'exam-tools',
      url: 'tools/up-police-photo-resizer.html',
      keywords: ['up police photo resizer', 'up police signature size 5 to 20 kb', 'upprpb constable photo', 'up police si photo'],
      badge: 'New'
    },
    {
      id: 'cyber-cafe',
      name: 'Cyber Cafe & Jan Seva Kendra Toolkit',
      description: 'All-in-one unified dashboard for Cyber Cafes and CSC VLEs with instant tools and exam dimension cheat sheet',
      category: 'exam',
      categoryLabel: 'Exam Tools',
      icon: '💻',
      iconBg: 'exam-tools',
      url: 'cyber-cafe.html',
      keywords: ['cyber cafe tools', 'jan seva kendra', 'csc vle tools', 'sarkari exam cheat sheet', 'exam photo size chart'],
      badge: 'Popular'
    },
    {
      id: 'attendance-calculator',
      name: 'College Attendance Planner',
      description: 'Calculate 75% college attendance eligibility and convert CGPA to percentage',
      category: 'calculator',
      categoryLabel: 'Calculators',
      icon: '🎓',
      iconBg: 'calc-tools',
      url: 'tools/attendance-calculator.html',
      keywords: ['attendance', '75 percent', 'college', 'bunk', 'cgpa', 'percentage', 'university', 'classes'],
      badge: 'Student'
    },
    {
      id: 'qr-generator',
      name: 'All-in-One QR Code Studio & Scanner',
      description: 'Generate UPI with GPay/PhonePe logo, vCard visiting card, Wi-Fi, WhatsApp, Google reviews, and scan QR codes from camera/image',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '📱',
      iconBg: 'utility-tools',
      url: 'tools/qr-generator.html',
      keywords: ['qr', 'upi', 'phonepe', 'gpay', 'paytm', 'bhim', 'logo', 'vcard', 'visiting card', 'scanner', 'camera', 'scan', 'wifi', 'whatsapp', 'google review', 'maps', 'bulk qr', 'standee', 'payment'],
      badge: 'Featured'
    },
    {
      id: 'upi-qr-generator',
      name: 'UPI QR Code Generator with Logo',
      description: 'Generate Bharat UPI payment QR with GPay, PhonePe, Paytm logo & printable counter standees',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '💳',
      iconBg: 'utility-tools',
      url: 'tools/upi-qr-generator.html',
      keywords: ['upi', 'qr', 'payment', 'phonepe', 'gpay', 'paytm', 'bhim', 'logo', 'standee', 'scan to pay', 'bharat upi', 'merchant'],
      badge: 'Popular'
    },
    {
      id: 'vcard-qr-generator',
      name: 'vCard Digital Visiting Card QR',
      description: 'Generate digital business card QR codes — scan with iPhone/Android camera to save contact in 1 tap',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '📇',
      iconBg: 'doc-tools',
      url: 'tools/vcard-qr-generator.html',
      keywords: ['vcard', 'visiting card', 'digital business card', 'contact qr', 'phonebook', 'address book', 'mecard'],
      badge: 'New'
    },
    {
      id: 'qr-scanner',
      name: 'Online QR Code Scanner',
      description: 'Scan QR codes online using your laptop/phone webcam or upload gallery screenshots & images',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '📷',
      iconBg: 'image-tools',
      url: 'tools/qr-scanner.html',
      keywords: ['qr scanner', 'scan qr', 'webcam qr', 'screenshot qr', 'decode qr', 'read qr online', 'barcode scanner', 'camera'],
      badge: 'Popular'
    },
    {
      id: 'wifi-qr-generator',
      name: 'Wi-Fi Access QR Code Generator',
      description: 'Let guests and customers scan to connect directly to your Wi-Fi without typing passwords',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '📶',
      iconBg: 'utility-tools',
      url: 'tools/wifi-qr-generator.html',
      keywords: ['wifi', 'wifi qr', 'wifi password', 'connect to wifi', 'guest network', 'table standee', 'router', 'wpa2'],
      badge: 'New'
    },
    {
      id: 'whatsapp-qr-generator',
      name: 'WhatsApp Direct Chat QR Generator',
      description: 'Create scan-to-chat WhatsApp QR codes with pre-filled greeting messages without saving phone numbers',
      category: 'seo',
      categoryLabel: 'SEO & Marketing',
      icon: '💬',
      iconBg: 'utility-tools',
      url: 'tools/whatsapp-qr-generator.html',
      keywords: ['whatsapp', 'whatsapp qr', 'wa me', 'chat qr', 'prefilled message', 'customer support', 'marketing', 'direct chat'],
      badge: 'Popular'
    },
    {
      id: 'google-review-qr-generator',
      name: 'Google Review 5-Star QR Generator',
      description: 'Boost Google Maps local ranking — direct 5-star review QR standee for shop counters & receipts',
      category: 'seo',
      categoryLabel: 'SEO & Marketing',
      icon: '⭐',
      iconBg: 'calc-tools',
      url: 'tools/google-review-qr-generator.html',
      keywords: ['google review', 'review qr', '5 star review', 'google maps review', 'local seo', 'standee', 'feedback', 'ratings'],
      badge: 'Featured'
    },
    {
      id: 'google-maps-qr-generator',
      name: 'Google Maps Location QR Generator',
      description: 'Create turn-by-turn navigation QR codes for store addresses, banners, and wedding invitation cards',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '📍',
      iconBg: 'image-tools',
      url: 'tools/google-maps-qr-generator.html',
      keywords: ['google maps', 'maps qr', 'location qr', 'navigation', 'wedding card qr', 'store directions', 'gps', 'driving'],
      badge: 'New'
    },
    {
      id: 'gst-calculator',
      name: 'Indian GST Calculator',
      description: 'Calculate GST inclusive, exclusive, CGST, SGST, IGST tax breakdown and retailer profit margins',
      category: 'calculator',
      categoryLabel: 'Calculators',
      icon: '📊',
      iconBg: 'calc-tools',
      url: 'tools/gst-calculator.html',
      keywords: ['gst', 'cgst', 'sgst', 'igst', 'tax', 'invoice', 'margin', 'profit', 'calculator'],
      badge: 'New'
    },
    {
      id: 'invoice-maker',
      name: 'Cyber Cafe Invoice Maker',
      description: 'Generate instant cash memos, customer receipts and GST bills with quick cyber cafe presets',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '🧾',
      iconBg: 'utility-tools',
      url: 'tools/invoice-maker.html',
      keywords: ['invoice', 'bill', 'receipt', 'cash memo', 'cyber cafe', 'csc', 'print', 'pdf'],
      badge: 'Popular'
    },
    {
      id: 'word-counter',
      name: 'Word & Character Counter',
      description: 'Count words, characters, check SSC/UPSC essay limits, change cases and clean spaces',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '✍️',
      iconBg: 'utility-tools',
      url: 'tools/word-counter.html',
      keywords: ['word', 'character', 'counter', 'text', 'format', 'case', 'uppercase', 'lowercase', 'essay', 'limit']
    },
    {
      id: 'ai-plagiarism-checker',
      name: 'AI & Plagiarism Detector',
      description: 'Check essays & text for ChatGPT, Claude AI probability, similarity %, word counts & highlighted sentences',
      category: 'document',
      categoryLabel: 'Document Tools',
      icon: '🤖',
      iconBg: 'doc-tools',
      url: 'tools/ai-plagiarism-checker.html',
      keywords: ['ai', 'detector', 'plagiarism', 'chatgpt', 'claude', 'gemini', 'percentage', 'words', 'essay', 'check', 'similarity'],
      badge: 'Popular'
    },
    {
      id: 'barcode-generator',
      name: 'Online Barcode Generator',
      description: 'Generate Code 128, EAN-13, UPC barcodes with instant SVG/PNG download and printable A4 sticker sheets',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '🏷️',
      iconBg: 'utility-tools',
      url: 'tools/barcode-generator.html',
      keywords: ['barcode', 'generator', 'code 128', 'ean 13', 'upc', 'code 39', 'label', 'sticker', 'inventory', 'retail', 'product', 'sheet'],
      badge: 'New'
    },
    {
      id: 'whois-lookup',
      name: 'Domain WHOIS & DNS Checker',
      description: 'Check live DNS records (A, MX, TXT, NS, CNAME), domain age, hosting provider and SPF/DMARC email security',
      category: 'seo',
      categoryLabel: 'SEO & Marketing',
      icon: '🌐',
      iconBg: 'image-tools',
      url: 'tools/whois-lookup.html',
      keywords: ['whois', 'domain', 'dns', 'mx', 'txt', 'ns', 'a record', 'ssl', 'spf', 'dmarc', 'domain age', 'registrar', 'host', 'seo'],
      badge: 'New'
    },
    {
      id: 'url-safety-checker',
      name: 'URL Safety Checker & Scam Link Detector',
      description: 'Scan links for phishing, WhatsApp/SMS scams, fake bank KYC fraud, malware downloads & Cloudflare threat blocklists',
      category: 'seo',
      categoryLabel: 'Security & Utility',
      icon: '🛡️',
      iconBg: 'utility-tools',
      url: 'tools/url-safety-checker.html',
      keywords: ['url safety checker', 'safe link checker', 'scam link detector', 'phishing checker', 'is link safe', 'malicious url', 'fraud link detector', 'whatsapp scam link', 'virus link checker'],
      badge: 'New'
    },
    {
      id: 'product-research',
      name: 'E-Commerce Product Research & ROAS Calculator',
      description: 'Explore curated product niches by country & category, jump to public Ad Library research, and calculate breakeven ROAS profit margins',
      category: 'ecommerce',
      categoryLabel: 'E-Commerce Tools',
      icon: '🛍️',
      iconBg: 'ecommerce-tools',
      url: 'tools/product-research.html',
      keywords: ['product research', 'ecommerce product finder', 'roas calculator', 'breakeven roas', 'profit margin calculator', 'niche benchmarks'],
      badge: 'Popular'
    },
    {
      id: 'website-analyzer',
      name: 'All-in-One Website Analyzer & Auditor',
      description: '360° verified audit: active Meta & Facebook ads, social profiles, Google Maps, contact details, tech stack & DNS',
      category: 'seo',
      categoryLabel: 'SEO & Marketing',
      icon: '🔬',
      iconBg: 'calc-tools',
      url: 'tools/website-analyzer.html',
      keywords: ['website analyzer', 'site audit', 'meta ads', 'facebook ads library', 'instagram finder', 'google maps', 'tech stack', 'competitor analysis', 'email finder', 'phone finder'],
      badge: 'New'
    },
    {
      id: 'tech-detector',
      name: 'Website Tech Stack & Shopify Detector',
      description: 'Discover CMS, Shopify apps & themes, React, Next.js, hosting, CDN, and 200+ technologies',
      category: 'seo',
      categoryLabel: 'SEO & Marketing',
      icon: '🔎',
      iconBg: 'calc-tools',
      url: 'tools/tech-detector.html',
      keywords: ['wappalyzer', 'tech stack', 'shopify detector', 'what cms', 'builtwith', 'ecommerce detector', 'technology lookup', 'shopify apps', 'wordpress detector', 'website technologies'],
      badge: 'New'
    },
    {
      id: 'da-pa-checker',
      name: 'Domain Authority (DA) & PA Checker',
      description: 'Analyze website ranking potential — calculate estimated DA (1-100), Page Authority (PA), Spam Score, and 10-point SEO audit',
      category: 'seo',
      categoryLabel: 'SEO & Marketing',
      icon: '📊',
      iconBg: 'calc-tools',
      url: 'tools/da-pa-checker.html',
      keywords: ['da', 'pa', 'domain authority', 'page authority', 'moz', 'spam score', 'seo audit', 'rank', 'website score', 'digital marketing'],
      badge: 'Popular'
    },
    {
      id: 'meta-tag-generator',
      name: 'Meta Tag & Open Graph Generator',
      description: 'Build Google SEO meta tags and social share cards (WhatsApp, Facebook, Twitter) with live interactive previews',
      category: 'seo',
      categoryLabel: 'SEO & Marketing',
      icon: '🏷️',
      iconBg: 'utility-tools',
      url: 'tools/meta-tag-generator.html',
      keywords: ['meta tag', 'open graph', 'og', 'twitter card', 'meta title', 'meta description', 'facebook preview', 'whatsapp preview', 'seo'],
      badge: 'Featured'
    },
    {
      id: 'keyword-density',
      name: 'Keyword Density & Content Optimizer',
      description: 'Analyze articles for 1-word, 2-word, 3-word phrase frequency, keyword density %, Flesch readability, and stuffing warnings',
      category: 'seo',
      categoryLabel: 'SEO & Marketing',
      icon: '📈',
      iconBg: 'doc-tools',
      url: 'tools/keyword-density.html',
      keywords: ['keyword density', 'content optimizer', 'keyword frequency', 'stuffing', 'ngram', 'flesch', 'reading time', 'article', 'blog', 'seo']
    },
    {
      id: 'robots-sitemap-generator',
      name: 'Robots.txt & XML Sitemap Generator',
      description: 'Build search engine crawl directives with live URL testing, CMS presets (WordPress, Shopify), and W3C XML sitemaps',
      category: 'seo',
      categoryLabel: 'SEO & Marketing',
      icon: '🤖',
      iconBg: 'exam-tools',
      url: 'tools/robots-sitemap-generator.html',
      keywords: ['robots txt', 'sitemap', 'xml sitemap', 'googlebot', 'crawler', 'crawl delay', 'disallow', 'allow', 'seo tools', 'url tester']
    },
    {
      id: 'schema-generator',
      name: 'Google Schema Markup (JSON-LD)',
      description: 'Generate rich snippet structured data for FAQ accordions, Local Business, Article, Product reviews, and Organization',
      category: 'seo',
      categoryLabel: 'SEO & Marketing',
      icon: '⚡',
      iconBg: 'utility-tools',
      url: 'tools/schema-generator.html',
      keywords: ['schema', 'json ld', 'faq schema', 'rich snippets', 'local business schema', 'product schema', 'article schema', 'google rich results', 'seo'],
      badge: 'New'
    },
    {
      id: 'utm-builder',
      name: 'UTM Campaign URL Builder & QR',
      description: 'Create Google Analytics tracking links with 1-click pills, multi-channel bulk links (WhatsApp, Meta, Google), and printable QR',
      category: 'seo',
      categoryLabel: 'SEO & Marketing',
      icon: '🔗',
      iconBg: 'image-tools',
      url: 'tools/utm-builder.html',
      keywords: ['utm', 'campaign', 'url builder', 'google analytics', 'ga4', 'tracking link', 'whatsapp marketing', 'qr code link', 'digital marketing']
    },
    {
      id: 'serp-simulator',
      name: 'Google SERP Snippet Simulator',
      description: 'Simulate desktop and mobile search snippets with real Arial 20px pixel width calculation, rich stars, and query bolding',
      category: 'seo',
      categoryLabel: 'SEO & Marketing',
      icon: '🔍',
      iconBg: 'calc-tools',
      url: 'tools/serp-simulator.html',
      keywords: ['serp simulator', 'google preview', 'pixel width', 'title pixel', 'meta description', 'ctr optimizer', 'rich snippet preview', 'seo']
    },
    {
      id: 'domain-checker',
      name: 'Domain Availability Checker',
      description: 'Check live domain availability in real time across .com, .in, .co.in, .org with instant pricing & bulk search',
      category: 'seo',
      categoryLabel: 'SEO & Marketing',
      icon: '🌐',
      iconBg: 'image-tools',
      url: 'tools/domain-checker.html',
      keywords: ['domain', 'domain availability', 'domain checker', 'check domain', 'is domain available', 'buy domain', 'godaddy', 'in domain', 'com domain', 'bulk domain', 'whois', 'seo'],
      badge: 'Popular'
    },
    {
      id: 'internet-speed-test',
      name: 'Internet Speed Test & Net Performance',
      description: 'Test live broadband, 5G & Wi-Fi internet speeds, download & upload throughput, latency ping, and jitter with speedometer gauge',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '⚡',
      iconBg: 'utility-tools',
      url: 'tools/internet-speed-test.html',
      keywords: ['internet speed test', 'net speed checker', 'speedtest', 'wifi speed', 'broadband test', '5g speed', 'ping', 'jitter', 'download speed', 'upload speed', 'mbps', 'speed'],
      badge: 'New'
    },
    {
      id: 'quick-notes',
      name: 'Quick Notes & Local Task Keeper',
      description: 'Fast offline notepad with complete local CRUD operations, interactive checklist tasks, tags, auto-save, and JSON backup',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '📝',
      iconBg: 'utility-tools',
      url: 'tools/quick-notes.html',
      keywords: ['quick notes', 'notes', 'notepad', 'local notes', 'crud notes', 'todo', 'checklist', 'task keeper', 'offline notepad', 'memo', 'cyber cafe records'],
      badge: 'New'
    },
    {
      id: 'emi-calculator',
      name: 'Loan & EMI Calculator (Home, Car, Personal)',
      description: 'Calculate monthly loan EMI, total interest payable, visual principal-interest donut chart, and complete yearly amortization schedule',
      category: 'calculator',
      categoryLabel: 'Calculators',
      icon: '💰',
      iconBg: 'calc-tools',
      url: 'tools/emi-calculator.html',
      keywords: ['emi calculator', 'loan emi', 'home loan emi', 'car loan', 'personal loan', 'interest calculator', 'amortization table', 'bank emi', 'sbi emi', 'loan schedule', 'emi'],
      badge: 'New'
    },
    {
      id: 'unit-converter',
      name: 'Land Area & Smart Unit Converter',
      description: 'Convert Indian land units (Bigha, Gaj, Biswa, Katha, Acre, Sq.Ft) along with Length, Weight (Tola), and Digital Data (MB/GB)',
      category: 'calculator',
      categoryLabel: 'Calculators',
      icon: '📐',
      iconBg: 'calc-tools',
      url: 'tools/unit-converter.html',
      keywords: ['unit converter', 'land converter', 'bigha to sq ft', 'bigha to gaj', 'biswa', 'katha', 'acre', 'tola to gram', 'digital storage', 'length converter', 'bhulekh'],
      badge: 'New'
    }
,
    {
      id: 'krutidev-converter',
      name: 'Unicode to Kruti Dev 010 Converter',
      description: 'Accurately convert Hindi text between modern Unicode (Mangal) and Kruti Dev 010 for typing exams and court jobs',
      category: 'document',
      categoryLabel: 'Document Tools',
      icon: '🇮🇳',
      iconBg: 'doc-tools',
      url: 'tools/krutidev-converter.html',
      keywords: ['unicode to krutidev', 'krutidev to unicode', 'mangal to kruti dev', 'hindi font converter', 'krutidev 010', 'hindi typing converter', 'remington font'],
      badge: 'New'
    },
    {
      id: 'text-to-handwriting',
      name: 'Text to Handwriting Converter',
      description: 'Convert typed homework, assignments, and notes into realistic handwritten notebook pages with custom ink and paper',
      category: 'document',
      categoryLabel: 'Document Tools',
      icon: '📝',
      iconBg: 'doc-tools',
      url: 'tools/text-to-handwriting.html',
      keywords: ['text to handwriting', 'handwriting generator', 'typed to handwritten', 'assignment maker', 'notes converter', 'ruled paper text'],
      badge: 'New'
    },
    {
      id: 'bionic-reading',
      name: 'Bionic Reading Converter',
      description: 'Read up to 3x faster with higher retention using artificial eye fixation points on any text or article',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '🧠',
      iconBg: 'utility-tools',
      url: 'tools/bionic-reading.html',
      keywords: ['bionic reading', 'speed reading', 'adhd reading', 'fast reader', 'bold first letters', 'comprehension focus'],
      badge: 'New'
    },
    {
      id: 'numbers-to-words',
      name: 'Numbers to Words Converter',
      description: 'Convert numbers, amounts, and currency into official words in Indian (Lakhs/Crores) and International formats for cheques and invoices',
      category: 'calculator',
      categoryLabel: 'Calculators',
      icon: '🔢',
      iconBg: 'calc-tools',
      url: 'tools/numbers-to-words.html',
      keywords: ['numbers to words', 'amount in words', 'cheque amount in words', 'indian number converter', 'lakh crore in words', 'rupees to words'],
      badge: 'New'
    },
    {
      id: 'youtube-thumbnail-downloader',
      name: 'YouTube Thumbnail Downloader',
      description: 'Grab and download Ultra HD 1080p, 720p, HQ, and Shorts cover thumbnails from any YouTube video in one click',
      category: 'social',
      categoryLabel: 'Social Media',
      icon: '📺',
      iconBg: 'video-tools',
      url: 'tools/youtube-thumbnail-downloader.html',
      keywords: ['youtube thumbnail downloader', 'download yt thumbnail', '1080p thumbnail', 'youtube shorts cover', 'maxresdefault grabber'],
      badge: 'New'
    },
    {
      id: 'youtube-thumbnail-editor',
      name: 'AI YouTube Thumbnail Editor & Multi-Layer Studio',
      description: 'Deconstruct YouTube thumbnails into editable subject & background layers, add pro YouTuber outlines, 3D text, arrows, and export in 1080p — 100% GPU accelerated',
      category: 'video',
      categoryLabel: 'Video & Subtitles',
      icon: '🎨',
      iconBg: 'media-tools',
      url: 'tools/youtube-thumbnail-editor.html',
      keywords: ['youtube thumbnail editor', 'thumbnail maker', 'ai thumbnail editor', 'youtube thumbnail layers', 'thumbnail layer separator', 'photoshop thumbnail editor', 'mrbeast outline generator', 'youtube banner maker', 'multilateral thumbnail'],
      badge: 'New'
    },
    {
      id: 'tweet-generator',
      name: 'Fake Tweet / X Post Generator',
      description: 'Create pixel-perfect Twitter and X post mockups with custom verified ticks, avatars, metrics, and high-res PNG download',
      category: 'social',
      categoryLabel: 'Social Media',
      icon: '🐦',
      iconBg: 'utility-tools',
      url: 'tools/tweet-generator.html',
      keywords: ['fake tweet generator', 'twitter mockup', 'x post generator', 'tweet meme maker', 'fake twitter screenshot'],
      badge: 'New'
    },
    {
      id: 'instagram-post-generator',
      name: 'Instagram Post Mockup Generator',
      description: 'Design realistic Instagram feed post mockups with profile avatar, photo, likes count, caption, and verified badge',
      category: 'social',
      categoryLabel: 'Social Media',
      icon: '📸',
      iconBg: 'image-tools',
      url: 'tools/instagram-post-generator.html',
      keywords: ['instagram post generator', 'fake instagram post', 'ig post mockup', 'instagram meme maker', 'social mockup'],
      badge: 'New'
    },
    {
      id: 'youtube-tag-extractor',
      name: 'YouTube Tags & SEO Extractor',
      description: 'Extract hidden tags, keywords, titles, and SEO metadata from any YouTube video or Shorts to boost rankings',
      category: 'seo',
      categoryLabel: 'SEO & Marketing',
      icon: '🏷️',
      iconBg: 'seo-tools',
      url: 'tools/youtube-tag-extractor.html',
      keywords: ['youtube tag extractor', 'extract youtube tags', 'youtube keyword finder', 'video seo tags', 'copy tags youtube studio'],
      badge: 'New'
    },
    {
      id: 'base64-converter',
      name: 'Base64 Encoder & Decoder',
      description: 'Encode and decode plain text, images, and files to Base64 format with full UTF-8 and Data URI support',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '🔐',
      iconBg: 'utility-tools',
      url: 'tools/base64-converter.html',
      keywords: ['base64 encode', 'base64 decode', 'image to base64', 'base64 to image', 'data uri generator', 'base64 string'],
      badge: 'New'
    },
    {
      id: 'hash-generator',
      name: 'Hash Generator & Checksum Verifier',
      description: 'Generate MD5, SHA-1, SHA-256, SHA-384, and SHA-512 hashes from text or files and verify download integrity',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '🛡️',
      iconBg: 'utility-tools',
      url: 'tools/hash-generator.html',
      keywords: ['hash generator', 'md5 hash', 'sha256 generator', 'sha1 hash', 'sha512', 'checksum verifier', 'file integrity check'],
      badge: 'New'
    },
    {
      id: 'code-formatter',
      name: 'Code Formatter & Minifier',
      description: 'Beautify or minify HTML, CSS, JavaScript, and JSON code to reduce file sizes and clean messy syntax',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '💻',
      iconBg: 'utility-tools',
      url: 'tools/code-formatter.html',
      keywords: ['code formatter', 'code beautifier', 'css minifier', 'html beautifier', 'js minifier', 'json formatter', 'compress code'],
      badge: 'New'
    },
    {
      id: 'json-xml-converter',
      name: 'JSON to XML & XML to JSON Converter',
      description: 'Convert structured data seamlessly between JSON and XML with syntax validation and custom root tags',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '🔄',
      iconBg: 'utility-tools',
      url: 'tools/json-xml-converter.html',
      keywords: ['json to xml', 'xml to json', 'json xml converter', 'convert json to xml', 'xml parser', 'soap to rest'],
      badge: 'New'
    },
    {
      id: 'url-html-encoder',
      name: 'URL & HTML Entity Encoder / Decoder',
      description: 'Escape and sanitize special characters for web URLs, query parameters, and HTML templates to prevent broken links and XSS',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '🌐',
      iconBg: 'utility-tools',
      url: 'tools/url-html-encoder.html',
      keywords: ['url encode', 'url decode', 'html entity encoder', 'html escape', 'percent encoding', 'url parameter encoder'],
      badge: 'New'
    },
    {
      id: 'color-converter',
      name: 'Color Converter & Palette Studio',
      description: 'Convert between HEX, RGB, HSL, and CMYK color codes, check WCAG accessibility contrast ratios, and generate palettes',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '🎨',
      iconBg: 'utility-tools',
      url: 'tools/color-converter.html',
      keywords: ['color converter', 'hex to rgb', 'rgb to hex', 'hex to hsl', 'cmyk converter', 'wcag contrast checker', 'color palette generator'],
      badge: 'New'
    },
    {
      id: 'case-converter',
      name: 'Text Case Converter & String Tools',
      description: 'Convert text between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case, and reverse text',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '🔠',
      iconBg: 'utility-tools',
      url: 'tools/case-converter.html',
      keywords: ['case converter', 'uppercase to lowercase', 'title case', 'camelcase generator', 'snake case', 'capitalize words', 'reverse text'],
      badge: 'New'
    },
    {
      id: 'image-slicer',
      name: 'Image Slicer & Grid Splitter',
      description: 'Split photos into multi-image grids for Instagram 3x3 profiles, Twitter panoramic banners, and custom slices with ZIP download',
      category: 'image',
      categoryLabel: 'Image Tools',
      icon: '✂️',
      iconBg: 'image-tools',
      url: 'tools/image-slicer.html',
      keywords: ['image slicer', 'grid splitter', 'instagram 3x3 grid', 'twitter image slicer', 'split photo into parts', 'photo splitter'],
      badge: 'New'
    },
    {
      id: 'webcam-mic-tester',
      name: 'Webcam & Microphone Tester',
      description: 'Verify camera resolution, real-time FPS, microphone volume level meter, and speaker audio before exams and online interviews',
      category: 'utility',
      categoryLabel: 'Utility Tools',
      icon: '🎥',
      iconBg: 'utility-tools',
      url: 'tools/webcam-mic-tester.html',
      keywords: ['webcam test', 'mic test', 'microphone tester', 'camera test online', 'test resolution', 'zoom audio check', 'proctored exam check'],
      badge: 'New'
    },
    {
      id: 'pdf-merger-splitter',
      name: 'Merge PDF & Split PDF Pages',
      description: 'Combine multiple PDF documents into one or extract specific page ranges with 100% client-side privacy',
      category: 'pdf',
      categoryLabel: 'PDF Tools',
      icon: '📑',
      iconBg: 'pdf-tools',
      url: 'tools/pdf-merger-splitter.html',
      keywords: ['merge pdf', 'split pdf', 'combine pdf files', 'separate pdf pages', 'pdf joiner', 'pdf page extractor'],
      badge: 'New'
    },
    {
      id: 'pdf-lock-unlock',
      name: 'Protect PDF & Unlock PDF Tool',
      description: 'Add strong password encryption to confidential PDFs or permanently remove passwords from protected PDFs in your browser',
      category: 'pdf',
      categoryLabel: 'PDF Tools',
      icon: '🔒',
      iconBg: 'pdf-tools',
      url: 'tools/pdf-lock-unlock.html',
      keywords: ['protect pdf', 'unlock pdf', 'encrypt pdf', 'remove pdf password', 'decrypt pdf', 'secure pdf online'],
      badge: 'New'
    },
    {
      id: 'policy-generator',
      name: 'Privacy Policy & Terms Generator',
      description: 'Generate legally compliant Privacy Policy and Terms of Service documents configured for Google AdSense, GDPR, and analytics',
      category: 'document',
      categoryLabel: 'Document Tools',
      icon: '📜',
      iconBg: 'doc-tools',
      url: 'tools/policy-generator.html',
      keywords: ['privacy policy generator', 'terms and conditions generator', 'terms of service', 'adsense privacy policy', 'gdpr policy maker'],
      badge: 'New'
    },
    {
      id: 'mortgage-calculator',
      name: 'US Mortgage Calculator',
      description: 'Calculate monthly mortgage payments, property taxes, home insurance, PMI, and full amortization schedule',
      category: 'global',
      categoryLabel: 'US & Global Tools',
      icon: '🏡',
      iconBg: 'calc-tools',
      url: 'tools/mortgage-calculator.html',
      keywords: ['mortgage calculator', 'us mortgage', 'home loan calculator', 'pmi calculator', 'property tax', 'amortization schedule'],
      badge: 'Global Top'
    },
    {
      id: 'tip-calculator',
      name: 'Tip Calculator & Bill Splitter',
      description: 'Quickly calculate restaurant tips (15%, 18%, 20%), split bills among friends, and round totals easily',
      category: 'global',
      categoryLabel: 'US & Global Tools',
      icon: '💵',
      iconBg: 'calc-tools',
      url: 'tools/tip-calculator.html',
      keywords: ['tip calculator', 'bill splitter', 'restaurant tip', 'gratuity calculator', 'split check', 'dining tip'],
      badge: 'Popular'
    },
    {
      id: 'paycheck-calculator',
      name: 'Hourly to Salary Paycheck Calculator',
      description: 'Convert hourly wage to annual salary, calculate overtime, and estimate weekly, bi-weekly, and take-home pay',
      category: 'global',
      categoryLabel: 'US & Global Tools',
      icon: '💼',
      iconBg: 'calc-tools',
      url: 'tools/paycheck-calculator.html',
      keywords: ['hourly to salary', 'paycheck calculator', 'salary calculator', 'wage calculator', 'overtime pay', 'take home pay'],
      badge: 'High CPC'
    },
    {
      id: 'wheel-of-names',
      name: 'Wheel of Names & Random Picker',
      description: 'Customizable spinning wheel for random name picking, classroom giveaways, raffles, and team decisions',
      category: 'global',
      categoryLabel: 'US & Global Tools',
      icon: '🎡',
      iconBg: 'social-tools',
      url: 'tools/wheel-of-names.html',
      keywords: ['wheel of names', 'random picker', 'spin the wheel', 'random name generator', 'decision wheel', 'giveaway picker'],
      badge: 'Viral'
    },
    {
      id: 'gpa-calculator',
      name: 'High School & College GPA Calculator (4.0 Scale)',
      description: 'Calculate cumulative semester GPA, weighted vs unweighted 4.0 scale, and future target grade planning',
      category: 'global',
      categoryLabel: 'US & Global Tools',
      icon: '🎓',
      iconBg: 'exam-tools',
      url: 'tools/gpa-calculator.html',
      keywords: ['gpa calculator', 'college gpa', 'high school gpa', 'weighted gpa', '4.0 scale', 'grade point average'],
      badge: 'Trending'
    },
    {
      id: 'time-zone-converter',
      name: 'World Time Zone Converter & Meeting Planner',
      description: 'Compare time zones across EST, PST, GMT, CET, and IST with interactive 24-hr slider and overlap detector',
      category: 'global',
      categoryLabel: 'US & Global Tools',
      icon: '🌍',
      iconBg: 'utility-tools',
      url: 'tools/time-zone-converter.html',
      keywords: ['time zone converter', 'meeting planner', 'est to pst', 'world clock', 'gmt converter', 'remote meeting time'],
      badge: 'Essential'
    },
    {
      id: 'tdee-calculator',
      name: 'TDEE & Calorie Deficit Macro Calculator',
      description: 'Calculate Total Daily Energy Expenditure, BMR, cutting/bulking calories, and daily protein/carb/fat macros',
      category: 'global',
      categoryLabel: 'US & Global Tools',
      icon: '🥗',
      iconBg: 'calc-tools',
      url: 'tools/tdee-calculator.html',
      keywords: ['tdee calculator', 'calorie deficit calculator', 'bmr calculator', 'macro calculator', 'weight loss calories', 'mifflin st jeor'],
      badge: 'Health'
    },
    {
      id: 'sleep-calculator',
      name: '90-Min REM Sleep Cycle Calculator',
      description: 'Find the optimal time to wake up or fall asleep based on natural 90-minute REM sleep cycles and circadian rhythm',
      category: 'global',
      categoryLabel: 'US & Global Tools',
      icon: '🌙',
      iconBg: 'utility-tools',
      url: 'tools/sleep-calculator.html',
      keywords: ['sleep calculator', 'sleep cycle calculator', 'rem sleep', 'wake up time', 'bedtime calculator', 'circadian rhythm'],
      badge: 'Viral'
    },
    {
      id: 'diff-checker',
      name: 'Diff Checker: Text & Code Comparison Tool',
      description: 'Compare two text files or code snippets side-by-side with character and word-level diff highlighting',
      category: 'global',
      categoryLabel: 'US & Global Tools',
      icon: '🔍',
      iconBg: 'doc-tools',
      url: 'tools/diff-checker.html',
      keywords: ['diff checker', 'text compare', 'code difference', 'file comparison', 'side by side diff', 'merge text'],
      badge: 'Developer'
    },
    {
      id: 'aspect-ratio-calculator',
      name: 'Aspect Ratio Calculator & Dimension Scaler',
      description: 'Calculate and resize width and height for 16:9, 9:16, 4:3, 1:1, and 21:9 with live preview and CSS generator',
      category: 'global',
      categoryLabel: 'US & Global Tools',
      icon: '📐',
      iconBg: 'image-tools',
      url: 'tools/aspect-ratio-calculator.html',
      keywords: ['aspect ratio calculator', '16:9 ratio', 'dimension scaler', 'video aspect ratio', 'resolution calculator', 'pixel scaler'],
      badge: 'Design'
    },
    {
      id: 'pet-age-calculator',
      name: 'Dog & Cat Age Calculator (To Human Years)',
      description: 'Convert dog and cat years to human age based on breed size, weight, and AVMA veterinary life stages',
      category: 'global',
      categoryLabel: 'US & Global Tools',
      icon: '🐾',
      iconBg: 'calc-tools',
      url: 'tools/pet-age-calculator.html',
      keywords: ['dog age calculator', 'cat age calculator', 'dog years to human years', 'pet age in human years', 'dog life expectancy'],
      badge: 'Fun'
    },
    {
      id: 'fake-data-generator',
      name: 'Mock & Fake Data Generator (US/UK/Global)',
      description: 'Generate realistic test names, addresses, phone numbers, dummy cards, and company profiles for QA testing',
      category: 'global',
      categoryLabel: 'US & Global Tools',
      icon: '🎲',
      iconBg: 'doc-tools',
      url: 'tools/fake-data-generator.html',
      keywords: ['fake data generator', 'mock data', 'dummy address generator', 'test data generator', 'dummy credit card for testing', 'qa test data'],
      badge: 'Developer'
    }
  ];

  const CATEGORIES = [
    { id: 'all', label: 'All Tools', count: TOOLS.length },
    { id: 'ecommerce', label: 'E-Commerce & Sellers', count: TOOLS.filter(t => t.category === 'ecommerce').length },
    { id: 'gifts', label: 'Fun Gifts & Surprises', count: TOOLS.filter(t => t.category === 'gifts').length },
    { id: 'games', label: 'Games & Holiday', count: TOOLS.filter(t => t.category === 'games').length },
    { id: 'pdf', label: 'PDF Tools', count: TOOLS.filter(t => t.category === 'pdf').length },
    { id: 'image', label: 'Image Tools', count: TOOLS.filter(t => t.category === 'image').length },
    { id: 'exam', label: 'Exam & India Tools', count: TOOLS.filter(t => t.category === 'exam').length },
    { id: 'global', label: 'US & Global Tools', count: TOOLS.filter(t => t.category === 'global').length },
    { id: 'video', label: 'Video & Audio', count: TOOLS.filter(t => t.category === 'video').length },
    { id: 'calculator', label: 'Calculators', count: TOOLS.filter(t => t.category === 'calculator').length },
    { id: 'document', label: 'Documents', count: TOOLS.filter(t => t.category === 'document').length },
    { id: 'utility', label: 'Utilities', count: TOOLS.filter(t => t.category === 'utility').length },
    { id: 'social', label: 'Social Media', count: TOOLS.filter(t => t.category === 'social').length },
    { id: 'seo', label: 'SEO & Marketing', count: TOOLS.filter(t => t.category === 'seo').length }
  ];

  /* ───────── REGION DETECTION & TARGETING (India vs Global) ───────── */
  const INDIA_ONLY_TOOL_IDS = new Set([
    'ssc-photo-resizer', 'upsc-photo-resizer', 'railway-photo-resizer',
    'up-police-photo-resizer', 'cyber-cafe', 'exam-studio', 'typing-test',
    'photo-signature', 'name-date-photo', 'gst-calculator', 'unit-converter',
    'numbers-to-words', 'biodata-maker', 'krutidev-converter',
    'upi-qr-generator', 'invoice-maker', 'attendance-calculator'
  ]);
  const GLOBAL_ONLY_TOOL_IDS = new Set([
    'mortgage-calculator', 'tip-calculator', 'paycheck-calculator',
    'gpa-calculator', 'fake-data-generator', 'wheel-of-names',
    'time-zone-converter', 'tdee-calculator', 'sleep-calculator',
    'diff-checker', 'aspect-ratio-calculator', 'pet-age-calculator'
  ]);

  TOOLS.forEach(t => {
    if (INDIA_ONLY_TOOL_IDS.has(t.id)) t.region = 'in';
    else if (GLOBAL_ONLY_TOOL_IDS.has(t.id)) t.region = 'global';
    else t.region = 'both';
  });

  function detectDefaultRegion() {
    try {
      const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').toLowerCase();
      if (tz === 'asia/kolkata' || tz === 'asia/calcutta') return 'in';
      const langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''])
        .map(l => String(l).toLowerCase());
      if (langs.some(l => l.endsWith('-in') || /^(hi|bn|ta|te|mr|gu|kn|ml|pa|or|as)\b/.test(l))) {
        return 'in';
      }
    } catch (e) {}
    return 'global';
  }

  function getActiveRegion() {
    try {
      const params = new URLSearchParams(window.location.search);
      const qReg = (params.get('region') || '').toLowerCase();
      if (qReg === 'in' || qReg === 'global' || qReg === 'all') return qReg;
      const saved = localStorage.getItem('alltoolsinone_region_v2');
      if (saved === 'in' || saved === 'global' || saved === 'all') return saved;
    } catch (e) {}
    return 'all';
  }

  function getActiveOrder() {
    try {
      const params = new URLSearchParams(window.location.search);
      const qOrd = (params.get('order') || '').toLowerCase();
      if (qOrd === 'pdf-first' || qOrd === 'ecommerce-first' || qOrd === 'default') return qOrd;
      const saved = localStorage.getItem('alltoolsinone_order');
      if (saved === 'pdf-first' || saved === 'ecommerce-first' || saved === 'default') return saved;
    } catch (e) {}
    return 'default';
  }

  function isRegionMatch(itemRegion, activeRegion) {
    if (activeRegion === 'all') return true;
    return !itemRegion || itemRegion === 'both' || itemRegion === activeRegion;
  }

  function setActiveRegion(reg) {
    const clean = (reg === 'in' || reg === 'global' || reg === 'all') ? reg : 'all';
    try { localStorage.setItem('alltoolsinone_region_v2', clean); } catch (e) {}
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('region')) {
        url.searchParams.set('region', clean);
        window.history.replaceState({}, '', url.toString());
      }
    } catch (e) {}
    applyHomepageRegionFilter(clean);
    window.dispatchEvent(new CustomEvent('alltoolsinone-region-change', { detail: { region: clean } }));
  }

  function setActiveOrder(ord) {
    const clean = (ord === 'pdf-first' || ord === 'ecommerce-first') ? ord : 'default';
    try { localStorage.setItem('alltoolsinone_order', clean); } catch (e) {}
    applyHomepageOrder(clean);
  }

  window.ALLTOOLSINONE_DETECT_REGION = detectDefaultRegion;
  window.ALLTOOLSINONE_GET_REGION = getActiveRegion;
  window.ALLTOOLSINONE_SET_REGION = setActiveRegion;
  window.ALLTOOLSINONE_GET_ORDER = getActiveOrder;
  window.ALLTOOLSINONE_SET_ORDER = setActiveOrder;

  /* ───────── PATH HELPERS FOR ROOT VS /tools/ ───────── */
  const isInsideTools = window.location.pathname.includes('/tools/') || window.location.href.includes('/tools/');
  const homeUrl = '/';
  const toolsDirUrl = '/tools.html';
  const guidesUrl = '/guides.html';
  const editorialUrl = '/editorial-policy.html';
  const aboutUrl = '/about.html';
  const contactUrl = '/contact.html';
  const privacyUrl = '/privacy-policy.html';
  const termsUrl = '/terms.html';
  const disclaimerUrl = '/disclaimer.html';
  function getToolUrl(tool) {
    if (tool && tool.url) {
      return '/' + String(tool.url).replace(/^\/+/, '');
    }
    return `/tools/${tool.id}.html`;
  }

  /* ───────── SHARED HEADER COMPONENT ───────── */
  function renderHeader() {
    return `
    <div class="tricolor-stripe"></div>
    <header class="site-header" id="siteHeader">
      <div class="header-inner">
        <a href="${homeUrl}" class="logo" aria-label="AllToolsInOne - Home">
          <svg class="logo-icon" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="36" height="36" rx="8" fill="#1A237E"/>
            <path d="M8 18C8 12.477 12.477 8 18 8s10 4.477 10 10-4.477 10-10 10S8 23.523 8 18z" fill="#FF9933" opacity="0.9"/>
            <path d="M18 11l1.5 4.5H24l-3.7 2.7L21.8 23 18 20.3 14.2 23l1.5-4.8L12 15.5h4.5L18 11z" fill="white"/>
          </svg>
          <div class="logo-text">All<span>ToolsInOne</span></div>
        </a>

        <div class="header-search" id="headerSearch">
          <svg class="header-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
          <input type="text" class="header-search-input" placeholder="Search tools... (Ctrl+K)" id="headerSearchInput" autocomplete="off" aria-label="Search tools">
          <div class="search-results-dropdown" id="headerSearchResults"></div>
        </div>

        <nav class="nav-menu" id="navMenu">
          <ul class="nav-links">
            <li><a href="${homeUrl}">Home</a></li>
            <li><a href="${toolsDirUrl}">All Tools</a></li>
            <li><a href="${guidesUrl}">Guides</a></li>
            <li><a href="${aboutUrl}">About</a></li>
            <li><a href="${contactUrl}">Contact</a></li>
          </ul>
        </nav>

        <button class="theme-toggle" id="themeToggle" aria-label="Toggle dark mode" title="Toggle dark / light mode">
          <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
          <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
          </svg>
        </button>

        <button class="menu-toggle" id="menuToggle" aria-label="Toggle menu" aria-expanded="false">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
      </div>
    </header>

    <nav class="mobile-nav" id="mobileNav">
      <div class="mobile-search" style="margin-bottom: var(--space-4);">
        <input type="text" class="header-search-input" placeholder="Search tools..." id="mobileSearchInput" autocomplete="off" aria-label="Search tools" style="width:100%; border-radius:var(--radius-md);">
        <div class="search-results-dropdown" id="mobileSearchResults"></div>
      </div>
      <ul class="mobile-nav-links" id="mobileNavLinks">
        <li><a href="${homeUrl}">🏠 Home</a></li>
        <li><a href="${toolsDirUrl}">⚡ All Tools Directory</a></li>
        <li><a href="${guidesUrl}">📚 Technical Guides</a></li>
        <li><a href="${aboutUrl}">ℹ️ About Us</a></li>
        <li><a href="${editorialUrl}">📝 Editorial Policy</a></li>
        <li><a href="${contactUrl}">📬 Contact Support</a></li>
        <li><a href="${privacyUrl}">🔒 Privacy Policy</a></li>
        <li><a href="${termsUrl}">📜 Terms of Service</a></li>
        <li><a href="${disclaimerUrl}">⚖️ Disclaimer</a></li>
      </ul>
    </nav>`;
  }

  /* ───────── SHARED FOOTER COMPONENT ───────── */
  function renderFooter() {
    return `
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="logo-text">All<span style="color: var(--saffron);">ToolsInOne</span></div>
            <p>All-in-one free online tools for everyone — students, freelancers, and businesses worldwide. 100% private in your browser: zero server uploads, no login required.</p>
          </div>
          <div class="footer-col">
            <h4>Image & Exam Tools</h4>
            <ul>
              ${TOOLS.filter(t => ['image', 'exam'].includes(t.category)).slice(0, 6).map(t => `<li><a href="${getToolUrl(t)}">${t.name}</a></li>`).join('')}
            </ul>
          </div>
          <div class="footer-col">
            <h4>Documents & PDF</h4>
            <ul>
              ${TOOLS.filter(t => ['pdf','document'].includes(t.category)).map(t => `<li><a href="${getToolUrl(t)}">${t.name}</a></li>`).join('')}
            </ul>
          </div>
          <div class="footer-col">
            <h4>US &amp; Global Tools</h4>
            <ul>
              ${TOOLS.filter(t => t.category === 'global').slice(0, 6).map(t => `<li><a href="${getToolUrl(t)}">${t.name}</a></li>`).join('')}
            </ul>
          </div>
          <div class="footer-col">
            <h4>Calculators & Utilities</h4>
            <ul>
              ${TOOLS.filter(t => ['calculator','utility'].includes(t.category)).slice(0, 6).map(t => `<li><a href="${getToolUrl(t)}">${t.name}</a></li>`).join('')}
            </ul>
          </div>
          <div class="footer-col">
            <h4>SEO & Marketing Tools</h4>
            <ul>
              ${TOOLS.filter(t => t.category === 'seo').slice(0, 6).map(t => `<li><a href="${getToolUrl(t)}">${t.name}</a></li>`).join('')}
            </ul>
          </div>
          <div class="footer-col">
            <h4>Resources &amp; Legal</h4>
            <ul>
              <li><a href="${guidesUrl}">Technical Guides</a></li>
              <li><a href="${editorialUrl}">Editorial Policy</a></li>
              <li><a href="${aboutUrl}">About Us</a></li>
              <li><a href="${contactUrl}">Contact Support</a></li>
              <li><a href="${privacyUrl}">Privacy Policy</a></li>
              <li><a href="${termsUrl}">Terms of Service</a></li>
              <li><a href="${disclaimerUrl}">Disclaimer</a></li>
              <li><a href="${homeUrl}#anonymousFeedbackSection">💬 Feedback &amp; Bugs</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; ${new Date().getFullYear()} AllToolsInOne. 100% Free &amp; Private — No Google / Gmail Login Required.</p>
          <div class="footer-bottom-links">
            <a href="${homeUrl}">Home</a>
            <a href="${toolsDirUrl}">All Tools</a>
            <a href="${guidesUrl}">Guides</a>
            <a href="${editorialUrl}">Editorial Policy</a>
            <a href="${aboutUrl}">About Us</a>
            <a href="${contactUrl}">Contact</a>
            <a href="${privacyUrl}">Privacy Policy</a>
            <a href="${termsUrl}">Terms</a>
            <a href="${disclaimerUrl}">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>`;
  }

  /* ───────── SEARCH ENGINE ───────── */
  function fuzzyMatch(query, text) {
    query = query.toLowerCase();
    text = text.toLowerCase();
    if (text.includes(query)) return 100;
    
    let score = 0;
    let qi = 0;
    for (let ti = 0; ti < text.length && qi < query.length; ti++) {
      if (text[ti] === query[qi]) {
        score += 10;
        qi++;
      }
    }
    return qi === query.length ? score : 0;
  }

  function searchTools(query) {
    if (!query || query.length < 1) return [];
    const activeRegion = getActiveRegion();

    const scored = TOOLS.map(tool => {
      let score = 0;
      score += fuzzyMatch(query, tool.name) * 3;
      score += fuzzyMatch(query, tool.description) * 1;
      tool.keywords.forEach(kw => {
        score += fuzzyMatch(query, kw) * 2;
      });
      score += fuzzyMatch(query, tool.categoryLabel) * 1.5;
      return { ...tool, score };
    })
    .filter(t => t.score > 0)
    .sort((a, b) => b.score - a.score);

    if (activeRegion === 'all') return scored;
    const regionMatched = scored.filter(t => isRegionMatch(t.region, activeRegion));
    return regionMatched.length > 0 ? regionMatched : scored;
  }

  function renderSearchResults(results, container) {
    if (results.length === 0) {
      container.innerHTML = '<div class="search-no-results">No tools found. Try a different search term like "photo", "pdf", "age", "qr".</div>';
      container.classList.add('active');
      return;
    }

    container.innerHTML = results.map(tool => `
      <a href="${getToolUrl(tool)}" class="search-result-item" role="option" aria-selected="false">
        <div style="display: flex; align-items: center; gap: 14px; min-width: 0;">
          <div class="result-icon tool-card-icon ${tool.iconBg}">${getToolIconSvg(tool.id, tool.category)}</div>
          <div style="min-width: 0;">
            <div class="result-name">${tool.name}</div>
            <div class="result-category">${tool.categoryLabel}</div>
          </div>
        </div>
        <div class="result-arrow">→</div>
      </a>
    `).join('');
    container.classList.add('active');
  }

  /* ───────── SCROLL REVEAL OBSERVER ───────── */
  function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (!entry.target.classList.contains('stagger-children')) {
            observer.unobserve(entry.target);
          }
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children').forEach(el => {
      observer.observe(el);
    });
  }

  /* ───────── HEADER SCROLL EFFECT ───────── */
  function initHeaderScroll() {
    const header = document.getElementById('siteHeader');
    if (!header) return;

    const heroSearch = document.getElementById('heroSearchInput');
    if (heroSearch) {
      document.body.classList.add('home-page');
    }

    let ticking = false;
    const checkHeroScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
          if (currentScroll > 10) {
            header.classList.add('scrolled');
          } else {
            header.classList.remove('scrolled');
          }

          if (heroSearch) {
            const rect = heroSearch.getBoundingClientRect();
            if (rect.bottom < 50) {
              document.body.classList.add('scrolled-past-hero');
            } else {
              document.body.classList.remove('scrolled-past-hero');
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', checkHeroScroll, { passive: true });
    checkHeroScroll();
  }

  /* ───────── MOBILE MENU ───────── */
  function initMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const mobileNav = document.getElementById('mobileNav');
    if (!toggle || !mobileNav) return;

    toggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('active');
      if (!isOpen) {
        const linksList = document.getElementById('mobileNavLinks');
        if (linksList && !linksList.dataset.rendered) {
          linksList.dataset.rendered = 'true';
          linksList.innerHTML = `
            <li><a href="${homeUrl}">🏠 Home</a></li>
            <li><a href="${toolsDirUrl}">⚡ All Tools Directory</a></li>
            ${TOOLS.map(t => `<li><a href="${getToolUrl(t)}">${t.icon} ${t.name}</a></li>`).join('')}
          `;
        }
      }
      mobileNav.classList.toggle('active');
      toggle.setAttribute('aria-expanded', !isOpen);
      document.body.style.overflow = isOpen ? '' : 'hidden';
    });
  }

  /* ───────── SEARCH INITIALIZATION ───────── */
  function initSearch() {
    function setupKeyboardNav(inputEl, resultsEl) {
      if (!inputEl || !resultsEl) return;
      let activeIdx = -1;

      const getItems = () => Array.from(resultsEl.querySelectorAll('.search-result-item'));

      const updateSelection = (nextIdx, shouldScroll) => {
        const items = getItems();
        if (!items.length) {
          activeIdx = -1;
          return;
        }
        activeIdx = nextIdx;
        items.forEach((item, idx) => {
          const isSel = idx === activeIdx;
          item.classList.toggle('active', isSel);
          item.setAttribute('aria-selected', isSel ? 'true' : 'false');
          if (isSel && shouldScroll) {
            item.scrollIntoView({ block: 'nearest' });
          }
        });
      };

      const runSearch = () => {
        const q = inputEl.value.trim();
        activeIdx = -1;
        if (q.length > 0) {
          renderSearchResults(searchTools(q), resultsEl);
          resultsEl.scrollTop = 0;
        } else {
          resultsEl.classList.remove('active');
        }
      };

      inputEl.setAttribute('role', 'combobox');
      inputEl.setAttribute('aria-autocomplete', 'list');
      resultsEl.setAttribute('role', 'listbox');

      inputEl.addEventListener('input', runSearch);
      inputEl.addEventListener('focus', () => {
        if (inputEl.value.trim().length > 0) runSearch();
      });

      resultsEl.addEventListener('mousemove', (e) => {
        const item = e.target.closest('.search-result-item');
        if (!item) return;
        const items = getItems();
        const idx = items.indexOf(item);
        if (idx !== -1 && idx !== activeIdx) {
          updateSelection(idx, false);
        }
      });

      inputEl.addEventListener('keydown', (e) => {
        const items = getItems();
        if (e.key === 'ArrowDown') {
          if (!resultsEl.classList.contains('active') && inputEl.value.trim().length > 0) {
            runSearch();
          }
          const currItems = getItems();
          if (!currItems.length) return;
          e.preventDefault();
          const next = activeIdx < currItems.length - 1 ? activeIdx + 1 : 0;
          updateSelection(next, true);
        } else if (e.key === 'ArrowUp') {
          if (!resultsEl.classList.contains('active') || !items.length) return;
          e.preventDefault();
          const prev = activeIdx > 0 ? activeIdx - 1 : items.length - 1;
          updateSelection(prev, true);
        } else if (e.key === 'Enter') {
          if (!items.length || !resultsEl.classList.contains('active')) return;
          const target = (activeIdx >= 0 && items[activeIdx]) ? items[activeIdx] : items[0];
          if (target) {
            e.preventDefault();
            target.click();
          }
        } else if (e.key === 'Escape') {
          if (resultsEl.classList.contains('active')) {
            e.preventDefault();
            resultsEl.classList.remove('active');
            activeIdx = -1;
          }
        }
      });

      document.addEventListener('click', (e) => {
        if (!inputEl.contains(e.target) && !resultsEl.contains(e.target)) {
          resultsEl.classList.remove('active');
          activeIdx = -1;
        }
      });
    }

    // Header search
    const headerInput = document.getElementById('headerSearchInput');
    const headerResults = document.getElementById('headerSearchResults');
    setupKeyboardNav(headerInput, headerResults);

    // Hero search
    const heroInput = document.getElementById('heroSearchInput');
    const heroResults = document.getElementById('heroSearchResults');
    setupKeyboardNav(heroInput, heroResults);

    // Mobile search
    const mobileInput = document.getElementById('mobileSearchInput');
    const mobileResults = document.getElementById('mobileSearchResults');
    setupKeyboardNav(mobileInput, mobileResults);

    // Keyboard shortcut Ctrl+K
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        let input = headerInput;
        if (heroInput && !document.body.classList.contains('scrolled-past-hero')) {
          input = heroInput;
        } else if (headerInput) {
          input = headerInput;
        }
        if (input) {
          input.focus();
          input.select();
        }
      }
    });
  }

  function applyHomepageOrder(orderMode) {
    const mode = orderMode || getActiveOrder();
    const sectionsMount = document.getElementById('homeCategorySectionsMount') || document.getElementById('tools');
    const navScroll = document.getElementById('categoryNavScroll');
    const orderIds = mode === 'pdf-first'
      ? ['cat-gifts', 'cat-new', 'cat-pdf', 'cat-image', 'cat-seasonal', 'cat-ecommerce', 'cat-global', 'cat-india', 'cat-video', 'cat-seo', 'cat-social', 'cat-calc', 'cat-doc', 'cat-utility', 'cat-exam']
      : ['cat-gifts', 'cat-new', 'cat-seasonal', 'cat-ecommerce', 'cat-global', 'cat-pdf', 'cat-image', 'cat-india', 'cat-video', 'cat-seo', 'cat-social', 'cat-calc', 'cat-doc', 'cat-utility', 'cat-exam'];

    const filterKeyMap = { 'cat-calc': 'calculator', 'cat-doc': 'document' };

    if (sectionsMount) {
      orderIds.forEach(id => {
        const sec = document.getElementById(id);
        if (sec) sectionsMount.appendChild(sec);
      });
    }
    if (navScroll) {
      orderIds.forEach(id => {
        const key = filterKeyMap[id] || id.replace('cat-', '');
        const pill = navScroll.querySelector(`.cat-nav-pill[data-filter="${key}"]`);
        if (pill) navScroll.appendChild(pill);
      });
    }
    document.querySelectorAll('#regionSwitcherBar [data-order-btn]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.orderBtn === mode);
    });
    const allBtn = document.querySelector('#regionSwitcherBar [data-region-btn="all"]');
    if (allBtn && getActiveRegion() === 'all') {
      allBtn.classList.toggle('active', mode !== 'pdf-first' && mode !== 'ecommerce-first');
    }
  }

  function applyHomepageRegionFilter(region) {
    const activeReg = region || getActiveRegion();
    const sections = document.querySelectorAll('.category-section');
    const navPills = document.querySelectorAll('.cat-nav-pill');

    // Update Region Switcher Buttons & Label
    document.querySelectorAll('#regionSwitcherBar .region-pill[data-region-btn]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.regionBtn === activeReg);
    });
    const labelEl = document.getElementById('regionDetectedLabel');
    if (labelEl) {
      const pinSvg = getUiSvg('mapPin');
      if (activeReg === 'in') {
        labelEl.innerHTML = `${pinSvg} Showing: <strong>India Focus + E-Commerce &amp; Universal Tools</strong>`;
      } else if (activeReg === 'global') {
        labelEl.innerHTML = `${pinSvg} Showing: <strong>Global / US Focus + E-Commerce &amp; Universal Tools</strong>`;
      } else {
        labelEl.innerHTML = `${pinSvg} Showing: <strong>E-Commerce &amp; Sellers First + All Tools</strong>`;
      }
    }

    if (!sections.length) return;

    const visibleUniqueUrls = new Set();
    const sectionCounts = {};

    sections.forEach(sec => {
      const secRegion = sec.dataset.region || 'both';
      const secAllowed = isRegionMatch(secRegion, activeReg);
      let visibleInSec = 0;

      sec.querySelectorAll('.tool-card').forEach(card => {
        const cardRegion = card.dataset.region || secRegion || 'both';
        const showCard = secAllowed && isRegionMatch(cardRegion, activeReg);
        card.style.display = showCard ? '' : 'none';
        card.dataset.regionHidden = showCard ? '0' : '1';
        if (showCard) {
          visibleInSec++;
          const href = card.getAttribute('href');
          if (href) visibleUniqueUrls.add(href);
        }
      });

      sec.style.display = (secAllowed && visibleInSec > 0) ? '' : 'none';
      const catKey = sec.dataset.category || sec.id.replace('cat-', '');
      sectionCounts[catKey] = visibleInSec;

      const badgePill = sec.querySelector('.category-badge-pill');
      if (badgePill) {
        badgePill.textContent = sec.id === 'cat-new'
          ? `${visibleInSec} New`
          : `${visibleInSec} Tool${visibleInSec === 1 ? '' : 's'}`;
      }
    });

    navPills.forEach(pill => {
      const pReg = pill.dataset.region || 'both';
      const f = pill.dataset.filter;
      if (f === 'all') {
        pill.style.display = '';
        const cntEl = pill.querySelector('.cat-nav-count');
        if (cntEl) cntEl.textContent = String(visibleUniqueUrls.size || TOOLS.length);
        return;
      }
      const allowed = isRegionMatch(pReg, activeReg) && (sectionCounts[f] > 0);
      pill.style.display = allowed ? '' : 'none';
      const cntEl = pill.querySelector('.cat-nav-count');
      if (cntEl && typeof sectionCounts[f] === 'number') {
        cntEl.textContent = String(sectionCounts[f]);
      }
    });

    const heroToolStat = document.getElementById('heroToolCount') || document.querySelector('.hero-stat:first-child .hero-stat-number');
    if (heroToolStat) {
      heroToolStat.textContent = `${TOOLS.length}+`;
    }
  }

  /* ───────── CATEGORY NAVIGATION & SECTIONS (Allinone Style) ───────── */
  function initCategoryFilter() {
    const navPills = document.querySelectorAll('.cat-nav-pill');
    const sections = document.querySelectorAll('.category-section');

    // Bind homepage region & order switcher pills
    document.querySelectorAll('#regionSwitcherBar .region-pill[data-region-btn]').forEach(btn => {
      btn.addEventListener('click', () => {
        setActiveRegion(btn.dataset.regionBtn);
        if (btn.dataset.regionBtn === 'all') {
          setActiveOrder('default');
        }
      });
    });
    document.querySelectorAll('#regionSwitcherBar .region-pill[data-order-btn]').forEach(btn => {
      btn.addEventListener('click', () => {
        setActiveRegion('all');
        setActiveOrder(btn.dataset.orderBtn);
      });
    });

    applyHomepageOrder(getActiveOrder());
    applyHomepageRegionFilter(getActiveRegion());
    if (!navPills.length) return;

    // Click handler on navigation pills
    navPills.forEach(pill => {
      pill.addEventListener('click', (e) => {
        const targetFilter = pill.dataset.filter;
        navPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');

        if (targetFilter === 'all') {
          applyHomepageRegionFilter(getActiveRegion());
          const toolsRoot = document.getElementById('tools');
          if (toolsRoot) toolsRoot.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          // If user clicked a specific category, smooth scroll to it
          const targetSection = document.getElementById(`cat-${targetFilter}`);
          if (targetSection) {
            applyHomepageRegionFilter(getActiveRegion());
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    });

    // Scroll Spy: Highlight active category pill as user scrolls through sections
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && entry.target.style.display !== 'none') {
            const catId = entry.target.id;
            const filterKey = catId.replace('cat-', '');
            navPills.forEach(p => {
              if (p.dataset.filter === filterKey) {
                p.classList.add('active');
                // Scroll nav pill into view horizontally on mobile
                p.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
              } else {
                p.classList.remove('active');
              }
            });
          }
        });
      }, {
        rootMargin: '-20% 0px -70% 0px'
      });

      sections.forEach(s => observer.observe(s));
    }

    // Hero live filter across all categorized sections (respects active region)
    const heroInput = document.getElementById('heroSearchInput');
    if (heroInput) {
      heroInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (!query) {
          applyHomepageRegionFilter(getActiveRegion());
          return;
        }
        const activeReg = getActiveRegion();
        sections.forEach(sec => {
          const secRegion = sec.dataset.region || 'both';
          const secAllowed = isRegionMatch(secRegion, activeReg);
          let visibleCount = 0;
          const cards = sec.querySelectorAll('.tool-card');
          cards.forEach(card => {
            const cardRegion = card.dataset.region || secRegion || 'both';
            const allowed = secAllowed && isRegionMatch(cardRegion, activeReg);
            const title = (card.querySelector('h3')?.textContent || '').toLowerCase();
            const desc = (card.querySelector('p')?.textContent || '').toLowerCase();
            const tags = (card.dataset.tags || '').toLowerCase();
            const matches = allowed && (title.includes(query) || desc.includes(query) || tags.includes(query));
            card.style.display = matches ? '' : 'none';
            if (matches) visibleCount++;
          });
          sec.style.display = visibleCount > 0 ? '' : 'none';
        });
      });
    }
  }

  /* ───────── BACK TO TOP ───────── */
  function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 400) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ───────── FAQ ACCORDION ───────── */
  function initFAQ() {
    document.addEventListener('click', (e) => {
      const question = e.target.closest('.faq-question');
      if (!question) return;

      const item = question.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      
      // Close all
      document.querySelectorAll('.faq-item.open').forEach(i => {
        if (i !== item) i.classList.remove('open');
      });

      item.classList.toggle('open', !wasOpen);
    });
  }

  /* ───────── TOAST NOTIFICATION SYSTEM ───────── */
  window.showToast = function(message, type = 'success', duration = 3000) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const icons = {
      success: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg>',
      error: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#DC2626" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>',
      warning: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D97706" stroke-width="2"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
      info: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>'
    };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `${icons[type] || icons.info}<span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = `slideOutRight var(--duration-normal) var(--ease-out) forwards`;
      setTimeout(() => toast.remove(), 300);
    }, duration);
  };

  /* ───────── FILE SIZE FORMATTER ───────── */
  window.formatFileSize = function(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  /* ───────── DOWNLOAD HELPER & UNIVERSAL BRANDING ───────── */
  window.formatDownloadName = function(filename) {
    if (!filename || typeof filename !== 'string') return 'file ( alltoolsinone )';
    
    let name = filename.trim();
    name = name
      .replace(/sarkaritools\.in/gi, 'alltoolsinone')
      .replace(/sarkaritools/gi, 'alltoolsinone')
      .replace(/sarkari[-_]?tools/gi, 'alltoolsinone')
      .replace(/^sarkari[-_]/gi, '')
      .replace(/[-_]sarkari/gi, '')
      .replace(/sarkari/gi, 'alltoolsinone');

    const lastDot = name.lastIndexOf('.');
    let base = name;
    let ext = '';
    if (lastDot > 0 && lastDot < name.length - 1) {
      base = name.substring(0, lastDot).trim();
      ext = name.substring(lastDot);
    }

    if (!base.includes('( alltoolsinone )')) {
      base = `${base} ( alltoolsinone )`;
    }

    return base + ext;
  };

  window.downloadFile = function(blob, filename) {
    if (!blob) return;
    let safeName = filename || 'download';
    if (!/\.[a-zA-Z0-9]+$/.test(safeName)) {
      const mime = (blob.type || '').toLowerCase();
      let ext = 'jpg';
      if (mime.includes('png')) ext = 'png';
      else if (mime.includes('webp')) ext = 'webp';
      else if (mime.includes('svg')) ext = 'svg';
      else if (mime.includes('gif')) ext = 'gif';
      else if (mime.includes('pdf')) ext = 'pdf';
      else if (mime.includes('zip')) ext = 'zip';
      else if (mime.includes('mp4')) ext = 'mp4';
      safeName += '.' + ext;
    }

    safeName = window.formatDownloadName(safeName);

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = safeName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    // Retain blob URL for 60s so Chromium does not discard download filename and fallback to raw UUID
    setTimeout(() => {
      try { URL.revokeObjectURL(url); } catch (e) {}
    }, 60000);
  };

  // Universal Download Interceptor: ensures EVERY file downloaded across all tools
  // always carries the '( alltoolsinone )' branding and never leaks old names
  if (typeof HTMLAnchorElement !== 'undefined' && HTMLAnchorElement.prototype) {
    const origAnchorClick = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function() {
      const dl = this.getAttribute('download') || this.download;
      if (dl && window.formatDownloadName) {
        const formatted = window.formatDownloadName(dl);
        this.download = formatted;
        this.setAttribute('download', formatted);
      }
      return origAnchorClick.apply(this, arguments);
    };
  }

  document.addEventListener('click', function(e) {
    const a = e.target && e.target.closest ? e.target.closest('a[download]') : null;
    if (a && window.formatDownloadName) {
      const dl = a.getAttribute('download') || a.download;
      if (dl) {
        const formatted = window.formatDownloadName(dl);
        a.download = formatted;
        a.setAttribute('download', formatted);
      }
    }
  }, true);

  /* ───────── ANONYMOUS FEEDBACK SYSTEM ───────── */
  function initFeedbackSystem() {
    // 1. Inject Feedback Modal Backdrop if not already present
    if (!document.getElementById('feedbackModalBackdrop')) {
      const modalBackdrop = document.createElement('div');
      modalBackdrop.className = 'feedback-modal-backdrop';
      modalBackdrop.id = 'feedbackModalBackdrop';
      modalBackdrop.innerHTML = `
        <div class="feedback-modal-box">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: var(--space-4);">
            <div>
              <span class="feedback-badge">🔒 100% Anonymous • No Login Required</span>
              <h3 style="font-size: 1.25rem; font-family: var(--font-heading); color: var(--navy); margin: 4px 0 0 0;">Community Feedback & Ideas</h3>
            </div>
            <button type="button" id="btnCloseFeedbackModal" style="background: none; border: none; font-size: 22px; cursor: pointer; color: var(--gray-500); padding: 4px 8px;" aria-label="Close modal">✕</button>
          </div>
          <p style="font-size: 13px; color: var(--gray-600); margin-bottom: 16px; line-height: 1.5;">
            Found an issue, need a specific SSC/UPSC exam format, or have an idea? Tell us directly without needing any Gmail or Google account.
          </p>
          <form id="modalFeedbackForm">
            <div class="form-group" style="margin-bottom: 12px; width: 100%;">
              <label class="form-label" for="modalFeedbackType">Feedback Type</label>
              <select id="modalFeedbackType" class="form-select" style="width: 100%;">
                <option value="🐞 Bug / Problem Report">🐞 Bug / Problem Report</option>
                <option value="💡 Request New Tool">💡 Request a New Tool or Exam Preset</option>
                <option value="⚡ Feature Improvement">⚡ Feature Improvement</option>
                <option value="💬 General Suggestion">💬 General Suggestion</option>
              </select>
            </div>
            <div class="form-group" style="margin-bottom: 12px; width: 100%;">
              <label class="form-label" for="modalFeedbackMsg">Message / Details *</label>
              <textarea id="modalFeedbackMsg" class="form-textarea" rows="4" placeholder="Explain the problem or tool you need... (e.g. Please add 20KB preset for Delhi Police)" style="width: 100%; min-height: 100px;" required></textarea>
            </div>
            <div class="form-group" style="margin-bottom: 16px; width: 100%;">
              <label class="form-label" for="modalFeedbackAuthor">Your Name / Telegram (Optional)</label>
              <input type="text" id="modalFeedbackAuthor" class="form-input" placeholder="Anonymous (Leave blank for total privacy)" style="width: 100%;">
            </div>
            <div style="display: flex; justify-content: flex-end; gap: 8px;">
              <button type="button" id="btnCancelFeedbackModal" class="btn btn-outline">Cancel</button>
              <button type="submit" class="btn btn-primary">Submit Feedback</button>
            </div>
          </form>
        </div>
      `;
      document.body.appendChild(modalBackdrop);

      // Modal close events
      const closeModal = () => modalBackdrop.classList.remove('active');
      document.getElementById('btnCloseFeedbackModal').addEventListener('click', closeModal);
      document.getElementById('btnCancelFeedbackModal').addEventListener('click', closeModal);
      modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) closeModal();
      });
    }

    // 2. Open triggers
    document.querySelectorAll('.open-feedback-trigger').forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const pageSection = document.getElementById('anonymousFeedbackSection');
        if (pageSection) {
          pageSection.scrollIntoView({ behavior: 'smooth' });
          const inp = pageSection.querySelector('textarea');
          if (inp) inp.focus();
        } else {
          ensureFeedbackModal();
          const backdrop = document.getElementById('feedbackModalBackdrop');
          if (backdrop) backdrop.classList.add('active');
        }
      });
    });

    // Helper: Save feedback payload
    function saveFeedback(type, message, author) {
      if (!message || message.trim().length < 4) {
        if (window.showToast) window.showToast('Please enter at least 4 characters of feedback.', 'warning');
        return false;
      }

      const stored = JSON.parse(localStorage.getItem('sarkari_user_feedback') || '[]');
      const newEntry = {
        id: 'FB-' + Date.now().toString().slice(-6),
        type: type,
        message: message.trim(),
        author: (author && author.trim()) ? author.trim() : 'Anonymous User',
        timestamp: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })
      };

      stored.unshift(newEntry);
      localStorage.setItem('sarkari_user_feedback', JSON.stringify(stored));

      if (window.showToast) {
        window.showToast('Feedback submitted anonymously! Thank you.', 'success');
      }

      renderFeedbackHistory();
      return true;
    }

    // 3. Modal Form Submit
    const modalForm = document.getElementById('modalFeedbackForm');
    if (modalForm) {
      modalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const type = document.getElementById('modalFeedbackType').value;
        const msg = document.getElementById('modalFeedbackMsg').value;
        const author = document.getElementById('modalFeedbackAuthor').value;

        if (saveFeedback(type, msg, author)) {
          modalForm.reset();
          document.getElementById('feedbackModalBackdrop').classList.remove('active');
        }
      });
    }

    // 4. On-page Form Submit (for index.html)
    const pageForm = document.getElementById('pageFeedbackForm');
    if (pageForm) {
      pageForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const type = document.getElementById('pageFeedbackType').value;
        const msg = document.getElementById('pageFeedbackMsg').value;
        const author = document.getElementById('pageFeedbackAuthor').value;

        if (saveFeedback(type, msg, author)) {
          pageForm.reset();
        }
      });
    }

    // Render Recent Submissions History (if container exists on page)
    function renderFeedbackHistory() {
      const historyContainer = document.getElementById('feedbackHistoryList');
      if (!historyContainer) return;

      const stored = JSON.parse(localStorage.getItem('sarkari_user_feedback') || '[]');
      if (stored.length === 0) {
        historyContainer.innerHTML = '<p style="color: var(--gray-500); font-size: 13px; font-style: italic;">No feedback submitted in this session yet.</p>';
        return;
      }

      historyContainer.innerHTML = stored.slice(0, 5).map(item => `
        <div class="feedback-history-item">
          <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
            <strong style="color: var(--navy);">${item.type}</strong>
            <span style="font-size: 11px; color: var(--gray-500);">${item.timestamp}</span>
          </div>
          <div style="color: var(--gray-800); margin-bottom: 4px;">${item.message.replace(/</g, '&lt;')}</div>
          <div style="font-size: 11px; color: var(--gray-500);">By: <strong>${item.author}</strong> <span style="color:#059669;">• Recorded Locally</span></div>
        </div>
      `).join('');
    }

    renderFeedbackHistory();
  }

  /* ───────── INITIALIZATION ───────── */
  function init() {
    // Check if running in embed mode (?embed=true) for viral backlink widgets
    if (window.location.search.includes('embed=true')) {
      document.documentElement.classList.add('is-embedded');
      document.body.style.background = 'transparent';
      document.body.style.padding = '10px';
      const hEl = document.getElementById('header-placeholder');
      const fEl = document.getElementById('footer-placeholder');
      const faqEl = document.querySelector('.faq-section');
      const relEl = document.querySelector('.related-tools');
      const heroEl = document.querySelector('.tool-hero, .hero-section');
      if (hEl) hEl.style.display = 'none';
      if (fEl) fEl.style.display = 'none';
      if (faqEl) faqEl.style.display = 'none';
      if (relEl) relEl.style.display = 'none';
      if (heroEl) heroEl.style.display = 'none';
      return;
    }

    // Inject header & footer if placeholders exist and not already rendered
    const headerEl = document.getElementById('header-placeholder');
    const footerEl = document.getElementById('footer-placeholder');
    
    if (headerEl && !document.getElementById('siteHeader')) headerEl.innerHTML = renderHeader();
    if (footerEl && !document.querySelector('.site-footer')) footerEl.innerHTML = renderFooter();

    // Theme toggle (sun/moon) — top right corner of header
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        const dark = document.body.classList.toggle('dark');
        document.documentElement.classList.toggle('dark', dark);
        try { localStorage.setItem('skt-theme', dark ? 'dark' : 'light'); } catch (e) { /* private mode */ }
      });
    }

    // Dynamic Seasonal Theme UI, Snowfall, Lights & Holiday Arcade
    initSeasonalThemeSystem();

    // Upgrade static emojis in cards/pills/headers to crisp SVG icons
    upgradeDomIconsToSvg();

    // Initialize all modules
    initHeaderScroll();
    initMobileMenu();
    initSearch();
    initCategoryFilter();
    initScrollReveal();
    initBackToTop();
    initFAQ();
    initFeedbackSystem();
    // Universal smooth scroll chaining & wheel trap prevention
    initScrollChaining();


    // Live Hero Tool Counter (always dynamically reflects total tools in catalog)
    const heroToolStat = document.getElementById('heroToolCount') || document.querySelector('.hero-stat:first-child .hero-stat-number');
    if (heroToolStat) {
      heroToolStat.textContent = `${TOOLS.length}+`;
    }

    // Initial tool grid render
    const grid = document.getElementById('toolsGrid');
    if (grid) {
      if (grid.children.length === 0) {
        renderToolsGrid('all');
      } else {
        grid.classList.add('visible');
      }
    }
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  
  // ── Universal Smooth Scroll Chaining & Wheel Trap Prevention ──
  function initScrollChaining() {
    const hasStickyPanels = document.querySelector('.split-layout, .tool-split-output, .qr-preview-column, .preview-panel');
    if (!hasStickyPanels) return;
    window.addEventListener('wheel', function (e) {
      // 1. If active element is a number input, blur it so wheel doesn't get trapped changing values
      if (document.activeElement && document.activeElement.type === 'number') {
        document.activeElement.blur();
      }

      // 2. If scrolling over a sticky preview/output container or preview panel
      const stickyCol = e.target.closest && e.target.closest('.split-layout > :nth-child(2), .tool-split-output, .qr-preview-column, .preview-panel');
      if (stickyCol) {
        const isAtBottom = stickyCol.scrollTop + stickyCol.clientHeight >= stickyCol.scrollHeight - 2;
        const isAtTop = stickyCol.scrollTop <= 0;
        const cannotScroll = stickyCol.scrollHeight <= stickyCol.clientHeight;

        if (cannotScroll || (e.deltaY > 0 && isAtBottom) || (e.deltaY < 0 && isAtTop)) {
          window.scrollBy({ top: e.deltaY, left: 0, behavior: 'auto' });
        }
      }
    }, { passive: true });
  }

  // Expose TOOLS for other scripts
  window.ALLTOOLSINONE_TOOLS = TOOLS;
  window.ALL_TOOLS = TOOLS;
  window.SARKARI_TOOLS = TOOLS;
  window.ALLTOOLSINONE_CATEGORIES = CATEGORIES;
  window.ALL_CATEGORIES = CATEGORIES;
  window.SARKARI_CATEGORIES = CATEGORIES;


  /* ───────── VIRAL EMBED & SHARE WIDGET FOR OFF-PAGE BACKLINKS ───────── */
  function initEmbedWidget() {
    if (!window.location.pathname.includes('/tools/') || window.location.search.includes('embed=true')) return;

    const toolName = document.querySelector('h1')?.textContent?.trim() || document.title.split('-')[0]?.trim() || 'Tool';
    const currentUrl = window.location.href.split('?')[0];
    const embedUrl = currentUrl + '?embed=true';

    const embedHtml = `
      <!-- Floating Embed / Share Pill -->
      <div id="embedSharePill" style="position: fixed; bottom: 24px; left: 24px; z-index: 999; display: flex; align-items: center; gap: 8px;">
        <button id="btnOpenEmbedModal" type="button" style="display: flex; align-items: center; gap: 6px; background: var(--white, #ffffff); color: var(--navy, #0f172a); border: 1.5px solid var(--gray-300, #cbd5e1); border-radius: 999px; padding: 8px 14px; font-size: 12px; font-weight: 600; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.08); transition: all 0.2s ease;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" stroke-width="2.5"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
          <span>Embed / Share Tool</span>
        </button>
      </div>

      <!-- Embed Modal Backdrop -->
      <div id="embedModalBackdrop" style="display: none; position: fixed; inset: 0; background: rgba(15, 23, 42, 0.6); z-index: 9999; align-items: center; justify-content: center; padding: 16px; backdrop-filter: blur(2px);">
        <div style="background: var(--white, #ffffff); border-radius: 16px; max-width: 540px; width: 100%; padding: 24px; box-shadow: 0 20px 40px rgba(0,0,0,0.2); position: relative; border: 1px solid var(--gray-200, #e2e8f0);">
          <button id="btnCloseEmbedModal" style="position: absolute; top: 16px; right: 16px; background: transparent; border: none; font-size: 20px; color: var(--gray-400, #94a3b8); cursor: pointer; line-height: 1;">&times;</button>
          
          <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 12px;">
            <div style="width: 36px; height: 36px; border-radius: 10px; background: #e0e7ff; color: #4f46e5; display: flex; align-items: center; justify-content: center; font-size: 18px;">🔗</div>
            <div>
              <h3 style="margin: 0; font-size: 17px; font-weight: 700; color: var(--navy, #0f172a);">Embed on Your Website</h3>
              <p style="margin: 2px 0 0; font-size: 12px; color: var(--gray-500, #64748b);">Add this free tool directly to your blog, school portal, or website</p>
            </div>
          </div>

          <div style="margin-bottom: 16px;">
            <label style="display: block; font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--gray-500, #64748b); margin-bottom: 6px;">HTML Embed Code (With Free Attribution)</label>
            <textarea id="txtEmbedSnippet" readonly rows="4" style="width: 100%; font-family: monospace; font-size: 11px; padding: 10px; border: 1.5px solid var(--gray-200, #e2e8f0); border-radius: 8px; background: #f8fafc; color: #334155; resize: none; box-sizing: border-box;"></textarea>
          </div>

          <div style="display: flex; gap: 10px; justify-content: flex-end;">
            <button id="btnCopyEmbedSnippet" type="button" class="btn btn-primary" style="font-size: 13px; padding: 8px 18px; display: flex; align-items: center; gap: 6px;">
              <span>📋</span> <span id="txtCopyLabel">Copy Embed Code</span>
            </button>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', embedHtml);

    const btnOpen = document.getElementById('btnOpenEmbedModal');
    const btnClose = document.getElementById('btnCloseEmbedModal');
    const backdrop = document.getElementById('embedModalBackdrop');
    const textarea = document.getElementById('txtEmbedSnippet');
    const btnCopy = document.getElementById('btnCopyEmbedSnippet');
    const copyLabel = document.getElementById('txtCopyLabel');

    const snippetText = `<iframe src="${embedUrl}" width="100%" height="600" frameborder="0" style="border:1px solid #e2e8f0;border-radius:12px;max-width:800px;"></iframe>\n<p style="font-size:11px;color:#64748b;font-family:sans-serif;margin-top:6px;">Powered by <a href="${currentUrl}" target="_blank" rel="noopener" style="color:#4f46e5;text-decoration:underline;">AllToolsInOne ${toolName}</a></p>`;

    if (textarea) textarea.value = snippetText;

    btnOpen?.addEventListener('click', () => {
      if (backdrop) backdrop.style.display = 'flex';
    });

    btnClose?.addEventListener('click', () => {
      if (backdrop) backdrop.style.display = 'none';
    });

    backdrop?.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.style.display = 'none';
    });

    btnCopy?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(snippetText);
        if (copyLabel) copyLabel.textContent = 'Copied to Clipboard!';
        setTimeout(() => { if (copyLabel) copyLabel.textContent = 'Copy Embed Code'; }, 2500);
      } catch (err) {
        if (textarea) {
          textarea.select();
          document.execCommand('copy');
          if (copyLabel) copyLabel.textContent = 'Copied to Clipboard!';
          setTimeout(() => { if (copyLabel) copyLabel.textContent = 'Copy Embed Code'; }, 2500);
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEmbedWidget);
  } else {
    initEmbedWidget();
  }


  /* ───────── AUTOMATIC CROSS-PROMOTION: DYNAMIC CATEGORY RELATED TOOLS ───────── */
  const CATEGORY_AFFINITY = {
    ecommerce: ['image', 'seo', 'calculator', 'document'],
    image: ['ecommerce', 'pdf', 'video'],
    pdf: ['document', 'image'],
    calculator: ['global', 'ecommerce'],
    global: ['calculator', 'utility'],
    video: ['image', 'social'],
    seo: ['ecommerce', 'utility', 'social'],
    social: ['image', 'video', 'seo'],
    document: ['pdf', 'utility'],
    utility: ['seo', 'document', 'global'],
    exam: ['image', 'pdf', 'document'],
    gifts: ['social', 'image', 'games'],
    games: ['gifts', 'social', 'global', 'image']
  };

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function pickDynamicRelatedTools(currentTool, currentFile) {
    const currentCategory = currentTool ? currentTool.category : 'utility';
    const isSelf = (t) => (t.url || '').split('/').pop() === currentFile || (currentTool && t.id === currentTool.id);

    const sameCategory = TOOLS.filter(t => !isSelf(t) && t.category === currentCategory);
    const ecomExtraIds = currentCategory === 'ecommerce'
      ? new Set(['bg-remover', 'barcode-generator', 'invoice-maker', 'gst-calculator', 'image-enhancer', 'image-resizer'])
      : new Set();

    let primaryPool = sameCategory.slice();
    if (ecomExtraIds.size) {
      TOOLS.forEach(t => {
        if (!isSelf(t) && ecomExtraIds.has(t.id) && !primaryPool.some(p => p.id === t.id)) {
          primaryPool.push(t);
        }
      });
    }

    // Ensure rich variety for rotation (>= 8 candidates when available)
    if (primaryPool.length < 8) {
      const affinityCats = CATEGORY_AFFINITY[currentCategory] || [];
      affinityCats.forEach(cat => {
        TOOLS.forEach(t => {
          if (!isSelf(t) && t.category === cat && !primaryPool.some(p => p.id === t.id)) {
            primaryPool.push(t);
          }
        });
      });
    }

    // Filter down to Tier-1 if Tier-1 itself already has >= 7 distinct tools so strictly same-category rotates cleanly
    let candidatePool = sameCategory.length >= 7 ? sameCategory : primaryPool;
    if (candidatePool.length < 4) {
      candidatePool = candidatePool.concat(TOOLS.filter(t => !isSelf(t) && !candidatePool.some(p => p.id === t.id)));
    }

    const storageKey = `alltoolsinone_prev_rel_${currentTool ? currentTool.id : currentFile}`;
    let prevIds = [];
    try {
      const raw = sessionStorage.getItem(storageKey);
      if (raw) prevIds = JSON.parse(raw) || [];
    } catch (e) {}

    let chosen = [];
    if (candidatePool.length > 4 && prevIds.length) {
      const prevSet = new Set(prevIds);
      const freshPool = candidatePool.filter(t => !prevSet.has(t.id));
      const oldPool = candidatePool.filter(t => prevSet.has(t.id));
      chosen = shuffleArray(freshPool).concat(shuffleArray(oldPool)).slice(0, 4);
    } else {
      chosen = shuffleArray(candidatePool).slice(0, 4);
    }

    try {
      sessionStorage.setItem(storageKey, JSON.stringify(chosen.map(t => t.id)));
    } catch (e) {}

    return chosen;
  }

  function renderRelatedInnerHtml(toolsList, categoryLabel) {
    const cardsHtml = toolsList.map(tool => {
      const hrefUrl = '/' + (tool.url || '').replace(/^\/+/, '');
      const bgCls = tool.iconBg || 'utility-tools';
      return `
        <a href="${hrefUrl}" class="related-tool-card">
          <div class="related-tool-card-top">
            <div class="related-tool-card-icon ${bgCls}">${getToolIconSvg(tool.id, tool.category)}</div>
            <div class="related-tool-card-title">${tool.name}</div>
          </div>
          <p class="related-tool-card-desc">${tool.description}</p>
          <div class="related-tool-card-foot">
            <span>${tool.categoryLabel || 'Utility'}</span>
            <span>Open Tool &rarr;</span>
          </div>
        </a>
      `;
    }).join('');

    return `
      <div class="related-tools-header">
        <div>
          <h3 class="related-tools-heading">
            ${getUiSvg('zap')} <span>Related ${categoryLabel ? categoryLabel + ' ' : ''}Suggestions</span>
          </h3>
          <p class="related-tools-sub">Dynamically matched from the same category — refreshes with new picks on each visit</p>
        </div>
        <div class="related-tools-actions">
          <button type="button" class="btn-refresh-related" id="btnRefreshRelated" title="Show different tools in this category">${getUiSvg('refreshCw')} Shuffle Suggestions</button>
          <a href="/tools.html${toolsList[0]?.category ? `?category=${toolsList[0].category}` : ''}" class="related-explore-link">Explore All &rarr;</a>
        </div>
      </div>
      <div class="related-tools-grid">
        ${cardsHtml}
      </div>
    `;
  }

  function initRelatedToolsSection() {
    if (!window.location.pathname.includes('/tools/') || window.location.search.includes('embed=true')) return;

    const currentPath = window.location.pathname;
    const currentFile = currentPath.substring(currentPath.lastIndexOf('/') + 1);
    const currentTool = TOOLS.find(t => (t.url || '').split('/').pop() === currentFile || t.id === currentFile.replace('.html', ''));
    const categoryLabel = currentTool ? (currentTool.categoryLabel || 'Category') : 'Utility';

    let sectionEl = document.getElementById('dynamicRelatedTools');
    if (!sectionEl) {
      sectionEl = document.createElement('section');
      sectionEl.id = 'dynamicRelatedTools';
      sectionEl.className = 'related-tools-section';
      const faqSection = document.querySelector('.faq-section');
      const containerEl = document.querySelector('main .tool-container') || document.querySelector('main');
      const footerEl = document.getElementById('footer-placeholder');
      if (faqSection && faqSection.parentNode) {
        faqSection.parentNode.insertBefore(sectionEl, faqSection);
      } else if (containerEl) {
        containerEl.appendChild(sectionEl);
      } else if (footerEl && footerEl.parentNode) {
        footerEl.parentNode.insertBefore(sectionEl, footerEl);
      } else {
        document.body.appendChild(sectionEl);
      }
    } else {
      sectionEl.className = 'related-tools-section';
    }

    const renderDynamic = () => {
      const picks = pickDynamicRelatedTools(currentTool, currentFile);
      if (!picks.length) return;
      sectionEl.innerHTML = renderRelatedInnerHtml(picks, categoryLabel);
      const refreshBtn = document.getElementById('btnRefreshRelated');
      if (refreshBtn) {
        refreshBtn.addEventListener('click', renderDynamic);
      }
    };

    renderDynamic();
  }


  /* ───────── RECENTLY VIEWED & MOST USED TRACKING ───────── */
  const MOST_USED_STORAGE_KEY = 'alltoolsinone_tool_usage_v1';
  const RECENT_TOOLS_STORAGE_KEY = 'alltoolsinone_recent_tools_v1';
  const STARTER_RECENT_IDS = [
    'ebay-etsy-keyword-research',
    'marketplace-profit-calculator',
    'ecommerce-image-studio',
    'marketplace-listing-seo',
    'image-metadata-editor'
  ];
  const CURATED_MOST_USED = [
    { id: 'ebay-etsy-keyword-research', sub: 'Etsy & eBay Keywords · 20 Titles · 13 Tags', badge: 'New Studio', baseScore: 100 },
    { id: 'marketplace-profit-calculator', sub: 'Meesho · Flipkart · Amazon · Etsy · eBay', badge: 'Top Seller', baseScore: 98 },
    { id: 'ecommerce-image-studio', sub: '2000×2000 White · 3:4 · 4:3 Batch ZIP', badge: 'Catalog Pro', baseScore: 96 },
    { id: 'marketplace-listing-seo', sub: 'Etsy 13 Tags · Amazon 249B · SKU CSV', badge: 'SEO + SKU', baseScore: 94 },
    { id: 'image-metadata-editor', sub: 'Etsy AI-Safe · Optical sRGB & EXIF', badge: 'Etsy Studio', baseScore: 92 },
    { id: 'product-research', sub: 'Winning Niches · Breakeven ROAS', badge: 'Trending', baseScore: 90 },
    { id: 'bg-remover', sub: 'Instant Clean Cutout for Catalogs', badge: 'Seller Pick', baseScore: 87 },
    { id: 'barcode-generator', sub: 'EAN-13 · CODE128 · FNSKU Labels', badge: 'Warehouse', baseScore: 85 },
    { id: 'invoice-maker', sub: 'GST Billing · HSN · PDF Receipts', badge: 'Billing', baseScore: 83 },
    { id: 'pdf-compressor', sub: 'Shrink PDFs to 50KB / 100KB / 200KB', badge: 'Most Used', baseScore: 81 }
  ];

  function resolveToolIdFromHref(href) {
    if (!href) return null;
    const clean = href.split('?')[0].split('#')[0];
    const file = clean.split('/').pop();
    if (!file) return null;
    const matched = TOOLS.find(t => (t.url || '').split('/').pop() === file || t.id === file.replace('.html', ''));
    return matched ? matched.id : null;
  }

  function recordToolUsage(toolId) {
    if (!toolId) return;
    try {
      const raw = localStorage.getItem(MOST_USED_STORAGE_KEY);
      const map = raw ? JSON.parse(raw) : {};
      map[toolId] = (parseInt(map[toolId], 10) || 0) + 1;
      localStorage.setItem(MOST_USED_STORAGE_KEY, JSON.stringify(map));
    } catch (e) {}

    try {
      const rawRec = localStorage.getItem(RECENT_TOOLS_STORAGE_KEY);
      let list = rawRec ? JSON.parse(rawRec) : [];
      if (!Array.isArray(list)) list = [];
      const existing = list.find(entry => entry && entry.id === toolId);
      const nextVisits = existing ? ((parseInt(existing.visits, 10) || 1) + 1) : 1;
      list = [{ id: toolId, ts: Date.now(), visits: nextVisits }]
        .concat(list.filter(entry => entry && entry.id && entry.id !== toolId))
        .slice(0, 20);
      localStorage.setItem(RECENT_TOOLS_STORAGE_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function formatRelativeTime(ts) {
    if (!ts) return 'Recent';
    const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diffSec < 60) return 'Just now';
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    const diffDay = Math.floor(diffHr / 24);
    return diffDay === 1 ? 'Yesterday' : `${diffDay}d ago`;
  }

  const SHORT_TOOL_TITLES = {
    'ebay-etsy-keyword-research': 'eBay & Etsy Keyword Studio',
    'marketplace-profit-calculator': 'Marketplace Profit & RTO',
    'ecommerce-image-studio': 'Product Image Studio',
    'image-metadata-editor': 'Etsy Metadata & Color Studio',
    'marketplace-listing-seo': 'Listing SEO & SKU Builder',
    'product-research': 'Product Research & ROAS',
    'pdf-compressor': 'PDF Size Compressor',
    'bg-remover': 'AI Background Remover',
    'ssc-photo-resizer': 'SSC & Exam Photo Resizer',
    'tdee-calculator': 'TDEE & Macro Calculator',
    'barcode-generator': 'Barcode & FNSKU Labels',
    'santa-gift-dash': 'Santa Rooftop Gift Dash',
    'christmas-tree-arcade': 'Christmas Tree & Memory',
    'wheel-of-names': 'Secret Santa Spinner',
    'invoice-maker': 'GST Seller Invoice Maker'
  };

  function getConciseTitle(tool) {
    if (!tool) return '';
    if (SHORT_TOOL_TITLES[tool.id]) return SHORT_TOOL_TITLES[tool.id];
    const clean = (tool.name || '').split('(')[0].trim();
    return clean.length > 30 ? clean.slice(0, 29).trim() + '…' : clean;
  }

  function renderHeroRecentlyViewed() {
    const listEl = document.getElementById('heroRecentList');
    if (!listEl) return;

    const statusBadge = document.getElementById('heroRecentStatus');
    const subEl = document.getElementById('heroRecentSub');
    const clearBtn = document.getElementById('btnClearRecent');

    let recentList = [];
    try {
      const raw = localStorage.getItem(RECENT_TOOLS_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) {
        recentList = parsed.filter(item => item && item.id && TOOLS.some(t => t.id === item.id));
      }
    } catch (e) {}

    const hasHistory = recentList.length > 0;
    if (clearBtn) clearBtn.style.display = hasHistory ? 'inline-flex' : 'none';

    const footerAllLink = document.querySelector('.hero-recent-footer a[href*="tools.html"]');
    if (footerAllLink) footerAllLink.textContent = `Browse All ${TOOLS.length}+ →`;
    const mostUsedFooterLink = document.querySelector('.most-used-footer a[href*="tools.html"]');
    if (mostUsedFooterLink) mostUsedFooterLink.textContent = `All ${TOOLS.length}+ Tools →`;

    if (hasHistory) {
      if (statusBadge) statusBadge.textContent = `${recentList.length} Visited`;
      if (subEl) subEl.textContent = 'Resume your recent tools';
      listEl.innerHTML = recentList.slice(0, 5).map(entry => {
        const tool = TOOLS.find(t => t.id === entry.id);
        if (!tool) return '';
        const rel = formatRelativeTime(entry.ts);
        const bgCls = tool.iconBg || 'utility-tools';
        return `
          <a href="${getToolUrl(tool)}" class="hero-recent-item" aria-label="${tool.name}">
            <span class="hero-recent-icon ${bgCls}">${getToolIconSvg(tool.id, tool.category)}</span>
            <div class="hero-recent-meta">
              <div class="hero-recent-name">${getConciseTitle(tool)}</div>
              <div class="hero-recent-cat">${tool.categoryLabel || 'Utility'}${entry.visits > 1 ? ` · ${entry.visits}×` : ''}</div>
            </div>
            <span class="hero-recent-time">${rel}</span>
          </a>
        `;
      }).join('');
    } else {
      if (statusBadge) statusBadge.textContent = 'Quick Start';
      if (subEl) subEl.textContent = 'Your visited tools appear here';
      listEl.innerHTML = STARTER_RECENT_IDS.map(id => {
        const tool = TOOLS.find(t => t.id === id);
        if (!tool) return '';
        const bgCls = tool.iconBg || 'utility-tools';
        return `
          <a href="${getToolUrl(tool)}" class="hero-recent-item" aria-label="${tool.name}">
            <span class="hero-recent-icon ${bgCls}">${getToolIconSvg(tool.id, tool.category)}</span>
            <div class="hero-recent-meta">
              <div class="hero-recent-name">${getConciseTitle(tool)}</div>
              <div class="hero-recent-cat">${tool.categoryLabel || 'Utility'}</div>
            </div>
            <span class="hero-recent-time">→</span>
          </a>
        `;
      }).join('');
    }
  }

  function renderMostUsedSidebar() {
    const mount = document.getElementById('mostUsedList');
    if (!mount) return;

    let usageMap = {};
    try {
      const raw = localStorage.getItem(MOST_USED_STORAGE_KEY);
      if (raw) usageMap = JSON.parse(raw) || {};
    } catch (e) {}

    const combinedMap = new Map();
    CURATED_MOST_USED.forEach(item => {
      const tool = TOOLS.find(t => t.id === item.id);
      if (!tool) return;
      const clicks = parseInt(usageMap[item.id], 10) || 0;
      combinedMap.set(item.id, {
        tool,
        sub: item.sub,
        badge: clicks > 0 ? `${clicks} used` : item.badge,
        score: item.baseScore + clicks * 15
      });
    });

    Object.entries(usageMap).forEach(([id, clicks]) => {
      if (combinedMap.has(id) || !clicks) return;
      const tool = TOOLS.find(t => t.id === id);
      if (!tool) return;
      combinedMap.set(id, {
        tool,
        sub: tool.categoryLabel || 'Utility',
        badge: `${clicks} used`,
        score: 70 + clicks * 15
      });
    });

    const ranked = Array.from(combinedMap.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);

    mount.innerHTML = ranked.map((entry, idx) => `
      <a href="${getToolUrl(entry.tool)}" class="most-used-item" aria-label="${entry.tool.name}">
        <span class="most-used-rank">${idx + 1}</span>
        <span class="most-used-icon ${entry.tool.iconBg || 'utility-tools'}">${getToolIconSvg(entry.tool.id, entry.tool.category)}</span>
        <div class="most-used-meta">
          <div class="most-used-name">${getConciseTitle(entry.tool)}</div>
          <div class="most-used-cat">${entry.sub}</div>
        </div>
        <span class="most-used-count-badge">${entry.badge}</span>
      </a>
    `).join('');
  }

  function initMostUsedSidebar() {
    // Track current tool or cyber-cafe page visit automatically
    const path = window.location.pathname || '';
    if (path.includes('/tools/') || path.endsWith('/cyber-cafe.html')) {
      const matchedId = resolveToolIdFromHref(path);
      if (matchedId) recordToolUsage(matchedId);
    }

    // Track clicks on any tool link across cards, Most Used, Recently Viewed & search results
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href*="tools/"], a[href*="cyber-cafe.html"]');
      if (!link) return;
      const matchedId = resolveToolIdFromHref(link.getAttribute('href') || '');
      if (matchedId) {
        recordToolUsage(matchedId);
      }
    });

    const clearBtn = document.getElementById('btnClearRecent');
    if (clearBtn) {
      clearBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        try { localStorage.removeItem(RECENT_TOOLS_STORAGE_KEY); } catch (err) {}
        renderHeroRecentlyViewed();
      });
    }

    // Wire collapsible right-side Recently Viewed Trigger & Drawer
    const recentDock = document.getElementById('heroRecentDock');
    const toggleRecentBtn = document.getElementById('btnToggleRecent');
    const closeRecentBtn = document.getElementById('btnCloseRecent');
    const recentCard = document.getElementById('heroRecentlyUsed');
    const setRecentOpen = (open) => {
      if (!recentCard || !toggleRecentBtn) return;
      if (open) {
        recentCard.removeAttribute('hidden');
        toggleRecentBtn.setAttribute('aria-expanded', 'true');
      } else {
        recentCard.setAttribute('hidden', '');
        toggleRecentBtn.setAttribute('aria-expanded', 'false');
      }
    };
    if (toggleRecentBtn && recentCard) {
      toggleRecentBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setRecentOpen(recentCard.hasAttribute('hidden'));
      });
    }
    if (closeRecentBtn) {
      closeRecentBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setRecentOpen(false);
      });
    }
    document.addEventListener('click', (e) => {
      if (recentDock && recentCard && !recentCard.hasAttribute('hidden') && !recentDock.contains(e.target)) {
        setRecentOpen(false);
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && recentCard && !recentCard.hasAttribute('hidden')) {
        setRecentOpen(false);
      }
    });

    // Refresh widgets when returning via Back button (bfcache restore) or switching tabs
    window.addEventListener('pageshow', () => {
      renderHeroRecentlyViewed();
      renderMostUsedSidebar();
    });
    window.addEventListener('focus', () => {
      renderHeroRecentlyViewed();
      renderMostUsedSidebar();
    });

    renderHeroRecentlyViewed();
    renderMostUsedSidebar();
  }

  /* ───────── DYNAMIC SEASONAL CONTROLLER (LIGHTS, SNOWFALL, SANTA & ARCADE) ───────── */

  function isSnowEnabled() {
    try {
      const saved = localStorage.getItem(SEASONAL_THEME_CONFIG.storageSnowKey);
      if (saved === 'off') return false;
      if (saved === 'on') return true;
    } catch (e) {}
    return !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function stopSnowfall() {
    if (snowAnimId) {
      cancelAnimationFrame(snowAnimId);
      snowAnimId = null;
    }
    if (snowPointerCleanup) {
      snowPointerCleanup();
      snowPointerCleanup = null;
    }
    const old = document.getElementById('seasonalSnowCanvas');
    if (old) old.remove();
  }

  function startSnowfall() {
    stopSnowfall();
    if (!isSnowEnabled()) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'seasonalSnowCanvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    const flakeCount = W < 640 ? 34 : 68;
    const flakes = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 1.5 + Math.random() * 2.8,
      vy: 26 + Math.random() * 44,
      vx: -14 + Math.random() * 28,
      wx: 0,
      wy: 0,
      alpha: 0.45 + Math.random() * 0.45,
      sway: Math.random() * Math.PI * 2
    }));

    let prevX = -999;
    let prevY = -999;
    const onMove = (e) => {
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      snowPointer.vx = prevX >= 0 ? Math.max(-40, Math.min(40, cx - prevX)) : 0;
      snowPointer.vy = prevY >= 0 ? Math.max(-40, Math.min(40, cy - prevY)) : 0;
      snowPointer.x = cx;
      snowPointer.y = cy;
      prevX = cx;
      prevY = cy;
      if (snowPointer.down && flakes.length < 95) {
        flakes.push({
          x: cx + (Math.random() - 0.5) * 18,
          y: cy + (Math.random() - 0.5) * 18,
          r: 1.8 + Math.random() * 2.2,
          vy: 24 + Math.random() * 34,
          vx: snowPointer.vx * 1.4 + (Math.random() - 0.5) * 24,
          wx: 0,
          wy: 0,
          alpha: 0.9,
          sway: Math.random() * Math.PI * 2
        });
      }
    };
    const onDown = () => { snowPointer.down = true; };
    const onUp = () => { snowPointer.down = false; };
    const onLeave = () => { snowPointer.x = -999; snowPointer.y = -999; snowPointer.down = false; prevX = -999; };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave, { passive: true });

    let lastTs = 0;
    const resizeHandler = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    };
    window.addEventListener('resize', resizeHandler, { passive: true });

    snowPointerCleanup = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', resizeHandler);
    };

    function tick(ts) {
      if (!document.getElementById('seasonalSnowCanvas')) {
        if (snowPointerCleanup) { snowPointerCleanup(); snowPointerCleanup = null; }
        return;
      }
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      if (!document.hidden) {
        ctx.clearRect(0, 0, W, H);
        const isNightSky = document.documentElement.classList.contains('dark') || document.documentElement.getAttribute('data-seasonal') === 'christmas';
        flakes.forEach((f, idx) => {
          f.sway += dt * 1.4;
          // Interactive cursor wind swirl & gentle deflection
          if (snowPointer.x > -100) {
            const dx = f.x - snowPointer.x;
            const dy = f.y - snowPointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 12000 && distSq > 4) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / 110) * 165;
              f.wx += ((dx / dist) * force + snowPointer.vx * 2.2) * dt;
              f.wy += ((dy / dist) * force * 0.55 + snowPointer.vy * 1.4) * dt;
            }
          }
          f.wx *= 0.94;
          f.wy *= 0.94;
          f.y += (f.vy + f.wy) * dt;
          f.x += (f.vx + f.wx + Math.sin(f.sway) * 14) * dt;
          if (f.y > H + 8) {
            f.y = -8;
            f.x = Math.random() * W;
            f.wx = 0;
            f.wy = 0;
            if (flakes.length > flakeCount && idx >= flakeCount) f.vy = -999;
          }
          if (f.x < -8) f.x = W + 8;
          if (f.x > W + 8) f.x = -8;
          if (f.vy < 0) return;

          ctx.fillStyle = isNightSky ? `rgba(255, 255, 255, ${Math.min(0.95, f.alpha + 0.1)})` : `rgba(148, 163, 184, ${f.alpha})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
          if (isNightSky && idx % 6 === 0) {
            ctx.fillStyle = `rgba(186, 230, 253, ${Math.max(0.2, f.alpha - 0.15)})`;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r * 1.9, 0, Math.PI * 2);
            ctx.fill();
          }
        });
        snowPointer.vx *= 0.85;
        snowPointer.vy *= 0.85;
        if (flakes.length > flakeCount) {
          for (let i = flakes.length - 1; i >= flakeCount; i--) {
            if (flakes[i].vy < 0) flakes.splice(i, 1);
          }
        }
      }
      snowAnimId = requestAnimationFrame(tick);
    }
    snowAnimId = requestAnimationFrame(tick);
  }

  function spawnCheerBurst(originEl) {
    const rect = originEl ? originEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: 180, width: 40, height: 20 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const burstKeys = ['gift', 'snowflake', 'sparkles', 'treePine'];
    const burstColors = ['#ef4444', '#e0f2fe', '#fbbf24', '#22c55e'];
    for (let i = 0; i < 16; i++) {
      const sp = document.createElement('span');
      sp.className = 'cheer-sparkle';
      sp.innerHTML = getUiSvg(burstKeys[i % burstKeys.length]);
      sp.style.color = burstColors[i % burstColors.length];
      sp.style.left = `${cx}px`;
      sp.style.top = `${cy}px`;
      sp.style.setProperty('--tx', `${Math.round((Math.random() - 0.5) * 260)}px`);
      sp.style.setProperty('--ty', `${Math.round(-60 - Math.random() * 140)}px`);
      document.body.appendChild(sp);
      setTimeout(() => sp.remove(), 1450);
    }
    if (window.showToast) window.showToast('Happy Holidays! Wishing you a Merry Christmas from AllToolsInOne.', 'success', 3200);
  }

  function syncChristmasLights(enable) {
    let strand = document.getElementById('christmasLightsStrand');
    if (enable) {
      if (!strand) {
        strand = document.createElement('div');
        strand.id = 'christmasLightsStrand';
        strand.className = 'christmas-lights-strand';
        strand.setAttribute('aria-hidden', 'true');
        const bulbCount = window.innerWidth < 640 ? 14 : 28;
        strand.innerHTML = Array.from({ length: bulbCount }, () => '<span class="xmas-bulb"></span>').join('');
        document.body.appendChild(strand);
      }
    } else if (strand) {
      strand.remove();
    }
  }

  function buildHeroWinterSceneSvg() {
    return `
      <svg class="hero-hills-svg" viewBox="0 0 1440 240" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="xmasAuroraGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#10b981" stop-opacity="0"/>
            <stop offset="28%" stop-color="#34d399" stop-opacity="0.22"/>
            <stop offset="62%" stop-color="#38bdf8" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#D4AF37" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="snowHillBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1e3a5f" stop-opacity="0.55"/>
            <stop offset="100%" stop-color="#091122" stop-opacity="0.95"/>
          </linearGradient>
          <linearGradient id="snowHillFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f8fafc" stop-opacity="0.22"/>
            <stop offset="35%" stop-color="#cbd5e1" stop-opacity="0.1"/>
            <stop offset="100%" stop-color="#060913" stop-opacity="0.99"/>
          </linearGradient>
        </defs>
        <path class="xmas-aurora-ribbon" d="M40 34 Q380 4 740 34 T1400 18 L1400 60 Q1060 76 740 48 T40 62 Z" fill="url(#xmasAuroraGrad)"/>
        <path d="M0 110 Q260 40 540 95 T1080 78 T1440 90 L1440 240 L0 240 Z" fill="url(#snowHillBack)"/>
        <path d="M0 148 Q340 96 760 138 T1440 122 L1440 240 L0 240 Z" fill="url(#snowHillFront)"/>
      </svg>

      <!-- Left Interactive Decorated Christmas Tree -->
      <svg class="hero-prop-left-tree" viewBox="-16 -2 195 304" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="pineDarkL" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#198754"/><stop offset="100%" stop-color="#0b3b24"/>
          </linearGradient>
          <linearGradient id="pineMidL" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#22c55e"/><stop offset="100%" stop-color="#14532d"/>
          </linearGradient>
        </defs>
        <g id="heroTreeGroup">
          <rect x="68" y="246" width="24" height="44" rx="3" fill="#78350f"/>
          <polygon points="80,26 16,126 144,126" fill="url(#pineMidL)"/>
          <polygon points="80,84 2,188 158,188" fill="url(#pineDarkL)"/>
          <polygon points="80,146 -12,250 172,250" fill="url(#pineMidL)"/>
          <path d="M38 106 Q80 124 122 106" stroke="#fbbf24" stroke-width="2.6" fill="none" opacity="0.9"/>
          <path d="M20 168 Q80 190 140 168" stroke="#fbbf24" stroke-width="2.8" fill="none" opacity="0.9"/>
          <path d="M6 228 Q80 250 154 228" stroke="#fbbf24" stroke-width="3" fill="none" opacity="0.9"/>
          <polygon id="heroTreeStar" class="winter-hit-target hero-tree-star glowing" points="80,2 85,17 101,17 88,26 93,41 80,32 67,41 72,26 59,17 75,17" fill="#fde047" title="Click star to change tree lights"/>
          <circle class="hero-tree-ornament lit" cx="58" cy="100" r="6" fill="#ef4444" data-note="523.25"/>
          <circle class="hero-tree-ornament lit" cx="100" cy="105" r="6" fill="#38bdf8" data-note="587.33"/>
          <circle class="hero-tree-ornament lit" cx="44" cy="162" r="6.5" fill="#fde047" data-note="659.25"/>
          <circle class="hero-tree-ornament lit" cx="80" cy="176" r="6" fill="#ef4444" data-note="783.99"/>
          <circle class="hero-tree-ornament lit" cx="116" cy="164" r="6.5" fill="#38bdf8" data-note="880.00"/>
          <circle class="hero-tree-ornament lit" cx="30" cy="224" r="7" fill="#38bdf8" data-note="523.25"/>
          <circle class="hero-tree-ornament lit" cx="64" cy="234" r="7" fill="#ef4444" data-note="587.33"/>
          <circle class="hero-tree-ornament lit" cx="104" cy="232" r="7" fill="#fde047" data-note="659.25"/>
          <circle class="hero-tree-ornament lit" cx="136" cy="222" r="6.5" fill="#ef4444" data-note="1046.5"/>
          <g class="hero-tree-gift winter-hit-target" title="Click present for holiday surprise!">
            <rect x="24" y="268" width="30" height="24" rx="3" fill="#dc2626"/><rect x="37" y="268" width="5" height="24" fill="#fde047"/><rect x="22" y="264" width="34" height="6" rx="2" fill="#ef4444"/>
          </g>
          <g class="hero-tree-gift winter-hit-target" title="Click present for holiday surprise!">
            <rect x="108" y="271" width="26" height="21" rx="3" fill="#2563eb"/><rect x="119" y="271" width="4" height="21" fill="#fde047"/><rect x="106" y="267" width="30" height="6" rx="2" fill="#3b82f6"/>
          </g>
        </g>
      </svg>

      <!-- Right Interactive Snowman + Pine Tree -->
      <svg class="hero-prop-right-group" viewBox="0 0 295 235" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="pineDarkR" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#198754"/><stop offset="100%" stop-color="#0b3b24"/>
          </linearGradient>
          <linearGradient id="pineMidR" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#22c55e"/><stop offset="100%" stop-color="#14532d"/>
          </linearGradient>
        </defs>
        <g transform="translate(8, 86)">
          <g id="heroSnowmanGroup" class="winter-hit-target" title="Click Snowman to throw snowballs & switch scarf!">
            <ellipse cx="42" cy="126" rx="38" ry="9" fill="#060913" opacity="0.45"/>
            <circle cx="42" cy="92" r="32" fill="#e2e8f0"/>
            <circle cx="42" cy="52" r="22" fill="#f1f5f9"/>
            <circle cx="42" cy="20" r="15" fill="#ffffff"/>
            <rect x="24" y="0" width="36" height="5" rx="2" fill="#0f172a"/>
            <rect x="30" y="-19" width="24" height="20" rx="2" fill="#0f172a"/>
            <rect data-snowman-scarf x="30" y="-4" width="24" height="4" fill="#dc2626"/>
            <rect data-snowman-scarf x="26" y="33" width="32" height="8" rx="3" fill="#dc2626"/>
            <path data-snowman-scarf-tail d="M48 37 L59 56 L49 58 Z" fill="#b91c1c"/>
            <circle cx="36" cy="16" r="2.2" fill="#0f172a"/><circle cx="48" cy="16" r="2.2" fill="#0f172a"/>
            <polygon points="42,19 54,22 42,24" fill="#f97316"/>
            <circle cx="42" cy="48" r="2.4" fill="#0f172a"/><circle cx="42" cy="58" r="2.4" fill="#0f172a"/>
            <path d="M20 52 L2 40 M64 52 L82 38" stroke="#92400e" stroke-width="2.8" stroke-linecap="round"/>
          </g>
        </g>
        <g id="heroRightTreeGroup" transform="translate(155, 18)" opacity="0.94">
          <rect x="52" y="176" width="18" height="32" rx="2" fill="#78350f"/>
          <polygon points="61,20 12,102 110,102" fill="url(#pineMidR)"/>
          <polygon points="61,66 2,148 120,148" fill="url(#pineDarkR)"/>
          <polygon points="61,112 -8,182 130,182" fill="url(#pineMidR)"/>
          <polygon points="61,2 65,13 77,13 67,20 71,31 61,24 51,31 55,20 45,13 57,13" fill="#fde047"/>
          <circle class="hero-tree-ornament lit" cx="46" cy="84" r="5" fill="#fde047" data-note="783.99"/>
          <circle class="hero-tree-ornament lit" cx="78" cy="88" r="5" fill="#ef4444" data-note="880.00"/>
          <circle class="hero-tree-ornament lit" cx="34" cy="134" r="5.5" fill="#38bdf8" data-note="587.33"/>
          <circle class="hero-tree-ornament lit" cx="74" cy="138" r="5.5" fill="#fde047" data-note="659.25"/>
          <circle class="hero-tree-ornament lit" cx="26" cy="168" r="5" fill="#ef4444" data-note="523.25"/>
          <circle class="hero-tree-ornament lit" cx="66" cy="172" r="5.5" fill="#38bdf8" data-note="659.25"/>
          <circle class="hero-tree-ornament lit" cx="96" cy="168" r="5" fill="#fde047" data-note="783.99"/>
        </g>
      </svg>
    `;
  }

  function playHolidayChime(freq, duration = 0.22, wave = 'sine') {
    if (!winterGlobalState.soundOn) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!winterGlobalState.audioCtx) winterGlobalState.audioCtx = new AC();
      if (winterGlobalState.audioCtx.state === 'suspended') winterGlobalState.audioCtx.resume();
      const osc = winterGlobalState.audioCtx.createOscillator();
      const gain = winterGlobalState.audioCtx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq || 659.25, winterGlobalState.audioCtx.currentTime);
      gain.gain.setValueAtTime(0.06, winterGlobalState.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, winterGlobalState.audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(winterGlobalState.audioCtx.destination);
      osc.start();
      osc.stop(winterGlobalState.audioCtx.currentTime + duration + 0.02);
    } catch (e) {}
  }

  function updateGlobalCheerHud(pts, giftDelta = 0, showToastMsg = '') {
    winterGlobalState.cheer += pts;
    winterGlobalState.giftsCaught += giftDelta;
    const scoreHud = document.getElementById('winterPlayScore');
    if (scoreHud) {
      scoreHud.style.display = 'inline-flex';
      scoreHud.textContent = winterGlobalState.giftsCaught > 0
        ? `${winterGlobalState.giftsCaught} Gifts · ${winterGlobalState.cheer} Cheer`
        : `${winterGlobalState.cheer} Cheer`;
    } else if (showToastMsg && window.showToast) {
      window.showToast(showToastMsg, 'success', 2200);
    }
  }

  function syncGlobalWinterSky(enable) {
    if (!enable) {
      if (globalSkyCleanup) {
        globalSkyCleanup();
        globalSkyCleanup = null;
      }
      const existing = document.getElementById('globalWinterSky');
      if (existing) existing.remove();
      window.ALLTOOLSINONE_WINTER_API = null;
      return;
    }

    if (document.getElementById('globalWinterSky') && globalSkyCleanup) return;

    const skyLayer = document.createElement('div');
    skyLayer.id = 'globalWinterSky';
    skyLayer.setAttribute('aria-hidden', 'true');
    skyLayer.innerHTML = `
      <canvas id="globalSkyInteractiveCanvas"></canvas>
      <div id="globalWinterMoon" role="button" tabindex="0" title="Click for Shooting Stars · Drag anywhere!">
        <svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="gMoonHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#fef9c3" stop-opacity="0.52"/>
              <stop offset="100%" stop-color="#fef9c3" stop-opacity="0"/>
            </radialGradient>
            <radialGradient id="gMoonFace" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stop-color="#fffbeb"/>
              <stop offset="65%" stop-color="#fde047"/>
              <stop offset="100%" stop-color="#d4af37"/>
            </radialGradient>
          </defs>
          <circle cx="40" cy="40" r="39" fill="url(#gMoonHalo)"/>
          <circle id="gMoonOrbDisc" cx="40" cy="40" r="21" fill="url(#gMoonFace)"/>
          <circle cx="33" cy="33" r="3.6" fill="#ca8a04" opacity="0.28"/>
          <circle cx="46" cy="44" r="4.5" fill="#ca8a04" opacity="0.22"/>
          <circle cx="45" cy="31" r="2.2" fill="#ca8a04" opacity="0.24"/>
          <polygon points="65,18 66.8,22.2 71,24 66.8,25.8 65,30 63.2,25.8 59,24 63.2,22.2" fill="#fef08a" opacity="0.92"/>
        </svg>
      </div>
      <div id="globalSantaSleigh" role="button" tabindex="0" title="Click Santa for Turbo Dash &amp; Gift Drop!">
        <svg viewBox="0 0 185 72" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <path d="M68 46 Q106 50 156 42" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="3 2" fill="none"/>
          <g transform="translate(142,26)" fill="#e2e8f0">
            <ellipse cx="14" cy="14" rx="13" ry="6"/>
            <path d="M22 12 L28 3 L34 6 L29 14 Z"/>
            <path d="M27 3 L24 -5 M28 3 L32 -4" stroke="#e2e8f0" stroke-width="1.6" fill="none"/>
            <circle cx="35" cy="6" r="3.2" fill="#ef4444"/>
            <circle cx="35" cy="6" r="6" fill="#ef4444" opacity="0.35"/>
            <path d="M5 18 L1 27 M11 18 L15 27 M20 18 L25 26" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round"/>
          </g>
          <g transform="translate(96,30)" fill="#cbd5e1">
            <ellipse cx="14" cy="14" rx="13" ry="6"/>
            <path d="M22 12 L28 3 L34 6 L29 14 Z"/>
            <path d="M27 3 L24 -5 M28 3 L32 -4" stroke="#cbd5e1" stroke-width="1.6" fill="none"/>
            <path d="M5 18 L1 27 M11 18 L15 27 M20 18 L25 26" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>
          </g>
          <g transform="translate(8,26)">
            <path d="M4 28 Q32 33 60 28 Q70 25 68 17" stroke="#fbbf24" stroke-width="2.8" fill="none" stroke-linecap="round"/>
            <path d="M12 24 L56 24 Q60 11 47 11 L18 13 Q7 13 12 24 Z" fill="#dc2626" stroke="#fbbf24" stroke-width="1.1"/>
            <circle cx="24" cy="8" r="6.2" fill="#dc2626"/>
            <circle cx="24" cy="2.5" r="4.2" fill="#fde68a"/>
            <path d="M20 0 L24 -7 L28 0 Z" fill="#ef4444"/>
            <circle cx="24" cy="-7" r="2" fill="#ffffff"/>
            <circle cx="38" cy="11" r="7.5" fill="#16a34a"/>
            <rect x="44" y="6" width="8" height="8" rx="1.5" fill="#fbbf24"/>
          </g>
        </svg>
      </div>
    `;
    document.body.appendChild(skyLayer);

    const canvas = document.getElementById('globalSkyInteractiveCanvas');
    const moonEl = document.getElementById('globalWinterMoon');
    const santaEl = document.getElementById('globalSantaSleigh');
    const ctx = canvas.getContext('2d');

    let W = window.innerWidth;
    let H = window.innerHeight;
    function resizeSky() {
      W = window.innerWidth;
      H = window.innerHeight;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeSky();

    const particles = [];
    const stars = [];
    const gifts = [];
    const giftPalette = ['#dc2626', '#16a34a', '#2563eb', '#D4AF37'];
    const moonGlowPalette = ['#fef08a', '#bae6fd', '#86efac', '#fbcfe8'];
    let moonGlowIdx = 0;

    function spawnBurst(cx, cy, vxDir = 0, count = 12, color = '#ffffff', gravity = 185) {
      for (let i = 0; i < count; i++) {
        particles.push({
          x: cx + (Math.random() - 0.5) * 14,
          y: cy + (Math.random() - 0.5) * 8,
          vx: vxDir * (45 + Math.random() * 85) + (Math.random() - 0.5) * 85,
          vy: -40 - Math.random() * 85,
          g: gravity,
          r: 2 + Math.random() * 2.6,
          life: 0.75 + Math.random() * 0.45,
          maxLife: 1.2,
          color
        });
      }
    }

    function spawnShootingStar(tx = Math.random() * W * 0.8 + W * 0.1, ty = 90 + Math.random() * Math.max(120, H * 0.45)) {
      const fromLeft = Math.random() > 0.4;
      stars.push({
        x: fromLeft ? Math.max(10, tx - 140) : Math.min(W - 10, tx + 140),
        y: Math.max(60, ty - 70),
        vx: fromLeft ? 500 : -500,
        vy: 150,
        life: 0.72
      });
    }

    function spawnParachuteGift(xPos, yPos) {
      const sx = typeof xPos === 'number' ? xPos : (0.12 + Math.random() * 0.76) * W;
      const sy = typeof yPos === 'number' ? yPos : 78;
      gifts.push({
        x: Math.max(36, Math.min(W - 36, sx)),
        y: Math.max(70, Math.min(H - 120, sy)),
        vy: 42 + Math.random() * 14,
        phase: Math.random() * Math.PI * 2,
        color: giftPalette[Math.floor(Math.random() * giftPalette.length)],
        wobble: 0.9 + Math.random() * 0.5
      });
    }

    let moonDrag = { active: false, moved: false, startX: 0, startY: 0, curX: 90, curY: 110, freeTimer: 0, vx: 0, vy: 0 };
    let santaTime = 2.4;
    let santaTurboTimer = 0;
    let prevSantaX = 120;
    let prevSantaY = 120;
    let santaTrailAccum = 0;
    let nextAutoGiftAt = 11;

    const earlyGiftTimer = setTimeout(() => {
      if (document.getElementById('globalWinterSky') && gifts.length === 0) {
        spawnParachuteGift(prevSantaX + 40, prevSantaY + 40);
      }
    }, 2400);

    const onMoonDown = (e) => {
      e.stopPropagation();
      moonDrag.active = true;
      moonDrag.moved = false;
      moonDrag.startX = e.clientX;
      moonDrag.startY = e.clientY;
      moonDrag.vx = 0;
      moonDrag.vy = 0;
      if (moonEl.setPointerCapture && e.pointerId !== undefined) {
        try { moonEl.setPointerCapture(e.pointerId); } catch (err) {}
      }
    };
    const onMoonMove = (e) => {
      if (!moonDrag.active) return;
      const dx = e.clientX - moonDrag.curX - 37;
      const dy = e.clientY - moonDrag.curY - 37;
      if (Math.hypot(e.clientX - moonDrag.startX, e.clientY - moonDrag.startY) > 6) {
        moonDrag.moved = true;
      }
      moonDrag.vx = Math.max(-28, Math.min(28, dx));
      moonDrag.vy = Math.max(-28, Math.min(28, dy));
      moonDrag.curX = Math.max(8, Math.min(W - 82, e.clientX - 37));
      moonDrag.curY = Math.max(72, Math.min(H - 82, e.clientY - 37));
      moonDrag.freeTimer = 5.5;
    };
    const onMoonUp = () => {
      if (!moonDrag.active) return;
      moonDrag.active = false;
      if (!moonDrag.moved) {
        moonGlowIdx = (moonGlowIdx + 1) % moonGlowPalette.length;
        const nextC = moonGlowPalette[moonGlowIdx];
        moonEl.style.filter = `drop-shadow(0 0 26px ${nextC})`;
        const mr = moonEl.getBoundingClientRect();
        const cx = mr.left + mr.width / 2;
        const cy = mr.top + mr.height / 2;
        spawnShootingStar(cx, cy);
        spawnShootingStar(W * 0.28 + Math.random() * W * 0.5, 90 + Math.random() * H * 0.35);
        spawnShootingStar(W * 0.18 + Math.random() * W * 0.65, 110 + Math.random() * H * 0.45);
        spawnBurst(cx, cy, 0, 14, nextC, 90);
        playHolidayChime(987.77, 0.34, 'triangle');
        updateGlobalCheerHud(5, 0, 'Shooting Star Wish! +5 Cheer');
      }
    };
    moonEl.addEventListener('pointerdown', onMoonDown);
    window.addEventListener('pointermove', onMoonMove, { passive: true });
    window.addEventListener('pointerup', onMoonUp, { passive: true });

    const onSantaClick = (e) => {
      e.stopPropagation();
      santaTurboTimer = 2.6;
      const sr = santaEl.getBoundingClientRect();
      const sx = sr.left + sr.width * 0.5;
      const sy = sr.top + sr.height * 0.65;
      spawnParachuteGift(sx - 18, sy);
      spawnParachuteGift(sx + 22, sy + 8);
      spawnBurst(sx, sy, 0, 16, '#FDE047', 120);
      playHolidayChime(783.99, 0.22, 'triangle');
      setTimeout(() => playHolidayChime(1046.5, 0.25, 'sine'), 85);
      updateGlobalCheerHud(5, 0, 'Santa Dropped Gifts! Click falling gifts to catch (+10 Cheer)');
    };
    santaEl.addEventListener('click', onSantaClick);

    const onGlobalGiftCatch = (e) => {
      if (e.target.closest('a, button, input, select, textarea, label, [role="button"], .hero-recent-dock')) return;
      const cx = e.clientX;
      const cy = e.clientY;
      for (let i = gifts.length - 1; i >= 0; i--) {
        const g = gifts[i];
        if (Math.hypot(g.x - cx, g.y - cy) < 44) {
          gifts.splice(i, 1);
          playHolidayChime(880, 0.24, 'triangle');
          setTimeout(() => playHolidayChime(1174.66, 0.28, 'sine'), 80);
          spawnBurst(cx, cy, 0, 18, '#FDE047', 190);
          spawnBurst(cx, cy, 0, 10, g.color, 190);
          updateGlobalCheerHud(10, 1, `Caught Santa's Gift! (${winterGlobalState.giftsCaught + 1} caught · +10 Cheer)`);
          return;
        }
      }
    };
    document.addEventListener('pointerdown', onGlobalGiftCatch);

    let skyAnimId = null;
    let lastTs = 0;
    let totalTime = 0;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function tickGlobalSky(ts) {
      if (!document.getElementById('globalWinterSky')) return;
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      if (!document.hidden) {
        totalTime += dt;
        const speedMult = reduced ? 0.15 : (santaTurboTimer > 0 ? 2.15 : 1);
        if (santaTurboTimer > 0) santaTurboTimer = Math.max(0, santaTurboTimer - dt);
        santaTime += dt * speedMult;

        const moonSize = W < 640 ? 52 : 74;
        const scrollRatio = Math.min(1, (window.scrollY || 0) / Math.max(1200, document.documentElement.scrollHeight - H || 1200));
        const orbitX = Math.max(16, (W - moonSize - 32) * (0.14 + 0.38 * (1 - Math.cos(totalTime * 0.14))));
        const minMoonY = 84;
        const maxMoonY = Math.max(170, H - moonSize - 80);
        const orbitY = minMoonY + (maxMoonY - minMoonY) * (0.18 + 0.34 * (1 - Math.cos(totalTime * 0.24)) + scrollRatio * 0.22);

        if (!moonDrag.active) {
          if (moonDrag.freeTimer > 0) {
            moonDrag.curX += moonDrag.vx;
            moonDrag.curY += moonDrag.vy;
            moonDrag.vx *= 0.92;
            moonDrag.vy *= 0.92;
            if (moonDrag.curX < 10 || moonDrag.curX > W - moonSize - 10) moonDrag.vx *= -0.7;
            if (moonDrag.curY < 72 || moonDrag.curY > H - moonSize - 20) moonDrag.vy *= -0.7;
            moonDrag.curX = Math.max(10, Math.min(W - moonSize - 10, moonDrag.curX));
            moonDrag.curY = Math.max(72, Math.min(H - moonSize - 20, moonDrag.curY));
            moonDrag.freeTimer -= dt;
          } else {
            moonDrag.curX += (orbitX - moonDrag.curX) * Math.min(1, dt * 3.5);
            moonDrag.curY += (orbitY - moonDrag.curY) * Math.min(1, dt * 3.5);
          }
        }
        moonEl.style.transform = `translate3d(${moonDrag.curX.toFixed(1)}px, ${moonDrag.curY.toFixed(1)}px, 0)`;

        const sleighW = W < 640 ? 126 : 176;
        const sleighH = W < 640 ? 50 : 68;
        const minSantaY = 84;
        const maxSantaY = Math.max(210, H - sleighH - 80);
        const nextSantaX = 14 + (Math.max(120, W - sleighW - 28)) * (0.5 + 0.48 * Math.sin(santaTime * 0.22));
        const nextSantaY = minSantaY + (maxSantaY - minSantaY) * (0.48 + 0.44 * Math.sin(santaTime * 0.41 + 0.6));
        const dx = nextSantaX - prevSantaX;
        const dy = nextSantaY - prevSantaY;
        const facing = dx >= 0 ? 1 : -1;
        const tilt = Math.max(-15, Math.min(15, (dy / Math.max(0.5, Math.abs(dx))) * 28));
        santaEl.style.transform = `translate3d(${nextSantaX.toFixed(1)}px, ${nextSantaY.toFixed(1)}px, 0) scaleX(${facing}) rotate(${tilt.toFixed(1)}deg)`;

        santaTrailAccum += dt;
        if (santaTrailAccum > 0.08 && !reduced) {
          santaTrailAccum = 0;
          const tailX = nextSantaX + (facing > 0 ? 16 : sleighW - 16);
          const tailY = nextSantaY + sleighH * 0.68;
          particles.push({
            x: tailX,
            y: tailY + (Math.random() - 0.5) * 6,
            vx: -facing * (18 + Math.random() * 20),
            vy: -6 + (Math.random() - 0.5) * 14,
            g: 18,
            r: 1.6 + Math.random() * 1.4,
            life: 0.7,
            maxLife: 0.7,
            color: Math.random() > 0.35 ? '#fde047' : '#bae6fd'
          });
        }
        prevSantaX = nextSantaX;
        prevSantaY = nextSantaY;

        ctx.clearRect(0, 0, W, H);
        nextAutoGiftAt -= dt;
        if (nextAutoGiftAt <= 0) {
          nextAutoGiftAt = 14;
          if (gifts.length < 2) spawnParachuteGift(prevSantaX + sleighW * 0.5, prevSantaY + sleighH * 0.7);
        }

        for (let i = stars.length - 1; i >= 0; i--) {
          const st = stars[i];
          st.x += st.vx * dt;
          st.y += st.vy * dt;
          st.life -= dt;
          if (st.life <= 0) { stars.splice(i, 1); continue; }
          ctx.strokeStyle = `rgba(254, 240, 138, ${Math.min(1, st.life * 1.5)})`;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(st.x, st.y);
          ctx.lineTo(st.x - st.vx * 0.09, st.y - st.vy * 0.09);
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(st.x, st.y, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }

        for (let i = gifts.length - 1; i >= 0; i--) {
          const g = gifts[i];
          g.phase += dt * g.wobble * 2;
          g.y += g.vy * dt;
          g.x += Math.sin(g.phase) * 26 * dt;
          if (g.y > H - 24) {
            gifts.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.translate(g.x, g.y);
          ctx.rotate(Math.sin(g.phase) * 0.09);
          ctx.fillStyle = '#FFF8EE';
          ctx.beginPath();
          ctx.arc(0, -14, 15, Math.PI, 0);
          ctx.fill();
          ctx.fillStyle = g.color;
          ctx.beginPath();
          ctx.arc(0, -14, 15, Math.PI * 1.25, Math.PI * 1.75);
          ctx.lineTo(0, -14);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(-13, -14); ctx.lineTo(-5, 2);
          ctx.moveTo(13, -14); ctx.lineTo(5, 2);
          ctx.stroke();
          ctx.fillStyle = g.color;
          ctx.fillRect(-10, 2, 20, 17);
          ctx.fillStyle = '#FDE047';
          ctx.fillRect(-2, 2, 4, 17);
          ctx.fillRect(-10, 9, 20, 3);
          ctx.restore();
        }

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.vy += p.g * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.life -= dt;
          if (p.life <= 0) { particles.splice(i, 1); continue; }
          ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
          ctx.fillStyle = p.color || '#ffffff';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      skyAnimId = requestAnimationFrame(tickGlobalSky);
    }
    skyAnimId = requestAnimationFrame(tickGlobalSky);

    window.ALLTOOLSINONE_WINTER_API = {
      spawnGift: spawnParachuteGift,
      spawnStar: spawnShootingStar,
      spawnBurst,
      bumpCheer: updateGlobalCheerHud
    };

    globalSkyCleanup = () => {
      clearTimeout(earlyGiftTimer);
      if (skyAnimId) cancelAnimationFrame(skyAnimId);
      moonEl.removeEventListener('pointerdown', onMoonDown);
      window.removeEventListener('pointermove', onMoonMove);
      window.removeEventListener('pointerup', onMoonUp);
      santaEl.removeEventListener('click', onSantaClick);
      document.removeEventListener('pointerdown', onGlobalGiftCatch);
      window.removeEventListener('resize', resizeSky);
      skyLayer.remove();
      window.ALLTOOLSINONE_WINTER_API = null;
    };
    window.addEventListener('resize', resizeSky, { passive: true });
  }

  function initHeroWinterPlayground() {
    if (winterPlaygroundCleanup) {
      winterPlaygroundCleanup();
      winterPlaygroundCleanup = null;
    }

    const heroSec = document.querySelector('section.hero');
    const heroSearch = document.querySelector('.hero-search');
    const heroSearchInput = document.getElementById('heroSearchInput');
    if (!heroSec) return;

    function skyApi() { return window.ALLTOOLSINONE_WINTER_API; }

    function spawnPowderPuffs(pageClientX, pageClientY, vxDir, count = 8, color = '#ffffff') {
      const api = skyApi();
      if (api) api.spawnBurst(pageClientX, pageClientY, vxDir, count, color, 185);
    }

    function spawnSnowballVolley() {
      const api = skyApi();
      if (!api) return;
      const hr = heroSec.getBoundingClientRect();
      const ox = Math.min(window.innerWidth - 60, hr.right - 140);
      const oy = Math.min(window.innerHeight - 60, hr.bottom - 120);
      api.spawnBurst(ox, oy, -2.5, 10, '#f8fafc', 320);
    }

    let driftCanvas = document.getElementById('searchSnowDriftCanvas');
    let driftCtx = null;
    let driftHeights = new Float32Array(0);
    let driftW = 0;
    let driftLastClientX = -1;

    function initDriftArray() {
      if (!heroSearch) return;
      const w = Math.max(120, Math.round(heroSearch.clientWidth - 44));
      driftW = w;
      const cols = Math.max(40, Math.ceil(w / 2));
      driftHeights = new Float32Array(cols);
      for (let i = 0; i < cols; i++) {
        const edgeFade = Math.sin((i / (cols - 1)) * Math.PI);
        const mound = 5.2 + Math.sin(i * 0.14) * 2.1 + Math.cos(i * 0.27) * 1.2;
        driftHeights[i] = Math.max(0, mound * Math.pow(edgeFade, 0.75));
      }
      if (driftCanvas) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        driftCanvas.width = w * dpr;
        driftCanvas.height = 24 * dpr;
        driftCtx = driftCanvas.getContext('2d');
        driftCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    }

    if (heroSearch && !driftCanvas) {
      driftCanvas = document.createElement('canvas');
      driftCanvas.id = 'searchSnowDriftCanvas';
      driftCanvas.setAttribute('aria-hidden', 'true');
      heroSearch.appendChild(driftCanvas);
      initDriftArray();
    }

    function wipeSnowAt(clientX, clientY, forceSwipe = false) {
      if (!heroSearch || !driftHeights.length) return;
      const r = heroSearch.getBoundingClientRect();
      if (!forceSwipe && (clientX < r.left - 12 || clientX > r.right + 12 || clientY < r.top - 32 || clientY > r.bottom + 8)) {
        driftLastClientX = -1;
        return;
      }
      const localX = clientX - (r.left + 22);
      const centerCol = Math.floor(localX / 2);
      const radiusCols = 14;
      const dir = driftLastClientX >= 0 ? Math.sign(clientX - driftLastClientX) || 1 : (Math.random() > 0.5 ? 1 : -1);
      driftLastClientX = clientX;

      let clearedAmount = 0;
      for (let c = Math.max(0, centerCol - radiusCols); c <= Math.min(driftHeights.length - 1, centerCol + radiusCols); c++) {
        const d = Math.abs(c - centerCol) / radiusCols;
        const cut = (1 - d * d) * 3.6;
        if (driftHeights[c] > 0.35) {
          const taken = Math.min(driftHeights[c], cut);
          driftHeights[c] -= taken;
          clearedAmount += taken;
        }
      }
      if (clearedAmount > 1.8) {
        spawnPowderPuffs(clientX, r.top - 2, dir, Math.min(9, Math.ceil(clearedAmount / 2)));
        updateGlobalCheerHud(1);
      }
    }

    const onHeroSearchMove = (e) => {
      const pt = e.touches ? e.touches[0] : e;
      wipeSnowAt(pt.clientX, pt.clientY, false);
    };
    const onHeroKeyJostle = () => {
      if (!heroSearch || !driftHeights.length) return;
      const idx = 8 + Math.floor(Math.random() * Math.max(1, driftHeights.length - 16));
      if (driftHeights[idx] > 1.5) {
        driftHeights[idx] *= 0.65;
        const r = heroSearch.getBoundingClientRect();
        spawnPowderPuffs(r.left + 14 + idx * 2, r.top, (Math.random() - 0.5) * 1.4, 3);
      }
    };
    if (heroSearch) {
      heroSearch.addEventListener('mousemove', onHeroSearchMove, { passive: true });
      heroSearch.addEventListener('touchmove', onHeroSearchMove, { passive: true });
    }
    if (heroSearchInput) {
      heroSearchInput.addEventListener('keydown', onHeroKeyJostle);
    }

    const ornamentPalette = ['#ef4444', '#fbbf24', '#38bdf8', '#22c55e', '#f472b6'];
    const treeModes = ['warm', 'cascade', 'aurora', 'festive'];
    let treeModeIdx = 0;
    const scarfColors = [
      { main: '#dc2626', tail: '#b91c1c' },
      { main: '#D4AF37', tail: '#B59024' },
      { main: '#0284c7', tail: '#0369a1' }
    ];
    let scarfIdx = 0;

    const onSceneClick = (e) => {
      const starBtn = e.target.closest('#heroTreeStar');
      if (starBtn) {
        e.stopPropagation();
        treeModeIdx = (treeModeIdx + 1) % treeModes.length;
        const mode = treeModes[treeModeIdx];
        playHolidayChime(1046.5, 0.32, 'sine');
        document.querySelectorAll('.hero-tree-ornament').forEach((bulb, bi) => {
          bulb.classList.add('lit');
          const c = mode === 'aurora' ? (bi % 2 === 0 ? '#34d399' : '#38bdf8')
            : mode === 'cascade' ? '#FDE047'
            : ornamentPalette[(bi + treeModeIdx) % ornamentPalette.length];
          bulb.setAttribute('fill', c);
        });
        const br = starBtn.getBoundingClientRect();
        spawnPowderPuffs(br.left + br.width / 2, br.top + br.height / 2, 0, 16, '#FDE047');
        updateGlobalCheerHud(5);
        return;
      }

      const ornament = e.target.closest('.hero-tree-ornament');
      if (ornament) {
        e.stopPropagation();
        const freq = parseFloat(ornament.dataset.note) || 659.25;
        playHolidayChime(freq, 0.28, 'sine');
        const curFill = ornament.getAttribute('fill');
        const nextC = ornamentPalette[(ornamentPalette.indexOf(curFill) + 1) % ornamentPalette.length];
        ornament.setAttribute('fill', nextC);
        ornament.classList.add('lit');
        const or = ornament.getBoundingClientRect();
        spawnPowderPuffs(or.left + or.width / 2, or.top + or.height / 2, 0, 8, nextC);
        updateGlobalCheerHud(3);
        return;
      }

      const giftBox = e.target.closest('.hero-tree-gift');
      if (giftBox) {
        e.stopPropagation();
        giftBox.classList.remove('popped');
        void giftBox.offsetWidth;
        giftBox.classList.add('popped');
        playHolidayChime(880, 0.3, 'triangle');
        const gr = giftBox.getBoundingClientRect();
        spawnPowderPuffs(gr.left + gr.width / 2, gr.top, 0, 16, '#fbbf24');
        const api = skyApi();
        if (api) api.spawnGift();
        updateGlobalCheerHud(10, 1);
        return;
      }

      const snowman = e.target.closest('#heroSnowmanGroup');
      if (snowman) {
        e.stopPropagation();
        snowman.classList.remove('snowman-bounce');
        void snowman.offsetWidth;
        snowman.classList.add('snowman-bounce');
        scarfIdx = (scarfIdx + 1) % scarfColors.length;
        const sc = scarfColors[scarfIdx];
        snowman.querySelectorAll('[data-snowman-scarf]').forEach(el => el.setAttribute('fill', sc.main));
        snowman.querySelectorAll('[data-snowman-scarf-tail]').forEach(el => el.setAttribute('fill', sc.tail));
        playHolidayChime(587.33, 0.24, 'triangle');
        spawnSnowballVolley();
        updateGlobalCheerHud(5);
        return;
      }
    };
    heroSec.addEventListener('click', onSceneClick);

    const dropGiftBtn = document.getElementById('btnDropHeroGift');
    if (dropGiftBtn) {
      dropGiftBtn.addEventListener('click', () => {
        playHolidayChime(783.99, 0.2, 'triangle');
        const api = skyApi();
        if (api) api.spawnGift();
      });
    }
    const soundBtn = document.getElementById('btnWinterSound');
    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        winterGlobalState.soundOn = !winterGlobalState.soundOn;
        soundBtn.classList.toggle('muted', !winterGlobalState.soundOn);
        soundBtn.innerHTML = winterGlobalState.soundOn ? getUiSvg('volume2') : getUiSvg('volumeX');
        soundBtn.title = winterGlobalState.soundOn ? 'Mute festive chimes' : 'Enable festive chimes';
      });
    }

    let driftAnimId = null;
    let lastTs = 0;
    let driftAccumTimer = 0;

    function driftLoop(ts) {
      if (!document.getElementById('searchSnowDriftCanvas')) return;
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      if (!document.hidden && driftCtx && driftHeights.length > 0 && isSnowEnabled()) {
        driftAccumTimer += dt;
        if (driftAccumTimer > 0.09) {
          driftAccumTimer = 0;
          const dropCol = 4 + Math.floor(Math.random() * Math.max(1, driftHeights.length - 8));
          const edgeFade = Math.sin((dropCol / (driftHeights.length - 1)) * Math.PI);
          if (driftHeights[dropCol] < 13 * edgeFade) {
            driftHeights[dropCol] += 0.9 * edgeFade;
          }
        }
        for (let i = 1; i < driftHeights.length - 1; i++) {
          driftHeights[i] = driftHeights[i] * 0.84 + (driftHeights[i - 1] + driftHeights[i + 1]) * 0.08;
        }
        driftCtx.clearRect(0, 0, driftW, 24);
        driftCtx.beginPath();
        const lastIdx = driftHeights.length - 1;
        for (let i = 0; i <= lastIdx; i++) {
          const x = i * 2;
          const edgeDrop = Math.pow(Math.abs(i / lastIdx - 0.5) * 2, 3.2) * 3.5;
          const topY = Math.max(2, 18 + edgeDrop - driftHeights[i]);
          if (i === 0) driftCtx.moveTo(x, topY);
          else driftCtx.lineTo(x, topY);
        }
        for (let i = lastIdx; i >= 0; i--) {
          const x = i * 2;
          const edgeDrop = Math.pow(Math.abs(i / lastIdx - 0.5) * 2, 3.2) * 3.5;
          driftCtx.lineTo(x, 18 + edgeDrop + 1.5);
        }
        driftCtx.closePath();
        const grad = driftCtx.createLinearGradient(0, 4, 0, 22);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
        grad.addColorStop(1, 'rgba(186, 230, 253, 0.78)');
        driftCtx.fillStyle = grad;
        driftCtx.fill();
      }
      driftAnimId = requestAnimationFrame(driftLoop);
    }
    driftAnimId = requestAnimationFrame(driftLoop);

    const onResizeDrift = () => initDriftArray();
    window.addEventListener('resize', onResizeDrift, { passive: true });

    winterPlaygroundCleanup = () => {
      if (driftAnimId) cancelAnimationFrame(driftAnimId);
      if (heroSearch) {
        heroSearch.removeEventListener('mousemove', onHeroSearchMove);
        heroSearch.removeEventListener('touchmove', onHeroSearchMove);
      }
      if (heroSearchInput) heroSearchInput.removeEventListener('keydown', onHeroKeyJostle);
      heroSec.removeEventListener('click', onSceneClick);
      window.removeEventListener('resize', onResizeDrift);
      if (driftCanvas) driftCanvas.remove();
    };
  }

  function syncSeasonalHomepageContent(themeId) {
    const isXmas = themeId === 'christmas';
    const heroSec = document.querySelector('section.hero');
    const heroContent = document.querySelector('.hero .hero-content');

    // Mount / Remove Full Interactive Vector Winter Scene Artwork inside Hero
    let sceneEl = document.getElementById('heroWinterScene');
    if (isXmas && heroSec) {
      if (!sceneEl) {
        sceneEl = document.createElement('div');
        sceneEl.id = 'heroWinterScene';
        sceneEl.className = 'hero-winter-scene';
        sceneEl.innerHTML = buildHeroWinterSceneSvg();
        heroSec.insertBefore(sceneEl, heroSec.firstChild);
      }
    } else if (sceneEl) {
      sceneEl.remove();
    }

    // Mount / Remove Slim Frosted Holiday Action Pills cleanly below Hero Search
    let heroBanner = document.getElementById('seasonalHeroBanner');
    if (isXmas && heroContent) {
      if (!heroBanner) {
        heroBanner = document.createElement('div');
        heroBanner.id = 'seasonalHeroBanner';
        heroBanner.className = 'seasonal-hero-banner';
        heroBanner.innerHTML = `
          <span class="seasonal-arcade-label">Winter Edit</span>
          <div class="seasonal-arcade-actions">
            <a href="/tools/santa-gift-dash.html" class="seasonal-play-btn primary">${getUiSvg('gift')} Gift Dash</a>
            <a href="/tools/christmas-tree-arcade.html" class="seasonal-play-btn">${getUiSvg('treePine')} Tree &amp; Memory</a>
            <button type="button" id="btnDropHeroGift" class="seasonal-play-btn">${getUiSvg('star')} Drop Gift</button>
            <button type="button" id="btnSantaCheer" class="seasonal-play-btn">${getUiSvg('snowflake')} Snow Cheer</button>
            <span id="winterPlayScore" class="winter-play-hud" style="display:none;">0 Cheer</span>
            <button type="button" id="btnWinterSound" class="seasonal-play-btn winter-sound-btn" aria-label="Toggle festive chimes" title="Mute festive chimes">${getUiSvg('volume2')}</button>
          </div>
        `;
        const searchBar = heroContent.querySelector('.hero-search');
        if (searchBar) searchBar.insertAdjacentElement('afterend', heroBanner);
        else heroContent.appendChild(heroBanner);

        const cheerBtn = document.getElementById('btnSantaCheer');
        if (cheerBtn) cheerBtn.addEventListener('click', () => spawnCheerBurst(cheerBtn));
      }
      initHeroWinterPlayground();
    } else {
      if (heroBanner) heroBanner.remove();
      if (winterPlaygroundCleanup) {
        winterPlaygroundCleanup();
        winterPlaygroundCleanup = null;
      }
    }

    // Dynamically mount / unmount #cat-seasonal section + pill on homepage
    const mount = document.getElementById('homeCategorySectionsMount');
    const navScroll = document.getElementById('categoryNavScroll');
    let seasonalSec = document.getElementById('cat-seasonal');
    let seasonalPill = navScroll ? navScroll.querySelector('.cat-nav-pill[data-filter="seasonal"]') : null;

    if (isXmas && mount) {
      if (!seasonalSec) {
        seasonalSec = document.createElement('section');
        seasonalSec.className = 'category-section';
        seasonalSec.id = 'cat-seasonal';
        seasonalSec.dataset.category = 'seasonal';
        seasonalSec.innerHTML = `
          <div class="category-header">
            <div class="category-header-main">
              <div class="category-header-icon" style="background:linear-gradient(135deg,#dc2626,#15803d);color:#fff;">${getUiSvg('gift')}</div>
              <div>
                <h2 class="category-heading">Christmas Wonderland &amp; Interactive Holiday Games</h2>
                <p class="category-subheading">Dynamic Christmas special: steer Santa’s sleigh, decorate pine trees &amp; spin Secret Santa draws (switch theme anytime in header)</p>
              </div>
            </div>
            <div class="category-header-meta">
              <span class="category-badge-pill">4 Games &amp; Fun</span>
              <a href="tools.html?category=games" class="category-top-link">All Games →</a>
            </div>
          </div>
          <div class="tools-grid visible">
            <a href="tools/santa-gift-dash.html" class="tool-card" aria-label="Santa Rooftop Gift Dash Game" data-category="seasonal">
              <span class="tool-card-badge" style="background:#dc2626;color:#fff;">Christmas Game</span>
              <div class="tool-card-icon social-tools">${getToolIconSvg('santa-gift-dash', 'games')}</div>
              <h3>Santa’s Rooftop Gift Dash &amp; Chimney Dropper</h3>
              <p>Catch falling wrapped gifts, gold stars &amp; cookies with Santa’s sleigh or drop parcels down glowing village chimneys!</p>
              <svg class="tool-card-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
            <a href="tools/christmas-tree-arcade.html" class="tool-card" aria-label="Christmas Tree Decorator and Memory Game" data-category="seasonal">
              <span class="tool-card-badge" style="background:#15803d;color:#fff;">3-in-1 Arcade</span>
              <div class="tool-card-icon calc-tools">${getToolIconSvg('christmas-tree-arcade', 'games')}</div>
              <h3>Christmas Tree Decorator, Memory Match &amp; Snowball Pop</h3>
              <p>Match 3D holiday memory cards, decorate an illuminated tree &amp; export Greeting Card PNGs, plus 30s Snowball Target Pop</p>
              <svg class="tool-card-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
            <a href="tools/wheel-of-names.html" class="tool-card" aria-label="Secret Santa Wheel of Names" data-category="seasonal">
              <span class="tool-card-badge">Secret Santa</span>
              <div class="tool-card-icon social-tools">${getToolIconSvg('wheel-of-names', 'social')}</div>
              <h3>Secret Santa Wheel Spinner &amp; Gift Picker</h3>
              <p>Spin the festive prize wheel for office Secret Santa pairings, Christmas party giveaways &amp; random family draws</p>
              <svg class="tool-card-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
            <a href="tools/image-metadata-editor.html" class="tool-card" aria-label="Etsy Holiday Print Metadata Studio" data-category="seasonal">
              <span class="tool-card-badge" style="background:#059669;color:#fff;">Etsy Holiday</span>
              <div class="tool-card-icon ecommerce-tools">${getToolIconSvg('image-metadata-editor', 'ecommerce')}</div>
              <h3>Etsy Holiday Photo &amp; Greeting Print Studio</h3>
              <p>Prep sRGB Christmas cards, wall-art printables &amp; gift photos cleanly for Etsy listings with zero GPS metadata</p>
              <svg class="tool-card-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
          </div>
        `;
        mount.insertBefore(seasonalSec, mount.firstChild);
      }
      if (navScroll && !seasonalPill) {
        seasonalPill = document.createElement('a');
        seasonalPill.href = '#cat-seasonal';
        seasonalPill.className = 'cat-nav-pill';
        seasonalPill.dataset.filter = 'seasonal';
        seasonalPill.innerHTML = `<span class="cat-nav-icon">${getUiSvg('treePine')}</span><span class="cat-nav-label">Christmas Fun</span><span class="cat-nav-count">4</span>`;
        const allPill = navScroll.querySelector('.cat-nav-pill[data-filter="all"]');
        if (allPill) allPill.insertAdjacentElement('afterend', seasonalPill);
        else navScroll.prepend(seasonalPill);
        seasonalPill.addEventListener('click', () => {
          navScroll.querySelectorAll('.cat-nav-pill').forEach(p => p.classList.remove('active'));
          seasonalPill.classList.add('active');
        });
      }
      applyHomepageOrder(getActiveOrder());
    } else {
      if (seasonalSec) seasonalSec.remove();
      if (seasonalPill) seasonalPill.remove();
    }
  }

  function applySeasonalTheme(themeId) {
    const validId = SEASONAL_THEME_CONFIG.themes[themeId] ? themeId : 'classic';
    const themeObj = SEASONAL_THEME_CONFIG.themes[validId];
    const isDarkSeasonal = validId === 'christmas';
    document.documentElement.setAttribute('data-seasonal', validId);
    document.documentElement.classList.toggle('seasonal-dark', isDarkSeasonal);
    if (document.body) {
      document.body.classList.toggle('seasonal-dark', isDarkSeasonal);
    }

    const themeBtn = document.getElementById('seasonalThemeBtn');
    if (themeBtn) {
      themeBtn.innerHTML = validId === 'christmas'
        ? `${getUiSvg('treePine')}<span class="seasonal-ctrl-label">Christmas</span>`
        : `${getUiSvg('sparkles')}<span class="seasonal-ctrl-label">Classic</span>`;
      themeBtn.title = validId === 'christmas' ? 'Switch to Classic theme' : 'Enable Christmas Holiday theme';
    }

    const snowBtn = document.getElementById('seasonalSnowBtn');
    if (snowBtn) {
      snowBtn.style.display = themeObj.hasSnow ? 'inline-flex' : 'none';
      const on = isSnowEnabled();
      snowBtn.classList.toggle('off', !on);
      snowBtn.innerHTML = getUiSvg('snowflake');
      snowBtn.title = on ? 'Pause Snowfall' : 'Enable Snowfall';
    }

    syncChristmasLights(!!themeObj.hasLights);
    syncHolidayFonts(validId === 'christmas');
    syncCursorTrail(validId === 'christmas' && isSnowEnabled());
    if (themeObj.hasSnow && isSnowEnabled()) startSnowfall();
    else stopSnowfall();

    syncGlobalWinterSky(validId === 'christmas');
    syncSeasonalHomepageContent(validId);
  }

  function syncHolidayFonts(enable) {
    let link = document.getElementById('seasonalHolidayFonts');
    if (enable) {
      if (!link) {
        link = document.createElement('link');
        link.id = 'seasonalHolidayFonts';
        link.rel = 'stylesheet';
        link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap';
        document.head.appendChild(link);
      }
    } else if (link) {
      link.remove();
    }
  }

  function syncCursorTrail(enable) {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (enable && !reduced) {
      if (cursorTrailHandler) return;
      let lastSpawn = 0;
      cursorTrailHandler = (e) => {
        const now = performance.now();
        if (now - lastSpawn < 55) return;
        lastSpawn = now;
        const fl = document.createElement('span');
        fl.className = 'cursor-xmas-fleck';
        fl.style.left = `${e.clientX}px`;
        fl.style.top = `${e.clientY}px`;
        fl.innerHTML = '<svg viewBox="0 0 12 12" fill="currentColor" width="9" height="9"><polygon points="6,0 7.4,4.2 12,6 7.4,7.8 6,12 4.6,7.8 0,6 4.6,4.2"/></svg>';
        document.body.appendChild(fl);
        setTimeout(() => fl.remove(), 660);
      };
      document.addEventListener('mousemove', cursorTrailHandler, { passive: true });
    } else if (cursorTrailHandler) {
      document.removeEventListener('mousemove', cursorTrailHandler);
      cursorTrailHandler = null;
    }
  }

  function initSeasonalThemeSystem() {
    const headerInner = document.querySelector('#siteHeader .header-inner');
    const themeBtnEl = document.getElementById('themeToggle');
    if (headerInner && themeBtnEl && !document.getElementById('seasonalHeaderControls')) {
      const wrap = document.createElement('div');
      wrap.id = 'seasonalHeaderControls';
      wrap.className = 'seasonal-header-controls';
      wrap.innerHTML = `
        <button type="button" id="seasonalSnowBtn" class="seasonal-ctrl-btn seasonal-snow-btn" aria-label="Toggle snowfall">${getUiSvg('snowflake')}</button>
        <button type="button" id="seasonalThemeBtn" class="seasonal-ctrl-btn" aria-label="Switch site seasonal theme">${getUiSvg('treePine')} <span class="seasonal-ctrl-label">Christmas</span></button>
      `;
      themeBtnEl.parentNode.insertBefore(wrap, themeBtnEl);

      document.getElementById('seasonalThemeBtn').addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-seasonal') || 'classic';
        const next = cur === 'christmas' ? 'classic' : 'christmas';
        try { localStorage.setItem(SEASONAL_THEME_CONFIG.storageThemeKey, next); } catch (e) {}
        applySeasonalTheme(next);
        if (window.showToast) {
          window.showToast(next === 'christmas' ? 'Christmas Winter Night Theme Activated!' : 'Classic Theme Restored!', 'success', 2400);
        }
      });

      document.getElementById('seasonalSnowBtn').addEventListener('click', () => {
        const nextOn = !isSnowEnabled();
        try { localStorage.setItem(SEASONAL_THEME_CONFIG.storageSnowKey, nextOn ? 'on' : 'off'); } catch (e) {}
        applySeasonalTheme(document.documentElement.getAttribute('data-seasonal') || resolveActiveSeasonalTheme());
      });
    }

    window.ALLTOOLSINONE_SEASONAL_CONFIG = SEASONAL_THEME_CONFIG;
    window.ALLTOOLSINONE_GET_SEASONAL = () => document.documentElement.getAttribute('data-seasonal') || 'classic';
    window.ALLTOOLSINONE_SET_SEASONAL = (id) => {
      try { localStorage.setItem(SEASONAL_THEME_CONFIG.storageThemeKey, id); } catch (e) {}
      applySeasonalTheme(id);
    };

    applySeasonalTheme(resolveActiveSeasonalTheme());
  }

  function upgradeDomIconsToSvg() {
    // 1. Replace raw emojis on all static .tool-card and .directory-tool-card boxes
    document.querySelectorAll('.tool-card[href], .directory-tool-card[href]').forEach(card => {
      const iconBox = card.querySelector('.tool-card-icon, .dir-card-icon');
      if (!iconBox || iconBox.querySelector('svg')) return;
      const href = card.getAttribute('href') || '';
      const file = href.split('/').pop().split('?')[0];
      const matched = TOOLS.find(t => (t.url || '').split('/').pop() === file || t.id === file.replace('.html', ''));
      const cat = card.dataset.category || (matched ? matched.category : 'utility');
      const id = matched ? matched.id : file.replace('.html', '');
      if (matched && matched.iconBg && !iconBox.classList.contains(matched.iconBg)) {
        iconBox.classList.add(matched.iconBg);
      }
      iconBox.innerHTML = getToolIconSvg(id, cat);
    });

    // 2. Replace category section header icons
    document.querySelectorAll('.category-section').forEach(sec => {
      const hdrIcon = sec.querySelector('.category-header-icon');
      if (!hdrIcon || hdrIcon.querySelector('svg')) return;
      const cat = sec.dataset.category || sec.id.replace('cat-', '');
      const key = cat === 'new' ? 'flame' : (cat === 'seasonal' ? 'treePine' : resolveToolIconKey('', cat));
      hdrIcon.innerHTML = getUiSvg(key);
    });

    // 3. Replace category nav pill icons
    const pillKeyMap = {
      all: 'sparkles', seasonal: 'treePine', ecommerce: 'shoppingBag', new: 'flame',
      global: 'globe', pdf: 'fileText', image: 'image', india: 'award',
      video: 'film', seo: 'trendingUp', social: 'share', calculator: 'calculator',
      document: 'fileText', utility: 'sliders', exam: 'keyboard'
    };
    document.querySelectorAll('.cat-nav-pill[data-filter]').forEach(pill => {
      const iconEl = pill.querySelector('.cat-nav-icon');
      if (!iconEl || iconEl.querySelector('svg')) return;
      const k = pillKeyMap[pill.dataset.filter] || 'wrench';
      iconEl.innerHTML = getUiSvg(k);
    });

    // 4. Replace region switcher pill emojis
    document.querySelectorAll('#regionSwitcherBar .region-pill').forEach(btn => {
      if (btn.querySelector('svg') || btn.querySelector('.region-flag-tag')) return;
      if (btn.dataset.regionBtn === 'all') btn.innerHTML = `${getUiSvg('sparkles')} Show All`;
      else if (btn.dataset.orderBtn === 'ecommerce-first') btn.innerHTML = `${getUiSvg('shoppingBag')} E-Commerce First`;
      else if (btn.dataset.orderBtn === 'pdf-first') btn.innerHTML = `${getUiSvg('fileText')} PDF &amp; Photo First`;
      else if (btn.dataset.regionBtn === 'global') btn.innerHTML = `${getUiSvg('globe')} Global / US`;
      else if (btn.dataset.regionBtn === 'in') btn.innerHTML = `<span class="region-flag-tag">IN</span> India Focus`;
    });

    // 5. Replace Hero Recently Viewed & Most Used section title emojis
    const recentTitle = document.querySelector('#heroRecentlyUsed .hero-recent-title');
    if (recentTitle && !recentTitle.querySelector('svg')) {
      recentTitle.innerHTML = `${getUiSvg('clock')} <span>Recently Viewed</span>`;
    }
    const recentMostLink = document.querySelector('.hero-recent-footer a[href="#mostUsedSidebar"]');
    if (recentMostLink && !recentMostLink.querySelector('svg')) {
      recentMostLink.innerHTML = `${getUiSvg('flame')} Most Used`;
    }
    const mostUsedTitle = document.querySelector('#mostUsedSidebar .most-used-title');
    if (mostUsedTitle && !mostUsedTitle.querySelector('svg')) {
      mostUsedTitle.innerHTML = `${getUiSvg('flame')} <span>Most Used Tools</span>`;
    }
  }

  /* ───────── DYNAMIC PUSH-STYLE TOOL NOTIFICATION POPUP ───────── */
  const NOTIF_DISMISS_KEY = 'alltoolsinone_notif_snooze_v1';
  const NOTIF_MUTE_KEY = 'alltoolsinone_notif_mute_v1';
  const NOTIF_SNOOZE_MS = 7 * 24 * 60 * 60 * 1000;      // 7 days per tool on Later / X
  const NOTIF_MUTE_MS = 14 * 24 * 60 * 60 * 1000;       // 14 days on bell-off Mute
  const NOTIF_AUTOHIDE_MS = 12000;                      // 12s auto-collapse (pauses on hover)

  function getVisitedToolIds() {
    const visited = new Set();
    try {
      const usage = JSON.parse(localStorage.getItem(MOST_USED_STORAGE_KEY) || '{}') || {};
      Object.keys(usage).forEach(k => { if (usage[k] > 0) visited.add(k); });
    } catch (e) {}
    try {
      const recent = JSON.parse(localStorage.getItem(RECENT_TOOLS_STORAGE_KEY) || '[]') || [];
      if (Array.isArray(recent)) recent.forEach(item => { if (item && item.id) visited.add(item.id); });
    } catch (e) {}
    return visited;
  }

  function isNotifMuted() {
    try {
      const ts = parseInt(localStorage.getItem(NOTIF_MUTE_KEY), 10) || 0;
      if (!ts) return false;
      if (Date.now() - ts < NOTIF_MUTE_MS) return true;
      localStorage.removeItem(NOTIF_MUTE_KEY);
    } catch (e) {}
    return false;
  }

  function setNotifMuted() {
    try { localStorage.setItem(NOTIF_MUTE_KEY, String(Date.now())); } catch (e) {}
  }

  function getSnoozedNotifsMap() {
    try {
      const raw = JSON.parse(localStorage.getItem(NOTIF_DISMISS_KEY) || '{}') || {};
      const now = Date.now();
      const fresh = {};
      Object.keys(raw).forEach(id => {
        if (raw[id] && typeof raw[id] === 'number' && raw[id] > now) fresh[id] = raw[id];
      });
      return fresh;
    } catch (e) {
      return {};
    }
  }

  function snoozeNotif(toolId, durationMs) {
    if (!toolId) return;
    const map = getSnoozedNotifsMap();
    map[toolId] = Date.now() + (durationMs || NOTIF_SNOOZE_MS);
    try { localStorage.setItem(NOTIF_DISMISS_KEY, JSON.stringify(map)); } catch (e) {}
  }

  function getToolFreshnessScore(tool, index) {
    const badge = String(tool.badge || '').toLowerCase();
    let score = Math.max(0, TOOLS.length - index);
    if (badge.includes('new') || badge.includes('studio') || badge.includes('christmas')) score += 1000;
    else if (badge.includes('top') || badge.includes('trending') || badge.includes('popular')) score += 300;
    return score;
  }

  function compactPitch(desc) {
    const clean = String(desc || '').replace(/\s+/g, ' ').trim();
    if (clean.length <= 116) return clean;
    const cut = clean.slice(0, 114);
    const lastSpace = cut.lastIndexOf(' ');
    return (lastSpace > 60 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:\-]+$/, '') + '…';
  }

  function buildDynamicNotifCopy(tool, scope) {
    const catShort = (tool.categoryLabel || 'Tools').replace(/\s+Tools$/i, '').trim();
    const isNew = /new|studio|christmas/i.test(String(tool.badge || ''));
    const shortName = getConciseTitle(tool);
    return {
      header: scope === 'same'
        ? (isNew ? `New in ${catShort}` : `${catShort} Update`)
        : (isNew ? `New · ${catShort}` : `More · ${catShort}`),
      headline: isNew
        ? `Have you tried our new ${shortName}?`
        : `Have you tried ${shortName}?`,
      pitch: compactPitch(tool.description)
    };
  }

  /**
   * 100% Dynamic Queue Builder from live TOOLS array:
   *   1) Same category (excluding current tool), untried & not snoozed -> newest first
   *   2) Other categories (excluding current tool), untried & not snoozed -> newest first
   */
  function buildNotificationQueue(categoryKey, currentToolId, options) {
    const opts = options || {};
    const visited = opts.ignoreVisited ? new Set() : getVisitedToolIds();
    const snoozed = opts.ignoreSnooze ? {} : getSnoozedNotifsMap();
    const isEligible = (t) => (
      t &&
      t.id !== currentToolId &&
      t.url &&
      !visited.has(t.id) &&
      !snoozed[t.id]
    );

    const indexed = TOOLS.map((tool, idx) => ({ tool, score: getToolFreshnessScore(tool, idx) }));
    const targetCat = String(categoryKey || '').toLowerCase();

    const sameList = (targetCat && targetCat !== 'all')
      ? indexed
          .filter(item => String(item.tool.category || '').toLowerCase() === targetCat && isEligible(item.tool))
          .sort((a, b) => b.score - a.score)
          .map(item => ({ tool: item.tool, scope: 'same', copy: buildDynamicNotifCopy(item.tool, 'same') }))
      : [];

    const otherList = indexed
      .filter(item => String(item.tool.category || '').toLowerCase() !== targetCat && isEligible(item.tool))
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map(item => ({ tool: item.tool, scope: 'other', copy: buildDynamicNotifCopy(item.tool, 'other') }));

    return sameList.concat(otherList).slice(0, 8);
  }

  function pickContextualNotification(categoryKey, currentToolId, options) {
    const q = buildNotificationQueue(categoryKey, currentToolId, options);
    return q.length ? q[0] : null;
  }

  const BELL_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';
  const BELL_OFF_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.7 3A6 6 0 0 1 18 8a21.3 21.3 0 0 0 .6 5"/><path d="M17 17H3s3-2 3-9a4.67 4.67 0 0 1 .3-1.7"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/><line x1="2" y1="2" x2="22" y2="22"/></svg>';

  let activeNotifEl = null;
  let activeNotifBellEl = null;
  let notifTimer = null;
  let notifAutoTimer = null;
  let notifQueue = [];
  let notifIndex = 0;
  let lastNotifContext = { cat: 'all', currentId: null };
  let typingRetryCount = 0;

  function isUserTyping() {
    const el = document.activeElement;
    if (!el) return false;
    const tag = (el.tagName || '').toUpperCase();
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  function syncNotifBell() {
    if (window.location.search.includes('embed=true')) return;
    if (isNotifMuted()) {
      if (activeNotifBellEl) { activeNotifBellEl.remove(); activeNotifBellEl = null; }
      return;
    }
    const count = buildNotificationQueue(lastNotifContext.cat, lastNotifContext.currentId).length;
    if (!count) {
      if (activeNotifBellEl) { activeNotifBellEl.remove(); activeNotifBellEl = null; }
      return;
    }
    if (!activeNotifBellEl) {
      const bell = document.createElement('button');
      bell.id = 'toolNotifBell';
      bell.type = 'button';
      bell.className = 'tool-notif-bell';
      bell.setAttribute('aria-label', 'Open new tool notifications');
      bell.innerHTML = `${BELL_SVG}<span class="tool-notif-bell-badge">${count}</span>`;
      bell.addEventListener('click', () => {
        showToolNotificationPopup(lastNotifContext.cat, lastNotifContext.currentId, { force: true, noAutoHide: true });
      });
      document.body.appendChild(bell);
      activeNotifBellEl = bell;
    } else {
      const b = activeNotifBellEl.querySelector('.tool-notif-bell-badge');
      if (b) b.textContent = String(count);
    }
    activeNotifBellEl.classList.toggle('is-hidden', Boolean(activeNotifEl));
  }

  function closeToolNotification(toolId, snoozeMs) {
    clearTimeout(notifAutoTimer);
    if (snoozeMs && toolId) snoozeNotif(toolId, snoozeMs);
    if (activeNotifEl) {
      const el = activeNotifEl;
      activeNotifEl = null;
      el.classList.remove('visible');
      setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 280);
    }
    syncNotifBell();
  }

  function renderActiveNotifContent(card, entry, idx, total, noAutoHide) {
    const { tool, copy } = entry;
    card.innerHTML = `
      <div class="tool-notif-head">
        <div class="tool-notif-head-left">
          <span class="tool-notif-bell-mini">${BELL_SVG}<span class="tool-notif-pulse-dot" aria-hidden="true"></span></span>
          <span class="tool-notif-label">${copy.header}</span>
          <span class="tool-notif-time">· Just now</span>
        </div>
        <div class="tool-notif-head-right">
          <button type="button" class="tool-notif-icon-btn tool-notif-mute" title="Mute notifications for 14 days" aria-label="Mute notifications">${BELL_OFF_SVG}</button>
          <button type="button" class="tool-notif-icon-btn tool-notif-close" aria-label="Close notification">&times;</button>
        </div>
      </div>
      <div class="tool-notif-body">
        <span class="tool-notif-icon ${tool.iconBg || 'ecommerce-tools'}">${getToolIconSvg(tool.id, tool.category)}</span>
        <div class="tool-notif-copy">
          <div class="tool-notif-title">${copy.headline}</div>
          <p class="tool-notif-desc">${copy.pitch}</p>
        </div>
      </div>
      <div class="tool-notif-actions">
        <a href="${getToolUrl(tool)}" class="tool-notif-cta">
          <span>Open Tool</span>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
        <button type="button" class="tool-notif-later">Later</button>
        ${total > 1 ? `<button type="button" class="tool-notif-next" title="See next new tool notification">Next (${idx + 1}/${total})</button>` : ''}
      </div>
      <div class="tool-notif-progress" aria-hidden="true"><span></span></div>
    `;

    const closeBtn = card.querySelector('.tool-notif-close');
    const laterBtn = card.querySelector('.tool-notif-later');
    const muteBtn = card.querySelector('.tool-notif-mute');
    const nextBtn = card.querySelector('.tool-notif-next');
    const ctaLink = card.querySelector('.tool-notif-cta');
    const barFill = card.querySelector('.tool-notif-progress > span');

    if (closeBtn) closeBtn.addEventListener('click', () => closeToolNotification(tool.id, NOTIF_SNOOZE_MS));
    if (laterBtn) laterBtn.addEventListener('click', () => closeToolNotification(tool.id, NOTIF_SNOOZE_MS));
    if (muteBtn) muteBtn.addEventListener('click', () => {
      setNotifMuted();
      closeToolNotification(null, 0);
    });
    if (ctaLink) ctaLink.addEventListener('click', () => {
      recordToolUsage(tool.id);
      snoozeNotif(tool.id, NOTIF_SNOOZE_MS);
    });
    if (nextBtn) nextBtn.addEventListener('click', () => {
      clearTimeout(notifAutoTimer);
      notifIndex = (notifIndex + 1) % notifQueue.length;
      renderActiveNotifContent(card, notifQueue[notifIndex], notifIndex, notifQueue.length, true);
    });

    // Gentle auto-collapse with hover/focus pause
    let remainingMs = NOTIF_AUTOHIDE_MS;
    let startedAt = 0;
    const startCountdown = () => {
      if (noAutoHide) {
        if (barFill) barFill.style.width = '0%';
        return;
      }
      startedAt = Date.now();
      if (barFill) {
        barFill.style.transition = `width ${remainingMs}ms linear`;
        requestAnimationFrame(() => { barFill.style.width = '0%'; });
      }
      clearTimeout(notifAutoTimer);
      notifAutoTimer = setTimeout(() => closeToolNotification(null, 0), remainingMs);
    };
    const pauseCountdown = () => {
      if (!startedAt) return;
      clearTimeout(notifAutoTimer);
      remainingMs = Math.max(1500, remainingMs - (Date.now() - startedAt));
      startedAt = 0;
      if (barFill) {
        const pct = Math.max(0, (remainingMs / NOTIF_AUTOHIDE_MS) * 100);
        barFill.style.transition = 'none';
        barFill.style.width = `${pct.toFixed(1)}%`;
      }
    };
    card.onmouseenter = pauseCountdown;
    card.onmouseleave = startCountdown;
    card.onfocusin = pauseCountdown;
    card.onfocusout = startCountdown;
    startCountdown();
  }

  function getRandomNotifDelayMs() {
    // Natural random delay between 5s and 10s so popups never rush the user
    const buckets = [5000, 6200, 7400, 8200, 9100, 10000];
    return buckets[Math.floor(Math.random() * buckets.length)];
  }

  function showToolNotificationPopup(categoryKey, currentToolId, options) {
    const opts = options || {};
    if (window.location.search.includes('embed=true')) return false;
    if (!opts.force && isNotifMuted()) return false;
    if (!opts.force && isUserTyping() && typingRetryCount < 3) {
      typingRetryCount += 1;
      scheduleNotification(categoryKey, currentToolId, getRandomNotifDelayMs(), opts);
      return false;
    }

    lastNotifContext = { cat: categoryKey || 'all', currentId: currentToolId || null };
    notifQueue = buildNotificationQueue(lastNotifContext.cat, lastNotifContext.currentId, opts);
    if (!notifQueue.length) {
      syncNotifBell();
      return false;
    }
    notifIndex = 0;

    if (activeNotifEl) {
      clearTimeout(notifAutoTimer);
      activeNotifEl.remove();
      activeNotifEl = null;
    }

    const card = document.createElement('aside');
    card.id = 'toolNotificationPopup';
    card.className = 'tool-notif-popup';
    card.setAttribute('role', 'alert');
    card.setAttribute('aria-live', 'polite');
    card.setAttribute('aria-label', 'New tool notification');

    renderActiveNotifContent(card, notifQueue[0], 0, notifQueue.length, opts.noAutoHide);
    document.body.appendChild(card);
    activeNotifEl = card;
    syncNotifBell();
    requestAnimationFrame(() => {
      requestAnimationFrame(() => card.classList.add('visible'));
    });
    return true;
  }

  function scheduleNotification(categoryKey, currentToolId, delayMs, options) {
    clearTimeout(notifTimer);
    lastNotifContext = { cat: categoryKey || 'all', currentId: currentToolId || null };
    notifTimer = setTimeout(() => {
      showToolNotificationPopup(categoryKey, currentToolId, options);
    }, typeof delayMs === 'number' ? delayMs : getRandomNotifDelayMs());
  }

  function initNewToolNotification() {
    if (window.location.search.includes('embed=true')) return;

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && activeNotifEl) closeToolNotification(null, 0);
    });

    const path = (window.location.pathname || '').toLowerCase();
    const shownCatsOnPage = new Set();

    // Case 1: Tool Page (/tools/*.html) — random natural delay (5s - 10s)
    if (path.includes('/tools/')) {
      const currentId = resolveToolIdFromHref(path);
      const currentTool = TOOLS.find(t => t.id === currentId);
      const cat = currentTool ? currentTool.category : 'all';
      lastNotifContext = { cat, currentId };
      syncNotifBell();
      scheduleNotification(cat, currentId, getRandomNotifDelayMs());
    }
    // Case 2: All Tools Directory (/tools.html) — random natural delay (5s - 10s)
    else if (path.includes('tools.html')) {
      const params = new URLSearchParams(window.location.search);
      const hashCat = (window.location.hash || '').replace('#', '').toLowerCase();
      const urlCat = (params.get('category') || hashCat || 'all').toLowerCase();
      shownCatsOnPage.add(urlCat);
      lastNotifContext = { cat: urlCat, currentId: null };
      syncNotifBell();
      scheduleNotification(urlCat, null, getRandomNotifDelayMs());

      document.addEventListener('click', (e) => {
        const catBtn = e.target.closest('.filter-category-btn[data-category]');
        if (!catBtn) return;
        const c = (catBtn.dataset.category || 'all').toLowerCase();
        lastNotifContext = { cat: c, currentId: null };
        syncNotifBell();
        if (!shownCatsOnPage.has(c)) {
          shownCatsOnPage.add(c);
          scheduleNotification(c, null, getRandomNotifDelayMs());
        }
      });
    }
    // Case 3: Homepage — random natural delay (5s - 10s) on scroll or category click
    else {
      lastNotifContext = { cat: 'ecommerce', currentId: null };
      syncNotifBell();

      document.addEventListener('click', (e) => {
        const pill = e.target.closest('.cat-nav-pill[data-filter]');
        if (!pill) return;
        const f = (pill.dataset.filter || 'all').toLowerCase();
        if (f && f !== 'all' && !shownCatsOnPage.has(f)) {
          shownCatsOnPage.add(f);
          scheduleNotification(f, null, getRandomNotifDelayMs());
        }
      });
      const orderBtn = document.querySelector('[data-order-btn="ecommerce-first"]');
      if (orderBtn) {
        orderBtn.addEventListener('click', () => {
          if (!shownCatsOnPage.has('ecommerce')) {
            shownCatsOnPage.add('ecommerce');
            scheduleNotification('ecommerce', null, getRandomNotifDelayMs());
          }
        });
      }

      const ecomSec = document.getElementById('cat-ecommerce');
      const mostUsedSec = document.getElementById('mostUsedSidebar');
      if ((ecomSec || mostUsedSec) && 'IntersectionObserver' in window) {
        let triggered = false;
        const obs = new IntersectionObserver((entries) => {
          if (triggered) return;
          if (entries.some(en => en.isIntersecting)) {
            triggered = true;
            obs.disconnect();
            shownCatsOnPage.add('ecommerce');
            scheduleNotification('ecommerce', null, getRandomNotifDelayMs());
          }
        }, { threshold: 0.05 });
        if (ecomSec) obs.observe(ecomSec);
        if (mostUsedSec) obs.observe(mostUsedSec);
      } else if (path === '/' || path.endsWith('/index.html') || path === '') {
        scheduleNotification('ecommerce', null, getRandomNotifDelayMs());
      }
    }

    // Expose clean test hooks
    window.ALLTOOLSINONE_PICK_NOTIFICATION = (cat, currentId, opts) => pickContextualNotification(cat, currentId, opts);
    window.ALLTOOLSINONE_SHOW_NOTIFICATION = (cat, currentId, opts) => showToolNotificationPopup(cat, currentId, Object.assign({ force: true }, opts));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initRelatedToolsSection();
      initMostUsedSidebar();
      initNewToolNotification();
    });
  } else {
    initRelatedToolsSection();
    initMostUsedSidebar();
    initNewToolNotification();
  }

})();
