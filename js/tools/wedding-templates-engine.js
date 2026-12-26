/**
 * AllToolsInOne — Luxury Wedding / Marriage Website Compiler Engine
 * Zero-dependency pure JS engine that compiles editable config into a complete,
 * scroll-triggered, mobile+desktop responsive, single-file HTML wedding website
 * across 5 distinct templates inspired by trending royal Indian & editorial invites.
 */
(function (global) {
  'use strict';

  const TEMPLATES = {
    pearl_blush: {
      id: 'pearl_blush',
      name: 'Blush Velvet & Pearl Curtain',
      short: 'Pearl Curtain',
      badge: 'Reel #1 Style',
      gateType: 'curtain',
      gateLabel: 'Pull the Pearls to Open',
      swatch: ['#5b1b3a', '#f7dce7', '#c88c9a'],
      defaultColors: {
        bg: '#fdf2f6',
        surface: '#ffffff',
        ink: '#3a1829',
        muted: '#7a4f63',
        primary: '#631d3f',
        accent: '#c98a6f'
      },
      fonts: {
        script: "'Great Vibes', cursive",
        serif: "'Cormorant Garamond', 'Noto Serif Devanagari', Georgia, serif",
        body: "'Inter', 'Noto Sans Devanagari', system-ui, sans-serif",
        gfonts: 'family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600&family=Noto+Serif+Devanagari:wght@400;600;700'
      },
      fxDefault: 'petals',
      desc: 'Plum satin ribbon & pearl curtain reveal, falling blush petals, stitched invitation letter, calendar wax seal.'
    },
    sage_garden: {
      id: 'sage_garden',
      name: 'Ivory Garden & Scratch Heart',
      short: 'Scratch Heart',
      badge: 'Reel #2 Style',
      gateType: 'drape',
      gateLabel: 'Open the Garden Curtains',
      swatch: ['#4d6b53', '#f7f2e8', '#c8a96e'],
      defaultColors: {
        bg: '#f7f2e8',
        surface: '#fffdf8',
        ink: '#283329',
        muted: '#5c6b5d',
        primary: '#46634b',
        accent: '#b89452'
      },
      fonts: {
        script: "'Pinyon Script', 'Great Vibes', cursive",
        serif: "'Cormorant Garamond', 'Noto Serif Devanagari', Georgia, serif",
        body: "'Inter', 'Noto Sans Devanagari', system-ui, sans-serif",
        gfonts: 'family=Pinyon+Script&family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&family=Noto+Serif+Devanagari:wght@400;600'
      },
      fxDefault: 'sparkles',
      desc: 'Champagne draped curtains, interactive glittery sage-green heart scratch-to-reveal date, editorial program timeline.'
    },
    temple_royal: {
      id: 'temple_royal',
      name: 'Royal Temple Doors & Gold Mandap',
      short: 'Temple Doors',
      badge: 'Reel #3 Style',
      gateType: 'doors',
      gateLabel: 'Tap to Open Temple Doors',
      swatch: ['#64111b', '#f8dfd2', '#d4a13f'],
      defaultColors: {
        bg: '#fbf0e9',
        surface: '#5f0f19',
        ink: '#3a0d12',
        muted: '#7c4940',
        primary: '#64111b',
        accent: '#d4a13f'
      },
      fonts: {
        script: "'Great Vibes', cursive",
        serif: "'Cinzel', 'Cormorant Garamond', 'Noto Serif Devanagari', Georgia, serif",
        body: "'Inter', 'Noto Sans Devanagari', system-ui, sans-serif",
        gfonts: 'family=Cinzel:wght@500;600;700&family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,500&family=Inter:wght@400;500;600&family=Noto+Serif+Devanagari:wght@400;600;700'
      },
      fxDefault: 'marigold',
      desc: '3D swinging carved peacock temple doors opening into an illuminated marigold mandap with gold-arched maroon event cards.'
    },
    hindi_patrika: {
      id: 'hindi_patrika',
      name: 'Royal Hindi Patrika & 3-Heart Foil',
      short: 'Hindi Patrika',
      badge: 'Reel #4 Style',
      gateType: 'wax',
      gateLabel: 'Tap Wax Seal to Unseal',
      swatch: ['#7b1e24', '#f8efe2', '#c8923e'],
      defaultColors: {
        bg: '#faf3e6',
        surface: '#fffaf0',
        ink: '#401417',
        muted: '#7a5248',
        primary: '#7b1e24',
        accent: '#c9883b'
      },
      fonts: {
        script: "'Great Vibes', cursive",
        serif: "'Noto Serif Devanagari', 'Cormorant Garamond', Georgia, serif",
        body: "'Noto Sans Devanagari', 'Inter', system-ui, sans-serif",
        gfonts: 'family=Great+Vibes&family=Cormorant+Garamond:wght@500;600;700&family=Noto+Serif+Devanagari:wght@400;600;700&family=Noto+Sans+Devanagari:wght@400;500;600&family=Inter:wght@400;500;600'
      },
      fxDefault: 'petals',
      desc: 'Rotating mandala parchment, 3D wax seal gate, interactive 3-heart gold-foil scratch card, Hindi wishes wall.'
    },
    heritage_palace: {
      id: 'heritage_palace',
      name: 'Heritage Palace & Curved Arc Gallery',
      short: 'Palace Arc',
      badge: 'Reel #5 Style',
      gateType: 'mandap',
      gateLabel: 'Enter the Royal Celebration',
      swatch: ['#7f1422', '#f6ecdc', '#c99742'],
      defaultColors: {
        bg: '#f7efe1',
        surface: '#fffbf4',
        ink: '#2d1115',
        muted: '#6f4c45',
        primary: '#7f1422',
        accent: '#c99742'
      },
      fonts: {
        script: "'Great Vibes', cursive",
        serif: "'Playfair Display', 'Cormorant Garamond', 'Noto Serif Devanagari', Georgia, serif",
        body: "'Inter', 'Noto Sans Devanagari', system-ui, sans-serif",
        gfonts: 'family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Great+Vibes&family=Cormorant+Garamond:wght@400;600&family=Inter:wght@400;500;600&family=Noto+Serif+Devanagari:wght@400;600'
      },
      fxDefault: 'sparkles',
      desc: 'Crimson velvet mandap curtains, chandelier arch hero, scalloped Bride & Groom frames, curved arc gallery & 4-icon guest guide.'
    }
  };

  function getDefaultConfig(lang) {
    if (lang === 'hi') {
      return {
        templateId: 'hindi_patrika',
        language: 'hi',
        invocation: '॥ श्री गणेशाय नमः ॥',
        subInvocation: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
        eyebrow: 'शुभ विवाह निमंत्रण',
        brideName: 'अनन्या',
        groomName: 'राहुल',
        brideFull: 'सौ. का. अनन्या शर्मा',
        groomFull: 'चि. राहुल वर्मा',
        brideParents: 'सुपुत्री श्रीमती सीमा एवं श्री राकेश शर्मा',
        groomParents: 'सुपुत्र श्रीमती कविता एवं श्री राजेश वर्मा',
        coupleInitials: 'R & A',
        tagline: 'दो दिलों का खूबसूरत सफर, अब आपके आशीर्वाद संग',
        welcomeMsg: 'ईश्वर की असीम कृपा से हमारे परिवार के इस पावन शुभ विवाह अवसर पर आप सपरिवार सादर आमंत्रित हैं। आपकी गरिमामयी उपस्थिति ही हमारे लिए अमूल्य आशीर्वाद होगी।',
        weddingDate: '2027-02-14',
        weddingTime: '19:30',
        city: 'जयपुर, राजस्थान',
        mainVenue: 'रॉयल हेरिटेज पैलेस, रामबाग रोड, जयपुर',
        mapUrl: 'https://maps.google.com/?q=Jaipur+Rajasthan+India',
        brideBio: 'संगीत और वास्तुकला की शौकीन, हर पल को खुशियों से भर देने वाली अनन्या।',
        groomBio: 'यात्रा प्रेमी और टेक लवर, सादगी और अपनेपन से सबका दिल जीतने वाले राहुल।',
        gateTitle: 'शुभ विवाह',
        gateButton: 'निमंत्रण खोलने के लिए स्पर्श करें',
        scratchEnabled: true,
        scratchStyle: 'three_hearts',
        scratchHint: 'शुभ तिथि देखने के लिए तीनों दिल खुरचें',
        showCalendar: true,
        showCountdown: true,
        showStory: true,
        showGallery: true,
        showGuestGuide: true,
        showWishes: true,
        showRsvp: true,
        showCreatorCredit: true,
        fx: 'petals',
        scrollAnim: 'fade_up',
        colors: null,
        songTitle: 'साँवरिया — इंस्ट्रूमेंटल',
        songArtist: 'रॉयल शहनाई एवं सितार',
        audioMode: 'instrumental',
        audioUrl: '',
        audioDataUrl: '',
        autoPlayMusic: true,
        dressCode: 'पारंपरिक भारतीय परिधान · हल्दी में पीला, शादी में लाल एवं सुनहरा',
        hashtag: '#RahulWedsAnanya',
        weatherInfo: 'सुहावना शाम का मौसम (14°C – 24°C)',
        hospitalityPhone: '+91 98765 43210',
        parkingInfo: 'पैलेस गेट नंबर 2 पर निःशुल्क वैले पार्किंग उपलब्ध है।',
        whatsappNumber: '919876543210',
        rsvpHeading: 'अपनी उपस्थिति की पुष्टि करें (RSVP)',
        familySignoff: 'आशीर्वाद अपेक्षित · सप्रेम शर्मा एवं वर्मा परिवार',
        bridePhoto: '',
        groomPhoto: '',
        heroPhoto: '',
        gallery: [],
        events: [
          { title: 'हल्दी समारोह', date: '13 Feb 2027', time: '10:30 AM', venue: 'मैरीगोल्ड कोर्टयार्ड', address: 'रामबाग रोड, जयपुर', attire: 'पीला एवं नारंगी परिधान', mapUrl: 'https://maps.google.com/?q=Jaipur+Palace', icon: 'sun' },
          { title: 'मेहंदी एवं संगीत', date: '13 Feb 2027', time: '06:30 PM', venue: 'शीशमहल लॉन', address: 'रामबाग रोड, जयपुर', attire: 'हरा एवं रॉयल गाउन', mapUrl: 'https://maps.google.com/?q=Jaipur+Garden', icon: 'music' },
          { title: 'शुभ विवाह (फेरे)', date: '14 Feb 2027', time: '07:30 PM', venue: 'रॉयल हेरिटेज मंडप', address: 'रामबाग रोड, जयपुर', attire: 'रॉयल एथनिक', mapUrl: 'https://maps.google.com/?q=Jaipur+Heritage+Palace', icon: 'rings' },
          { title: 'स्वागत एवं प्रीतिभोज', date: '15 Feb 2027', time: '07:00 PM', venue: 'ग्रैंड दरबार हॉल', address: 'रामबाग रोड, जयपुर', attire: 'फॉर्मल / इंडो-वेस्टर्न', mapUrl: 'https://maps.google.com/?q=Jaipur+Banquet', icon: 'toast' }
        ]
      };
    }

    return {
      templateId: 'pearl_blush',
      language: 'en',
      invocation: '॥ श्री गणेशाय नमः ॥',
      subInvocation: 'With the blessings of our families & loved ones',
      eyebrow: 'Wedding Celebration 2027',
      brideName: 'Mira',
      groomName: 'Ishaan',
      brideFull: 'Mira Kapoor',
      groomFull: 'Ishaan Malhotra',
      brideParents: 'Daughter of Anjali & Rakesh Kapoor',
      groomParents: 'Son of Nandita & Sameer Malhotra',
      coupleInitials: 'M & I',
      tagline: 'Two hearts, one timeless promise, forever begins here',
      welcomeMsg: 'Come spend an unforgettable celebration in the hills with us. We would be deeply honored by your love, laughter, and blessings as we take our seven steps together.',
      weddingDate: '2027-04-14',
      weddingTime: '18:30',
      city: 'Mussoorie & Jaipur',
      mainVenue: 'The Marigold Courtyard Palace, Jaipur',
      mapUrl: 'https://maps.google.com/?q=Jaipur+Rajasthan+India',
      brideBio: 'Architect, sunset chaser, and eternal believer in handwritten notes and warm tea.',
      groomBio: 'Product designer, classical music lover, and the one who never misses a good road trip.',
      gateTitle: 'Save the Date',
      gateButton: 'Pull the Pearls to Open',
      scratchEnabled: true,
      scratchStyle: 'heart',
      scratchHint: 'Scratch to reveal our wedding date',
      showCalendar: true,
      showCountdown: true,
      showStory: true,
      showGallery: true,
      showGuestGuide: true,
      showWishes: true,
      showRsvp: true,
      showCreatorCredit: true,
      fx: 'petals',
      scrollAnim: 'fade_up',
      colors: null,
      songTitle: 'Saathiyaa (Acoustic Instrumental)',
      songArtist: 'Sitar & Soft Keys',
      audioMode: 'instrumental',
      audioUrl: '',
      audioDataUrl: '',
      autoPlayMusic: true,
      dressCode: 'Festive yellows for Haldi · Pastels for Mehndi · Royal ethnic for the Wedding',
      hashtag: '#MiraWedsIshaan',
      weatherInfo: 'Pleasant breezy evenings (16°C – 26°C)',
      hospitalityPhone: '+91 98765 43210',
      parkingInfo: 'Complimentary valet parking at Gate 2 for all guests.',
      whatsappNumber: '919876543210',
      rsvpHeading: 'Kindly Confirm Your Presence',
      familySignoff: 'With love & warmth, The Kapoor & Malhotra Families',
      bridePhoto: '',
      groomPhoto: '',
      heroPhoto: '',
      gallery: [],
      events: [
        { title: 'Haldi Ceremony', date: '13 April 2027', time: '10:30 AM', venue: 'The Sun Terrace', address: 'Marigold Courtyard, Jaipur', attire: 'Festive Yellows & Marigolds', mapUrl: 'https://maps.google.com/?q=Jaipur+Courtyard', icon: 'sun' },
        { title: 'Mehndi & Sangeet', date: '13 April 2027', time: '06:30 PM', venue: 'Emerald Garden Pavilion', address: 'Marigold Courtyard, Jaipur', attire: 'Pastels, Greens & Sparkle', mapUrl: 'https://maps.google.com/?q=Jaipur+Garden', icon: 'music' },
        { title: 'The Wedding Ceremony', date: '14 April 2027', time: '06:30 PM', venue: 'The Royal Mandap', address: 'Marigold Courtyard, Jaipur', attire: 'Traditional Royal Ethnic', mapUrl: 'https://maps.google.com/?q=Jaipur+Palace', icon: 'rings' },
        { title: 'Reception Soirée', date: '15 April 2027', time: '07:30 PM', venue: 'Grand Ballroom', address: 'Marigold Courtyard, Jaipur', attire: 'Black Tie / Indo-Western', mapUrl: 'https://maps.google.com/?q=Jaipur+Ballroom', icon: 'toast' }
      ]
    };
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url) {
    const u = String(url || '').trim();
    if (!u) return '';
    if (/^(https?:\/\/|mailto:|tel:|data:image\/|data:audio\/|#)/i.test(u)) return u;
    return '';
  }

  function buildMapEmbedUrl(mapUrl, fallbackAddress) {
    const raw = String(mapUrl || '').trim();
    if (/google\.[^/]+\/maps\/embed/i.test(raw)) return raw;
    const iframeMatch = raw.match(/src=["']([^"']+)["']/i);
    if (iframeMatch && /google\.[^/]+\/maps\/embed/i.test(iframeMatch[1])) return iframeMatch[1];
    let q = String(fallbackAddress || '').trim();
    if (!q && raw) {
      try {
        const parsed = new URL(raw);
        q = parsed.searchParams.get('q') || parsed.searchParams.get('query') || raw;
      } catch (e) {
        q = raw;
      }
    }
    if (!q) q = 'Jaipur, India';
    return 'https://maps.google.com/maps?q=' + encodeURIComponent(q) + '&t=&z=14&ie=UTF8&iwloc=&output=embed';
  }

  function formatDateDisplay(isoDate, isHi) {
    if (!isoDate) return '14 April 2027';
    const parts = isoDate.split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return isoDate;
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    const monthsEn = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const monthsHi = ['जनवरी','फ़रवरी','मार्च','अप्रैल','मई','जून','जुलाई','अगस्त','सितंबर','अक्टूबर','नवंबर','दिसंबर'];
    const mName = isHi ? monthsHi[d.getMonth()] : monthsEn[d.getMonth()];
    return `${d.getDate()} ${mName} ${d.getFullYear()}`;
  }

  function buildCalendarHtml(isoDate, isHi) {
    const parts = String(isoDate || '2027-04-14').split('-').map(Number);
    const y = parts[0] || 2027;
    const m = (parts[1] || 4) - 1;
    const targetDay = parts[2] || 14;
    const first = new Date(y, m, 1).getDay();
    const total = new Date(y, m + 1, 0).getDate();
    const monthNames = isHi
      ? ['जनवरी','फ़रवरी','मार्च','अप्रैल','मई','जून','जुलाई','अगस्त','सितंबर','अक्टूबर','नवंबर','दिसंबर']
      : ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const days = isHi ? ['रवि','सोम','मंगल','बुध','गुरु','शुक्र','शनि'] : ['S','M','T','W','T','F','S'];
    let cells = days.map(d => `<div class="cal-dow">${d}</div>`).join('');
    for (let i = 0; i < first; i++) cells += `<div class="cal-day cal-empty"></div>`;
    for (let d = 1; d <= total; d++) {
      cells += d === targetDay
        ? `<div class="cal-day cal-wedding" aria-label="Wedding Day"><span>${d}</span><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7-4.5-9.2-9C1 8.5 3.1 4.5 7 4.5c2 0 3.7 1.1 5 2.9 1.3-1.8 3-2.9 5-2.9 3.9 0 6 4 4.2 7.5C19 16.5 12 21 12 21z"/></svg></div>`
        : `<div class="cal-day">${d}</div>`;
    }
    return `<div class="cal-head">${monthNames[m]} ${y}</div><div class="cal-grid">${cells}</div>`;
  }

  function eventSvg(key) {
    const map = {
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
      music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
      rings: '<circle cx="9" cy="14" r="5"/><circle cx="15" cy="10" r="5"/>',
      toast: '<path d="M8 22h8M12 15v7M7 3h10l-1 7a4 4 0 0 1-8 0Z"/>',
      sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>'
    };
    const p = map[key] || map.sparkles;
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  }

  /* Decorative original SVG artwork (mandala, lotus, peacock arch, chandelier) */
  function mandalaSvg(opacity) {
    return `<svg class="motif-mandala" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="0.9" style="opacity:${opacity || 0.14}" aria-hidden="true">
      <circle cx="100" cy="100" r="92"/><circle cx="100" cy="100" r="76" stroke-dasharray="3 4"/><circle cx="100" cy="100" r="54"/><circle cx="100" cy="100" r="24"/>
      ${Array.from({ length: 12 }, (_, i) => `<g transform="rotate(${i * 30} 100 100)"><path d="M100 12 Q114 38 100 54 Q86 38 100 12Z"/><path d="M100 54 Q108 68 100 78 Q92 68 100 54Z"/><circle cx="100" cy="22" r="2.2" fill="currentColor"/></g>`).join('')}
    </svg>`;
  }

  function lotusSvg() {
    return `<svg class="motif-lotus" viewBox="0 0 80 44" fill="currentColor" aria-hidden="true">
      <path d="M40 6 C46 18 46 28 40 36 C34 28 34 18 40 6Z" opacity="0.95"/>
      <path d="M40 36 C26 30 18 22 18 12 C28 16 36 24 40 36Z" opacity="0.72"/>
      <path d="M40 36 C54 30 62 22 62 12 C52 16 44 24 40 36Z" opacity="0.72"/>
      <path d="M40 37 C22 36 10 30 4 22 C16 22 28 28 40 37Z" opacity="0.45"/>
      <path d="M40 37 C58 36 70 30 76 22 C64 22 52 28 40 37Z" opacity="0.45"/>
      <ellipse cx="40" cy="39" rx="18" ry="2.2" opacity="0.35"/>
    </svg>`;
  }

  function buildGateMarkup(cfg, tpl) {
    const initials = esc(cfg.coupleInitials || `${(cfg.brideName || 'M')[0]} & ${(cfg.groomName || 'I')[0]}`);
    const coupleLine = `${esc(cfg.brideName)} <span class="amp">&amp;</span> ${esc(cfg.groomName)}`;
    const btnText = esc(cfg.gateButton || tpl.gateLabel);
    const inv = esc(cfg.invocation || '');
    const gateTitle = esc(cfg.gateTitle || 'Save the Date');

    if (tpl.gateType === 'doors') {
      return `
      <div class="inv-gate gate-doors" id="invGate" role="dialog" aria-label="Open Wedding Invitation">
        <div class="door-panel door-left">
          <div class="door-carving">
            <div class="door-arch"></div>
            <div class="door-orn">${mandalaSvg(0.42)}</div>
            <div class="door-peacock"><span>✦</span></div>
          </div>
          <div class="door-handle"></div>
        </div>
        <div class="door-panel door-right">
          <div class="door-carving">
            <div class="door-arch"></div>
            <div class="door-orn">${mandalaSvg(0.42)}</div>
            <div class="door-peacock"><span>✦</span></div>
          </div>
          <div class="door-handle"></div>
        </div>
        <div class="gate-center">
          <div class="gate-toran"></div>
          <div class="gate-inv">${inv}</div>
          <div class="gate-names">${coupleLine}</div>
          <div class="gate-sub">${gateTitle}</div>
          <button type="button" class="gate-btn" id="openGateBtn">${btnText}</button>
          <button type="button" class="gate-skip" id="skipGateBtn">${cfg.language === 'hi' ? 'सीधे देखें' : 'Skip opening'}</button>
        </div>
      </div>`;
    }

    if (tpl.gateType === 'curtain' || tpl.gateType === 'drape' || tpl.gateType === 'mandap') {
      const cls = tpl.gateType === 'curtain' ? 'gate-curtain' : tpl.gateType === 'drape' ? 'gate-drape' : 'gate-mandap';
      return `
      <div class="inv-gate ${cls}" id="invGate" role="dialog" aria-label="Open Wedding Invitation">
        <div class="curtain-half curtain-l"></div>
        <div class="curtain-half curtain-r"></div>
        ${tpl.gateType === 'curtain' ? '<div class="pearl-strand"></div>' : ''}
        ${tpl.gateType === 'mandap' ? '<div class="chandelier-glow"></div>' : ''}
        <div class="gate-center">
          ${tpl.gateType === 'mandap' ? lotusSvg() : ''}
          <div class="gate-inv">${inv}</div>
          <div class="wax-badge"><span>${initials}</span></div>
          <div class="gate-names">${coupleLine}</div>
          <div class="gate-sub">${gateTitle}</div>
          <button type="button" class="gate-btn" id="openGateBtn">${btnText}</button>
          <button type="button" class="gate-skip" id="skipGateBtn">${cfg.language === 'hi' ? 'सीधे देखें' : 'Skip opening'}</button>
        </div>
      </div>`;
    }

    // Default: 3D Wax Seal Envelope Gate (Hindi Patrika)
    return `
    <div class="inv-gate gate-wax" id="invGate" role="dialog" aria-label="Unseal Wedding Invitation">
      <div class="env-shell">
        <div class="env-bg-mandala">${mandalaSvg(0.2)}</div>
        <div class="env-flap"></div>
        <div class="env-card">
          <div class="gate-inv">${inv}</div>
          <div class="gate-sub">${gateTitle}</div>
          <div class="gate-names">${coupleLine}</div>
          <button type="button" class="wax-seal-btn" id="openGateBtn" aria-label="Break wax seal">
            <span class="wax-inner">${initials}</span>
          </button>
          <div class="wax-hint">${btnText}</div>
          <button type="button" class="gate-skip" id="skipGateBtn">${cfg.language === 'hi' ? 'सीधे खोलें' : 'Skip opening'}</button>
        </div>
      </div>
    </div>`;
  }

  function buildCoupleDefaultPhoto(name, colors, idx) {
    const initial = esc((name || '❤').trim().charAt(0).toUpperCase());
    const bg1 = idx === 0 ? colors.primary : colors.accent;
    const bg2 = idx === 0 ? colors.accent : colors.primary;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 440">
        <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient></defs>
        <rect width="360" height="440" fill="url(#g)"/>
        <circle cx="180" cy="185" r="95" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2" stroke-dasharray="4 6"/>
        <text x="180" y="212" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="112" fill="rgba(255,255,255,0.92)">${initial}</text>
        <text x="180" y="340" text-anchor="middle" font-family="Georgia,serif" font-size="24" letter-spacing="2" fill="rgba(255,255,255,0.88)">${esc(name)}</text>
      </svg>`
    )}`;
  }

  function buildGalleryCardsHtml(cfg, colors) {
    const pics = Array.isArray(cfg.gallery) ? cfg.gallery.filter(p => safeUrl(p.src || p)) : [];
    const items = pics.length
      ? pics.map((p, i) => ({ src: safeUrl(p.src || p), cap: p.caption || `Moment ${i + 1}` }))
      : [
          { src: buildCoupleDefaultPhoto(cfg.brideName, colors, 0), cap: cfg.language === 'hi' ? 'हमारी पहली मुलाकात' : 'Where It Began' },
          { src: buildCoupleDefaultPhoto(cfg.coupleInitials || '❤', { primary: colors.accent, accent: colors.primary }, 1), cap: cfg.language === 'hi' ? 'सगाई की यादें' : 'The Yes Moment' },
          { src: buildCoupleDefaultPhoto(cfg.groomName, colors, 1), cap: cfg.language === 'hi' ? 'शुभ शुरुआत' : 'Forever Together' }
        ];
    return items.map((it, idx) => `
      <figure class="gal-item gal-arc-${idx % 5}" style="--i:${idx}">
        <img src="${it.src}" alt="${esc(it.cap)}" loading="lazy">
        <figcaption>${esc(it.cap)}</figcaption>
      </figure>`).join('');
  }

  function compileWeddingSiteHtml(rawConfig, options) {
    const opts = options || {};
    const tpl = TEMPLATES[rawConfig.templateId] || TEMPLATES.pearl_blush;
    const cfg = Object.assign(getDefaultConfig(rawConfig.language || 'en'), rawConfig);
    const colors = Object.assign({}, tpl.defaultColors, cfg.colors || {});
    const isHi = cfg.language === 'hi';
    const isDarkEventCard = cfg.templateId === 'temple_royal';
    const weddingDateLabel = formatDateDisplay(cfg.weddingDate, isHi);
    const mapEmbedSrc = buildMapEmbedUrl(cfg.mapUrl, cfg.mainVenue || cfg.city);
    const mapExternalUrl = safeUrl(cfg.mapUrl) || ('https://maps.google.com/?q=' + encodeURIComponent(cfg.mainVenue || cfg.city || 'India'));

    const brideImg = safeUrl(cfg.bridePhoto) || buildCoupleDefaultPhoto(cfg.brideName, colors, 0);
    const groomImg = safeUrl(cfg.groomPhoto) || buildCoupleDefaultPhoto(cfg.groomName, colors, 1);
    const heroPhoto = safeUrl(cfg.heroPhoto);

    const events = Array.isArray(cfg.events) && cfg.events.length ? cfg.events : getDefaultConfig(cfg.language).events;
    const eventsHtml = events.map((ev, i) => `
      <article class="ev-card reveal ${isDarkEventCard ? 'ev-royal' : ''}" style="transition-delay:${Math.min(i * 90, 360)}ms">
        <div class="ev-node">${eventSvg(ev.icon || 'sparkles')}</div>
        <div class="ev-body">
          <div class="ev-meta">${esc(ev.date)} · ${esc(ev.time)}</div>
          <h3 class="ev-title">${esc(ev.title)}</h3>
          <div class="ev-venue">${esc(ev.venue)}${ev.address ? ` — <span>${esc(ev.address)}</span>` : ''}</div>
          ${ev.attire ? `<div class="ev-attire"><strong>${isHi ? 'परिधान:' : 'Attire:'}</strong> ${esc(ev.attire)}</div>` : ''}
          ${safeUrl(ev.mapUrl) ? `<a class="ev-map-btn" href="${safeUrl(ev.mapUrl)}" target="_blank" rel="noopener">${isHi ? 'दिशा देखें →' : 'View Location →'}</a>` : ''}
        </div>
      </article>`).join('');

    const eventCheckboxes = events.map(ev => `
      <label class="rsvp-check"><input type="checkbox" name="rsvpEv" value="${esc(ev.title)}" checked><span>${esc(ev.title)}</span></label>`).join('');

    const scratchHtml = cfg.scratchEnabled ? `
      <section class="sec reveal" id="sec-scratch">
        <div class="sec-kicker">${isHi ? 'सरप्राइज़ रिवील' : 'Interactive Reveal'}</div>
        <h2 class="sec-title">${isHi ? 'सेव द डेट' : 'Scratch to Reveal'}</h2>
        <p class="sec-lead">${esc(cfg.scratchHint || (isHi ? 'शुभ तिथि देखने के लिए ऊपर खुरचें' : 'Scratch the foil below with finger or mouse'))}</p>
        ${cfg.scratchStyle === 'three_hearts' ? `
          <div class="scratch-trio" id="scratchTrio">
            ${weddingDateLabel.split(' ').slice(0, 3).map((part, idx) => `
              <div class="scratch-heart-box">
                <div class="scratch-secret"><strong>${esc(part)}</strong></div>
                <canvas class="scratch-cv" width="160" height="150" data-label="${idx}"></canvas>
              </div>`).join('')}
          </div>` : `
          <div class="scratch-single">
            <div class="scratch-secret">
              <div class="sec-kicker" style="margin:0">${isHi ? 'शुभ विवाह तिथि' : 'We Are Getting Married'}</div>
              <strong style="font-size:clamp(22px,4.5vw,32px)">${esc(weddingDateLabel)}</strong>
              <span style="font-size:13px;opacity:.8">${esc(cfg.city)}</span>
            </div>
            <canvas class="scratch-cv" id="scratchMain" width="320" height="220"></canvas>
          </div>`}
        <div class="scratch-actions">
          <button type="button" class="pill-btn" id="btnRevealScratch">${isHi ? 'पूरा दिखाएं' : 'Reveal All'}</button>
          <button type="button" class="pill-btn ghost" id="btnAddCal">${isHi ? '+ कैलेंडर में जोड़ें' : '+ Add to Calendar (.ics)'}</button>
        </div>
      </section>` : '';

    const calendarHtml = cfg.showCalendar ? `
      <section class="sec reveal" id="sec-cal">
        <div class="sec-kicker">${isHi ? 'शुभ दिन' : 'Mark Your Calendar'}</div>
        <h2 class="sec-title">${isHi ? 'शुभ तिथि' : 'Save the Date'}</h2>
        <div class="stitched-card cal-card">
          <div class="wax-mini">${esc(cfg.coupleInitials || '❤')}</div>
          ${buildCalendarHtml(cfg.weddingDate, isHi)}
          <div style="margin-top:16px">
            <button type="button" class="pill-btn" id="btnCalTop">${isHi ? '+ कैलेंडर में सेव करें' : '+ Add to Calendar (.ics)'}</button>
          </div>
        </div>
      </section>` : '';

    const countdownHtml = cfg.showCountdown ? `
      <section class="sec reveal" id="sec-countdown">
        <div class="sec-kicker">${isHi ? 'एक खूबसूरत सफर की शुरुआत' : 'Almost Time to Celebrate'}</div>
        <h2 class="sec-title">${isHi ? 'काउंटडाउन शुरू' : 'The Countdown Begins'}</h2>
        <div class="cd-grid" id="cdGrid">
          <div class="cd-box"><span id="cdDays">00</span><label>${isHi ? 'दिन' : 'Days'}</label></div>
          <div class="cd-box"><span id="cdHours">00</span><label>${isHi ? 'घंटे' : 'Hours'}</label></div>
          <div class="cd-box"><span id="cdMins">00</span><label>${isHi ? 'मिनट' : 'Minutes'}</label></div>
          <div class="cd-box"><span id="cdSecs">00</span><label>${isHi ? 'सेकंड' : 'Seconds'}</label></div>
        </div>
      </section>` : '';

    const storyHtml = cfg.showStory ? `
      <section class="sec reveal" id="sec-couple">
        <div class="sec-kicker">${isHi ? 'परिचय' : 'With Love'}</div>
        <h2 class="sec-title">${isHi ? 'वर एवं वधू' : 'Meet the Bride & Groom'}</h2>
        <div class="couple-grid">
          <div class="person-card reveal">
            <div class="arch-frame"><img src="${brideImg}" alt="${esc(cfg.brideFull)}"></div>
            <h3 class="person-name">${esc(cfg.brideFull || cfg.brideName)}</h3>
            <div class="person-parents">${esc(cfg.brideParents)}</div>
            <p class="person-bio">${esc(cfg.brideBio)}</p>
          </div>
          <div class="person-card reveal" style="transition-delay:120ms">
            <div class="arch-frame"><img src="${groomImg}" alt="${esc(cfg.groomFull)}"></div>
            <h3 class="person-name">${esc(cfg.groomFull || cfg.groomName)}</h3>
            <div class="person-parents">${esc(cfg.groomParents)}</div>
            <p class="person-bio">${esc(cfg.groomBio)}</p>
          </div>
        </div>
      </section>` : '';

    const galleryHtml = cfg.showGallery ? `
      <section class="sec reveal" id="sec-gallery">
        <div class="sec-kicker">${isHi ? 'यादगार पल' : 'Captured Memories'}</div>
        <h2 class="sec-title">${isHi ? 'खूबसूरत झलकियां' : 'Our Gallery'}</h2>
        <div class="gal-wrap ${cfg.templateId === 'heritage_palace' ? 'gal-arc' : 'gal-grid'}">
          ${buildGalleryCardsHtml(cfg, colors)}
        </div>
      </section>` : '';

    const guestGuideHtml = cfg.showGuestGuide ? `
      <section class="sec reveal" id="sec-guide">
        <div class="sec-kicker">${isHi ? 'मेहमानों के लिए' : 'Guest Guide'}</div>
        <h2 class="sec-title">${isHi ? 'ज़रूरी जानकारी' : 'Good to Know'}</h2>
        <div class="guide-grid">
          <div class="guide-item"><div class="guide-ic">#</div><strong>${isHi ? 'हैशटैग' : 'Hashtag'}</strong><span>${esc(cfg.hashtag || `#${cfg.groomName}Weds${cfg.brideName}`)}</span></div>
          <div class="guide-item"><div class="guide-ic">☀</div><strong>${isHi ? 'मौसम' : 'Weather'}</strong><span>${esc(cfg.weatherInfo)}</span></div>
          <div class="guide-item"><div class="guide-ic">☎</div><strong>${isHi ? 'सहायता' : 'Hospitality'}</strong><span>${esc(cfg.hospitalityPhone)}</span></div>
          <div class="guide-item"><div class="guide-ic">P</div><strong>${isHi ? 'पार्किंग' : 'Parking'}</strong><span>${esc(cfg.parkingInfo)}</span></div>
        </div>
        ${cfg.dressCode ? `<div class="dress-pill"><strong>${isHi ? 'ड्रेस कोड:' : 'Dress Code:'}</strong> ${esc(cfg.dressCode)}</div>` : ''}
      </section>` : '';

    const wishesHtml = cfg.showWishes ? `
      <section class="sec reveal" id="sec-wishes">
        <div class="sec-kicker">${isHi ? 'दिल से एक संदेश' : 'Blessings Wall'}</div>
        <h2 class="sec-title">${isHi ? 'शुभकामनाएं भेजें' : 'Leave a Wish'}</h2>
        <div class="stitched-card wishes-card">
          <form id="wishForm" class="rsvp-form">
            <input type="text" id="wishName" required placeholder="${isHi ? 'आपका नाम' : 'Your Name'}">
            <textarea id="wishMsg" rows="3" required placeholder="${isHi ? 'वर-वधू के लिए अपना प्यार और आशीर्वाद लिखें…' : 'Write a sweet blessing or memory for the couple…'}"></textarea>
            <button type="submit" class="pill-btn">${isHi ? 'आशीर्वाद जोड़ें ♥' : 'Post Blessing ♥'}</button>
          </form>
          <div id="wishList" class="wish-list"></div>
        </div>
      </section>` : '';

    const rsvpHtml = cfg.showRsvp ? `
      <section class="sec reveal" id="sec-rsvp">
        <div class="sec-kicker">${isHi ? 'आमंत्रण स्वीकार करें' : 'Looking Forward to See You'}</div>
        <h2 class="sec-title">${esc(cfg.rsvpHeading || (isHi ? 'अपनी उपस्थिति की पुष्टि करें' : 'RSVP & Venue'))}</h2>
        <div class="split-rsvp">
          <div class="map-card">
            <iframe title="Wedding Venue Map" src="${mapEmbedSrc}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
            <div class="map-foot">
              <div><strong>${esc(cfg.mainVenue)}</strong></div>
              <a class="pill-btn" href="${mapExternalUrl}" target="_blank" rel="noopener">${isHi ? 'Google Maps खोलें' : 'Open Google Maps'}</a>
            </div>
          </div>
          <div class="stitched-card rsvp-card">
            <form id="rsvpForm" class="rsvp-form">
              <input type="text" id="rsvpName" required placeholder="${isHi ? 'आपका पूरा नाम' : 'Full Name'}">
              <select id="rsvpStatus">
                <option value="Joyfully Attending">${isHi ? 'जी हाँ, हम ज़रूर आएंगे ✨' : 'Joyfully Attending ✨'}</option>
                <option value="Sending Warm Wishes">${isHi ? 'क्षमा करें, उपस्थित नहीं हो पाएंगे' : 'Unable to Attend — Sending Love'}</option>
              </select>
              <div class="rsvp-row">
                <input type="number" id="rsvpGuests" min="1" max="15" value="2" placeholder="${isHi ? 'सदस्य संख्या' : 'Guests'}">
                <select id="rsvpMeal">
                  <option value="Vegetarian">${isHi ? 'शाकाहारी' : 'Vegetarian'}</option>
                  <option value="Jain">${isHi ? 'जैन भोजन' : 'Jain'}</option>
                  <option value="Non-Vegetarian">${isHi ? 'मांसाहारी' : 'Non-Veg'}</option>
                </select>
              </div>
              <div class="rsvp-events">${eventCheckboxes}</div>
              <button type="submit" class="pill-btn">${cfg.whatsappNumber ? (isHi ? 'WhatsApp पर RSVP भेजें →' : 'Confirm via WhatsApp →') : (isHi ? 'RSVP सहेजें' : 'Confirm Presence')}</button>
              <div id="rsvpMsg" class="rsvp-msg"></div>
            </form>
          </div>
        </div>
      </section>` : '';

    const runtimeData = JSON.stringify({
      weddingDate: cfg.weddingDate,
      weddingTime: cfg.weddingTime || '18:30',
      brideName: cfg.brideName,
      groomName: cfg.groomName,
      mainVenue: cfg.mainVenue,
      city: cfg.city,
      fx: cfg.fx || tpl.fxDefault,
      audioMode: cfg.audioMode || 'instrumental',
      audioUrl: safeUrl(cfg.audioUrl),
      audioDataUrl: safeUrl(cfg.audioDataUrl),
      autoPlayMusic: cfg.autoPlayMusic !== false,
      whatsappNumber: String(cfg.whatsappNumber || '').replace(/[^\d]/g, ''),
      templateId: tpl.id,
      accent: colors.accent,
      primary: colors.primary,
      isHi
    }).replace(/</g, '\\u003c');

    const title = `${cfg.brideName} & ${cfg.groomName} — ${isHi ? 'शुभ विवाह निमंत्रण' : 'Wedding Invitation'}`;

    return `<!DOCTYPE html>
<html lang="${isHi ? 'hi' : 'en'}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(cfg.tagline)} — ${esc(weddingDateLabel)} • ${esc(cfg.city)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?${tpl.fonts.gfonts}&display=swap" rel="stylesheet">
<style>
:root{
  --bg:${colors.bg};
  --surface:${colors.surface};
  --ink:${colors.ink};
  --muted:${colors.muted};
  --primary:${colors.primary};
  --accent:${colors.accent};
  --font-script:${tpl.fonts.script};
  --font-serif:${tpl.fonts.serif};
  --font-body:${tpl.fonts.body};
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;overflow-x:clip}
body{background:var(--bg);color:var(--ink);font-family:var(--font-body);line-height:1.65;overflow-x:clip;-webkit-font-smoothing:antialiased;text-size-adjust:100%}
body.gate-locked{overflow:hidden;height:100vh;height:100dvh}
img{max-width:100%;display:block}
a{color:inherit}

/* Subtle repeating background mandala texture */
body::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:0;opacity:${cfg.templateId === 'hindi_patrika' ? '0.07' : '0.035'};background-image:radial-gradient(var(--accent) 1px,transparent 1px);background-size:28px 28px}
.bg-mandala-fixed{position:fixed;width:clamp(260px,42vw,560px);height:clamp(260px,42vw,560px);right:clamp(-200px,-12vw,-90px);top:18vh;color:var(--accent);pointer-events:none;z-index:0;opacity:${cfg.templateId === 'hindi_patrika' ? '0.16' : '0.08'};animation:slowSpin 75s linear infinite}
@keyframes slowSpin{to{transform:rotate(360deg)}}

/* Scroll progress line */
.scroll-bar{position:fixed;top:0;left:0;height:3px;width:0%;background:linear-gradient(90deg,var(--primary),var(--accent));z-index:990}

/* Ambient FX Canvas (Petals / Marigold / Sparkles) */
#fxCanvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:45}

/* Top Sticky Mini Nav */
.mini-nav{position:fixed;top:calc(10px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);z-index:80;display:flex;align-items:center;gap:4px;padding:6px 10px;border-radius:999px;background:rgba(255,252,248,.86);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid color-mix(in srgb,var(--accent) 42%,transparent);box-shadow:0 8px 24px rgba(0,0,0,.09);font-size:clamp(11px,2.4vw,12.5px);font-weight:500;color:var(--ink);max-width:calc(100vw - 16px);overflow-x:auto;scrollbar-width:none}
.mini-nav::-webkit-scrollbar{display:none}
.mini-nav a{text-decoration:none;padding:5px 10px;border-radius:999px;white-space:nowrap;flex-shrink:0}
.mini-nav a:hover,.mini-nav a:focus-visible{background:color-mix(in srgb,var(--accent) 20%,transparent);outline:none}

/* Floating Music Player Pill */
.music-fab{position:fixed;bottom:calc(14px + env(safe-area-inset-bottom,0px));left:14px;z-index:90;display:flex;align-items:center;gap:8px;padding:6px 13px 6px 6px;border-radius:999px;background:var(--primary);color:#fffaf0;border:1.5px solid color-mix(in srgb,var(--accent) 70%,#fff);box-shadow:0 10px 28px rgba(0,0,0,.28);cursor:pointer;max-width:min(250px,calc(100vw - 28px))}
.music-disc{width:32px;height:32px;border-radius:50%;background:radial-gradient(circle,var(--accent) 18%,#1a110e 22%,#2f1e18 60%,#110a08 100%);display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:12px}
.music-fab.playing .music-disc{animation:slowSpin 4.5s linear infinite}
.music-meta{text-align:left;overflow:hidden;line-height:1.2}
.music-title{display:block;font-size:11.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.music-artist{display:block;font-size:10px;opacity:.78;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

/* ═════════ OPENING GATES (ALL 5 STYLES — FLUID ACROSS PHONES, TABLETS, LANDSCAPE & 4K) ═════════ */
.inv-gate{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;overflow:hidden;padding:16px;transition:opacity .7s ease,visibility .7s ease;background:#1e0c14}
.inv-gate.opened{pointer-events:none}
.inv-gate.hidden{opacity:0;visibility:hidden;pointer-events:none}
.gate-center{position:relative;z-index:10;text-align:center;color:#fff7ec;padding:clamp(16px,4vw,28px);width:min(100%,520px);display:flex;flex-direction:column;align-items:center;gap:clamp(8px,2vh,14px);transition:opacity .45s ease,transform .65s ease}
.inv-gate.opened .gate-center{opacity:0;transform:scale(.92)}
.gate-inv{font-family:var(--font-serif);font-size:clamp(12px,2.8vw,15px);letter-spacing:.12em;color:color-mix(in srgb,var(--accent) 85%,#fff);text-transform:uppercase}
.gate-names{font-family:var(--font-script);font-size:clamp(38px,10.5vw,78px);line-height:1.08;text-shadow:0 6px 24px rgba(0,0,0,.45);word-break:break-word}
.gate-names .amp{color:var(--accent);font-size:.8em}
.gate-sub{font-family:var(--font-serif);font-size:clamp(13px,3vw,17px);letter-spacing:.2em;text-transform:uppercase;opacity:.92}
.wax-badge{width:clamp(64px,16vw,84px);height:clamp(64px,16vw,84px);border-radius:50%;background:radial-gradient(circle at 30% 30%,color-mix(in srgb,var(--accent) 95%,#fff),var(--primary) 82%);border:3px solid rgba(255,245,220,.55);display:flex;align-items:center;justify-content:center;font-family:var(--font-serif);font-size:clamp(16px,4vw,22px);font-weight:700;letter-spacing:.08em;color:#fff8ea;box-shadow:0 12px 30px rgba(0,0,0,.45),inset 0 2px 6px rgba(255,255,255,.35)}
.gate-btn{margin-top:6px;padding:clamp(11px,2.4vw,14px) clamp(20px,5vw,30px);border-radius:999px;border:1.5px solid rgba(255,244,210,.7);background:linear-gradient(135deg,var(--accent),color-mix(in srgb,var(--accent) 65%,var(--primary)));color:#1b0b09;font-family:var(--font-body);font-size:clamp(12.5px,2.6vw,14px);font-weight:700;letter-spacing:.05em;cursor:pointer;box-shadow:0 10px 28px rgba(0,0,0,.4);transition:transform .2s ease;max-width:92vw}
.gate-btn:hover{transform:translateY(-2px) scale(1.03)}
.gate-skip{background:transparent;border:none;color:rgba(255,245,230,.76);font-size:12px;cursor:pointer;text-decoration:underline;margin-top:2px;padding:4px 8px}

/* Curtain / Drape / Mandap halves */
.curtain-half{position:absolute;top:0;bottom:0;width:51%;z-index:2;transition:transform 1.15s cubic-bezier(.76,0,.24,1)}
.curtain-l{left:0;transform-origin:left center}
.curtain-r{right:0;transform-origin:right center}
.inv-gate.opened .curtain-l{transform:translateX(-102%)}
.inv-gate.opened .curtain-r{transform:translateX(102%)}
.gate-curtain .curtain-half{background:repeating-linear-gradient(90deg,#4a132e 0 28px,#6b1e44 28px 54px,#3c0f25 54px 72px);box-shadow:inset 0 0 80px rgba(0,0,0,.5)}
.gate-drape .curtain-half{background:repeating-linear-gradient(90deg,#a68854 0 30px,#cfb583 30px 58px,#8c6e3e 58px 76px);box-shadow:inset 0 0 90px rgba(32,20,8,.42)}
.gate-mandap .curtain-half{background:repeating-linear-gradient(90deg,#5b0a14 0 32px,#891727 32px 62px,#480810 62px 84px);box-shadow:inset 0 0 100px rgba(0,0,0,.55)}
.pearl-strand{position:absolute;top:0;bottom:0;left:50%;width:12px;transform:translateX(-50%);z-index:4;background:radial-gradient(circle,#fffaf5 45%,transparent 48%) 0 0/12px 16px repeat-y;transition:opacity .5s ease}
.inv-gate.opened .pearl-strand{opacity:0}
.chandelier-glow{position:absolute;top:-60px;left:50%;transform:translateX(-50%);width:min(92vw,520px);height:260px;border-radius:50%;background:radial-gradient(circle,rgba(255,228,162,.62),transparent 70%);z-index:3;pointer-events:none}

/* 3D Temple Doors */
.gate-doors{perspective:1400px;background:radial-gradient(circle,#f3b25a 0%,#6c131d 55%,#220408 100%)}
.door-panel{position:absolute;top:0;bottom:0;width:50%;z-index:3;background:linear-gradient(180deg,#5d1118,#3d080c 55%,#2a0406);border:clamp(2px,0.6vw,5px) solid #c9963c;display:flex;align-items:center;justify-content:center;transition:transform 1.35s cubic-bezier(.68,0,.22,1);box-shadow:inset 0 0 70px rgba(0,0,0,.6)}
.door-left{left:0;transform-origin:left center;border-right:3px solid #e0b45a}
.door-right{right:0;transform-origin:right center;border-left:3px solid #e0b45a}
.inv-gate.opened .door-left{transform:rotateY(-102deg)}
.inv-gate.opened .door-right{transform:rotateY(102deg)}
.door-carving{position:relative;width:82%;height:84%;border:2px solid rgba(224,180,90,.65);border-radius:160px 160px 8px 8px;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden}
.door-orn{width:76%;max-width:260px;color:#e0b45a}
.door-peacock{font-size:clamp(20px,4vw,30px);color:#f3cb74;margin-top:8px}
.door-handle{position:absolute;top:52%;width:clamp(8px,1.5vw,12px);height:clamp(28px,6vh,44px);border-radius:8px;background:linear-gradient(180deg,#f5d88f,#9c6b1f);opacity:.9}
.door-left .door-handle{left:clamp(6px,2vw,18px)}.door-right .door-handle{right:clamp(6px,2vw,18px)}

/* 3D Wax Seal Envelope */
.gate-wax{background:radial-gradient(circle at 50% 35%,#fff6e6,#e9d2b0 70%,#b38a5c)}
.env-shell{position:relative;width:min(92vw,440px);min-height:clamp(300px,56svh,440px);max-height:92dvh;background:linear-gradient(160deg,#fffaf0,#f1e1c6);border:2px solid var(--accent);border-radius:20px;box-shadow:0 30px 70px rgba(45,14,16,.28);display:flex;align-items:center;justify-content:center;overflow:hidden;padding:clamp(20px,5vw,32px) clamp(14px,4vw,24px);transition:transform .9s ease,opacity .7s ease}
.inv-gate.opened .env-shell{transform:translateY(-40px) scale(.94);opacity:0}
.env-bg-mandala{position:absolute;inset:-40px;color:var(--accent);display:flex;align-items:center;justify-content:center;pointer-events:none}
.env-flap{position:absolute;top:0;left:0;right:0;height:34%;background:linear-gradient(180deg,color-mix(in srgb,var(--accent) 28%,#fff6e6),transparent);clip-path:polygon(0 0,100% 0,50% 95%);border-top:2px solid var(--accent);transition:transform .8s ease}
.inv-gate.opened .env-flap{transform:rotateX(160deg);transform-origin:top}
.env-card{position:relative;z-index:2;text-align:center;display:flex;flex-direction:column;align-items:center;gap:clamp(8px,2vh,13px);color:var(--ink);width:100%}
.env-card .gate-names{color:var(--primary);text-shadow:none}
.env-card .gate-inv,.env-card .gate-sub,.env-card .gate-skip{color:var(--muted)}
.wax-seal-btn{width:clamp(74px,18vw,94px);height:clamp(74px,18vw,94px);border-radius:50%;border:none;cursor:pointer;background:radial-gradient(circle at 30% 30%,#c93a3d,#7b1e24 68%,#4a0f14);box-shadow:0 12px 26px rgba(90,15,20,.45),inset 0 2px 8px rgba(255,210,180,.4);display:flex;align-items:center;justify-content:center;animation:pulseSeal 2.2s ease-in-out infinite}
@keyframes pulseSeal{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
.wax-inner{width:74%;height:74%;border-radius:50%;border:1.5px solid rgba(255,222,160,.65);display:flex;align-items:center;justify-content:center;color:#ffeed0;font-family:var(--font-serif);font-size:clamp(14px,3.8vw,19px);font-weight:700}
.wax-hint{font-size:clamp(12px,2.8vw,13.5px);font-weight:600;color:var(--primary);letter-spacing:.04em}

/* ═════════ MAIN PAGE SECTIONS (FLUID MOBILE → TABLET → DESKTOP → 4K) ═════════ */
main{position:relative;z-index:5}
.hero{min-height:100svh;min-height:100dvh;padding:calc(78px + env(safe-area-inset-top,0px)) clamp(14px,4vw,32px) clamp(54px,7vh,80px);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;position:relative;overflow:hidden;background:radial-gradient(circle at 50% 24%,color-mix(in srgb,var(--accent) 18%,var(--bg)),var(--bg) 72%)}
${heroPhoto ? `.hero::after{content:"";position:absolute;inset:0;background:url("${heroPhoto}") center/cover no-repeat;opacity:.18;z-index:0;transform:scale(1.05)}` : ''}
.hero-inner{position:relative;z-index:2;width:100%;max-width:860px;display:flex;flex-direction:column;align-items:center;gap:clamp(10px,2vh,16px)}
.hero-inv{font-family:var(--font-serif);font-size:clamp(13px,2.6vw,16px);letter-spacing:.12em;color:var(--primary);font-weight:600}
.hero-eyebrow{font-size:clamp(10.5px,2.2vw,12.5px);letter-spacing:.26em;text-transform:uppercase;color:var(--muted)}
.hero-arch{width:min(92vw,460px);padding:clamp(22px,4.5vw,38px) clamp(16px,4vw,34px);border-radius:220px 220px 24px 24px;border:2px solid color-mix(in srgb,var(--accent) 65%,transparent);background:color-mix(in srgb,var(--surface) 88%,transparent);box-shadow:0 24px 60px rgba(0,0,0,.09),inset 0 0 0 6px color-mix(in srgb,var(--bg) 90%,transparent);display:flex;flex-direction:column;align-items:center;gap:8px;backdrop-filter:blur(6px)}
.hero-names{font-family:var(--font-script);font-size:clamp(42px,10.5vw,88px);color:var(--primary);line-height:1.06;word-break:break-word}
.hero-names .amp{color:var(--accent);font-size:.82em}
.hero-date{font-family:var(--font-serif);font-size:clamp(17px,3vw,26px);letter-spacing:.08em;color:var(--ink);font-weight:600}
.hero-city{font-size:clamp(11.5px,2.2vw,13.5px);letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.hero-tagline{font-family:var(--font-serif);font-style:italic;font-size:clamp(16px,2.6vw,23px);color:var(--muted);max-width:600px;padding:0 6px}
.motif-lotus{width:clamp(50px,10vw,70px);height:auto;color:var(--primary)}
.hero-scroll{margin-top:12px;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--muted);animation:bounceY 2.2s ease-in-out infinite}
@keyframes bounceY{0%,100%{transform:translateY(0)}50%{transform:translateY(7px)}}

.sec{width:100%;max-width:1120px;margin:0 auto;padding:clamp(44px,7vw,86px) clamp(14px,4vw,32px);text-align:center;position:relative}
.sec-kicker{font-size:clamp(10.5px,2vw,12px);letter-spacing:.24em;text-transform:uppercase;color:var(--accent);font-weight:700;margin-bottom:6px}
.sec-title{font-family:var(--font-script);font-size:clamp(34px,7.2vw,62px);color:var(--primary);line-height:1.15;margin-bottom:10px;word-break:break-word}
.sec-lead{font-family:var(--font-serif);font-size:clamp(15px,2.4vw,20px);color:var(--muted);max-width:640px;margin:0 auto clamp(20px,4vw,32px)}

/* Scroll-triggered reveal styles */
.reveal{opacity:0;transition:opacity .85s ease,transform .85s cubic-bezier(.22,1,.36,1);will-change:transform,opacity}
.anim-fade_up .reveal{transform:translateY(32px)}
.anim-zoom_soft .reveal{transform:scale(.93)}
.anim-slide_side .reveal{transform:translateX(-24px)}
.reveal.in-view{opacity:1;transform:none}

/* Stitched stationery card */
.stitched-card{background:var(--surface);border:1.5px solid color-mix(in srgb,var(--accent) 55%,transparent);border-radius:20px;padding:clamp(22px,4.5vw,38px) clamp(16px,4vw,34px);width:100%;max-width:700px;margin:0 auto;position:relative;box-shadow:0 20px 50px rgba(0,0,0,.07)}
.stitched-card::after{content:"";position:absolute;inset:8px;border:1px dashed color-mix(in srgb,var(--accent) 55%,transparent);border-radius:14px;pointer-events:none}
.letter-parents{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin-top:20px;padding-top:18px;border-top:1px solid color-mix(in srgb,var(--accent) 30%,transparent);font-family:var(--font-serif);font-size:clamp(14.5px,2.4vw,17px)}
@media(max-width:560px){.letter-parents{grid-template-columns:1fr;gap:14px}}
.letter-parents strong{display:block;font-family:var(--font-script);font-size:clamp(24px,5vw,30px);color:var(--primary);font-weight:400}

/* Calendar Card */
.cal-card{max-width:420px;padding-top:44px;margin-top:28px}
.wax-mini{position:absolute;top:-22px;left:50%;transform:translateX(-50%);width:48px;height:48px;border-radius:50%;background:radial-gradient(circle at 30% 30%,color-mix(in srgb,var(--accent) 60%,var(--primary)),var(--primary));color:#fff8ea;display:flex;align-items:center;justify-content:center;font-family:var(--font-serif);font-size:12px;font-weight:700;border:2px solid #fff;box-shadow:0 6px 16px rgba(0,0,0,.25);z-index:2}
.cal-head{font-family:var(--font-serif);font-size:clamp(19px,4vw,24px);font-weight:700;color:var(--primary);margin-bottom:14px}
.cal-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:clamp(3px,1vw,7px);font-size:clamp(11.5px,2.6vw,13.5px)}
.cal-dow{font-weight:700;color:var(--accent);font-size:clamp(10px,2.2vw,11.5px);padding-bottom:4px}
.cal-day{aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;border-radius:50%;position:relative}
.cal-wedding{color:#fff;font-weight:700}
.cal-wedding svg{position:absolute;inset:0;width:100%;height:100%;color:var(--primary);z-index:0}
.cal-wedding span{position:relative;z-index:1;font-size:clamp(11px,2.4vw,12.5px)}

/* Scratch Card */
.scratch-single{position:relative;width:min(92vw,340px);aspect-ratio:16/11;margin:0 auto;border-radius:24px;overflow:hidden;border:2px solid var(--accent);box-shadow:0 18px 40px rgba(0,0,0,.14);background:var(--surface)}
.scratch-secret{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:var(--primary);font-family:var(--font-serif);padding:12px;text-align:center}
.scratch-cv{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none}
.scratch-trio{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(6px,2vw,16px);max-width:540px;margin:0 auto}
.scratch-heart-box{position:relative;aspect-ratio:16/15;border-radius:clamp(12px,3vw,18px);overflow:hidden;border:2px solid var(--accent);background:var(--surface);box-shadow:0 12px 26px rgba(0,0,0,.12)}
.scratch-heart-box .scratch-secret strong{font-size:clamp(15px,3.8vw,28px);color:var(--primary);word-break:break-word}
.scratch-actions{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:18px}

/* Pill Buttons */
.pill-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:clamp(10px,2.2vw,12px) clamp(18px,4vw,24px);border-radius:999px;border:1.5px solid var(--primary);background:var(--primary);color:#fffaf2;font-family:var(--font-body);font-size:clamp(12.5px,2.4vw,13.5px);font-weight:600;text-decoration:none;cursor:pointer;transition:transform .16s ease,opacity .16s ease;position:relative;z-index:2;max-width:100%}
.pill-btn:hover{transform:translateY(-2px);opacity:.94}
.pill-btn.ghost{background:transparent;color:var(--primary);border-color:color-mix(in srgb,var(--primary) 55%,transparent)}

/* Countdown */
.cd-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(6px,2vw,16px);max-width:600px;margin:0 auto}
@media(max-width:340px){.cd-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
.cd-box{background:var(--surface);border:1.5px solid color-mix(in srgb,var(--accent) 55%,transparent);border-radius:clamp(12px,3vw,18px);padding:clamp(12px,3vw,20px) 6px;box-shadow:0 12px 28px rgba(0,0,0,.06)}
.cd-box span{display:block;font-family:var(--font-serif);font-size:clamp(24px,6vw,46px);font-weight:700;color:var(--primary);line-height:1}
.cd-box label{display:block;font-size:clamp(9.5px,2vw,11.5px);letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-top:6px}

/* Couple */
.couple-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(18px,4vw,36px);max-width:820px;margin:0 auto}
@media(max-width:620px){.couple-grid{grid-template-columns:1fr}}
.person-card{display:flex;flex-direction:column;align-items:center;gap:8px;padding:clamp(12px,2.5vw,20px)}
.arch-frame{width:min(74vw,260px);aspect-ratio:4/5;border-radius:160px 160px 18px 18px;overflow:hidden;border:3px solid var(--accent);box-shadow:0 18px 40px rgba(0,0,0,.14);padding:5px;background:var(--surface)}
.arch-frame img{width:100%;height:100%;object-fit:cover;border-radius:155px 155px 13px 13px}
.person-name{font-family:var(--font-serif);font-size:clamp(21px,4vw,26px);color:var(--primary);margin-top:6px}
.person-parents{font-size:clamp(12px,2.2vw,13px);color:var(--accent);font-weight:600}
.person-bio{font-size:clamp(13.5px,2.2vw,15px);color:var(--muted);max-width:320px}

/* Events Timeline (Mobile: Vertical Spine | Desktop >=860px: Luxury Alternating 2-Col Spine!) */
.ev-timeline{position:relative;max-width:960px;margin:0 auto;display:flex;flex-direction:column;gap:clamp(14px,3vw,24px);text-align:left}
.ev-timeline::before{content:"";position:absolute;left:18px;top:12px;bottom:12px;width:2px;background:linear-gradient(180deg,transparent,var(--accent),var(--primary),transparent)}
.ev-card{display:grid;grid-template-columns:38px minmax(0,1fr);gap:12px;align-items:start;position:relative}
.ev-node{width:38px;height:38px;border-radius:50%;background:var(--surface);border:2px solid var(--accent);color:var(--primary);display:flex;align-items:center;justify-content:center;position:relative;z-index:2;box-shadow:0 6px 18px rgba(0,0,0,.1)}
.ev-body{background:var(--surface);border:1.5px solid color-mix(in srgb,var(--accent) 50%,transparent);border-radius:18px;padding:clamp(16px,3.2vw,24px);box-shadow:0 12px 32px rgba(0,0,0,.07)}
.ev-royal .ev-body{background:linear-gradient(160deg,#6b131e,#42080f);color:#fff3df;border:2px solid #d9a848;border-radius:48px 48px 18px 18px;padding:clamp(22px,4vw,28px) clamp(16px,3.5vw,28px) clamp(18px,3vw,24px);text-align:center}
@media(min-width:860px){
  .ev-timeline::before{left:50%;transform:translateX(-50%)}
  .ev-card{grid-template-columns:minmax(0,1fr) 48px minmax(0,1fr);gap:20px;align-items:center}
  .ev-card .ev-node{grid-column:2;justify-self:center;width:46px;height:46px}
  .ev-card:nth-child(odd) .ev-body{grid-column:1;text-align:right}
  .ev-card:nth-child(even) .ev-body{grid-column:3;text-align:left}
  .ev-royal .ev-body{border-radius:80px 80px 18px 18px;text-align:center !important}
}
.ev-royal .ev-meta{color:#f2cb79}
.ev-royal .ev-title{color:#fff7e8}
.ev-royal .ev-venue span,.ev-royal .ev-attire{color:rgba(255,238,210,.82)}
.ev-royal .ev-map-btn{color:#f5d27e}
.ev-meta{font-size:clamp(11px,2vw,12px);font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--accent)}
.ev-title{font-family:var(--font-serif);font-size:clamp(20px,3.6vw,29px);color:var(--primary);margin:4px 0}
.ev-venue{font-size:clamp(13.5px,2.2vw,15px);font-weight:600}
.ev-venue span{font-weight:400;color:var(--muted)}
.ev-attire{font-size:clamp(12px,2vw,13.5px);color:var(--muted);margin-top:6px}
.ev-map-btn{display:inline-block;margin-top:10px;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--primary);text-decoration:none;border-bottom:1.5px solid currentColor;padding-bottom:2px}

/* Gallery (Responsive Grid + Fanned Curved Arc on Tablet/Desktop!) */
.gal-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:clamp(10px,2.2vw,18px)}
@media(max-width:560px){.gal-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:340px){.gal-grid{grid-template-columns:1fr}}
.gal-arc{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:8px 0}
@media(max-width:340px){.gal-arc{grid-template-columns:1fr}}
@media(min-width:740px){
  .gal-arc{display:flex;justify-content:center;align-items:flex-end;gap:16px;flex-wrap:wrap;padding:28px 10px 16px}
  .gal-arc .gal-item{width:clamp(175px,18vw,220px)}
  .gal-arc .gal-arc-0{transform:rotate(-5deg) translateY(14px)}
  .gal-arc .gal-arc-1{transform:rotate(0deg) translateY(-10px) scale(1.06);z-index:2}
  .gal-arc .gal-arc-2{transform:rotate(5deg) translateY(14px)}
  .gal-arc .gal-item:hover{transform:rotate(0) translateY(-14px) scale(1.08);z-index:5}
}
.gal-item{background:var(--surface);border:1.5px solid color-mix(in srgb,var(--accent) 52%,transparent);border-radius:16px;padding:clamp(5px,1.4vw,8px);box-shadow:0 14px 30px rgba(0,0,0,.1);transition:transform .3s ease}
.gal-item img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:11px}
.gal-item figcaption{font-family:var(--font-serif);font-size:clamp(12.5px,2.2vw,14.5px);color:var(--muted);padding:7px 4px 2px}

/* Guest Guide 4-Icon Strip */
.guide-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(10px,2vw,16px)}
@media(max-width:760px){.guide-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:340px){.guide-grid{grid-template-columns:1fr}}
.guide-item{background:var(--surface);border:1.5px solid color-mix(in srgb,var(--accent) 45%,transparent);border-radius:18px;padding:clamp(14px,3vw,22px) 12px;display:flex;flex-direction:column;align-items:center;gap:6px;word-break:break-word}
.guide-ic{width:42px;height:42px;border-radius:50%;background:color-mix(in srgb,var(--accent) 18%,transparent);color:var(--primary);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px}
.guide-item strong{font-family:var(--font-serif);font-size:clamp(15.5px,2.6vw,18px);color:var(--primary)}
.guide-item span{font-size:clamp(11.5px,2vw,13px);color:var(--muted)}
.dress-pill{display:inline-block;margin-top:20px;padding:10px 18px;border-radius:20px;background:color-mix(in srgb,var(--accent) 15%,var(--surface));border:1px solid color-mix(in srgb,var(--accent) 45%,transparent);font-size:clamp(12.5px,2.3vw,14px);color:var(--ink);max-width:100%}

/* RSVP & Map Split */
.split-rsvp{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(16px,3vw,24px);text-align:left;align-items:stretch}
@media(max-width:820px){.split-rsvp{grid-template-columns:1fr}}
.map-card{background:var(--surface);border:1.5px solid color-mix(in srgb,var(--accent) 55%,transparent);border-radius:20px;overflow:hidden;display:flex;flex-direction:column;min-height:clamp(280px,42vh,380px);box-shadow:0 16px 38px rgba(0,0,0,.07)}
.map-card iframe{width:100%;flex:1;min-height:220px;border:0}
.map-foot{padding:14px 16px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;font-size:13px}
.rsvp-card{max-width:none;margin:0}
.rsvp-form{display:flex;flex-direction:column;gap:12px;position:relative;z-index:2}
.rsvp-form input,.rsvp-form select,.rsvp-form textarea{width:100%;min-width:0;padding:11px 13px;border-radius:11px;border:1.5px solid color-mix(in srgb,var(--accent) 45%,transparent);background:color-mix(in srgb,var(--bg) 55%,#fff);color:var(--ink);font-family:var(--font-body);font-size:14px;outline:none}
.rsvp-form input:focus,.rsvp-form select:focus,.rsvp-form textarea:focus{border-color:var(--primary)}
.rsvp-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
@media(max-width:420px){.rsvp-row{grid-template-columns:1fr}}
.rsvp-events{display:flex;flex-wrap:wrap;gap:8px}
.rsvp-check{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:999px;background:color-mix(in srgb,var(--accent) 14%,transparent);font-size:12px;cursor:pointer}
.rsvp-check input{width:auto}
.rsvp-msg{font-size:13px;font-weight:600;color:var(--primary);min-height:18px}

/* Wishes List */
.wishes-card{text-align:left}
.wish-list{margin-top:16px;display:flex;flex-direction:column;gap:10px;position:relative;z-index:2}
.wish-item{padding:12px 14px;border-radius:12px;background:color-mix(in srgb,var(--bg) 75%,#fff);border:1px solid color-mix(in srgb,var(--accent) 30%,transparent);font-size:13.5px;word-break:break-word}
.wish-item strong{color:var(--primary);display:block;font-family:var(--font-serif);font-size:16px}

/* Respect accessibility motion preference */
@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms !important;transition-duration:.01ms !important}
  .reveal{opacity:1 !important;transform:none !important}
}

/* Footer */
footer{padding:48px 20px 92px;text-align:center;color:var(--muted);position:relative;z-index:5}
.foot-names{font-family:var(--font-script);font-size:clamp(34px,7vw,48px);color:var(--primary);margin:8px 0}
.foot-sign{font-family:var(--font-serif);font-size:17px;color:var(--ink)}
.foot-credit{margin-top:18px;font-size:11.5px;opacity:.72}
.foot-credit a{color:var(--primary);text-decoration:none;border-bottom:1px dotted currentColor}
</style>
</head>
<body class="gate-locked anim-${esc(cfg.scrollAnim || 'fade_up')}">
<div class="scroll-bar" id="scrollBar"></div>
<canvas id="fxCanvas" aria-hidden="true"></canvas>
${mandalaSvg(0.14).replace('class="motif-mandala"', 'class="bg-mandala-fixed"')}

${buildGateMarkup(cfg, tpl)}

<nav class="mini-nav" aria-label="Invitation sections">
  <a href="#top">${isHi ? 'प्रारंभ' : 'Home'}</a>
  ${cfg.showStory ? `<a href="#sec-couple">${isHi ? 'परिचय' : 'Couple'}</a>` : ''}
  <a href="#sec-events">${isHi ? 'कार्यक्रम' : 'Events'}</a>
  ${cfg.showGallery ? `<a href="#sec-gallery">${isHi ? 'गैलरी' : 'Gallery'}</a>` : ''}
  ${cfg.showRsvp ? `<a href="#sec-rsvp">RSVP</a>` : ''}
</nav>

<button type="button" class="music-fab" id="musicFab" aria-label="Toggle music">
  <span class="music-disc">♪</span>
  <span class="music-meta">
    <span class="music-title">${esc(cfg.songTitle || 'Wedding Melody')}</span>
    <span class="music-artist">${esc(cfg.songArtist || 'Instrumental')}</span>
  </span>
</button>

<main id="top">
  <section class="hero">
    <div class="hero-inner reveal in-view">
      ${cfg.invocation ? `<div class="hero-inv">${esc(cfg.invocation)}</div>` : ''}
      ${lotusSvg()}
      <div class="hero-eyebrow">${esc(cfg.eyebrow)}</div>
      <div class="hero-arch">
        <h1 class="hero-names">${esc(cfg.brideName)} <span class="amp">&amp;</span> ${esc(cfg.groomName)}</h1>
        <div class="hero-date">${esc(weddingDateLabel)}</div>
        <div class="hero-city">${esc(cfg.city)}</div>
      </div>
      <p class="hero-tagline">${esc(cfg.tagline)}</p>
      <div class="hero-scroll">${isHi ? '↓ नीचे स्क्रॉल करें ↓' : '↓ Scroll to explore ↓'}</div>
    </div>
  </section>

  <section class="sec reveal" id="sec-invite">
    <div class="sec-kicker">${esc(cfg.subInvocation)}</div>
    <h2 class="sec-title">${isHi ? 'सादर निमंत्रण' : 'Our Invitation'}</h2>
    <div class="stitched-card">
      <p style="font-family:var(--font-serif);font-size:clamp(17px,2.8vw,21px);line-height:1.7;position:relative;z-index:2">${esc(cfg.welcomeMsg)}</p>
      <div class="letter-parents" style="position:relative;z-index:2">
        <div><strong>${esc(cfg.brideName)}</strong><span>${esc(cfg.brideParents)}</span></div>
        <div><strong>${esc(cfg.groomName)}</strong><span>${esc(cfg.groomParents)}</span></div>
      </div>
    </div>
  </section>

  ${scratchHtml}
  ${calendarHtml}
  ${countdownHtml}
  ${storyHtml}

  <section class="sec reveal" id="sec-events">
    <div class="sec-kicker">${isHi ? 'विवाह के शुभ आयोजन' : 'The Auspicious Celebrations'}</div>
    <h2 class="sec-title">${isHi ? 'कार्यक्रम विवरण' : 'Program Timeline'}</h2>
    <div class="ev-timeline">${eventsHtml}</div>
  </section>

  ${galleryHtml}
  ${guestGuideHtml}
  ${wishesHtml}
  ${rsvpHtml}
</main>

<footer>
  ${lotusSvg()}
  <div class="foot-names">${esc(cfg.brideName)} &amp; ${esc(cfg.groomName)}</div>
  <div class="foot-sign">${esc(cfg.familySignoff)}</div>
  ${cfg.showCreatorCredit ? `<div class="foot-credit">Created with <a href="https://alltoolsinone.com/tools/wedding-website-generator.html" target="_blank" rel="noopener">AllToolsInOne Wedding Website Generator</a></div>` : ''}
</footer>

<script>
const CFG=${runtimeData};
(function(){
  const gate=document.getElementById('invGate');
  const openBtn=document.getElementById('openGateBtn');
  const skipBtn=document.getElementById('skipGateBtn');
  const musicFab=document.getElementById('musicFab');
  let playing=false,audioEl=null,ac=null,chordTimer=null,step=0;
  const CHORDS=[[293.66,369.99,440,587.33],[246.94,293.66,369.99,493.88],[196,246.94,293.66,392],[220,277.18,329.63,440]];

  function startAudio(){
    if(playing)return;
    const src=CFG.audioDataUrl||CFG.audioUrl;
    if((CFG.audioMode==='upload'||CFG.audioMode==='url')&&src){
      if(!audioEl){audioEl=new Audio(src);audioEl.loop=true;audioEl.volume=0.85;}
      audioEl.play().then(()=>{playing=true;musicFab.classList.add('playing');}).catch(()=>{});
      return;
    }
    if(CFG.audioMode==='silent')return;
    try{
      const AC=window.AudioContext||window.webkitAudioContext;
      if(!AC)return;
      if(!ac)ac=new AC();
      if(ac.state==='suspended')ac.resume();
      playing=true;musicFab.classList.add('playing');
      const tick=()=>{
        if(!playing||!ac||ac.state==='closed')return;
        const ch=CHORDS[Math.floor(step/4)%CHORDS.length];
        const f=ch[step%4]*(step%8===3?2:1);
        const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();
        o.type='sine';o.frequency.setValueAtTime(f,t);
        g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.045,t+0.08);
        g.gain.exponentialRampToValueAtTime(0.0001,t+1.8);
        o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+1.85);step++;
      };
      tick();chordTimer=setInterval(tick,760);
    }catch(e){}
  }
  function stopAudio(){
    playing=false;musicFab.classList.remove('playing');
    if(audioEl){try{audioEl.pause();}catch(e){}}
    if(chordTimer){clearInterval(chordTimer);chordTimer=null;}
  }
  if(musicFab)musicFab.addEventListener('click',()=>playing?stopAudio():startAudio());

  function unlockGate(playMusic){
    if(gate){gate.classList.add('opened');setTimeout(()=>gate.classList.add('hidden'),1150);}
    document.body.classList.remove('gate-locked');
    if(playMusic&&CFG.autoPlayMusic)startAudio();
  }
  if(openBtn)openBtn.addEventListener('click',()=>unlockGate(true));
  if(skipBtn)skipBtn.addEventListener('click',()=>unlockGate(false));

  // Scroll Progress + IntersectionObserver Reveal
  const sb=document.getElementById('scrollBar');
  window.addEventListener('scroll',()=>{
    const h=document.documentElement;
    const max=Math.max(1,h.scrollHeight-h.clientHeight);
    if(sb)sb.style.width=((h.scrollTop/max)*100).toFixed(1)+'%';
  },{passive:true});
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');io.unobserve(e.target);}});},{threshold:0.14});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // Live Countdown
  function tickCountdown(){
    const elD=document.getElementById('cdDays');if(!elD)return;
    const target=new Date((CFG.weddingDate||'2027-04-14')+'T'+(CFG.weddingTime||'18:30')+':00');
    const diff=Math.max(0,target.getTime()-Date.now());
    const d=Math.floor(diff/86400000),h=Math.floor((diff%86400000)/3600000),m=Math.floor((diff%3600000)/60000),s=Math.floor((diff%60000)/1000);
    elD.textContent=String(d).padStart(2,'0');
    document.getElementById('cdHours').textContent=String(h).padStart(2,'0');
    document.getElementById('cdMins').textContent=String(m).padStart(2,'0');
    document.getElementById('cdSecs').textContent=String(s).padStart(2,'0');
  }
  tickCountdown();setInterval(tickCountdown,1000);

  // Interactive Glitter Foil Scratch Cards
  function initScratch(cv){
    const ctx=cv.getContext('2d');
    const w=cv.width,h=cv.height;
    const grad=ctx.createLinearGradient(0,0,w,h);
    grad.addColorStop(0,CFG.accent||'#c99742');grad.addColorStop(0.5,'#f3deb0');grad.addColorStop(1,CFG.primary||'#7b1e24');
    ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
    for(let i=0;i<70;i++){ctx.fillStyle='rgba(255,255,255,'+(0.12+Math.random()*0.26)+')';ctx.beginPath();ctx.arc(Math.random()*w,Math.random()*h,Math.random()*2.6+0.6,0,Math.PI*2);ctx.fill();}
    ctx.fillStyle='rgba(255,250,240,0.92)';ctx.font='600 14px Georgia,serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(CFG.isHi?'खुरचें':'Scratch Here',w/2,h/2);
    let down=false;
    const scratch=(cx,cy)=>{
      const r=cv.getBoundingClientRect();
      const x=(cx-r.left)*(w/r.width),y=(cy-r.top)*(h/r.height);
      ctx.globalCompositeOperation='destination-out';
      ctx.beginPath();ctx.arc(x,y,24,0,Math.PI*2);ctx.fill();
    };
    cv.addEventListener('pointerdown',e=>{down=true;scratch(e.clientX,e.clientY);});
    window.addEventListener('pointerup',()=>{down=false;});
    cv.addEventListener('pointermove',e=>{if(down)scratch(e.clientX,e.clientY);});
    cv.addEventListener('touchmove',e=>{e.preventDefault();if(e.touches[0])scratch(e.touches[0].clientX,e.touches[0].clientY);},{passive:false});
  }
  document.querySelectorAll('.scratch-cv').forEach(initScratch);
  const rvBtn=document.getElementById('btnRevealScratch');
  if(rvBtn)rvBtn.addEventListener('click',()=>{document.querySelectorAll('.scratch-cv').forEach(c=>{c.style.transition='opacity .6s';c.style.opacity='0';c.style.pointerEvents='none';});});

  // Add to Calendar (.ics)
  function downloadIcs(){
    const dt=(CFG.weddingDate||'2027-04-14').replace(/-/g,'');
    const tm=(CFG.weddingTime||'18:30').replace(':','')+'00';
    const ics=['BEGIN:VCALENDAR','VERSION:2.0','BEGIN:VEVENT','DTSTART:'+dt+'T'+tm,'DTEND:'+dt+'T235900','SUMMARY:'+CFG.brideName+' & '+CFG.groomName+' Wedding','LOCATION:'+(CFG.mainVenue||CFG.city),'DESCRIPTION:We look forward to celebrating with you!','END:VEVENT','END:VCALENDAR'].join('\\r\\n');
    const a=document.createElement('a');a.download='wedding-save-the-date.ics';a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.click();
  }
  ['btnAddCal','btnCalTop'].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('click',downloadIcs);});

  // Wishes Wall (localStorage)
  const wKey='wishes_'+CFG.brideName+'_'+CFG.groomName;
  function renderWishes(){
    const box=document.getElementById('wishList');if(!box)return;
    let items=[];try{items=JSON.parse(localStorage.getItem(wKey)||'[]');}catch(e){}
    if(!items.length)items=[{n:CFG.isHi?'शुभचिंतक':'Family & Friends',m:CFG.isHi?'आप दोनों को जीवन भर की ढेर सारी खुशियां और प्यार!':'Wishing you both a lifetime of love, laughter, and magic!'}];
    box.innerHTML=items.slice(0,12).map(x=>'<div class="wish-item"><strong>'+String(x.n).replace(/</g,'&lt;')+'</strong>'+String(x.m).replace(/</g,'&lt;')+'</div>').join('');
  }
  renderWishes();
  const wf=document.getElementById('wishForm');
  if(wf)wf.addEventListener('submit',e=>{
    e.preventDefault();
    const n=document.getElementById('wishName').value.trim(),m=document.getElementById('wishMsg').value.trim();
    if(!n||!m)return;
    let items=[];try{items=JSON.parse(localStorage.getItem(wKey)||'[]');}catch(_){}
    items.unshift({n,m});try{localStorage.setItem(wKey,JSON.stringify(items.slice(0,30)));}catch(_){}
    wf.reset();renderWishes();
  });

  // RSVP -> WhatsApp Prefilled Message
  const rf=document.getElementById('rsvpForm');
  if(rf)rf.addEventListener('submit',e=>{
    e.preventDefault();
    const name=document.getElementById('rsvpName').value.trim();
    const status=document.getElementById('rsvpStatus').value;
    const guests=document.getElementById('rsvpGuests').value||'1';
    const meal=document.getElementById('rsvpMeal').value;
    const evs=Array.from(rf.querySelectorAll('input[name="rsvpEv"]:checked')).map(c=>c.value).join(', ');
    const msg=document.getElementById('rsvpMsg');
    const txt='RSVP for '+CFG.brideName+' & '+CFG.groomName+' Wedding\\nName: '+name+'\\nResponse: '+status+'\\nGuests: '+guests+'\\nMeal: '+meal+(evs?'\\nEvents: '+evs:'');
    if(CFG.whatsappNumber){
      window.open('https://wa.me/'+CFG.whatsappNumber+'?text='+encodeURIComponent(txt),'_blank','noopener');
      if(msg)msg.textContent=CFG.isHi?'WhatsApp खुल गया है — संदेश भेज दें!':'Opening WhatsApp with your RSVP…';
    }else if(msg){
      msg.textContent=CFG.isHi?'धन्यवाद! आपका RSVP सहेज लिया गया है।':'Thank you! Your RSVP has been recorded.';
    }
  });

  // Falling Petals / Marigold / Sparkles Canvas FX
  const fc=document.getElementById('fxCanvas');
  if(fc&&CFG.fx&&CFG.fx!=='none'){
    const fx=fc.getContext('2d');
    const resize=()=>{fc.width=window.innerWidth;fc.height=window.innerHeight;};
    resize();window.addEventListener('resize',resize);
    const cols=CFG.fx==='marigold'?['#f59e0b','#fbbf24','#f97316','#fde047']:CFG.fx==='sparkles'?['#f5d78e','#fff3cc','#d4a13f']:['#f4a6b8','#fbcfe8','#e11d48','#fce7f3'];
    const parts=Array.from({length:CFG.fx==='sparkles'?26:22},()=>({x:Math.random()*window.innerWidth,y:Math.random()*window.innerHeight,r:CFG.fx==='sparkles'?1.5+Math.random()*2.5:4+Math.random()*5,vy:0.5+Math.random()*1.1,vx:(Math.random()-0.5)*0.6,rot:Math.random()*Math.PI*2,vr:(Math.random()-0.5)*0.03,c:cols[Math.floor(Math.random()*cols.length)]}));
    function drawFx(){
      fx.clearRect(0,0,fc.width,fc.height);
      parts.forEach(p=>{
        p.y+=p.vy;p.x+=p.vx+Math.sin(p.y*0.015)*0.35;p.rot+=p.vr;
        if(p.y>fc.height+16){p.y=-16;p.x=Math.random()*fc.width;}
        fx.save();fx.translate(p.x,p.y);fx.rotate(p.rot);fx.fillStyle=p.c;fx.globalAlpha=CFG.fx==='sparkles'?0.72:0.56;
        if(CFG.fx==='sparkles'){fx.beginPath();fx.arc(0,0,p.r,0,Math.PI*2);fx.fill();}
        else{fx.beginPath();fx.ellipse(0,0,p.r*1.2,p.r*0.65,0,0,Math.PI*2);fx.fill();}
        fx.restore();
      });
      requestAnimationFrame(drawFx);
    }
    requestAnimationFrame(drawFx);
  }
})();
<\/script>
</body>
</html>`;
  }

  global.WEDDING_TEMPLATES = TEMPLATES;
  global.WEDDING_DEFAULT_CONFIG = getDefaultConfig;
  global.compileWeddingSiteHtml = compileWeddingSiteHtml;
})(typeof window !== 'undefined' ? window : globalThis);
