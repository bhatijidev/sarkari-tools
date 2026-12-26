/**
 * AllToolsInOne — Marriage & Wedding Website Generator Studio Controller
 * Manages live editing, 7 template switching, dynamic events CRUD, compressed photo/audio
 * embedding, draft save/load, responsive live iframe preview & standalone HTML export.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'alltoolsinone_wedding_studio_v1';
  const $ = (id) => document.getElementById(id);

  let config = null;
  let previewTimer = null;
  let autoSkipGateNext = false;

  let toastTimer = null;
  function showToast(msg) {
    const el = $('wgToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  function normalizeConfig(merged) {
    if (typeof merged.showArt !== 'boolean') merged.showArt = true;
    if (merged.hotelName == null) merged.hotelName = '';
    if (merged.hotelCode == null) merged.hotelCode = '';
    if (merged.giftsNote == null) merged.giftsNote = '';
    return merged;
  }

  function loadInitialConfig() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.brideName && window.WEDDING_TEMPLATES[parsed.templateId]) {
          return normalizeConfig(Object.assign(window.WEDDING_DEFAULT_CONFIG(parsed.language || 'en'), parsed));
        }
      }
    } catch (e) {}
    return normalizeConfig(window.WEDDING_DEFAULT_CONFIG('en'));
  }

  function saveDraft() {
    try {
      // Keep localStorage under quota (skip massive embedded MP3s if needed)
      const copy = Object.assign({}, config);
      if (copy.audioDataUrl && copy.audioDataUrl.length > 1800000) copy.audioDataUrl = '';
      localStorage.setItem(STORAGE_KEY, JSON.stringify(copy));
    } catch (e) {}
  }

  function schedulePreview(skipGate) {
    if (skipGate) autoSkipGateNext = true;
    saveDraft();
    clearTimeout(previewTimer);
    previewTimer = setTimeout(renderPreview, 220);
  }

  function renderPreview() {
    const frame = $('wgPreviewFrame');
    if (!frame || typeof window.compileWeddingSiteHtml !== 'function') return;
    let html = window.compileWeddingSiteHtml(config);
    if (autoSkipGateNext) {
      // Auto-dismiss gate smoothly inside editor so edits are immediately visible
      html = html.replace(
        'class="gate-locked ',
        'class="'
      ).replace(
        'class="inv-gate ',
        'class="inv-gate hidden '
      );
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
        config.colors = null; // Apply template's signature palette cleanly
        config.fx = tpl.fxDefault;
        config.gateButton = tpl.gateLabel;
        if (id === 'hindi_patrika') config.scratchStyle = 'three_hearts';
        else if (id === 'sage_garden') config.scratchStyle = 'heart';
        syncInputsFromConfig();
        renderTemplateCards();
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
            ${idx > 0 ? `<button type="button" class="wg-mini-btn" data-act="up">↑</button>` : ''}
            ${idx < config.events.length - 1 ? `<button type="button" class="wg-mini-btn" data-act="down">↓</button>` : ''}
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
        <button type="button" data-del="${i}" aria-label="Remove photo">×</button>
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

  /* ───────── SYNC INPUTS ↔ CONFIG ───────── */
  const FIELD_MAP = [
    ['wgLang', 'language'], ['wgScrollAnim', 'scrollAnim'], ['wgFx', 'fx'],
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
    ['wgScratchEnabled', 'scratchEnabled'],
    ['wgShowCalendar', 'showCalendar'],
    ['wgShowCountdown', 'showCountdown'],
    ['wgShowStory', 'showStory'],
    ['wgShowGallery', 'showGallery'],
    ['wgShowGuestGuide', 'showGuestGuide'],
    ['wgAutoPlay', 'autoPlayMusic'],
    ['wgShowRsvp', 'showRsvp'],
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
  }

  function updateAudioBoxes() {
    const m = config.audioMode || 'instrumental';
    if ($('wgAudioUploadBox')) $('wgAudioUploadBox').style.display = m === 'upload' ? 'block' : 'none';
    if ($('wgAudioUrlBox')) $('wgAudioUrlBox').style.display = m === 'url' ? 'block' : 'none';
  }

  /* ───────── BIND EVENTS ───────── */
  function bindEvents() {
    // Tabs
    document.querySelectorAll('.wg-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const pane = tab.dataset.pane;
        document.querySelectorAll('.wg-tab').forEach(t => t.classList.toggle('active', t === tab));
        document.querySelectorAll('.wg-pane').forEach(p => p.classList.toggle('active', p.id === `pane-${pane}`));
      });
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
          config = fresh;
          syncInputsFromConfig();
          renderTemplateCards();
          renderPreview();
          showToast(el.value === 'hi' ? 'हिन्दी पत्रिका प्रीसेट लोड हुआ' : 'English template preset loaded');
          return;
        }
        config[key] = el.value;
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
        date: config.weddingDate || '14 April 2027',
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

    // Photo Uploads (auto-compressed WebP/JPEG Data URLs)
    const wireSinglePhoto = (inputId, labelId, key, labelPrefix) => {
      $(inputId)?.addEventListener('change', async (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        try {
          config[key] = await compressImageFile(f, key === 'heroPhoto' ? 1080 : 640, 0.78);
          if ($(labelId)) $(labelId).textContent = `Uploaded: ${f.name.slice(0, 18)}`;
          schedulePreview(true);
          showToast(`${labelPrefix} embedded!`);
        } catch (err) {
          showToast('Could not read that image.');
        }
      });
    };
    wireSinglePhoto('wgBridePhotoInput', 'wgBridePhotoLabel', 'bridePhoto', 'Bride photo');
    wireSinglePhoto('wgGroomPhotoInput', 'wgGroomPhotoLabel', 'groomPhoto', 'Groom photo');
    wireSinglePhoto('wgHeroPhotoInput', 'wgHeroPhotoLabel', 'heroPhoto', 'Hero backdrop');

    $('wgGalleryInput')?.addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []).slice(0, 12);
      if (!files.length) return;
      showToast(`Compressing ${files.length} photo(s)…`);
      for (const f of files) {
        try {
          const src = await compressImageFile(f, 720, 0.74);
          config.gallery.push({ src, caption: f.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').slice(0, 28) });
        } catch (_) {}
      }
      renderGalleryEditor();
      schedulePreview(true);
      showToast('Gallery updated!');
    });

    // Custom Audio MP3 Upload
    $('wgAudioFileInput')?.addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      if (f.size > 4.5 * 1024 * 1024) {
        showToast('Audio > 4.5 MB may make HTML heavy — consider hosting MP3 URL or trimming.');
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        config.audioDataUrl = ev.target.result;
        if ($('wgAudioFileLabel')) $('wgAudioFileLabel').textContent = `Loaded: ${f.name.slice(0, 24)} (${(f.size / 1024 / 1024).toFixed(1)} MB)`;
        if (!config.songTitle) config.songTitle = f.name.replace(/\.[^.]+$/, '');
        if ($('wgSongTitle')) $('wgSongTitle').value = config.songTitle;
        schedulePreview(false);
        showToast('Custom song embedded into your wedding site!');
      };
      reader.readAsDataURL(f);
    });

    // Device Switcher & Gate Replay
    document.querySelectorAll('[data-dev]').forEach(btn => {
      btn.addEventListener('click', () => {
        const dev = btn.dataset.dev;
        document.querySelectorAll('[data-dev]').forEach(b => b.classList.toggle('active', b === btn));
        const shell = $('wgDeviceShell');
        if (shell) shell.className = `wg-device-shell ${dev === 'phone' ? '' : 'mode-' + dev}`;
      });
    });
    $('btnReplayGate')?.addEventListener('click', () => { autoSkipGateNext = false; renderPreview(); });
    $('btnSkipGatePreview')?.addEventListener('click', () => { autoSkipGateNext = true; renderPreview(); });

    // Primary Export: Download Standalone HTML
    $('btnDownloadHtml')?.addEventListener('click', () => {
      const html = window.compileWeddingSiteHtml(config);
      const slug = `${config.brideName || 'bride'}-weds-${config.groomName || 'groom'}`.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const a = document.createElement('a');
      a.download = `${slug}-wedding-website.html`;
      a.href = URL.createObjectURL(blob);
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      showToast('Wedding website (.html) downloaded — ready to send or host free!');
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

    // Save / Load Draft JSON
    $('btnExportJson')?.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.download = 'wedding-website-draft.json';
      a.href = URL.createObjectURL(blob);
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      showToast('Draft (.json) saved!');
    });
    $('wgImportJson')?.addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (!parsed || typeof parsed !== 'object') throw new Error('Invalid');
          config = normalizeConfig(Object.assign(window.WEDDING_DEFAULT_CONFIG(parsed.language || 'en'), parsed));
          syncInputsFromConfig();
          renderTemplateCards();
          renderPreview();
          showToast('Draft loaded!');
        } catch (_) {
          showToast('Invalid draft JSON file.');
        }
      };
      r.readAsText(f);
    });

    $('btnResetDemo')?.addEventListener('click', () => {
      config = window.WEDDING_DEFAULT_CONFIG(config.language || 'en');
      syncInputsFromConfig();
      renderTemplateCards();
      renderPreview();
      showToast('Reset to demo defaults.');
    });
  }

  function init() {
    if (!window.WEDDING_TEMPLATES || !window.compileWeddingSiteHtml) {
      setTimeout(init, 60);
      return;
    }
    config = loadInitialConfig();
    syncInputsFromConfig();
    renderTemplateCards();
    bindEvents();
    renderPreview();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
