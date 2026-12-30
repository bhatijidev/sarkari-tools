/**
 * AllToolsInOne — Marriage & Wedding Website Generator Studio Controller (v3.0)
 * Dual-layer persistent auto-save (localStorage + IndexedDB for full photos & MP3 audio),
 * exact session resume (active tab, device mode, scroll position, uploaded file names),
 * dynamic events CRUD, compressed photo/audio embedding, pre-export integrity check
 * & 100% self-contained offline HTML export.
 */
(function () {
  'use strict';

  const LEGACY_KEY = 'alltoolsinone_wedding_studio_v1';
  const STORAGE_KEY = 'alltoolsinone_wedding_studio_v2';
  const IDB_NAME = 'alltoolsinone_wedding_studio_db';
  const IDB_STORE = 'drafts';
  const IDB_KEY = 'current';
  const $ = (id) => document.getElementById(id);

  let config = null;
  let uiState = { activeTab: 'template', previewDev: 'phone', paneScroll: 0, skipGate: false, fileLabels: {}, lastSavedAt: null };
  let previewTimer = null;
  let idbTimer = null;
  let autoSkipGateNext = false;
  let idbHandle = null;
  let isHydrating = true;
  let lastAutoInitials = 'T & V';

  let toastTimer = null;
  function showToast(msg) {
    const el = $('wgToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
  }

  function fmtTime(ts) {
    if (!ts) return '--:--';
    try {
      return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    } catch (_) {
      return 'saved';
    }
  }

  function setSaveStatus(mode, text, ts) {
    const bar = $('wgSaveStatus');
    const txt = $('wgSaveText');
    const tm = $('wgSaveTime');
    if (bar) bar.classList.toggle('saving', mode === 'saving');
    if (txt) txt.textContent = text;
    if (tm && ts) tm.textContent = fmtTime(ts);
  }

  /* ───────── INDEXEDDB FULL-FIDELITY BACKUP (UNLIMITED PHOTOS + FULL MP3 AUDIO) ───────── */
  function openIdb() {
    if (idbHandle) return Promise.resolve(idbHandle);
    return new Promise((resolve) => {
      if (!window.indexedDB) return resolve(null);
      try {
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
        };
        req.onsuccess = () => { idbHandle = req.result; resolve(idbHandle); };
        req.onerror = () => resolve(null);
      } catch (_) { resolve(null); }
    });
  }

  async function idbSet(payload) {
    const db = await openIdb();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(payload, IDB_KEY);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (_) { resolve(false); }
    });
  }

  async function idbGet() {
    const db = await openIdb();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      } catch (_) { resolve(null); }
    });
  }

  async function idbClear() {
    const db = await openIdb();
    if (!db) return;
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).delete(IDB_KEY);
    } catch (_) {}
  }

  /* ───────── NORMALIZE & LOAD DRAFT (LOCALSTORAGE + LEGACY MIGRATION) ───────── */
  const BOOL_DEFAULTS_TRUE = [
    'showArt', 'showMiniNav', 'showMusicFab', 'showInvite',
    'showEvents', 'showSwatches', 'showStay', 'showGifts', 'showMap'
  ];
  function normalizeConfig(merged) {
    BOOL_DEFAULTS_TRUE.forEach(k => {
      if (typeof merged[k] !== 'boolean') merged[k] = true;
    });
    if (!merged.navMode) merged.navMode = merged.showMiniNav === false ? 'off' : 'corner';
    if (merged.hotelName == null) merged.hotelName = '';
    if (merged.hotelCode == null) merged.hotelCode = '';
    if (merged.giftsNote == null) merged.giftsNote = '';
    if (!Array.isArray(merged.gallery)) merged.gallery = [];
    if (!Array.isArray(merged.events) || !merged.events.length) {
      merged.events = window.WEDDING_DEFAULT_CONFIG(merged.language || 'en').events;
    }
    return merged;
  }

  function loadSyncConfig() {
    try {
      const rawV2 = localStorage.getItem(STORAGE_KEY);
      if (rawV2) {
        const parsed = JSON.parse(rawV2);
        if (parsed && parsed.uiState) uiState = Object.assign(uiState, parsed.uiState);
        const cfg = parsed && (parsed.config || parsed);
        if (cfg && cfg.brideName && window.WEDDING_TEMPLATES[cfg.templateId]) {
          return normalizeConfig(Object.assign(window.WEDDING_DEFAULT_CONFIG(cfg.language || 'en'), cfg));
        }
      }
      const rawLegacy = localStorage.getItem(LEGACY_KEY);
      if (rawLegacy) {
        const legacy = JSON.parse(rawLegacy);
        if (legacy && legacy.brideName && window.WEDDING_TEMPLATES[legacy.templateId]) {
          return normalizeConfig(Object.assign(window.WEDDING_DEFAULT_CONFIG(legacy.language || 'en'), legacy));
        }
      }
    } catch (_) {}
    return normalizeConfig(window.WEDDING_DEFAULT_CONFIG('en'));
  }

  /* ───────── DUAL-LAYER AUTO-SAVE ───────── */
  function saveDraft(immediate) {
    const now = Date.now();
    uiState.lastSavedAt = now;
    setSaveStatus('saving', 'Saving changes...', now);

    // 1. Synchronous lightweight localStorage copy (never blocks or silently loses config!)
    try {
      const light = Object.assign({}, config);
      // If binary media is large, keep text/config instant in localStorage while IndexedDB saves 100% full media!
      const estSize = JSON.stringify(light).length;
      if (estSize > 2200000) {
        light.audioDataUrl = '';
        if (JSON.stringify(light).length > 2200000) {
          light.gallery = [];
          light.heroPhoto = '';
        }
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 2, config: light, uiState }));
    } catch (_) {
      // Fallback: strip heavy media from localStorage ONLY (IndexedDB keeps everything intact!)
      try {
        const minimal = Object.assign({}, config, { audioDataUrl: '', heroPhoto: '', bridePhoto: '', groomPhoto: '', gallery: [] });
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 2, config: minimal, uiState }));
      } catch (__) {}
    }

    // 2. Full-fidelity IndexedDB backup (all photos + full uploaded MP3 audio!)
    const writeIdb = () => {
      idbSet({ version: 2, config, uiState }).then((ok) => {
        if (ok) setSaveStatus('saved', 'Auto-saved (Local + Media Backup)', now);
        else setSaveStatus('saved', 'Auto-saved in local storage', now);
      });
    };
    clearTimeout(idbTimer);
    if (immediate) writeIdb();
    else idbTimer = setTimeout(writeIdb, 260);
  }

  /* ───────── EXPORT INTEGRITY INDICATOR ───────── */
  function updateExportMeta() {
    const el = $('wgExportMeta');
    if (!el || !config) return;
    const evCount = Array.isArray(config.events) ? config.events.length : 0;
    const picCount = (config.bridePhoto ? 1 : 0) + (config.groomPhoto ? 1 : 0) + (config.heroPhoto ? 1 : 0) + ((config.gallery || []).length);
    const mode = config.audioMode || 'instrumental';
    let audioDesc = 'Audio: Built-in Melody (Offline)';
    let warn = false;
    if (mode === 'upload') {
      if (config.audioDataUrl) {
        const mb = ((config.audioDataUrl.length * 0.75) / 1024 / 1024).toFixed(1);
        audioDesc = `Audio: Embedded MP3 (${mb} MB)`;
      } else {
        audioDesc = 'Audio Warning: Pick MP3 file first (none embedded yet)';
        warn = true;
      }
    } else if (mode === 'url') {
      if (config.audioUrl) {
        audioDesc = 'Audio: External URL (Needs internet)';
        warn = true;
      } else {
        audioDesc = 'Audio Warning: Enter MP3 URL first';
        warn = true;
      }
    } else if (mode === 'silent') {
      audioDesc = 'Audio: Silent';
    }
    el.classList.toggle('warn', warn);
    el.textContent = `Export ready: ${evCount} events | ${picCount} photo${picCount === 1 ? '' : 's'} | ${config.showArt ? 'Watercolor art ON' : 'Art OFF'} | ${audioDesc}`;
  }

  function applyUiState() {
    const tabId = uiState.activeTab || 'template';
    document.querySelectorAll('.wg-tab').forEach(t => t.classList.toggle('active', t.dataset.pane === tabId));
    document.querySelectorAll('.wg-pane').forEach(p => p.classList.toggle('active', p.id === `pane-${tabId}`));
    const activePane = $(`pane-${tabId}`);
    if (activePane && uiState.paneScroll) {
      setTimeout(() => { activePane.scrollTop = uiState.paneScroll; }, 40);
    }

    const dev = uiState.previewDev || 'phone';
    document.querySelectorAll('[data-dev]').forEach(b => b.classList.toggle('active', b.dataset.dev === dev));
    const shell = $('wgDeviceShell');
    if (shell) shell.className = `wg-device-shell ${dev === 'phone' ? '' : 'mode-' + dev}`;

    // Restore uploaded filename labels if saved
    const fl = uiState.fileLabels || {};
    if (config.bridePhoto && fl.bride && $('wgBridePhotoLabel')) $('wgBridePhotoLabel').textContent = fl.bride;
    if (config.groomPhoto && fl.groom && $('wgGroomPhotoLabel')) $('wgGroomPhotoLabel').textContent = fl.groom;
    if (config.heroPhoto && fl.hero && $('wgHeroPhotoLabel')) $('wgHeroPhotoLabel').textContent = fl.hero;
    if (config.audioDataUrl && fl.audio && $('wgAudioFileLabel')) $('wgAudioFileLabel').textContent = fl.audio;
  }

  function schedulePreview(skipGate) {
    if (typeof skipGate === 'boolean') {
      autoSkipGateNext = skipGate;
      uiState.skipGate = skipGate;
    }
    updateExportMeta();
    saveDraft(false);
    clearTimeout(previewTimer);
    previewTimer = setTimeout(renderPreview, 220);
  }

  function renderPreview() {
    const frame = $('wgPreviewFrame');
    if (!frame || typeof window.compileWeddingSiteHtml !== 'function') return;
    let html = window.compileWeddingSiteHtml(config);
    if (autoSkipGateNext || uiState.skipGate) {
      html = html
        .replace('class="gate-locked ', 'class="')
        .replace('class="inv-gate ', 'class="inv-gate hidden ');
      autoSkipGateNext = false;
    }
    frame.srcdoc = html;
  }

  /* ───────── COMPRESS IMAGES FOR LIGHTWEIGHT SINGLE-FILE HTML ───────── */
  function compressImageFile(file, maxDim, quality) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const cv = document.createElement('canvas');
          cv.width = Math.max(100, Math.round(img.width * scale));
          cv.height = Math.max(100, Math.round(img.height * scale));
          const ctx = cv.getContext('2d');
          ctx.drawImage(img, 0, 0, cv.width, cv.height);
          let out = cv.toDataURL('image/webp', quality);
          if (!out.startsWith('data:image/webp')) out = cv.toDataURL('image/jpeg', quality);
          resolve(out);
        };
        img.onerror = reject;
        img.src = ev.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  /* ───────── TEMPLATE CARDS ───────── */
  function renderTemplateCards() {
    const list = $('wgTemplateList');
    if (!list || !window.WEDDING_TEMPLATES) return;
    list.innerHTML = Object.values(window.WEDDING_TEMPLATES).map(tpl => `
      <button type="button" class="wg-tpl-card ${config.templateId === tpl.id ? 'active' : ''}" data-tpl="${tpl.id}">
        <span class="wg-tpl-swatch">
          <span style="background:${tpl.swatch[0]}"></span>
          <span style="background:${tpl.swatch[1]}"></span>
          <span style="background:${tpl.swatch[2]}"></span>
        </span>
        <span class="wg-tpl-info">
          <strong>${tpl.name}</strong>
          <small>${tpl.desc}</small>
        </span>
        <span class="wg-tpl-pill">${tpl.badge}</span>
      </button>
    `).join('');

    list.querySelectorAll('.wg-tpl-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.tpl;
        const tpl = window.WEDDING_TEMPLATES[id];
        if (!tpl) return;
        config.templateId = id;
        config.colors = null;
        config.fx = tpl.fxDefault;
        config.gateButton = tpl.gateLabel;
        if (id === 'hindi_patrika') config.scratchStyle = 'three_hearts';
        else if (id === 'sage_garden') config.scratchStyle = 'heart';
        syncInputsFromConfig();
        renderTemplateCards();
        updateExportMeta();
        saveDraft(true);
        renderPreview();
        showToast(`Switched to ${tpl.name}`);
      });
    });
  }

  /* ───────── DYNAMIC EVENTS CRUD ───────── */
  function renderEventsEditor() {
    const list = $('wgEventsList');
    if (!list) return;
    if (!Array.isArray(config.events)) config.events = [];
    list.innerHTML = config.events.map((ev, idx) => `
      <div class="wg-ev-item" data-idx="${idx}">
        <div class="wg-ev-head">
          <span>Event ${idx + 1}: ${ev.title || 'New Ceremony'}</span>
          <div style="display:flex;gap:4px;">
            ${idx > 0 ? `<button type="button" class="wg-mini-btn" data-act="up">Up</button>` : ''}
            ${idx < config.events.length - 1 ? `<button type="button" class="wg-mini-btn" data-act="down">Down</button>` : ''}
            <button type="button" class="wg-mini-btn danger" data-act="del" aria-label="Remove event">Remove</button>
          </div>
        </div>
        <div class="wg-row">
          <input class="wg-input" data-k="title" value="${escAttr(ev.title)}" placeholder="Event Title">
          <select class="wg-select" data-k="icon">
            <option value="sun" ${ev.icon === 'sun' ? 'selected' : ''}>Haldi / Day</option>
            <option value="music" ${ev.icon === 'music' ? 'selected' : ''}>Sangeet / Mehndi</option>
            <option value="rings" ${ev.icon === 'rings' ? 'selected' : ''}>Wedding / Pheras</option>
            <option value="toast" ${ev.icon === 'toast' ? 'selected' : ''}>Reception</option>
            <option value="sparkles" ${ev.icon === 'sparkles' ? 'selected' : ''}>Custom</option>
          </select>
        </div>
        <div class="wg-row">
          <input class="wg-input" data-k="date" value="${escAttr(ev.date)}" placeholder="14 April 2027">
          <input class="wg-input" data-k="time" value="${escAttr(ev.time)}" placeholder="06:30 PM">
        </div>
        <input class="wg-input" data-k="venue" value="${escAttr(ev.venue)}" placeholder="Venue Name">
        <input class="wg-input" data-k="address" value="${escAttr(ev.address)}" placeholder="City / Address">
        <div class="wg-row">
          <input class="wg-input" data-k="attire" value="${escAttr(ev.attire)}" placeholder="Dress Code">
          <input class="wg-input" data-k="mapUrl" value="${escAttr(ev.mapUrl)}" placeholder="Google Maps URL">
        </div>
      </div>
    `).join('');

    list.querySelectorAll('.wg-ev-item').forEach(card => {
      const idx = parseInt(card.dataset.idx, 10);
      card.querySelectorAll('[data-k]').forEach(inp => {
        inp.addEventListener('input', () => {
          config.events[idx][inp.dataset.k] = inp.value;
          const headSpan = card.querySelector('.wg-ev-head span');
          if (inp.dataset.k === 'title' && headSpan) headSpan.textContent = `Event ${idx + 1}: ${inp.value || 'New Ceremony'}`;
          schedulePreview(true);
        });
        inp.addEventListener('change', () => {
          config.events[idx][inp.dataset.k] = inp.value;
          schedulePreview(true);
        });
      });
      card.querySelectorAll('[data-act]').forEach(btn => {
        btn.addEventListener('click', () => {
          const act = btn.dataset.act;
          if (act === 'del') config.events.splice(idx, 1);
          if (act === 'up' && idx > 0) { const t = config.events[idx - 1]; config.events[idx - 1] = config.events[idx]; config.events[idx] = t; }
          if (act === 'down' && idx < config.events.length - 1) { const t = config.events[idx + 1]; config.events[idx + 1] = config.events[idx]; config.events[idx] = t; }
          renderEventsEditor();
          schedulePreview(true);
        });
      });
    });
  }

  /* ───────── GALLERY EDITOR ───────── */
  function renderGalleryEditor() {
    const box = $('wgGalleryList');
    if (!box) return;
    if (!Array.isArray(config.gallery)) config.gallery = [];
    box.innerHTML = config.gallery.map((p, i) => `
      <div class="wg-gal-thumb">
        <img src="${p.src}" alt="Gallery ${i + 1}">
        <button type="button" data-del="${i}" aria-label="Remove photo">&times;</button>
      </div>
    `).join('');
    box.querySelectorAll('[data-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        config.gallery.splice(parseInt(btn.dataset.del, 10), 1);
        renderGalleryEditor();
        schedulePreview(true);
      });
    });
  }

  function escAttr(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* ───────── SYNC INPUTS <-> CONFIG ───────── */
  const FIELD_MAP = [
    ['wgLang', 'language'], ['wgScrollAnim', 'scrollAnim'], ['wgNavMode', 'navMode'], ['wgFx', 'fx'],
    ['wgBrideName', 'brideName'], ['wgGroomName', 'groomName'],
    ['wgBrideFull', 'brideFull'], ['wgGroomFull', 'groomFull'],
    ['wgInitials', 'coupleInitials'], ['wgCity', 'city'],
    ['wgDate', 'weddingDate'], ['wgTime', 'weddingTime'],
    ['wgInvocation', 'invocation'], ['wgSubInvocation', 'subInvocation'],
    ['wgTagline', 'tagline'], ['wgBrideParents', 'brideParents'],
    ['wgGroomParents', 'groomParents'], ['wgWelcome', 'welcomeMsg'],
    ['wgGateTitle', 'gateTitle'], ['wgGateBtn', 'gateButton'],
    ['wgBrideBio', 'brideBio'], ['wgGroomBio', 'groomBio'],
    ['wgScratchStyle', 'scratchStyle'], ['wgScratchHint', 'scratchHint'],
    ['wgMainVenue', 'mainVenue'], ['wgMapUrl', 'mapUrl'],
    ['wgHashtag', 'hashtag'], ['wgWeather', 'weatherInfo'],
    ['wgHospitality', 'hospitalityPhone'], ['wgParking', 'parkingInfo'],
    ['wgDressCode', 'dressCode'],
    ['wgSongTitle', 'songTitle'], ['wgSongArtist', 'songArtist'],
    ['wgAudioMode', 'audioMode'], ['wgAudioUrl', 'audioUrl'],
    ['wgRsvpHeading', 'rsvpHeading'], ['wgWhatsapp', 'whatsappNumber'],
    ['wgHotelName', 'hotelName'], ['wgHotelCode', 'hotelCode'], ['wgGiftsNote', 'giftsNote'],
    ['wgFamilySignoff', 'familySignoff']
  ];

  const CHECK_MAP = [
    ['wgShowArt', 'showArt'],
    ['wgShowMusicFab', 'showMusicFab'],
    ['wgShowInvite', 'showInvite'],
    ['wgScratchEnabled', 'scratchEnabled'],
    ['wgShowCalendar', 'showCalendar'],
    ['wgShowCountdown', 'showCountdown'],
    ['wgShowStory', 'showStory'],
    ['wgShowEvents', 'showEvents'],
    ['wgShowGallery', 'showGallery'],
    ['wgShowGuestGuide', 'showGuestGuide'],
    ['wgShowSwatches', 'showSwatches'],
    ['wgShowStay', 'showStay'],
    ['wgShowGifts', 'showGifts'],
    ['wgAutoPlay', 'autoPlayMusic'],
    ['wgShowRsvp', 'showRsvp'],
    ['wgShowMap', 'showMap'],
    ['wgShowWishes', 'showWishes'],
    ['wgCreatorCredit', 'showCreatorCredit']
  ];

  function syncInputsFromConfig() {
    FIELD_MAP.forEach(([id, key]) => {
      const el = $(id);
      if (el && config[key] != null) el.value = config[key];
    });
    CHECK_MAP.forEach(([id, key]) => {
      const el = $(id);
      if (el) el.checked = !!config[key];
    });
    const tpl = window.WEDDING_TEMPLATES[config.templateId] || window.WEDDING_TEMPLATES.udaipur_lake;
    const cols = Object.assign({}, tpl.defaultColors, config.colors || {});
    if ($('wgColPrimary')) $('wgColPrimary').value = cols.primary;
    if ($('wgColAccent')) $('wgColAccent').value = cols.accent;
    if ($('wgColBg')) $('wgColBg').value = cols.bg;
    updateAudioBoxes();
    renderEventsEditor();
    renderGalleryEditor();
    updateExportMeta();
  }

  function updateAudioBoxes() {
    const m = config.audioMode || 'instrumental';
    if ($('wgAudioUploadBox')) $('wgAudioUploadBox').style.display = m === 'upload' ? 'block' : 'none';
    if ($('wgAudioUrlBox')) $('wgAudioUrlBox').style.display = m === 'url' ? 'block' : 'none';
  }

  /* ───────── BIND EVENTS ───────── */
  function bindEvents() {
    // Tabs (persisted so reopening resumes right on the same tab!)
    document.querySelectorAll('.wg-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const pane = tab.dataset.pane;
        uiState.activeTab = pane;
        uiState.paneScroll = 0;
        document.querySelectorAll('.wg-tab').forEach(t => t.classList.toggle('active', t === tab));
        document.querySelectorAll('.wg-pane').forEach(p => p.classList.toggle('active', p.id === `pane-${pane}`));
        saveDraft(false);
      });
    });

    // Save editor scroll position quietly (ignore programmatic scroll during resume hydration!)
    let scrollTimer = null;
    document.querySelectorAll('.wg-pane').forEach(pane => {
      pane.addEventListener('scroll', () => {
        if (isHydrating || !pane.classList.contains('active')) return;
        uiState.paneScroll = pane.scrollTop;
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => saveDraft(false), 450);
      }, { passive: true });
    });

    // Inputs
    FIELD_MAP.forEach(([id, key]) => {
      const el = $(id);
      if (!el) return;
      el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', () => {
        if (id === 'wgLang') {
          const fresh = window.WEDDING_DEFAULT_CONFIG(el.value);
          fresh.bridePhoto = config.bridePhoto;
          fresh.groomPhoto = config.groomPhoto;
          fresh.heroPhoto = config.heroPhoto;
          fresh.gallery = config.gallery;
          fresh.audioDataUrl = config.audioDataUrl;
          fresh.audioMode = config.audioMode;
          fresh.audioUrl = config.audioUrl;
          config = normalizeConfig(fresh);
          syncInputsFromConfig();
          renderTemplateCards();
          saveDraft(true);
          renderPreview();
          showToast(el.value === 'hi' ? 'Hindi patrika preset loaded' : 'English template preset loaded');
          return;
        }
        config[key] = el.value;
        if (id === 'wgNavMode') {
          config.showMiniNav = el.value !== 'off';
        }
        // Auto-sync wax-seal monogram when editing Bride/Groom name (unless user customized it)
        if (id === 'wgBrideName' || id === 'wgGroomName') {
          const b = (config.brideName || '').trim().charAt(0).toUpperCase();
          const g = (config.groomName || '').trim().charAt(0).toUpperCase();
          if (b && g) {
            const nextInit = `${b} & ${g}`;
            if (!config.coupleInitials || config.coupleInitials === lastAutoInitials || config.coupleInitials === 'T & V' || config.coupleInitials === 'R & A') {
              config.coupleInitials = nextInit;
              lastAutoInitials = nextInit;
              if ($('wgInitials')) $('wgInitials').value = nextInit;
            }
          }
        }
        if (id === 'wgAudioMode') updateAudioBoxes();
        const isGateEdit = id === 'wgGateTitle' || id === 'wgGateBtn' || id === 'wgInitials';
        schedulePreview(!isGateEdit);
      });
    });

    CHECK_MAP.forEach(([id, key]) => {
      const el = $(id);
      if (!el) return;
      el.addEventListener('change', () => {
        config[key] = el.checked;
        schedulePreview(true);
      });
    });

    // Color overrides
    ['wgColPrimary', 'wgColAccent', 'wgColBg'].forEach(id => {
      $(id)?.addEventListener('input', () => {
        const tpl = window.WEDDING_TEMPLATES[config.templateId];
        config.colors = Object.assign({}, tpl.defaultColors, config.colors || {}, {
          primary: $('wgColPrimary').value,
          accent: $('wgColAccent').value,
          bg: $('wgColBg').value
        });
        schedulePreview(true);
      });
    });

    // Add Event
    $('btnAddEvent')?.addEventListener('click', () => {
      config.events.push({
        title: config.language === 'hi' ? 'नया कार्यक्रम' : 'New Ceremony',
        date: config.weddingDate || '22 November 2027',
        time: '07:00 PM',
        venue: config.mainVenue || 'Grand Courtyard',
        address: config.city || '',
        attire: 'Festive Traditional',
        mapUrl: config.mapUrl || '',
        icon: 'sparkles'
      });
      renderEventsEditor();
      schedulePreview(true);
    });

    // Photo Uploads (auto-compressed + saved full in IndexedDB!)
    const wireSinglePhoto = (inputId, labelId, key, labelKey, labelPrefix) => {
      $(inputId)?.addEventListener('change', async (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        try {
          config[key] = await compressImageFile(f, key === 'heroPhoto' ? 1080 : 640, 0.8);
          const lbl = `Uploaded: ${f.name.slice(0, 18)}`;
          uiState.fileLabels = uiState.fileLabels || {};
          uiState.fileLabels[labelKey] = lbl;
          if ($(labelId)) $(labelId).textContent = lbl;
          schedulePreview(true);
          saveDraft(true);
          showToast(`${labelPrefix} embedded & auto-saved!`);
        } catch (err) {
          showToast('Could not read that image.');
        }
      });
    };
    wireSinglePhoto('wgBridePhotoInput', 'wgBridePhotoLabel', 'bridePhoto', 'bride', 'Bride photo');
    wireSinglePhoto('wgGroomPhotoInput', 'wgGroomPhotoLabel', 'groomPhoto', 'groom', 'Groom photo');
    wireSinglePhoto('wgHeroPhotoInput', 'wgHeroPhotoLabel', 'heroPhoto', 'hero', 'Hero backdrop');

    $('wgGalleryInput')?.addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []).slice(0, 16);
      if (!files.length) return;
      showToast(`Compressing ${files.length} photo(s)...`);
      for (const f of files) {
        try {
          const src = await compressImageFile(f, 760, 0.76);
          config.gallery.push({ src, caption: f.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').slice(0, 32) });
        } catch (_) {}
      }
      renderGalleryEditor();
      schedulePreview(true);
      saveDraft(true);
      showToast('Gallery updated & backed up locally!');
    });

    // Custom Audio MP3/M4A Upload (persisted FULL in IndexedDB — never silently dropped!)
    $('wgAudioFileInput')?.addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      if (f.size > 6 * 1024 * 1024) {
        showToast('Audio is over 6 MB — HTML download will still include it, just slightly larger.');
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        config.audioDataUrl = ev.target.result;
        const lbl = `Loaded: ${f.name.slice(0, 24)} (${(f.size / 1024 / 1024).toFixed(1)} MB)`;
        uiState.fileLabels = uiState.fileLabels || {};
        uiState.fileLabels.audio = lbl;
        if ($('wgAudioFileLabel')) $('wgAudioFileLabel').textContent = lbl;
        if (!config.songTitle) config.songTitle = f.name.replace(/\.[^.]+$/, '');
        if ($('wgSongTitle')) $('wgSongTitle').value = config.songTitle;
        updateExportMeta();
        saveDraft(true);
        schedulePreview(false);
        showToast('Custom song embedded, backed up & ready for export!');
      };
      reader.readAsDataURL(f);
    });

    // Device Switcher & Gate Replay (persisted!)
    document.querySelectorAll('[data-dev]').forEach(btn => {
      btn.addEventListener('click', () => {
        const dev = btn.dataset.dev;
        uiState.previewDev = dev;
        document.querySelectorAll('[data-dev]').forEach(b => b.classList.toggle('active', b === btn));
        const shell = $('wgDeviceShell');
        if (shell) shell.className = `wg-device-shell ${dev === 'phone' ? '' : 'mode-' + dev}`;
        saveDraft(false);
      });
    });
    $('btnReplayGate')?.addEventListener('click', () => { autoSkipGateNext = false; uiState.skipGate = false; saveDraft(false); renderPreview(); });
    $('btnSkipGatePreview')?.addEventListener('click', () => { autoSkipGateNext = true; uiState.skipGate = true; saveDraft(false); renderPreview(); });

    // Primary Export: 100% Complete Offline Standalone HTML with Integrity Check
    $('btnDownloadHtml')?.addEventListener('click', () => {
      const mode = config.audioMode || 'instrumental';
      if (mode === 'upload' && !config.audioDataUrl) {
        showToast('Warning: You chose Upload MP3 but no file is loaded yet — pick a song in Tab 5 or switch to Built-in Instrumental.');
        return;
      }
      const html = window.compileWeddingSiteHtml(config);
      const slug = `${config.brideName || 'bride'}-weds-${config.groomName || 'groom'}`.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const kb = Math.round(html.length / 1024);
      const evCount = (config.events || []).length;
      const picCount = (config.bridePhoto ? 1 : 0) + (config.groomPhoto ? 1 : 0) + (config.heroPhoto ? 1 : 0) + ((config.gallery || []).length);
      const audioNote = mode === 'upload' ? 'Custom MP3 embedded' : mode === 'url' ? 'External MP3 URL' : mode === 'silent' ? 'Silent' : 'Built-in melody';

      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const a = document.createElement('a');
      a.download = `${slug}-wedding-website.html`;
      a.href = URL.createObjectURL(blob);
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      showToast(`Exported ${kb} KB HTML (${evCount} events, ${picCount} photos, ${audioNote})!`);
    });

    // Open Fullscreen Tab Preview
    $('btnOpenNewTab')?.addEventListener('click', () => {
      const html = window.compileWeddingSiteHtml(config);
      const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
      window.open(url, '_blank', 'noopener');
      setTimeout(() => URL.revokeObjectURL(url), 15000);
    });

    // Free Host Modal
    $('btnHostGuide')?.addEventListener('click', () => $('wgHostModal')?.classList.add('open'));
    $('btnCloseHostModal')?.addEventListener('click', () => $('wgHostModal')?.classList.remove('open'));
    $('wgHostModal')?.addEventListener('click', (e) => {
      if (e.target === $('wgHostModal')) $('wgHostModal').classList.remove('open');
    });

    // Save / Load Full Draft JSON (includes photos + custom audio!)
    $('btnExportJson')?.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify({ version: 2, config, uiState }, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.download = 'wedding-website-draft.json';
      a.href = URL.createObjectURL(blob);
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      showToast('Complete draft (.json) saved with all photos & audio!');
    });
    $('wgImportJson')?.addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (!parsed || typeof parsed !== 'object') throw new Error('Invalid');
          const rawCfg = parsed.config || parsed;
          if (parsed.uiState) uiState = Object.assign(uiState, parsed.uiState);
          config = normalizeConfig(Object.assign(window.WEDDING_DEFAULT_CONFIG(rawCfg.language || 'en'), rawCfg));
          syncInputsFromConfig();
          renderTemplateCards();
          applyUiState();
          saveDraft(true);
          renderPreview();
          showToast('Full draft restored!');
        } catch (_) {
          showToast('Invalid draft JSON file.');
        }
      };
      r.readAsText(f);
    });

    $('btnResetDemo')?.addEventListener('click', () => {
      config = normalizeConfig(window.WEDDING_DEFAULT_CONFIG(config.language || 'en'));
      uiState.fileLabels = {};
      syncInputsFromConfig();
      renderTemplateCards();
      saveDraft(true);
      renderPreview();
      showToast('Reset to demo defaults & saved.');
    });

    $('btnClearSaved')?.addEventListener('click', async () => {
      try { localStorage.removeItem(STORAGE_KEY); localStorage.removeItem(LEGACY_KEY); } catch (_) {}
      await idbClear();
      config = normalizeConfig(window.WEDDING_DEFAULT_CONFIG('en'));
      uiState = { activeTab: 'template', previewDev: 'phone', paneScroll: 0, skipGate: false, fileLabels: {}, lastSavedAt: null };
      syncInputsFromConfig();
      renderTemplateCards();
      applyUiState();
      setSaveStatus('saved', 'Draft cleared — fresh start', Date.now());
      renderPreview();
      showToast('Saved draft cleared completely.');
    });

    // Flush save synchronously before user closes tab / minimizes browser!
    window.addEventListener('beforeunload', () => { saveDraft(true); });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') saveDraft(true);
    });
  }

  async function init() {
    if (!window.WEDDING_TEMPLATES || !window.compileWeddingSiteHtml) {
      setTimeout(init, 60);
      return;
    }
    config = loadSyncConfig();
    syncInputsFromConfig();
    renderTemplateCards();
    applyUiState();
    bindEvents();
    renderPreview();

    if (uiState.lastSavedAt) {
      setSaveStatus('saved', 'Resumed where you left off', uiState.lastSavedAt);
    }

    // Hydrate full media (photos + full uploaded MP3 audio) from IndexedDB seamlessly!
    const backup = await idbGet();
    if (backup && backup.config && backup.config.brideName && window.WEDDING_TEMPLATES[backup.config.templateId]) {
      const idbTs = (backup.uiState && backup.uiState.lastSavedAt) || 0;
      const lsTs = uiState.lastSavedAt || 0;
      if (idbTs >= lsTs) {
        config = normalizeConfig(Object.assign(window.WEDDING_DEFAULT_CONFIG(backup.config.language || 'en'), backup.config));
        if (backup.uiState) uiState = Object.assign(uiState, backup.uiState);
        syncInputsFromConfig();
        renderTemplateCards();
        applyUiState();
        renderPreview();
        setSaveStatus('saved', 'Restored full draft (with photos & audio)', idbTs || Date.now());
      } else {
        // LocalStorage has newer text edits — preserve any heavy media that IndexedDB holds before syncing back!
        ['audioDataUrl', 'bridePhoto', 'groomPhoto', 'heroPhoto'].forEach(k => {
          if (!config[k] && backup.config[k]) config[k] = backup.config[k];
        });
        if ((!config.gallery || !config.gallery.length) && Array.isArray(backup.config.gallery) && backup.config.gallery.length) {
          config.gallery = backup.config.gallery;
        }
        syncInputsFromConfig();
        applyUiState();
        renderPreview();
        saveDraft(true);
      }
    } else if (uiState.lastSavedAt) {
      setSaveStatus('saved', 'Resumed where you left off', uiState.lastSavedAt);
    }
    setTimeout(() => { isHydrating = false; }, 250);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();