/**
 * AllToolsInOne — Luxury Wedding / Marriage Website Compiler Engine (v4.0)
 * 7 GENUINELY DISTINCT, frame-by-frame reel-faithful templates — each with its own
 * section order, hero composition, opening gate, event layout, gallery style,
 * dress-code presentation, scratch-card shape, carousel/lightbox, and palette!
 * Zero emojis — crisp inline SVG icons & original offline hand-painted RGBA WebP art.
 */
(function (global) {
  'use strict';

  /* ───────── CRISP VECTOR SVG ICON SYSTEM (ZERO EMOJIS) ───────── */
  const ICONS = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    rings: '<circle cx="9" cy="14" r="5"/><circle cx="15" cy="10" r="5"/>',
    toast: '<path d="M8 22h8M12 15v7M7 3h10l-1 7a4 4 0 0 1-8 0Z"/>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
    hash: '<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>',
    cloudSun: '<path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',
    car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
    hotel: '<path d="M18 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Z"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    arrowDown: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    shirt: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    chevL: '<polyline points="15 18 9 12 15 6"/>',
    chevR: '<polyline points="9 18 15 12 9 6"/>',
    menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>'
  };

  function svgIcon(name, size) {
    const s = size || 18;
    return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.sparkles}</svg>`;
  }

  /* ───────── 7 DISTINCT REEL-FAITHFUL TEMPLATES ───────── */
  const TEMPLATES = {
    pearl_blush: {
      id: 'pearl_blush',
      name: 'Blush Velvet & Pearl Curtain',
      short: 'Pearl Curtain',
      badge: 'Reel 01 · Blush',
      gateType: 'curtain',
      gateLabel: 'Pull the Pearls to Open',
      swatch: ['#5b1b3a', '#f7dce7', '#c88c9a'],
      frameArt: 'floral_arch',
      coupleArt: 'couple_pastel',
      accentArt: 'hands_mehndi',
      isDark: false,
      defaultColors: { bg: '#fcf2f6', surface: '#fff9fb', ink: '#3a1829', muted: '#7a4f63', primary: '#631d3f', accent: '#c98a6f' },
      fonts: {
        script: "'Great Vibes', cursive",
        serif: "'Cormorant Garamond', 'Noto Serif Devanagari', Georgia, serif",
        body: "'Inter', 'Noto Sans Devanagari', system-ui, sans-serif",
        gfonts: 'family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600&family=Noto+Serif+Devanagari:wght@400;600;700'
      },
      fxDefault: 'petals',
      desc: 'Plum satin bow & pearl curtain -> floral arch stationery -> stitched letter card -> wax-seal heart calendar.',
      order: ['invite', 'calendar', 'scratch', 'countdown', 'events', 'gallery', 'story', 'guide', 'stay', 'wishes', 'rsvp']
    },
    sage_garden: {
      id: 'sage_garden',
      name: 'Ivory Garden & Scratch Heart',
      short: 'Sage Estate',
      badge: 'Reel 02 · Garden',
      gateType: 'drape',
      gateLabel: 'Open the Garden Curtains',
      swatch: ['#4d6b53', '#f7f2e8', '#c8a96e'],
      frameArt: 'floral_arch',
      coupleArt: 'couple_pastel',
      accentArt: 'hands_mehndi',
      isDark: false,
      defaultColors: { bg: '#f7f3ea', surface: '#fffdf8', ink: '#263327', muted: '#5a685b', primary: '#446249', accent: '#b89452' },
      fonts: {
        script: "'Pinyon Script', 'Great Vibes', cursive",
        serif: "'Cormorant Garamond', 'Noto Serif Devanagari', Georgia, serif",
        body: "'Inter', 'Noto Sans Devanagari', system-ui, sans-serif",
        gfonts: 'family=Pinyon+Script&family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&family=Noto+Serif+Devanagari:wght@400;600'
      },
      fxDefault: 'sparkles',
      desc: 'Draped gold curtains -> open estate hero -> glittery sage heart scratch -> swipe carousel -> numbered timeline -> Women/Men attire.',
      order: ['invite', 'scratch', 'gallery', 'countdown', 'events', 'story', 'guide', 'calendar', 'stay', 'wishes', 'rsvp']
    },
    temple_royal: {
      id: 'temple_royal',
      name: 'Royal Temple Doors & Gold Mandap',
      short: 'Temple Doors',
      badge: 'Reel 03 · Temple',
      gateType: 'doors',
      gateLabel: 'Open Temple Doors',
      swatch: ['#64111b', '#fbf0e4', '#d4a13f'],
      frameArt: 'marigold_lotus',
      coupleArt: 'couple_royal_maroon',
      accentArt: 'hands_mehndi',
      isDark: false,
      defaultColors: { bg: '#fcf3e6', surface: '#fff8ee', ink: '#3a0d12', muted: '#7c4940', primary: '#64111b', accent: '#c99335' },
      fonts: {
        script: "'Great Vibes', cursive",
        serif: "'Cinzel', 'Cormorant Garamond', 'Noto Serif Devanagari', Georgia, serif",
        body: "'Inter', 'Noto Sans Devanagari', system-ui, sans-serif",
        gfonts: 'family=Cinzel:wght@500;600;700&family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,500&family=Inter:wght@400;500;600&family=Noto+Serif+Devanagari:wght@400;600;700'
      },
      fxDefault: 'marigold',
      desc: 'When/Where strip over 3D temple doors -> golden mandap hero -> stacked gold-arched maroon dome event cards.',
      order: ['invite', 'events', 'calendar', 'story', 'countdown', 'gallery', 'scratch', 'guide', 'stay', 'wishes', 'rsvp']
    },
    hindi_patrika: {
      id: 'hindi_patrika',
      name: 'Royal Hindi Patrika & 3-Heart Foil',
      short: 'Hindi Patrika',
      badge: 'Reel 04 · Patrika',
      gateType: 'wax',
      gateLabel: 'Break Wax Seal to Open',
      swatch: ['#7b1e24', '#faf3e6', '#c8923e'],
      frameArt: 'marigold_lotus',
      coupleArt: 'couple_royal_maroon',
      accentArt: 'hands_mehndi',
      isDark: false,
      defaultColors: { bg: '#faf2e4', surface: '#fffaf0', ink: '#401417', muted: '#7a5248', primary: '#7b1e24', accent: '#c8733b' },
      fonts: {
        script: "'Great Vibes', cursive",
        serif: "'Noto Serif Devanagari', 'Cormorant Garamond', Georgia, serif",
        body: "'Noto Sans Devanagari', 'Inter', system-ui, sans-serif",
        gfonts: 'family=Great+Vibes&family=Cormorant+Garamond:wght@500;600;700&family=Noto+Serif+Devanagari:wght@400;600;700&family=Noto+Sans+Devanagari:wght@400;500;600&family=Inter:wght@400;500;600'
      },
      fxDefault: 'petals',
      desc: 'Wax-seal envelope -> Sanskrit shloka banner -> 3-heart foil scratch -> terracotta countdown -> arched patrika cards -> 2-tab wishes wall.',
      order: ['invite', 'scratch', 'countdown', 'events', 'wishes', 'calendar', 'story', 'gallery', 'guide', 'stay', 'rsvp']
    },
    heritage_palace: {
      id: 'heritage_palace',
      name: 'Heritage Palace & Curved Arc Gallery',
      short: 'Palace Arc',
      badge: 'Reel 05 · Heritage',
      gateType: 'mandap',
      gateLabel: 'Enter the Royal Celebration',
      swatch: ['#7f1422', '#f7efe1', '#c99742'],
      frameArt: 'floral_arch',
      coupleArt: 'couple_royal_maroon',
      accentArt: 'ganesha_gold',
      isDark: false,
      defaultColors: { bg: '#f8f0e3', surface: '#fffbf4', ink: '#2d1115', muted: '#6f4c45', primary: '#7f1422', accent: '#c99742' },
      fonts: {
        script: "'Great Vibes', cursive",
        serif: "'Playfair Display', 'Cormorant Garamond', 'Noto Serif Devanagari', Georgia, serif",
        body: "'Inter', 'Noto Sans Devanagari', system-ui, sans-serif",
        gfonts: 'family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Great+Vibes&family=Cormorant+Garamond:wght@400;600&family=Inter:wght@400;500;600&family=Noto+Serif+Devanagari:wght@400;600'
      },
      fxDefault: 'sparkles',
      desc: 'Velvet chandelier curtains -> full-bleed palace pond hero -> celebration grid -> twin marble arches -> curved fan arc gallery -> 4-icon strip.',
      order: ['events', 'invite', 'story', 'gallery', 'guide', 'countdown', 'calendar', 'scratch', 'stay', 'wishes', 'rsvp']
    },
    udaipur_lake: {
      id: 'udaipur_lake',
      name: 'Udaipur Lake & Curtain Pavilions',
      short: 'Udaipur Lake',
      badge: 'Reel A · Udaipur',
      gateType: 'lotus_gate',
      gateLabel: 'Turn the Lotus to Open',
      swatch: ['#0f5e75', '#fbf5ee', '#c94370'],
      frameArt: '',
      coupleArt: 'couple_udaipur_swing',
      accentArt: 'ganesha_gold',
      isDark: false,
      defaultColors: { bg: '#fbf5ee', surface: '#fffcf7', ink: '#1e2c33', muted: '#5a6e75', primary: '#8c2447', accent: '#c99a49' },
      fonts: {
        script: "'Great Vibes', cursive",
        serif: "'Cormorant Garamond', 'Noto Serif Devanagari', Georgia, serif",
        body: "'Inter', 'Noto Sans Devanagari', system-ui, sans-serif",
        gfonts: 'family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,500&family=Inter:wght@400;500;600&family=Noto+Serif+Devanagari:wght@400;600;700'
      },
      fxDefault: 'petals',
      desc: 'Scalloped lotus palace doors -> Lake Pichola twilight hero + swing couple -> pull-open lotus invitation -> peacock-teal curtain pavilions -> medallions -> hanging swatches.',
      order: ['invite', 'calendar', 'events', 'gallery', 'guide', 'countdown', 'story', 'scratch', 'stay', 'wishes', 'rsvp']
    },
    midnight_navy: {
      id: 'midnight_navy',
      name: 'Midnight Navy & Gold Filigree',
      short: 'Navy & Gold',
      badge: 'Reel B · Navy',
      gateType: 'navy_env',
      gateLabel: 'Tap Wax Seal to Open',
      swatch: ['#0e1d3d', '#d4b679', '#f4efe6'],
      frameArt: '',
      coupleArt: 'couple_navy_gold_lineart',
      accentArt: 'hands_mehndi',
      isDark: true,
      defaultColors: { bg: '#0e1d3d', surface: '#142850', ink: '#f7f3ea', muted: '#c7beaa', primary: '#d4b679', accent: '#e6d3a7' },
      fonts: {
        script: "'Pinyon Script', 'Great Vibes', cursive",
        serif: "'Cormorant Garamond', 'Noto Serif Devanagari', Georgia, serif",
        body: "'Inter', 'Noto Sans Devanagari', system-ui, sans-serif",
        gfonts: 'family=Pinyon+Script&family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&family=Noto+Serif+Devanagari:wght@400;600'
      },
      fxDefault: 'sparkles',
      desc: 'Ivory V-flap envelope & navy seal -> ornate gold filigree border -> cameo engraving -> gold heart scratch + confetti -> carousel -> Women/Men dress code -> Stay & Gifts.',
      order: ['invite', 'scratch', 'gallery', 'countdown', 'guide', 'events', 'stay', 'story', 'calendar', 'wishes', 'rsvp']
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
        navMode: 'corner',
        showMiniNav: true,
        showMusicFab: true,
        showInvite: true,
        scratchEnabled: true,
        scratchStyle: 'three_hearts',
        scratchHint: 'शुभ तिथि देखने के लिए तीनों दिल खुरचें',
        showCalendar: true,
        showCountdown: true,
        showStory: true,
        showEvents: true,
        showGallery: true,
        showGuestGuide: true,
        showSwatches: true,
        showStay: true,
        showGifts: true,
        showWishes: true,
        showRsvp: true,
        showMap: true,
        showArt: true,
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
        hotelName: 'द ग्रैंड पैलेस होटल',
        hotelCode: 'WEDDING2027',
        giftsNote: 'आपकी उपस्थिति और आशीर्वाद ही हमारे लिए सबसे अनमोल उपहार है।',
        whatsappNumber: '919876543210',
        rsvpHeading: 'अपनी उपस्थिति की पुष्टि करें',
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
      templateId: 'udaipur_lake',
      language: 'en',
      invocation: '॥ श्री गणेशाय नमः ॥',
      subInvocation: 'With the blessings of our families & loved ones',
      eyebrow: 'Wedding Celebration 2027',
      brideName: 'Tara',
      groomName: 'Veer',
      brideFull: 'Tara Kapoor',
      groomFull: 'Veer Malhotra',
      brideParents: 'Daughter of Anjali & Rakesh Kapoor',
      groomParents: 'Son of Nandita & Sameer Malhotra',
      coupleInitials: 'T & V',
      tagline: 'Two hearts, one timeless promise, forever begins here',
      welcomeMsg: 'Come spend an unforgettable weekend by the lake with us. We would be deeply honored by your love, laughter, and blessings as we take our seven steps together.',
      weddingDate: '2027-11-22',
      weddingTime: '18:30',
      city: 'Udaipur, Rajasthan',
      mainVenue: 'The Marigold Courtyard Palace, Udaipur',
      mapUrl: 'https://maps.google.com/?q=Udaipur+Rajasthan+India',
      brideBio: 'Architect, sunset chaser, and eternal believer in handwritten notes and warm tea.',
      groomBio: 'Product designer, classical music lover, and the one who never misses a good road trip.',
      gateTitle: 'Save the Date',
      gateButton: 'Turn the Lotus to Open',
      navMode: 'corner',
      showMiniNav: true,
      showMusicFab: true,
      showInvite: true,
      scratchEnabled: true,
      scratchStyle: 'heart',
      scratchHint: 'Scratch the foil heart to reveal our wedding date',
      showCalendar: true,
      showCountdown: true,
      showStory: true,
      showEvents: true,
      showGallery: true,
      showGuestGuide: true,
      showSwatches: true,
      showStay: true,
      showGifts: true,
      showWishes: true,
      showRsvp: true,
      showMap: true,
      showArt: true,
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
      dressCode: 'Ivory, antique gold, festive marigold, sage green & royal blush',
      hashtag: '#TaraWedsVeer',
      weatherInfo: 'Pleasant lakeside evenings (15°C – 26°C)',
      hospitalityPhone: '+91 98765 43210',
      parkingInfo: 'Complimentary valet parking at Gate 2 for all guests.',
      hotelName: 'The Grand Lake Palace Hotel',
      hotelCode: 'WEDDING2027',
      giftsNote: 'Your presence and warm blessings are the greatest gift we could ever ask for.',
      whatsappNumber: '919876543210',
      rsvpHeading: 'Kindly Confirm Your Presence',
      familySignoff: 'With love & warmth, The Kapoor & Malhotra Families',
      bridePhoto: '',
      groomPhoto: '',
      heroPhoto: '',
      gallery: [],
      events: [
        { title: 'Mehndi', date: '21 November 2027', time: '11:00 AM', venue: 'Emerald Courtyard', address: 'Marigold Palace, Udaipur', attire: 'Emerald Greens & Pastels', mapUrl: 'https://maps.google.com/?q=Udaipur+Courtyard', icon: 'sparkles' },
        { title: 'Sangeet Night', date: '21 November 2027', time: '07:00 PM', venue: 'Sheesh Mahal Lawn', address: 'Marigold Palace, Udaipur', attire: 'Royal Jewel Tones & Sparkle', mapUrl: 'https://maps.google.com/?q=Udaipur+Garden', icon: 'music' },
        { title: 'Haldi Ceremony', date: '22 November 2027', time: '10:00 AM', venue: 'Sun Terrace Deck', address: 'Marigold Palace, Udaipur', attire: 'Festive Yellows & Marigolds', mapUrl: 'https://maps.google.com/?q=Udaipur+Terrace', icon: 'sun' },
        { title: 'Pheras & Reception', date: '22 November 2027', time: '06:30 PM', venue: 'The Lakeside Mandap', address: 'Marigold Palace, Udaipur', attire: 'Traditional Royal Ethnic', mapUrl: 'https://maps.google.com/?q=Udaipur+Palace', icon: 'rings' }
      ]
    };
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function safeUrl(url) {
    const u = String(url || '').trim();
    if (!u) return '';
    return /^(https?:\/\/|mailto:|tel:|data:image\/|data:audio\/|#)/i.test(u) ? u : '';
  }
  function getArt(key) {
    const bag = global.WEDDING_ART || {};
    return (key && bag[key]) ? bag[key] : '';
  }
  function buildMapEmbedUrl(mapUrl, fallbackAddress) {
    const raw = String(mapUrl || '').trim();
    if (/google\.[^/]+\/maps\/embed/i.test(raw)) return raw;
    const iframeMatch = raw.match(/src=["']([^"']+)["']/i);
    if (iframeMatch && /google\.[^/]+\/maps\/embed/i.test(iframeMatch[1])) return iframeMatch[1];
    let q = String(fallbackAddress || '').trim();
    if (!q && raw) {
      try { const p = new URL(raw); q = p.searchParams.get('q') || p.searchParams.get('query') || raw; } catch (e) { q = raw; }
    }
    return 'https://maps.google.com/maps?q=' + encodeURIComponent(q || 'Udaipur, India') + '&t=&z=14&ie=UTF8&iwloc=&output=embed';
  }
  function formatDateDisplay(isoDate, isHi) {
    if (!isoDate) return '22 November 2027';
    const parts = isoDate.split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return isoDate;
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    const mEn = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const mHi = ['जनवरी','फ़रवरी','मार्च','अप्रैल','मई','जून','जुलाई','अगस्त','सितंबर','अक्टूबर','नवंबर','दिसंबर'];
    return `${d.getDate()} ${(isHi ? mHi : mEn)[d.getMonth()]} ${d.getFullYear()}`;
  }
  function buildCalendarHtml(isoDate, isHi) {
    const parts = String(isoDate || '2027-11-22').split('-').map(Number);
    const y = parts[0] || 2027, m = (parts[1] || 11) - 1, targetDay = parts[2] || 22;
    const first = new Date(y, m, 1).getDay(), total = new Date(y, m + 1, 0).getDate();
    const mNames = isHi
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
    return `<div class="cal-head">${mNames[m]} ${y}</div><div class="cal-grid">${cells}</div>`;
  }

  function mandalaSvg(opacity) {
    return `<svg class="motif-mandala" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="0.85" style="opacity:${opacity || 0.14}" aria-hidden="true">
      <circle cx="100" cy="100" r="92"/><circle cx="100" cy="100" r="76" stroke-dasharray="3 4"/><circle cx="100" cy="100" r="54"/><circle cx="100" cy="100" r="24"/>
      ${Array.from({ length: 12 }, (_, i) => `<g transform="rotate(${i * 30} 100 100)"><path d="M100 12 Q114 38 100 54 Q86 38 100 12Z"/><path d="M100 54 Q108 68 100 78 Q92 68 100 54Z"/><circle cx="100" cy="22" r="2" fill="currentColor"/></g>`).join('')}
    </svg>`;
  }
  function cornerFiligreeSvg() {
    return `<svg class="filigree-corner" viewBox="0 0 70 70" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
      <path d="M4 66 V22 C4 12 12 4 22 4 H66"/><path d="M10 60 V26 C10 17 17 10 26 10 H60" stroke-opacity=".55"/>
      <path d="M16 16 Q26 14 30 24 Q20 28 16 16Z" fill="currentColor" fill-opacity=".28"/>
      <circle cx="24" cy="24" r="2.2" fill="currentColor"/>
    </svg>`;
  }
  function lotusSvg() {
    return `<svg class="motif-lotus" viewBox="0 0 80 44" fill="currentColor" aria-hidden="true">
      <path d="M40 6 C46 18 46 28 40 36 C34 28 34 18 40 6Z" opacity="0.95"/>
      <path d="M40 36 C26 30 18 22 18 12 C28 16 36 24 40 36Z" opacity="0.72"/>
      <path d="M40 36 C54 30 62 22 62 12 C52 16 44 24 40 36Z" opacity="0.72"/>
      <path d="M40 37 C22 36 10 30 4 22 C16 22 28 28 40 37Z" opacity="0.45"/>
      <path d="M40 37 C58 36 70 30 76 22 C64 22 52 28 40 37Z" opacity="0.45"/>
      <ellipse cx="40" cy="39" rx="18" ry="2" opacity="0.3"/>
    </svg>`;
  }
  function kalashSvg() {
    return `<svg class="motif-kalash" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="32" cy="18" r="6" fill="currentColor" fill-opacity=".22"/>
      <path d="M22 24 C17 18 14 14 14 12 C20 14 25 18 28 24"/><path d="M42 24 C47 18 50 14 50 12 C44 14 39 18 36 24"/>
      <path d="M24 25 H40 C42 29 48 33 48 42 C48 51 40 56 32 56 C24 56 16 51 16 42 C16 33 22 29 24 25Z" fill="currentColor" fill-opacity=".14"/>
      <path d="M21 25 H43"/><path d="M19 39 H45" stroke-dasharray="3 3"/><circle cx="32" cy="46" r="2" fill="currentColor"/>
    </svg>`;
  }
  function dividerSvg() {
    return `<div class="motif-divider" aria-hidden="true"><span></span>${lotusSvg()}<span></span></div>`;
  }

  const TEMPLATE_PALETTES = {
    pearl_blush: [['#fdf2f6', 'Blush'], ['#631d3f', 'Plum'], ['#c98a6f', 'Rose Gold'], ['#e9d5dc', 'Pearl'], ['#3a1829', 'Wine']],
    sage_garden: [['#f8f3e9', 'Ivory'], ['#46634b', 'Sage'], ['#b89452', 'Champagne'], ['#cad4c7', 'Eucalyptus'], ['#283329', 'Forest']],
    temple_royal: [['#fcf4e8', 'Cream'], ['#64111b', 'Maroon'], ['#c99335', 'Temple Gold'], ['#e07a16', 'Marigold'], ['#a12832', 'Sindoor']],
    hindi_patrika: [['#faf3e6', 'Parchment'], ['#7b1e24', 'Kumkum'], ['#c9883b', 'Antique Gold'], ['#e8962e', 'Saffron'], ['#d96b88', 'Lotus']],
    heritage_palace: [['#f8f0e3', 'Ivory'], ['#7f1422', 'Crimson'], ['#c99742', 'Royal Gold'], ['#a67b5b', 'Sandstone'], ['#4a1219', 'Velvet']],
    udaipur_lake: [['#f6efe4', 'Ivory'], ['#d4a64e', 'Gold'], ['#a9b5be', 'Silver'], ['#c94370', 'Rose'], ['#2b6a58', 'Emerald']],
    midnight_navy: [['#0e1d3d', 'Midnight'], ['#1c3566', 'Royal Navy'], ['#d4b679', 'Champagne'], ['#f4efe6', 'Ivory'], ['#8fa3c4', 'Mist']]
  };

  /* ───────── 7 UNIQUE OPENING GATES ───────── */
  function buildGateMarkup(cfg, tpl, weddingDateLabel) {
    const initials = esc(cfg.coupleInitials || `${(cfg.brideName || 'T')[0]} & ${(cfg.groomName || 'V')[0]}`);
    const coupleLine = `${esc(cfg.brideName)} <span class="amp">&amp;</span> ${esc(cfg.groomName)}`;
    const btnText = esc(cfg.gateButton || tpl.gateLabel);
    const inv = esc(cfg.invocation || '');
    const gateTitle = esc(cfg.gateTitle || 'Save the Date');
    const skipText = cfg.language === 'hi' ? 'सीधे देखें' : 'Skip opening';

    if (tpl.gateType === 'lotus_gate') {
      return `<div class="inv-gate gate-lotus" id="invGate" role="dialog" aria-label="Open Palace Doors">
        <div class="door-panel ldoor-l"><div class="ldoor-arch">${mandalaSvg(0.28)}</div></div>
        <div class="door-panel ldoor-r"><div class="ldoor-arch">${mandalaSvg(0.28)}</div></div>
        <div class="gate-center">
          <div class="gate-inv">${inv}</div>
          <div class="gate-names">${coupleLine}</div>
          <div class="lotus-clasp-bar">
            <button type="button" class="lotus-clasp-btn" id="openGateBtn" aria-label="${btnText}">${lotusSvg()}</button>
          </div>
          <div class="gate-sub">${btnText}</div>
          <button type="button" class="gate-skip" id="skipGateBtn">${skipText}</button>
        </div>
      </div>`;
    }

    if (tpl.gateType === 'navy_env') {
      return `<div class="inv-gate gate-navy-env" id="invGate" role="dialog" aria-label="Open Wedding Envelope">
        <div class="nenv-shell">
          ${cornerFiligreeSvg().replace('class="filigree-corner"', 'class="filigree-corner fc-tl"')}
          ${cornerFiligreeSvg().replace('class="filigree-corner"', 'class="filigree-corner fc-tr"')}
          <div class="nenv-flap"></div>
          <div class="env-card">
            <div class="gate-inv">${inv}</div>
            <div class="gate-sub">${gateTitle}</div>
            <div class="gate-names">${coupleLine}</div>
            <button type="button" class="navy-seal-btn" id="openGateBtn" aria-label="${btnText}"><span class="wax-inner">${initials}</span></button>
            <div class="wax-hint">${btnText}</div>
            <button type="button" class="gate-skip" id="skipGateBtn">${skipText}</button>
          </div>
        </div>
      </div>`;
    }

    if (tpl.gateType === 'doors') {
      // Reel #3 (@inviteeq): When / Where summary strip above carved peacock temple doors!
      return `<div class="inv-gate gate-doors" id="invGate" role="dialog" aria-label="Open Temple Doors">
        <div class="door-top-strip">
          <span><strong>WHEN</strong> ${esc(weddingDateLabel)}</span>
          <span><strong>WHERE</strong> ${esc(cfg.city)}</span>
        </div>
        <div class="door-panel door-left"><div class="door-carving"><div class="door-orn">${mandalaSvg(0.42)}</div></div><div class="door-handle"></div></div>
        <div class="door-panel door-right"><div class="door-carving"><div class="door-orn">${mandalaSvg(0.42)}</div></div><div class="door-handle"></div></div>
        <div class="gate-center">
          <div class="gate-inv">${inv}</div>
          <div class="gate-names">${coupleLine}</div>
          <div class="gate-sub">${gateTitle}</div>
          <button type="button" class="gate-btn" id="openGateBtn">${btnText}</button>
          <button type="button" class="gate-skip" id="skipGateBtn">${skipText}</button>
        </div>
      </div>`;
    }

    if (tpl.gateType === 'curtain' || tpl.gateType === 'drape' || tpl.gateType === 'mandap') {
      const cls = tpl.gateType === 'curtain' ? 'gate-curtain' : tpl.gateType === 'drape' ? 'gate-drape' : 'gate-mandap';
      return `<div class="inv-gate ${cls}" id="invGate" role="dialog" aria-label="Open Wedding Invitation">
        <div class="curtain-half curtain-l"></div>
        <div class="curtain-half curtain-r"></div>
        ${tpl.gateType === 'curtain' ? '<div class="pearl-strand"></div><div class="satin-bow" aria-hidden="true"></div>' : ''}
        ${tpl.gateType === 'mandap' ? '<div class="chandelier-glow"></div>' : ''}
        <div class="gate-center">
          ${lotusSvg()}
          <div class="gate-inv">${inv}</div>
          <div class="wax-badge"><span>${initials}</span></div>
          <div class="gate-names">${coupleLine}</div>
          <div class="gate-sub">${gateTitle}</div>
          <button type="button" class="gate-btn" id="openGateBtn">${btnText}</button>
          <button type="button" class="gate-skip" id="skipGateBtn">${skipText}</button>
        </div>
      </div>`;
    }

    return `<div class="inv-gate gate-wax" id="invGate" role="dialog" aria-label="Unseal Wedding Invitation">
      <div class="env-shell">
        <div class="env-bg-mandala">${mandalaSvg(0.2)}</div>
        <div class="env-flap"></div>
        <div class="env-card">
          <div class="gate-inv">${inv}</div>
          <div class="gate-sub">${gateTitle}</div>
          <div class="gate-names">${coupleLine}</div>
          <button type="button" class="wax-seal-btn" id="openGateBtn" aria-label="Break wax seal"><span class="wax-inner">${initials}</span></button>
          <div class="wax-hint">${btnText}</div>
          <button type="button" class="gate-skip" id="skipGateBtn">${skipText}</button>
        </div>
      </div>
    </div>`;
  }

  function buildCoupleDefaultPhoto(name, colors, idx, isDarkTpl) {
    const initial = esc((name || 'T').trim().charAt(0).toUpperCase());
    const bg1 = isDarkTpl ? (idx === 0 ? '#142850' : '#0e1d3d') : (idx === 0 ? colors.primary : colors.accent);
    const bg2 = isDarkTpl ? (idx === 0 ? '#0b162f' : '#1b3466') : (idx === 0 ? colors.accent : colors.primary);
    const strokeCol = isDarkTpl ? 'rgba(212,182,121,0.52)' : 'rgba(255,255,255,0.32)';
    const textCol = isDarkTpl ? '#f3dfb2' : 'rgba(255,255,255,0.94)';
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 440">
        <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient></defs>
        <rect width="360" height="440" fill="url(#g)"/>
        <circle cx="180" cy="185" r="95" fill="none" stroke="${strokeCol}" stroke-width="2" stroke-dasharray="4 6"/>
        <text x="180" y="212" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="112" fill="${textCol}">${initial}</text>
        <text x="180" y="340" text-anchor="middle" font-family="Georgia,serif" font-size="22" letter-spacing="2" fill="${textCol}">${esc(name)}</text>
      </svg>`
    )}`;
  }

  function getGalleryItems(cfg, colors, tpl) {
    const pics = Array.isArray(cfg.gallery) ? cfg.gallery.filter(p => safeUrl(p.src || p)) : [];
    if (pics.length) return pics.map((p, i) => ({ src: safeUrl(p.src || p), cap: p.caption || `Moment ${i + 1}`, isArt: false }));
    const artCouple = cfg.showArt ? getArt(tpl.coupleArt) : '';
    const artHands = cfg.showArt ? getArt('hands_mehndi') : '';
    const artGanesha = cfg.showArt ? getArt('ganesha_gold') : '';
    const artSwing = cfg.showArt ? getArt('couple_udaipur_swing') : '';
    const isDarkTpl = !!tpl.isDark;
    const isHi = cfg.language === 'hi';
    return [
      { src: artHands || buildCoupleDefaultPhoto(cfg.brideName, colors, 0, isDarkTpl), cap: isHi ? 'प्यार भरा बंधन' : 'Hands Held in Promise', isArt: !!artHands },
      { src: (tpl.id === 'udaipur_lake' ? artSwing : artCouple) || buildCoupleDefaultPhoto(cfg.coupleInitials || 'T&V', { primary: colors.accent, accent: colors.primary }, 1, isDarkTpl), cap: isHi ? 'साथ चलने का वादा' : 'Walking Into Forever', isArt: !!(tpl.id === 'udaipur_lake' ? artSwing : artCouple) },
      { src: artGanesha || buildCoupleDefaultPhoto(cfg.groomName, colors, 1, isDarkTpl), cap: isHi ? 'शुभ आशीर्वाद' : 'With Divine Blessings', isArt: !!artGanesha }
    ];
  }

  /* ───────── MAIN COMPILER: 7 UNIQUE LAYOUTS ───────── */
  function compileWeddingSiteHtml(rawConfig) {
    const tpl = TEMPLATES[rawConfig.templateId] || TEMPLATES.udaipur_lake;
    const cfg = Object.assign(getDefaultConfig(rawConfig.language || 'en'), rawConfig);
    const colors = Object.assign({}, tpl.defaultColors, cfg.colors || {});
    const isHi = cfg.language === 'hi';
    const isDarkTpl = !!tpl.isDark;
    const weddingDateLabel = formatDateDisplay(cfg.weddingDate, isHi);
    const mapEmbedSrc = buildMapEmbedUrl(cfg.mapUrl, cfg.mainVenue || cfg.city);
    const mapExternalUrl = safeUrl(cfg.mapUrl) || ('https://maps.google.com/?q=' + encodeURIComponent(cfg.mainVenue || cfg.city || 'India'));

    const frameArtUrl = cfg.showArt ? getArt(tpl.frameArt) : '';
    const coupleArtUrl = cfg.showArt ? getArt(tpl.coupleArt) : '';
    const ganeshaUrl = cfg.showArt ? getArt('ganesha_gold') : '';
    const handsUrl = cfg.showArt ? getArt('hands_mehndi') : '';
    const baraatUrl = cfg.showArt ? getArt('baraat_procession') : '';
    const udaipurBgUrl = cfg.showArt ? getArt('udaipur_lake_backdrop') : '';
    const palacePondUrl = cfg.showArt ? getArt('palace_pond_hero') : '';
    const gardenFountainUrl = cfg.showArt ? getArt('garden_fountain_estate') : '';

    const brideImg = safeUrl(cfg.bridePhoto) || buildCoupleDefaultPhoto(cfg.brideName, colors, 0, isDarkTpl);
    const groomImg = safeUrl(cfg.groomPhoto) || buildCoupleDefaultPhoto(cfg.groomName, colors, 1, isDarkTpl);
    const heroPhoto = safeUrl(cfg.heroPhoto);
    const events = Array.isArray(cfg.events) && cfg.events.length ? cfg.events : getDefaultConfig(cfg.language).events;
    const galItems = getGalleryItems(cfg, colors, tpl);

    /* ─── 1. PER-TEMPLATE HERO COMPOSITIONS (NO CLONE BOXES!) ─── */
    function renderHero() {
      // Reel A: Full-bleed Lake Pichola twilight watercolor + swing couple floating over horizon!
      if (tpl.id === 'udaipur_lake') {
        return `<section class="hero hero-udaipur" ${udaipurBgUrl ? `style="background-image:url('${udaipurBgUrl}')"` : ''}>
          <div class="hero-udaipur-inner reveal in-view">
            ${ganeshaUrl ? `<img class="ganesha-art" src="${ganeshaUrl}" alt="">` : lotusSvg()}
            ${cfg.invocation ? `<div class="hero-inv">${esc(cfg.invocation)}</div>` : ''}
            <div class="hero-eyebrow">${esc(cfg.eyebrow)}</div>
            <h1 class="hero-names">${esc(cfg.brideName)} <span class="amp">&amp;</span> ${esc(cfg.groomName)}</h1>
            <div class="hero-date">${esc(weddingDateLabel)} &middot; ${esc(cfg.city)}</div>
            ${coupleArtUrl ? `<img class="udaipur-swing-art" src="${coupleArtUrl}" alt="">` : ''}
            <p class="hero-tagline">${esc(cfg.tagline)}</p>
          </div>
          <div class="hero-scroll">${svgIcon('arrowDown', 13)} ${isHi ? 'नीचे स्क्रॉल करें' : 'Scroll to explore'}</div>
        </section>`;
      }

      // Reel #5 (@pehlakhat): Full-bleed architectural temple/pond/elephant hero!
      if (tpl.id === 'heritage_palace') {
        return `<section class="hero hero-palace-bleed" ${palacePondUrl ? `style="background-image:url('${palacePondUrl}')"` : ''}>
          <div class="hero-palace-scrim">
            <div class="hero-palace-copy reveal in-view">
              <div class="hero-eyebrow">${esc(cfg.eyebrow)}</div>
              <h1 class="hero-names">${esc(cfg.brideName)} <span class="amp">&amp;</span> ${esc(cfg.groomName)}</h1>
              <div class="hero-date">${esc(weddingDateLabel)}</div>
              <div class="hero-city">${esc(cfg.city)}</div>
              <p class="hero-tagline">${esc(cfg.tagline)}</p>
              ${!palacePondUrl && coupleArtUrl ? `<img class="couple-spot-art" src="${coupleArtUrl}" alt="">` : ''}
            </div>
          </div>
          <div class="hero-scroll">${svgIcon('arrowDown', 13)} ${isHi ? 'नीचे स्क्रॉल करें' : 'Scroll to celebrate'}</div>
        </section>`;
      }

      // Reel #2 (@zareqia): Open-canvas botanical garden estate hero (NO rounded box!)
      if (tpl.id === 'sage_garden') {
        return `<section class="hero hero-garden-open">
          <div class="garden-drape-top" aria-hidden="true"></div>
          <div class="hero-content reveal in-view">
            <div class="hero-eyebrow">${isHi ? 'हम विवाह करने जा रहे हैं' : "We're getting married"}</div>
            <h1 class="hero-names">${esc(cfg.brideName)} <span class="amp">&amp;</span> ${esc(cfg.groomName)}</h1>
            <div class="hero-date">${esc(weddingDateLabel)}</div>
            <div class="hero-city">${esc(cfg.city)}</div>
            <p class="hero-tagline">${esc(cfg.tagline)}</p>
            ${gardenFountainUrl ? `<img class="garden-fountain-art" src="${gardenFountainUrl}" alt="">` : (coupleArtUrl ? `<img class="couple-spot-art" src="${coupleArtUrl}" alt="">` : '')}
          </div>
          <div class="hero-scroll">${svgIcon('arrowDown', 13)} ${isHi ? 'नीचे स्क्रॉल करें' : 'Scroll'}</div>
        </section>`;
      }

      // Reel B (@zareqia): Refined midnight navy filigree serif hero + ivory cameo engraving!
      if (tpl.id === 'midnight_navy') {
        return `<section class="hero hero-navy">
          <div class="hero-navy-card reveal in-view">
            ${cornerFiligreeSvg().replace('class="filigree-corner"', 'class="filigree-corner fc-tl"')}
            ${cornerFiligreeSvg().replace('class="filigree-corner"', 'class="filigree-corner fc-tr"')}
            ${cornerFiligreeSvg().replace('class="filigree-corner"', 'class="filigree-corner fc-bl"')}
            ${cornerFiligreeSvg().replace('class="filigree-corner"', 'class="filigree-corner fc-br"')}
            ${ganeshaUrl ? `<img class="ganesha-art" src="${ganeshaUrl}" alt="">` : lotusSvg()}
            <div class="hero-eyebrow">${isHi ? 'हम विवाह करने जा रहे हैं' : "We're getting married"}</div>
            <h1 class="hero-names">${esc(cfg.brideName)} <span class="amp">&amp;</span> ${esc(cfg.groomName)}</h1>
            <div class="hero-date">${esc(weddingDateLabel)}</div>
            <div class="hero-city">${esc(cfg.city)}</div>
            ${coupleArtUrl ? `<div class="couple-spot-cameo"><img class="couple-spot-art" src="${coupleArtUrl}" alt=""></div>` : ''}
            <p class="hero-tagline">${esc(cfg.tagline)}</p>
          </div>
          <div class="hero-scroll">${svgIcon('arrowDown', 13)} ${isHi ? 'नीचे स्क्रॉल करें' : 'SCROLL'}</div>
        </section>`;
      }

      // Reel #4 (@digiscaleup): Traditional parchment mandala patrika hero w/ Sanskrit shloka banner!
      if (tpl.id === 'hindi_patrika') {
        return `<section class="hero hero-patrika">
          <div class="patrika-shloka-bar">${esc(cfg.invocation)} &mdash; ${esc(cfg.subInvocation)}</div>
          <div class="hero-stationery hero-patrika-sheet reveal in-view">
            ${frameArtUrl ? `<img class="hero-frame-art" src="${frameArtUrl}" alt="">` : ''}
            <div class="hero-content">
              ${ganeshaUrl ? `<img class="ganesha-art" src="${ganeshaUrl}" alt="">` : lotusSvg()}
              <div class="hero-eyebrow">${esc(cfg.eyebrow)}</div>
              <h1 class="hero-names">${esc(cfg.brideName)} <span class="amp">&amp;</span> ${esc(cfg.groomName)}</h1>
              <div class="patrika-lineage">${esc(cfg.brideFull)} &bull; ${esc(cfg.groomFull)}</div>
              <div class="hero-date">${esc(weddingDateLabel)}</div>
              <div class="hero-city">${esc(cfg.city)}</div>
              ${coupleArtUrl ? `<img class="couple-spot-art" src="${coupleArtUrl}" alt="">` : ''}
            </div>
          </div>
          <div class="hero-scroll">${svgIcon('arrowDown', 13)} ${isHi ? 'नीचे स्क्रॉल करें' : 'Scroll to explore'}</div>
        </section>`;
      }

      // Reel #1 (`pearl_blush`) & Reel #3 (`temple_royal`): Distinct framed stationery vs golden temple mandap!
      return `<section class="hero hero-${tpl.id}">
        <div class="hero-stationery reveal in-view">
          ${frameArtUrl ? `<img class="hero-frame-art" src="${frameArtUrl}" alt="">` : ''}
          <div class="hero-content">
            ${ganeshaUrl ? `<img class="ganesha-art" src="${ganeshaUrl}" alt="">` : lotusSvg()}
            ${cfg.invocation ? `<div class="hero-inv">${esc(cfg.invocation)}</div>` : ''}
            <div class="hero-eyebrow">${esc(cfg.eyebrow)}</div>
            <h1 class="hero-names">${esc(cfg.brideName)} <span class="amp">&amp;</span> ${esc(cfg.groomName)}</h1>
            <div class="hero-date">${esc(weddingDateLabel)}</div>
            <div class="hero-city">${esc(cfg.city)}</div>
            <p class="hero-tagline">${esc(cfg.tagline)}</p>
            ${coupleArtUrl ? `<img class="couple-spot-art" src="${coupleArtUrl}" alt="">` : ''}
          </div>
        </div>
        <div class="hero-scroll">${svgIcon('arrowDown', 13)} ${isHi ? 'नीचे स्क्रॉल करें' : 'Scroll to explore'}</div>
      </section>`;
    }

    /* ─── 2. INDIVIDUAL SECTION RENDERERS (DISTINCT PER TEMPLATE!) ─── */
    function renderInvite() {
      // Reel A: Interactive Golden-Bar + Lotus pull-open invitation card!
      if (tpl.id === 'udaipur_lake') {
        return `<section class="sec reveal" id="sec-invite">
          <div class="sec-kicker">${esc(cfg.subInvocation)}</div>
          <h2 class="sec-title">${isHi ? 'सादर निमंत्रण' : 'Our Invitation'}</h2>
          <div class="lotus-pull-card" id="lotusPullCard">
            <button type="button" class="lotus-pull-bar" id="lotusPullBtn" aria-expanded="false">
              <span class="pull-line"></span>
              <span class="pull-lotus">${lotusSvg()}</span>
              <span class="pull-line"></span>
            </button>
            <div class="pull-hint">${isHi ? 'पत्र खोलने के लिए कमल पर टैप करें' : 'Tap the lotus to unfold our letter'}</div>
            <div class="pull-letter" id="pullLetter">
              <p class="invite-msg">${esc(cfg.welcomeMsg)}</p>
              <div class="letter-parents">
                <div><strong>${esc(cfg.brideName)}</strong><span>${esc(cfg.brideParents)}</span></div>
                <div><strong>${esc(cfg.groomName)}</strong><span>${esc(cfg.groomParents)}</span></div>
              </div>
            </div>
          </div>
        </section>`;
      }
      const showHands = handsUrl && tpl.id !== 'midnight_navy' && tpl.id !== 'heritage_palace';
      return `<section class="sec reveal" id="sec-invite">
        ${showHands ? `<img class="hands-divider" src="${handsUrl}" alt="">` : dividerSvg()}
        <div class="sec-kicker">${esc(cfg.subInvocation)}</div>
        <h2 class="sec-title">${isHi ? 'सादर निमंत्रण' : 'Our Invitation'}</h2>
        <div class="stitched-card invite-box-${tpl.id}">
          <p class="invite-msg">${esc(cfg.welcomeMsg)}</p>
          <div class="letter-parents">
            <div><strong>${esc(cfg.brideName)}</strong><span>${esc(cfg.brideParents)}</span></div>
            <div><strong>${esc(cfg.groomName)}</strong><span>${esc(cfg.groomParents)}</span></div>
          </div>
        </div>
      </section>`;
    }

    function renderScratch() {
      const useHeartSingle = tpl.id === 'sage_garden' || tpl.id === 'midnight_navy' || cfg.scratchStyle !== 'three_hearts';
      const inner = (tpl.id === 'hindi_patrika' || cfg.scratchStyle === 'three_hearts')
        ? `<div class="scratch-trio" id="scratchTrio">
            ${weddingDateLabel.split(' ').slice(0, 3).map((part, idx) => `
              <div class="scratch-heart-box">
                <div class="scratch-secret"><strong>${esc(part)}</strong></div>
                <canvas class="scratch-cv" width="160" height="150" data-label="${idx}"></canvas>
              </div>`).join('')}
          </div>`
        : useHeartSingle && (tpl.id === 'sage_garden' || tpl.id === 'midnight_navy')
        ? `<div class="scratch-big-heart">
            <div class="scratch-secret">
              <div class="sec-kicker" style="margin:0">${isHi ? 'शुभ विवाह' : 'With Love'}</div>
              <strong style="font-size:clamp(20px,4.5vw,28px)">${esc(weddingDateLabel)}</strong>
              <span style="font-size:12px;opacity:.8">${esc(cfg.city)}</span>
            </div>
            <canvas class="scratch-cv" id="scratchMain" width="320" height="296"></canvas>
          </div>`
        : `<div class="scratch-single">
            <div class="scratch-secret">
              <div class="sec-kicker" style="margin:0">${isHi ? 'शुभ विवाह तिथि' : 'We Are Getting Married'}</div>
              <strong style="font-size:clamp(22px,4.5vw,32px)">${esc(weddingDateLabel)}</strong>
              <span style="font-size:13px;opacity:.8">${esc(cfg.city)}</span>
            </div>
            <canvas class="scratch-cv" id="scratchMain" width="320" height="220"></canvas>
          </div>`;

      return `<section class="sec reveal" id="sec-scratch">
        <div class="sec-kicker">${isHi ? 'सरप्राइज़ रिवील' : 'Interactive Reveal'}</div>
        <h2 class="sec-title">${isHi ? 'सेव द डेट' : 'Scratch to Reveal'}</h2>
        <p class="sec-lead">${esc(cfg.scratchHint || (isHi ? 'शुभ तिथि देखने के लिए ऊपर खुरचें' : 'Scratch the foil below with finger or mouse'))}</p>
        ${inner}
        <div class="scratch-actions">
          <button type="button" class="pill-btn" id="btnRevealScratch">${svgIcon('sparkles', 15)} ${isHi ? 'पूरा दिखाएं' : 'Reveal Date'}</button>
          <button type="button" class="pill-btn ghost" id="btnAddCal">${svgIcon('calendar', 15)} ${isHi ? 'कैलेंडर में जोड़ें' : 'Save the Date'}</button>
        </div>
      </section>`;
    }

    function renderCalendar() {
      const archCls = tpl.id === 'udaipur_lake' ? 'cal-arch-top' : '';
      return `<section class="sec reveal" id="sec-cal">
        <div class="sec-kicker">${isHi ? 'शुभ दिन' : 'Mark Your Calendar'}</div>
        <h2 class="sec-title">${isHi ? 'शुभ तिथि' : 'Save the Date'}</h2>
        <div class="stitched-card cal-card ${archCls}">
          <div class="wax-mini">${esc(cfg.coupleInitials || 'TV')}</div>
          ${buildCalendarHtml(cfg.weddingDate, isHi)}
          <div style="margin-top:16px">
            <button type="button" class="pill-btn" id="btnCalTop">${svgIcon('calendar', 15)} ${isHi ? 'कैलेंडर में सेव करें' : 'Add to Calendar'}</button>
          </div>
        </div>
      </section>`;
    }

    function renderCountdown() {
      return `<section class="sec reveal" id="sec-countdown">
        <div class="sec-kicker">${isHi ? 'एक खूबसूरत सफर की शुरुआत' : 'Almost Time to Celebrate'}</div>
        <h2 class="sec-title">${isHi ? 'काउंटडाउन शुरू' : 'Counting Down to Forever'}</h2>
        <div class="cd-grid cd-${tpl.id}" id="cdGrid">
          <div class="cd-box"><span id="cdDays">00</span><label>${isHi ? 'दिन' : 'Days'}</label></div>
          <div class="cd-box"><span id="cdHours">00</span><label>${isHi ? 'घंटे' : 'Hours'}</label></div>
          <div class="cd-box"><span id="cdMins">00</span><label>${isHi ? 'मिनट' : 'Minutes'}</label></div>
          <div class="cd-box"><span id="cdSecs">00</span><label>${isHi ? 'सेकंड' : 'Seconds'}</label></div>
        </div>
      </section>`;
    }

    function renderEvents() {
      const actionsFor = (ev, i) => `<div class="ev-actions">
        ${safeUrl(ev.mapUrl) ? `<a class="ev-map-btn" href="${safeUrl(ev.mapUrl)}" target="_blank" rel="noopener">${isHi ? 'दिशा देखें' : 'View Location'} ${svgIcon('arrowRight', 13)}</a>` : ''}
        <button type="button" class="ev-ics-btn" data-ev-ics="${i}">${svgIcon('calendar', 12)} ${isHi ? 'कैलेंडर' : 'Add .ics'}</button>
      </div>`;

      // Reel A: Peacock-teal water band + 4 tap-to-lift colored dome pavilions!
      if (tpl.id === 'udaipur_lake') {
        const pavColors = ['#186048', '#5b2875', '#c88c1e', '#8c1d2b'];
        return `<section class="events-band reveal" id="sec-events">
          ${baraatUrl ? `<img class="baraat-divider" src="${baraatUrl}" alt="Wedding Baraat Procession">` : ''}
          <div class="sec-kicker">${isHi ? 'विवाह के शुभ आयोजन' : 'The Celebrations'}</div>
          <h2 class="sec-title">${isHi ? 'कार्यक्रम विवरण' : 'Program Timeline'}</h2>
          <div class="pav-grid">${events.map((ev, i) => `
            <article class="pav-card reveal" style="--pav:${pavColors[i % pavColors.length]}">
              <div class="pav-dome"></div>
              <div class="pav-inner">
                <div class="pav-curtain" role="button" tabindex="0" aria-label="Tap to reveal ${esc(ev.title)}">
                  <span class="pav-curtain-lbl">${esc(ev.title)}</span>
                  <small>${isHi ? 'देखने के लिए टैप करें' : 'Tap to lift curtain'}</small>
                </div>
                <div class="pav-content">
                  <div class="ev-meta">${esc(ev.date)} &middot; ${esc(ev.time)}</div>
                  <h3 class="ev-title">${esc(ev.title)}</h3>
                  <div class="ev-venue">${esc(ev.venue)}${ev.address ? ` — <span>${esc(ev.address)}</span>` : ''}</div>
                  ${ev.attire ? `<div class="ev-attire"><strong>${isHi ? 'परिधान:' : 'Attire:'}</strong> ${esc(ev.attire)}</div>` : ''}
                  ${actionsFor(ev, i)}
                </div>
              </div>
            </article>`).join('')}
          </div>
        </section>`;
      }

      // Reel #2 (`sage_garden`): Numbered minimalist vertical nodes (01, 02, 03, 04) on thin sage stem!
      if (tpl.id === 'sage_garden') {
        return `<section class="sec reveal" id="sec-events">
          <div class="sec-kicker">${isHi ? 'कार्यक्रम' : 'Order of Events'}</div>
          <h2 class="sec-title">${isHi ? 'कार्यक्रम विवरण' : 'Program Timeline'}</h2>
          <div class="num-timeline">${events.map((ev, i) => `
            <article class="num-ev reveal" style="transition-delay:${i * 70}ms">
              <div class="num-node">${String(i + 1).padStart(2, '0')}</div>
              <div class="num-body">
                <div class="ev-meta">${esc(ev.date)} &middot; ${esc(ev.time)}</div>
                <h3 class="ev-title">${esc(ev.title)}</h3>
                <div class="ev-venue">${esc(ev.venue)}${ev.address ? ` — <span>${esc(ev.address)}</span>` : ''}</div>
                ${ev.attire ? `<div class="ev-attire">${esc(ev.attire)}</div>` : ''}
                ${actionsFor(ev, i)}
              </div>
            </article>`).join('')}
          </div>
        </section>`;
      }

      // Reel #3 (`temple_royal`): Centered stacked ornate gold-arched maroon temple dome cards!
      if (tpl.id === 'temple_royal') {
        return `<section class="sec reveal" id="sec-events">
          ${baraatUrl ? `<img class="baraat-divider" src="${baraatUrl}" alt="Wedding Baraat Procession">` : ''}
          <div class="sec-kicker">${isHi ? 'शुभ दिन' : 'The Auspicious Day'}</div>
          <h2 class="sec-title">${isHi ? 'विवाह उत्सव' : 'Wedding Celebrations'}</h2>
          <div class="dome-stack">${events.map((ev, i) => `
            <article class="dome-card reveal" style="transition-delay:${i * 80}ms">
              <div class="dome-finial">${svgIcon(ev.icon || 'sparkles', 16)}</div>
              <div class="ev-meta">${esc(ev.date)} &middot; ${esc(ev.time)}</div>
              <h3 class="ev-title">${esc(ev.title)}</h3>
              <div class="ev-venue">${esc(ev.venue)}${ev.address ? ` — <span>${esc(ev.address)}</span>` : ''}</div>
              ${ev.attire ? `<div class="ev-attire"><strong>${isHi ? 'परिधान:' : 'Attire:'}</strong> ${esc(ev.attire)}</div>` : ''}
              ${actionsFor(ev, i)}
            </article>`).join('')}
          </div>
        </section>`;
      }

      // Reel B (`midnight_navy`): Ultra-clean gold-hairline Pre-Wedding Event list (NO heavy boxes, NO baraat clutter!)
      if (tpl.id === 'midnight_navy') {
        return `<section class="sec reveal" id="sec-events">
          <div class="sec-kicker">${isHi ? 'कार्यक्रम' : 'Celebration Schedule'}</div>
          <h2 class="sec-title">${isHi ? 'पूर्व-विवाह एवं मुख्य समारोह' : 'Pre-Wedding Events'}</h2>
          <div class="hairline-events">${events.map((ev, i) => `
            <article class="hl-ev reveal">
              <div class="hl-date">${esc(ev.date)}<small>${esc(ev.time)}</small></div>
              <div class="hl-main">
                <h3 class="ev-title">${esc(ev.title)}</h3>
                <div class="ev-venue">${esc(ev.venue)}${ev.address ? ` &middot; <span>${esc(ev.address)}</span>` : ''}</div>
                ${ev.attire ? `<div class="ev-attire">${esc(ev.attire)}</div>` : ''}
                ${actionsFor(ev, i)}
              </div>
            </article>`).join('')}
          </div>
        </section>`;
      }

      // Reel #5 (`heritage_palace`): Wide Sandstone 2x2 Celebration Grid!
      if (tpl.id === 'heritage_palace') {
        return `<section class="sec sandstone-band reveal" id="sec-events">
          ${baraatUrl ? `<img class="baraat-divider" src="${baraatUrl}" alt="Wedding Baraat Procession">` : ''}
          <div class="sec-kicker">${isHi ? 'महोत्सव' : 'Wedding Celebration Timeline'}</div>
          <h2 class="sec-title">${isHi ? 'कार्यक्रम विवरण' : 'The Celebrations'}</h2>
          <div class="sand-grid">${events.map((ev, i) => `
            <article class="sand-card reveal" style="transition-delay:${i * 70}ms">
              <div class="sand-ic">${svgIcon(ev.icon || 'sparkles', 20)}</div>
              <div class="ev-meta">${esc(ev.date)} &middot; ${esc(ev.time)}</div>
              <h3 class="ev-title">${esc(ev.title)}</h3>
              <div class="ev-venue">${esc(ev.venue)}</div>
              ${ev.address ? `<div class="ev-attire">${esc(ev.address)}</div>` : ''}
              ${ev.attire ? `<div class="ev-attire"><strong>${isHi ? 'परिधान:' : 'Attire:'}</strong> ${esc(ev.attire)}</div>` : ''}
              ${actionsFor(ev, i)}
            </article>`).join('')}
          </div>
        </section>`;
      }

      // Reel #1 (`pearl_blush`) & Reel #4 (`hindi_patrika`): Editorial alternating 2-col spine + marigold crown on Hindi Patrika!
      return `<section class="sec reveal" id="sec-events">
        ${tpl.id === 'hindi_patrika' && baraatUrl ? `<img class="baraat-divider" src="${baraatUrl}" alt="Wedding Baraat Procession">` : ''}
        <div class="sec-kicker">${isHi ? 'विवाह के शुभ आयोजन' : 'The Celebrations'}</div>
        <h2 class="sec-title">${isHi ? 'कार्यक्रम विवरण' : 'Program Timeline'}</h2>
        <div class="ev-timeline">${events.map((ev, i) => `
          <article class="ev-card reveal ${tpl.id === 'hindi_patrika' ? 'ev-patrika' : ''}" style="transition-delay:${Math.min(i * 90, 360)}ms">
            <div class="ev-node">${svgIcon(ev.icon || 'sparkles', 19)}</div>
            <div class="ev-body">
              <div class="ev-meta">${esc(ev.date)} &middot; ${esc(ev.time)}</div>
              <h3 class="ev-title">${esc(ev.title)}</h3>
              <div class="ev-venue">${esc(ev.venue)}${ev.address ? ` — <span>${esc(ev.address)}</span>` : ''}</div>
              ${ev.attire ? `<div class="ev-attire"><strong>${isHi ? 'परिधान:' : 'Attire:'}</strong> ${esc(ev.attire)}</div>` : ''}
              ${actionsFor(ev, i)}
            </div>
          </article>`).join('')}
        </div>
      </section>`;
    }

    function renderStory() {
      const scalloped = tpl.id === 'heritage_palace' ? 'arch-scalloped' : '';
      return `<section class="sec reveal" id="sec-couple">
        <div class="sec-kicker">${isHi ? 'परिचय' : 'With Love'}</div>
        <h2 class="sec-title">${isHi ? 'वर एवं वधू' : 'Meet the Bride &amp; Groom'}</h2>
        <div class="couple-grid">
          <div class="person-card reveal">
            <div class="arch-frame ${scalloped}"><img src="${brideImg}" alt="${esc(cfg.brideFull)}"></div>
            <div class="person-role">${isHi ? 'वधू' : 'The Bride'}</div>
            <h3 class="person-name">${esc(cfg.brideFull || cfg.brideName)}</h3>
            <div class="person-parents">${esc(cfg.brideParents)}</div>
            <p class="person-bio">${esc(cfg.brideBio)}</p>
          </div>
          <div class="person-card reveal" style="transition-delay:120ms">
            <div class="arch-frame ${scalloped}"><img src="${groomImg}" alt="${esc(cfg.groomFull)}"></div>
            <div class="person-role">${isHi ? 'वर' : 'The Groom'}</div>
            <h3 class="person-name">${esc(cfg.groomFull || cfg.groomName)}</h3>
            <div class="person-parents">${esc(cfg.groomParents)}</div>
            <p class="person-bio">${esc(cfg.groomBio)}</p>
          </div>
        </div>
      </section>`;
    }

    function renderGallery() {
      // Reels #2 (`sage_garden`) & B (`midnight_navy`): Interactive Swipeable Photo Carousel w/ pagination dots!
      if (tpl.id === 'sage_garden' || tpl.id === 'midnight_navy') {
        return `<section class="sec reveal" id="sec-gallery">
          <div class="sec-kicker">${isHi ? 'यादगार पल' : 'Our Moments'}</div>
          <h2 class="sec-title">${isHi ? 'खूबसूरत झलकियां' : 'Captured Memories'}</h2>
          <div class="car-wrap" id="galCarousel">
            <div class="car-track" id="carTrack">
              ${galItems.map((it, idx) => `
                <figure class="car-slide gal-item" data-lb-idx="${idx}" role="button" tabindex="0" aria-label="View ${esc(it.cap)}">
                  <div class="gal-img-box ${it.isArt ? 'gal-art-box' : ''}"><img src="${it.src}" alt="${esc(it.cap)}" loading="lazy"></div>
                  <figcaption>${esc(it.cap)}</figcaption>
                </figure>`).join('')}
            </div>
            <button type="button" class="car-arrow car-prev" id="carPrev" aria-label="Previous slide">${svgIcon('chevL', 18)}</button>
            <button type="button" class="car-arrow car-next" id="carNext" aria-label="Next slide">${svgIcon('chevR', 18)}</button>
            <div class="car-dots" id="carDots">${galItems.map((_, i) => `<button type="button" class="${i === 0 ? 'active' : ''}" data-dot="${i}" aria-label="Slide ${i + 1}"></button>`).join('')}</div>
          </div>
        </section>`;
      }

      const modeCls = tpl.id === 'heritage_palace' ? 'gal-arc' : 'gal-grid';
      const itemCls = tpl.id === 'udaipur_lake' ? 'gal-medallion' : '';
      return `<section class="sec reveal" id="sec-gallery">
        <div class="sec-kicker">${isHi ? 'यादगार पल' : 'Little Moments'}</div>
        <h2 class="sec-title">${isHi ? 'खूबसूरत झलकियां' : 'Our Gallery'}</h2>
        <div class="gal-wrap ${modeCls}">
          ${galItems.map((it, idx) => `
            <figure class="gal-item ${itemCls} gal-arc-${idx % 5}" style="--i:${idx}" data-lb-idx="${idx}" role="button" tabindex="0" aria-label="View ${esc(it.cap)}">
              <div class="gal-img-box ${it.isArt ? 'gal-art-box' : ''}"><img src="${it.src}" alt="${esc(it.cap)}" loading="lazy"></div>
              <figcaption>${esc(it.cap)}</figcaption>
            </figure>`).join('')}
        </div>
      </section>`;
    }

    function renderGuide() {
      const pal = TEMPLATE_PALETTES[tpl.id] || TEMPLATE_PALETTES.udaipur_lake;
      const swatchHtml = cfg.showSwatches !== false ? `
        <div class="swatch-rod-wrap">
          <div class="swatch-rod"></div>
          <div class="swatch-row">${pal.map(([hex, lbl]) => `<div class="swatch-drape"><span style="background:${hex}"></span><small>${lbl}</small></div>`).join('')}</div>
        </div>` : '';

      // Reels #2 (`sage_garden`) & B (`midnight_navy`): Two-column Women / Men Dress Code card!
      const wmDressHtml = (tpl.id === 'sage_garden' || tpl.id === 'midnight_navy') && cfg.dressCode ? `
        <div class="wm-grid">
          <div class="wm-card"><strong>${isHi ? 'महिलाएं (Women)' : 'Women'}</strong><span>${esc(cfg.dressCode)}</span></div>
          <div class="wm-card"><strong>${isHi ? 'पुरुष (Men)' : 'Men'}</strong><span>${isHi ? 'शेरवानी, कुर्ता-पजामा या क्लासिक टक्सिडो / सूट' : 'Sherwani, Bandhgala, Kurta-Pajama or Tailored Suit'}</span></div>
        </div>` : (cfg.dressCode ? `<div class="dress-pill">${svgIcon('shirt', 15)} <strong>${isHi ? 'ड्रेस कोड:' : 'Dress Code:'}</strong> ${esc(cfg.dressCode)}</div>` : '');

      return `<section class="sec reveal" id="sec-guide">
        <div class="sec-kicker">${isHi ? 'मेहमानों के लिए' : 'What to Know'}</div>
        <h2 class="sec-title">${isHi ? 'ज़रूरी जानकारी एवं ड्रेस कोड' : (tpl.id === 'udaipur_lake' ? 'What to Wear' : 'Dress Code &amp; Guide')}</h2>
        ${swatchHtml}
        ${wmDressHtml}
        <div class="guide-grid">
          <div class="guide-item"><div class="guide-ic">${svgIcon('hash', 18)}</div><strong>${isHi ? 'हैशटैग' : 'Hashtag'}</strong><span>${esc(cfg.hashtag || `#${cfg.groomName}Weds${cfg.brideName}`)}</span></div>
          <div class="guide-item"><div class="guide-ic">${svgIcon('cloudSun', 18)}</div><strong>${isHi ? 'मौसम' : 'Weather'}</strong><span>${esc(cfg.weatherInfo)}</span></div>
          <div class="guide-item"><div class="guide-ic">${svgIcon('phone', 18)}</div><strong>${isHi ? 'सहायता' : 'Hospitality'}</strong><span>${esc(cfg.hospitalityPhone)}</span></div>
          <div class="guide-item"><div class="guide-ic">${svgIcon('car', 18)}</div><strong>${isHi ? 'पार्किंग' : 'Parking'}</strong><span>${esc(cfg.parkingInfo)}</span></div>
        </div>
      </section>`;
    }

    function renderStay() {
      const showStayCard = cfg.showStay !== false && Boolean(cfg.hotelName);
      const showGiftsCard = cfg.showGifts !== false && Boolean(cfg.giftsNote);
      if (!showStayCard && !showGiftsCard) return '';
      return `<section class="sec reveal" id="sec-stay">
        <div class="sec-kicker">${isHi ? 'आवास एवं शुभकामनाएं' : 'Hospitality'}</div>
        <h2 class="sec-title">${isHi ? 'ठहरने की व्यवस्था एवं उपहार' : 'Accommodation &amp; Gifts'}</h2>
        <div class="stay-grid">
          ${showStayCard ? `<div class="stitched-card stay-card">
            <div class="guide-ic">${svgIcon('hotel', 20)}</div>
            <h3>${isHi ? 'आवास (Hotel)' : 'Accommodation'}</h3>
            <p>${esc(cfg.hotelName)}</p>
            ${cfg.hotelCode ? `<button type="button" class="promo-pill promo-copy-btn" data-copy-code="${esc(cfg.hotelCode)}">${isHi ? 'कोड:' : 'Code:'} <strong>${esc(cfg.hotelCode)}</strong> ${svgIcon('copy', 12)}</button>` : ''}
          </div>` : ''}
          ${showGiftsCard ? `<div class="stitched-card stay-card">
            <div class="guide-ic">${svgIcon('gift', 20)}</div>
            <h3>${isHi ? 'उपहार' : 'Gifts &amp; Blessings'}</h3>
            <p>${esc(cfg.giftsNote)}</p>
          </div>` : ''}
        </div>
      </section>`;
    }

    function renderWishes() {
      // Reel #4 (`hindi_patrika`): Signature 2-tab wishes switcher (`प्यार के लिए` / `सबके लिए`)!
      const tabsHtml = tpl.id === 'hindi_patrika' ? `
        <div class="wish-tabs" role="tablist">
          <button type="button" class="wish-tab active" data-wtab="love">${isHi ? 'प्यार के लिए' : 'For the Couple'}</button>
          <button type="button" class="wish-tab" data-wtab="all">${isHi ? 'सबके लिए' : 'Public Wall'}</button>
        </div>` : '';
      return `<section class="sec reveal" id="sec-wishes">
        <div class="sec-kicker">${isHi ? 'दिल से एक संदेश' : 'Blessings Wall'}</div>
        <h2 class="sec-title">${isHi ? 'शुभकामनाएं भेजें' : 'Leave a Wish'}</h2>
        <div class="stitched-card wishes-card">
          ${tabsHtml}
          <form id="wishForm" class="rsvp-form">
            <input type="text" id="wishName" required placeholder="${isHi ? 'आपका नाम' : 'Your Name'}">
            <textarea id="wishMsg" rows="3" required placeholder="${isHi ? 'वर-वधू के लिए अपना प्यार और आशीर्वाद लिखें…' : 'Write a sweet blessing or memory for the couple…'}"></textarea>
            <button type="submit" class="pill-btn">${svgIcon('heart', 14)} ${isHi ? 'आशीर्वाद जोड़ें' : 'Post Blessing'}</button>
          </form>
          <div id="wishList" class="wish-list"></div>
        </div>
      </section>`;
    }

    function renderRsvp() {
      const evChecks = events.map(ev => `<label class="rsvp-check"><input type="checkbox" name="rsvpEv" value="${esc(ev.title)}" checked><span>${esc(ev.title)}</span></label>`).join('');
      return `<section class="sec reveal" id="sec-rsvp">
        <div class="sec-kicker">${tpl.id === 'udaipur_lake' ? 'Meet Us in ' + esc(cfg.city) : (isHi ? 'आमंत्रण स्वीकार करें' : 'Looking Forward to See You')}</div>
        <h2 class="sec-title">${esc(cfg.rsvpHeading || (isHi ? 'अपनी उपस्थिति की पुष्टि करें' : 'RSVP & Venue'))}</h2>
        <div class="split-rsvp ${cfg.showMap === false ? 'rsvp-solo' : ''}">
          ${cfg.showMap !== false ? `<div class="map-card">
            <iframe title="Wedding Venue Map" src="${mapEmbedSrc}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
            <div class="map-foot">
              <div><strong>${esc(cfg.mainVenue)}</strong></div>
              <a class="pill-btn" href="${mapExternalUrl}" target="_blank" rel="noopener">${svgIcon('mapPin', 14)} ${isHi ? 'Google Maps' : 'Open Maps'}</a>
            </div>
          </div>` : ''}
          <div class="stitched-card rsvp-card">
            <form id="rsvpForm" class="rsvp-form">
              <input type="text" id="rsvpName" required placeholder="${isHi ? 'आपका पूरा नाम' : 'Full Name'}">
              <select id="rsvpStatus">
                <option value="Joyfully Attending">${isHi ? 'जी हाँ, हम ज़रूर आएंगे' : 'Joyfully Attending'}</option>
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
              <div class="rsvp-events">${evChecks}</div>
              <button type="submit" class="pill-btn">${cfg.whatsappNumber ? (isHi ? 'WhatsApp पर RSVP भेजें' : 'Confirm via WhatsApp') : (isHi ? 'RSVP सहेजें' : 'Confirm Presence')} ${svgIcon('arrowRight', 14)}</button>
              <div id="rsvpMsg" class="rsvp-msg"></div>
            </form>
          </div>
        </div>
      </section>`;
    }

    const SECTION_MAP = {
      invite: () => cfg.showInvite !== false ? renderInvite() : '',
      scratch: () => cfg.scratchEnabled ? renderScratch() : '',
      calendar: () => cfg.showCalendar ? renderCalendar() : '',
      countdown: () => cfg.showCountdown ? renderCountdown() : '',
      events: () => cfg.showEvents !== false ? renderEvents() : '',
      story: () => cfg.showStory ? renderStory() : '',
      gallery: () => cfg.showGallery ? renderGallery() : '',
      guide: () => cfg.showGuestGuide ? renderGuide() : '',
      stay: () => renderStay(),
      wishes: () => cfg.showWishes ? renderWishes() : '',
      rsvp: () => cfg.showRsvp ? renderRsvp() : ''
    };

    const orderedBody = (tpl.order || ['invite','scratch','calendar','countdown','story','events','gallery','guide','stay','wishes','rsvp'])
      .map(key => SECTION_MAP[key] ? SECTION_MAP[key]() : '').join('\n');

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
      events: events.map(ev => ({
        title: ev.title || 'Ceremony',
        date: ev.date || cfg.weddingDate,
        time: ev.time || cfg.weddingTime || '18:30',
        venue: ev.venue || cfg.mainVenue,
        address: ev.address || cfg.city
      })),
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
  --bg:${colors.bg};--surface:${colors.surface};--ink:${colors.ink};--muted:${colors.muted};
  --primary:${colors.primary};--accent:${colors.accent};
  --font-script:${tpl.fonts.script};--font-serif:${tpl.fonts.serif};--font-body:${tpl.fonts.body};
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;overflow-x:clip;scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--accent) 70%,var(--primary)) var(--bg)}
html::-webkit-scrollbar,body::-webkit-scrollbar{width:5px;height:5px}
html::-webkit-scrollbar-track,body::-webkit-scrollbar-track{background:var(--bg)}
html::-webkit-scrollbar-thumb,body::-webkit-scrollbar-thumb{background:linear-gradient(180deg,var(--accent),var(--primary));border-radius:999px;border:1px solid var(--bg)}
html::-webkit-scrollbar-thumb:hover,body::-webkit-scrollbar-thumb:hover{background:linear-gradient(180deg,var(--primary),var(--accent))}
html::-webkit-scrollbar-button,body::-webkit-scrollbar-button{display:none;width:0;height:0}
body{background:var(--bg);color:var(--ink);font-family:var(--font-body);line-height:1.65;overflow-x:clip;-webkit-font-smoothing:antialiased;text-size-adjust:100%}
body.gate-locked{overflow:hidden;height:100vh;height:100dvh}
img{max-width:100%;display:block}
a{color:inherit}

${isDarkTpl ? `
body::after{content:"";position:fixed;inset:8px;border:1.5px solid rgba(212,182,121,.52);outline:6px solid #f4efe6;pointer-events:none;z-index:900;border-radius:4px}
` : `
body::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:0;opacity:${tpl.id === 'hindi_patrika' ? '0.07' : '0.032'};background-image:radial-gradient(var(--accent) 1px,transparent 1px);background-size:28px 28px}
`}
.bg-mandala-fixed{position:fixed;width:clamp(260px,42vw,560px);height:clamp(260px,42vw,560px);right:clamp(-200px,-12vw,-90px);top:18vh;color:var(--accent);pointer-events:none;z-index:0;opacity:${tpl.id === 'hindi_patrika' ? '0.18' : (tpl.id === 'sage_garden' || tpl.id === 'midnight_navy' ? '0.04' : '0.08')};animation:slowSpin 80s linear infinite}
@keyframes slowSpin{to{transform:rotate(360deg)}}
.scroll-bar{position:fixed;top:0;left:0;height:3.5px;width:0%;background:linear-gradient(90deg,var(--primary),var(--accent),#fff2cf,var(--primary));background-size:220% 100%;animation:barShimmer 3.6s linear infinite;z-index:990}
@keyframes barShimmer{0%{background-position:0% 0}100%{background-position:220% 0}}
#fxCanvas,#confettiCanvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}
#fxCanvas{z-index:45}#confettiCanvas{z-index:950}

/* Sticky Mini Nav */
.mini-nav{position:fixed;top:calc(${isDarkTpl ? '22px' : '10px'} + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);z-index:80;display:flex;align-items:center;gap:4px;padding:6px 10px;border-radius:999px;background:${isDarkTpl ? 'rgba(14,29,61,.92)' : 'rgba(255,252,248,.90)'};backdrop-filter:blur(12px);border:1px solid color-mix(in srgb,var(--accent) 52%,transparent);box-shadow:0 8px 24px rgba(0,0,0,.14);font-size:clamp(11px,2.4vw,12.5px);font-weight:500;color:var(--ink);max-width:calc(100vw - 24px);overflow-x:auto;scrollbar-width:none}
.mini-nav::-webkit-scrollbar{display:none}
.mini-nav a{text-decoration:none;padding:5px 10px;border-radius:999px;white-space:nowrap;flex-shrink:0}
.mini-nav a:hover{background:color-mix(in srgb,var(--accent) 22%,transparent)}
/* Optional Corner Floating Menu Button & Drawer (Reel A style — keeps hero top clean!) */
.corner-menu-fab{position:fixed;bottom:calc(${isDarkTpl ? '20px' : '12px'} + env(safe-area-inset-bottom,0px));right:${isDarkTpl ? '20px' : '12px'};z-index:92;width:40px;height:40px;border-radius:50%;background:${isDarkTpl ? '#142850' : 'var(--surface)'};color:var(--primary);border:1.5px solid color-mix(in srgb,var(--accent) 72%,transparent);box-shadow:0 8px 22px rgba(0,0,0,.22);display:flex;align-items:center;justify-content:center;cursor:pointer}
.corner-drawer{position:fixed;bottom:calc(${isDarkTpl ? '68px' : '60px'} + env(safe-area-inset-bottom,0px));right:${isDarkTpl ? '20px' : '12px'};z-index:91;display:flex;flex-direction:column;gap:4px;min-width:168px;padding:10px;border-radius:16px;background:${isDarkTpl ? 'rgba(14,29,61,.96)' : 'rgba(255,252,248,.96)'};backdrop-filter:blur(12px);border:1.5px solid color-mix(in srgb,var(--accent) 60%,transparent);box-shadow:0 16px 38px rgba(0,0,0,.28);opacity:0;visibility:hidden;transform:translateY(10px) scale(.96);transition:all .24s ease}
.corner-drawer.open{opacity:1;visibility:visible;transform:translateY(0) scale(1)}
.corner-drawer a{text-decoration:none;font-size:13px;font-weight:500;padding:8px 12px;border-radius:10px;color:var(--ink);text-align:left}
.corner-drawer a:hover{background:color-mix(in srgb,var(--accent) 22%,transparent);color:var(--primary)}

/* Floating Music Pill */
.music-fab{position:fixed;bottom:calc(${isDarkTpl ? '20px' : '12px'} + env(safe-area-inset-bottom,0px));left:${isDarkTpl ? '20px' : '12px'};z-index:90;display:flex;align-items:center;gap:7px;padding:5px 11px 5px 5px;border-radius:999px;background:${isDarkTpl ? '#142850' : 'var(--primary)'};color:#fffaf0;border:1.5px solid color-mix(in srgb,var(--accent) 72%,#fff);box-shadow:0 10px 24px rgba(0,0,0,.28);cursor:pointer;max-width:min(220px,calc(100vw - 24px))}
.music-disc{width:28px;height:28px;border-radius:50%;background:radial-gradient(circle,var(--accent) 18%,#1a110e 22%,#2f1e18 60%,#110a08 100%);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:#fff7e8}
.music-fab.playing .music-disc{animation:slowSpin 4.5s linear infinite}
.music-meta{text-align:left;overflow:hidden;line-height:1.2}
.music-title{display:block;font-size:11.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.music-artist{display:block;font-size:10px;opacity:.78;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

/* Filigree Corners */
.filigree-corner{position:absolute;width:clamp(42px,8vw,66px);height:clamp(42px,8vw,66px);color:var(--accent);pointer-events:none;opacity:.88}
.fc-tl{top:10px;left:10px}.fc-tr{top:10px;right:10px;transform:scaleX(-1)}.fc-bl{bottom:10px;left:10px;transform:scaleY(-1)}.fc-br{bottom:10px;right:10px;transform:scale(-1,-1)}

/* ═════════ OPENING GATES ═════════ */
.inv-gate{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;overflow:hidden;padding:16px;transition:opacity .7s ease,visibility .7s ease;background:#1e0c14}
.inv-gate.opened{pointer-events:none}.inv-gate.hidden{opacity:0;visibility:hidden;pointer-events:none}
.gate-center{position:relative;z-index:10;text-align:center;color:#fff7ec;padding:clamp(16px,4vw,28px);width:min(100%,520px);display:flex;flex-direction:column;align-items:center;gap:clamp(8px,2vh,14px);transition:opacity .45s ease,transform .65s ease}
.inv-gate.opened .gate-center{opacity:0;transform:scale(.92)}
.gate-inv{font-family:var(--font-serif);font-size:clamp(12px,2.8vw,15px);letter-spacing:.12em;color:color-mix(in srgb,var(--accent) 85%,#fff);text-transform:uppercase}
.gate-names{font-family:var(--font-script);font-size:clamp(38px,10.5vw,78px);line-height:1.08;text-shadow:0 6px 24px rgba(0,0,0,.45)}
.gate-names .amp{color:var(--accent);font-size:.8em}
.gate-sub{font-family:var(--font-serif);font-size:clamp(12.5px,2.8vw,16px);letter-spacing:.18em;text-transform:uppercase;opacity:.92}
.wax-badge{width:clamp(64px,16vw,84px);height:clamp(64px,16vw,84px);border-radius:50%;background:radial-gradient(circle at 30% 30%,color-mix(in srgb,var(--accent) 95%,#fff),var(--primary) 82%);border:3px solid rgba(255,245,220,.55);display:flex;align-items:center;justify-content:center;font-family:var(--font-serif);font-size:clamp(16px,4vw,22px);font-weight:700;color:#fff8ea;box-shadow:0 12px 30px rgba(0,0,0,.45)}
.gate-btn{margin-top:6px;padding:clamp(11px,2.4vw,14px) clamp(20px,5vw,30px);border-radius:999px;border:1.5px solid rgba(255,244,210,.7);background:linear-gradient(135deg,var(--accent),color-mix(in srgb,var(--accent) 65%,var(--primary)));color:#1b0b09;font-family:var(--font-body);font-size:clamp(12.5px,2.6vw,14px);font-weight:700;letter-spacing:.05em;cursor:pointer;box-shadow:0 10px 28px rgba(0,0,0,.4)}
.gate-skip{background:transparent;border:none;color:rgba(255,245,230,.8);font-size:12px;cursor:pointer;text-decoration:underline;padding:4px 8px}

.curtain-half{position:absolute;top:0;bottom:0;width:51%;z-index:2;transition:transform 1.15s cubic-bezier(.76,0,.24,1)}
.curtain-l{left:0}.curtain-r{right:0}
.inv-gate.opened .curtain-l{transform:translateX(-102%)}.inv-gate.opened .curtain-r{transform:translateX(102%)}
.gate-curtain .curtain-half{background:repeating-linear-gradient(90deg,#4a132e 0 28px,#6b1e44 28px 54px,#3c0f25 54px 72px)}
.gate-drape .curtain-half{background:repeating-linear-gradient(90deg,#a68854 0 30px,#cfb583 30px 58px,#8c6e3e 58px 76px)}
.gate-mandap .curtain-half{background:repeating-linear-gradient(90deg,#5b0a14 0 32px,#891727 32px 62px,#480810 62px 84px)}
.pearl-strand{position:absolute;top:0;bottom:0;left:50%;width:12px;transform:translateX(-50%);z-index:4;background:radial-gradient(circle,#fffaf5 45%,transparent 48%) 0 0/12px 16px repeat-y;transition:opacity .5s}
.satin-bow{position:absolute;top:48%;left:50%;width:120px;height:40px;transform:translate(-50%,-50%);z-index:5;pointer-events:none;background:radial-gradient(ellipse at 25% 50%,#a83b68 0%,#631d3f 65%,transparent 68%),radial-gradient(ellipse at 75% 50%,#a83b68 0%,#631d3f 65%,transparent 68%);opacity:.35;transition:opacity .45s}
.inv-gate.opened .pearl-strand,.inv-gate.opened .satin-bow{opacity:0}
.chandelier-glow{position:absolute;top:-60px;left:50%;transform:translateX(-50%);width:min(92vw,520px);height:260px;border-radius:50%;background:radial-gradient(circle,rgba(255,228,162,.62),transparent 70%);z-index:3;pointer-events:none}

.gate-doors{perspective:1400px;background:radial-gradient(circle,#f3b25a 0%,#6c131d 55%,#220408 100%)}
.door-top-strip{position:absolute;top:0;left:0;right:0;z-index:12;display:flex;justify-content:center;gap:24px;padding:10px 16px;background:rgba(42,6,10,.88);border-bottom:1px solid #d9a848;color:#fce9c3;font-size:11.5px;letter-spacing:.08em}
.door-top-strip strong{color:#e6bc60;margin-right:5px}
.gate-lotus{perspective:1400px;background:linear-gradient(180deg,#127a94,#0a4659)}
.door-panel{position:absolute;top:0;bottom:0;width:50%;z-index:3;background:linear-gradient(180deg,#5d1118,#3d080c 55%,#2a0406);border:clamp(2px,0.6vw,5px) solid #c9963c;display:flex;align-items:center;justify-content:center;transition:transform 1.3s cubic-bezier(.68,0,.22,1)}
.ldoor-l,.ldoor-r{background:linear-gradient(180deg,#fbf4ea,#ecdcc7);border-color:#c99a49}
.ldoor-l,.door-left{left:0;transform-origin:left center}.ldoor-r,.door-right{right:0;transform-origin:right center}
.inv-gate.opened .door-left,.inv-gate.opened .ldoor-l{transform:rotateY(-102deg)}
.inv-gate.opened .door-right,.inv-gate.opened .ldoor-r{transform:rotateY(102deg)}
.door-carving,.ldoor-arch{position:relative;width:82%;height:84%;border:2px solid rgba(201,154,73,.65);border-radius:160px 160px 8px 8px;display:flex;align-items:center;justify-content:center;overflow:hidden}
.door-orn{width:76%;max-width:260px;color:#e0b45a}.ldoor-arch .motif-mandala{width:74%;color:#c99a49}
.door-handle{position:absolute;top:52%;width:clamp(8px,1.5vw,12px);height:clamp(28px,6vh,44px);border-radius:8px;background:linear-gradient(180deg,#f5d88f,#9c6b1f)}
.door-left .door-handle{left:clamp(6px,2vw,18px)}.door-right .door-handle{right:clamp(6px,2vw,18px)}
.gate-lotus .gate-center{color:#5e1d35}
.gate-lotus .gate-inv,.gate-lotus .gate-names{color:#8c2447;text-shadow:none}.gate-lotus .gate-sub,.gate-lotus .gate-skip{color:#39525c}
.lotus-clasp-bar{display:flex;align-items:center;justify-content:center;width:180px;height:4px;background:linear-gradient(90deg,transparent,#c99a49,transparent);margin:14px 0}
.lotus-clasp-btn{width:76px;height:76px;border-radius:50%;border:2px solid #c99a49;background:#fff7f8;color:#c94370;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 26px rgba(140,36,71,.24);transition:transform .5s ease}
.lotus-clasp-btn:hover{transform:rotate(90deg) scale(1.06)}

.gate-wax{background:radial-gradient(circle at 50% 35%,#fff6e6,#e9d2b0 70%,#b38a5c)}
.gate-navy-env{background:radial-gradient(circle at 50% 35%,#f6efe4,#e4d4b7 75%,#b99b6a)}
.env-shell,.nenv-shell{position:relative;width:min(92vw,440px);min-height:clamp(300px,56svh,440px);max-height:92dvh;background:linear-gradient(160deg,#fffaf0,#f1e1c6);border:2px solid var(--accent);border-radius:20px;box-shadow:0 30px 70px rgba(20,14,16,.28);display:flex;align-items:center;justify-content:center;overflow:hidden;padding:clamp(22px,5vw,32px) clamp(14px,4vw,24px);transition:transform .9s ease,opacity .7s ease}
.nenv-shell{background:linear-gradient(160deg,#fbf7f0,#ede2ce);border-color:#c9a96e}
.inv-gate.opened .env-shell,.inv-gate.opened .nenv-shell{transform:translateY(-40px) scale(.94);opacity:0}
.env-bg-mandala{position:absolute;inset:-40px;color:var(--accent);display:flex;align-items:center;justify-content:center;pointer-events:none}
.env-flap,.nenv-flap{position:absolute;top:0;left:0;right:0;height:36%;background:linear-gradient(180deg,rgba(201,154,73,.3),transparent);clip-path:polygon(0 0,100% 0,50% 96%);border-top:2px solid var(--accent);transition:transform .8s ease}
.inv-gate.opened .env-flap,.inv-gate.opened .nenv-flap{transform:rotateX(160deg);transform-origin:top}
.env-card{position:relative;z-index:2;text-align:center;display:flex;flex-direction:column;align-items:center;gap:clamp(8px,2vh,13px);width:100%}
.env-card .gate-names{color:var(--primary);text-shadow:none}.env-card .gate-inv,.env-card .gate-sub,.env-card .gate-skip{color:var(--muted)}
.nenv-shell .gate-names{color:#0e1d3d}.nenv-shell .gate-names .amp{color:#8c6a2d}.nenv-shell .gate-inv,.nenv-shell .gate-sub,.nenv-shell .gate-skip,.nenv-shell .wax-hint{color:#2c3a57}
.wax-seal-btn,.navy-seal-btn{width:clamp(74px,18vw,94px);height:clamp(74px,18vw,94px);border-radius:50%;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;animation:pulseSeal 2.2s ease-in-out infinite}
.wax-seal-btn{background:radial-gradient(circle at 30% 30%,#c93a3d,#7b1e24 68%,#4a0f14);box-shadow:0 12px 26px rgba(90,15,20,.45)}
.navy-seal-btn{background:radial-gradient(circle at 30% 30%,#274580,#0e1d3d 70%,#071024);box-shadow:0 12px 28px rgba(14,29,61,.48)}
@keyframes pulseSeal{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
.wax-inner{width:74%;height:74%;border-radius:50%;border:1.5px solid rgba(255,222,160,.65);display:flex;align-items:center;justify-content:center;color:#ffeed0;font-family:var(--font-serif);font-size:clamp(14px,3.8vw,19px);font-weight:700}
.wax-hint{font-size:clamp(12px,2.8vw,13.5px);font-weight:600;color:var(--primary);letter-spacing:.04em}

/* ═════════ 7 DISTINCT HERO STYLES ═════════ */
main{position:relative;z-index:5}
.hero{min-height:100svh;min-height:100dvh;padding:calc(${isDarkTpl ? '86px' : '74px'} + env(safe-area-inset-top,0px)) clamp(12px,3.5vw,28px) clamp(76px,9vh,92px);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;position:relative;overflow:hidden}
${heroPhoto ? `.hero::after{content:"";position:absolute;inset:0;background:url("${heroPhoto}") center/cover no-repeat;opacity:.16;z-index:0}` : ''}
.hero-stationery{position:relative;z-index:2;width:min(94vw,520px);min-height:clamp(500px,78svh,660px);border-radius:26px;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:clamp(44px,8vw,72px) clamp(38px,10vw,74px);background:var(--bg);border:1.5px solid color-mix(in srgb,var(--accent) 55%,transparent);box-shadow:0 24px 60px rgba(0,0,0,.10)}
.hero-frame-art{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;z-index:0;opacity:.96}
.hero-content{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:clamp(5px,1.4vh,10px);max-width:360px;width:100%}
.ganesha-art{width:clamp(54px,12vw,78px);height:auto;object-fit:contain;filter:${isDarkTpl ? 'brightness(1.26) contrast(1.1) saturate(1.2) drop-shadow(0 2px 10px rgba(212,182,121,.42))' : 'contrast(1.05)'}}
.hero-inv{font-family:var(--font-serif);font-size:clamp(12px,2.4vw,14.5px);letter-spacing:.12em;color:var(--primary);font-weight:600}
.hero-eyebrow{font-size:clamp(9.5px,1.9vw,11px);letter-spacing:.18em;text-transform:uppercase;color:var(--muted);max-width:210px;line-height:1.4}
.hero-names{font-family:var(--font-script);font-size:clamp(38px,9.6vw,70px);color:var(--primary);line-height:1.06;word-break:break-word}
.hero-names .amp{color:var(--accent);font-size:.82em}
.hero-date{font-family:var(--font-serif);font-size:clamp(16px,2.8vw,22px);letter-spacing:.08em;color:var(--ink);font-weight:600}
.hero-city{font-size:clamp(11px,2vw,13px);letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.hero-tagline{font-family:var(--font-serif);font-style:italic;font-size:clamp(14.5px,2.3vw,18px);color:var(--muted);max-width:340px}
.couple-spot-art{width:clamp(145px,36vw,215px);max-height:clamp(190px,30vh,255px);height:auto;object-fit:contain;margin-top:6px;filter:drop-shadow(0 4px 10px rgba(90,40,40,.08))}
.hero-scroll{display:inline-flex;align-items:center;gap:6px;margin-top:16px;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--muted);animation:bounceY 2.2s ease-in-out infinite;position:relative;z-index:2}
@keyframes bounceY{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}

/* Reel A: Full-bleed Udaipur Lake Pichola Twilight Hero */
.hero-udaipur{background-color:#f6ebe3;background-size:cover;background-position:center bottom;padding-top:calc(68px + env(safe-area-inset-top,0px));justify-content:flex-start}
.hero-udaipur-inner{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:5px;width:min(100%,560px);padding-top:clamp(10px,3vh,28px)}
.udaipur-swing-art{width:clamp(190px,52vw,295px);max-height:clamp(240px,38vh,360px);object-fit:contain;margin:6px auto 0;filter:drop-shadow(0 8px 18px rgba(45,65,75,.14))}
.hero-udaipur .hero-tagline{background:rgba(255,250,245,.66);backdrop-filter:blur(4px);padding:5px 14px;border-radius:999px;font-size:clamp(13px,2.2vw,16px)}

/* Reel #5: Full-bleed Heritage Palace Pond & Elephant Hero */
.hero-palace-bleed{background-color:#f8f0e3;background-size:min(100%,1440px) auto;background-repeat:no-repeat;background-position:center bottom;padding:0;justify-content:space-between}
@media(max-width:680px){.hero-palace-bleed{background-size:cover;background-position:28% bottom}}
.hero-palace-scrim{width:100%;min-height:100dvh;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:calc(88px + env(safe-area-inset-top,0px)) 20px 18vh;background:linear-gradient(180deg,rgba(248,240,227,.86) 0%,rgba(248,240,227,.45) 48%,rgba(248,240,227,.06) 100%)}
.hero-palace-copy{display:flex;flex-direction:column;align-items:center;gap:8px;max-width:640px}
.hero-palace-bleed .hero-names{font-size:clamp(46px,11vw,82px)}
.hero-palace-bleed .hero-scroll{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:rgba(248,240,227,.78);padding:5px 14px;border-radius:999px}

/* Reel #2: Open-Canvas Botanical Garden Estate Hero */
.hero-garden-open{background:linear-gradient(180deg,#f1ebe0 0%,#f7f3ea 45%,#eef2ec 100%)}
.garden-drape-top{position:absolute;top:0;left:0;right:0;height:14px;background:repeating-linear-gradient(90deg,#c9ae7a 0 36px,#dfcaa2 36px 72px);opacity:.72}
.hero-garden-open .hero-content{max-width:520px}
.garden-fountain-art{width:clamp(190px,48vw,285px);max-height:280px;object-fit:contain;margin-top:8px}

/* Reel B: Midnight Navy Filigree + Cameo Engraving */
.hero-navy{background:radial-gradient(circle at 50% 35%,#1a315e,#0e1d3d 70%)}
.hero-navy-card{position:relative;z-index:2;width:min(92vw,560px);padding:clamp(34px,6vw,54px) clamp(22px,5vw,44px);border:1.5px solid rgba(212,182,121,.55);border-radius:10px;background:rgba(14,29,61,.62);display:flex;flex-direction:column;align-items:center;gap:8px}
.couple-spot-cameo{width:clamp(176px,44vw,240px);padding:14px 14px 8px;border-radius:140px 140px 14px 14px;background:radial-gradient(circle at 50% 35%,#fffcf5,#f1e7d2);border:2px solid #d4b679;box-shadow:0 14px 32px rgba(0,0,0,.42),inset 0 0 0 4px rgba(212,182,121,.22);margin:8px 0}
.couple-spot-cameo .couple-spot-art{margin:0 auto;max-height:230px;filter:none}

/* Reel #4: Hindi Patrika Shloka Banner Hero */
.hero-patrika{background:radial-gradient(circle at 50% 25%,#fff7e6,#f7ead2 72%);gap:14px}
.patrika-shloka-bar{position:relative;z-index:3;max-width:680px;width:92%;padding:8px 16px;border-radius:999px;background:rgba(123,30,36,.08);border:1px solid rgba(200,136,59,.45);color:var(--primary);font-family:var(--font-serif);font-size:clamp(11.5px,2.2vw,13.5px);font-weight:600}
.hero-patrika-sheet{border-radius:16px;border:2px solid var(--accent)}
.patrika-lineage{font-family:var(--font-serif);font-size:clamp(13px,2.4vw,15.5px);color:var(--primary);font-weight:600}

/* Reel #3: Temple Royal Golden Glow */
.hero-temple_royal{background:radial-gradient(circle at 50% 35%,#fff0cf,#f7e1bc 70%)}
.hero-temple_royal .hero-stationery{border:2px solid #d4a13f;box-shadow:0 24px 60px rgba(100,17,27,.16)}

/* Sections & Scroll Reveals */
.sec{width:100%;max-width:1120px;margin:0 auto;padding:clamp(44px,7vw,82px) clamp(14px,4vw,32px);text-align:center;position:relative;scroll-margin-top:72px}
.sec-kicker{font-size:clamp(10.5px,2vw,12px);letter-spacing:.22em;text-transform:uppercase;color:var(--accent);font-weight:700;margin-bottom:6px}
.sec-title{font-family:var(--font-script);font-size:clamp(34px,7.2vw,58px);color:var(--primary);line-height:1.15;margin-bottom:10px;word-break:break-word}
.sec-lead{font-family:var(--font-serif);font-size:clamp(15px,2.4vw,20px);color:var(--muted);max-width:640px;margin:0 auto clamp(18px,3.5vw,28px)}
.hands-divider{width:clamp(190px,46vw,300px);max-height:220px;object-fit:contain;margin:0 auto 14px}
.baraat-divider{width:min(94vw,660px);max-height:220px;height:auto;object-fit:contain;margin:0 auto 18px;filter:${isDarkTpl ? 'drop-shadow(0 8px 24px rgba(0,0,0,.42))' : 'drop-shadow(0 6px 14px rgba(70,30,20,.10))'}}
.reveal{opacity:0;transition:opacity .85s ease,transform .85s cubic-bezier(.22,1,.36,1);will-change:transform,opacity}
.anim-fade_up .reveal{transform:translateY(30px)}.anim-zoom_soft .reveal{transform:scale(.93)}.anim-slide_side .reveal{transform:translateX(-24px)}
.reveal.in-view{opacity:1;transform:none}

/* Stitched Cards + Udaipur Pull-Open Lotus Letter */
.stitched-card{background:var(--surface);border:1.5px solid color-mix(in srgb,var(--accent) 55%,transparent);border-radius:20px;padding:clamp(22px,4.5vw,38px) clamp(16px,4vw,34px);width:100%;max-width:700px;margin:0 auto;position:relative;box-shadow:0 18px 46px rgba(0,0,0,${isDarkTpl ? '.28' : '.07'})}
.stitched-card::after{content:"";position:absolute;inset:8px;border:1px dashed color-mix(in srgb,var(--accent) 45%,transparent);border-radius:14px;pointer-events:none}
.invite-box-sage_garden{border:1px solid color-mix(in srgb,var(--primary) 26%,transparent);border-radius:6px}
.invite-box-sage_garden::after{display:none}
.invite-msg{font-family:var(--font-serif);font-size:clamp(17px,2.8vw,21px);line-height:1.7;position:relative;z-index:2}
.letter-parents{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin-top:20px;padding-top:18px;border-top:1px solid color-mix(in srgb,var(--accent) 30%,transparent);font-family:var(--font-serif);font-size:clamp(14.5px,2.4vw,17px);position:relative;z-index:2}
@media(max-width:560px){.letter-parents{grid-template-columns:1fr;gap:14px}}
.letter-parents strong{display:block;font-family:var(--font-script);font-size:clamp(24px,5vw,30px);color:var(--primary);font-weight:400}

.lotus-pull-card{max-width:680px;margin:0 auto}
.lotus-pull-bar{width:100%;display:flex;align-items:center;gap:14px;background:transparent;border:none;cursor:pointer;padding:10px 0}
.lotus-pull-bar *{pointer-events:none}
.pull-line{flex:1;height:2px;background:linear-gradient(90deg,transparent,#c99a49,#e6be6c,transparent)}
.pull-lotus{width:64px;height:64px;border-radius:50%;border:2px solid #c99a49;background:#fff8f6;color:#c94370;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 20px rgba(140,36,71,.18);transition:transform .5s ease}
.lotus-pull-card.open .pull-lotus{transform:rotate(180deg)}
.pull-hint{font-size:12px;color:var(--muted);letter-spacing:.08em;text-transform:uppercase;margin-bottom:10px}
.pull-letter{background:var(--surface);border:1.5px solid #c99a49;border-radius:20px;padding:0 clamp(18px,4vw,34px);max-height:0;overflow:hidden;opacity:0;transition:all .65s cubic-bezier(.22,1,.36,1)}
.lotus-pull-card.open .pull-letter{padding:clamp(22px,4.5vw,36px) clamp(18px,4vw,34px);max-height:600px;opacity:1;box-shadow:0 18px 42px rgba(0,0,0,.08)}

/* Calendar */
.cal-card{max-width:420px;padding-top:44px;margin-top:28px}
.cal-arch-top{border-radius:210px 210px 20px 20px;padding-top:62px}
.cal-arch-top::after{border-radius:200px 200px 14px 14px}
.wax-mini{position:absolute;top:-22px;left:50%;transform:translateX(-50%);width:48px;height:48px;border-radius:50%;background:radial-gradient(circle at 30% 30%,color-mix(in srgb,var(--accent) 60%,var(--primary)),var(--primary));color:${isDarkTpl ? '#0e1d3d' : '#fff8ea'};display:flex;align-items:center;justify-content:center;font-family:var(--font-serif);font-size:12px;font-weight:700;border:2px solid #fff;box-shadow:0 6px 16px rgba(0,0,0,.25);z-index:2}
.tpl-midnight_navy .cal-card{background:#142850;color:#f7f3ea;border-color:rgba(212,182,121,.58)}
.tpl-midnight_navy .cal-day{color:#f7f3ea}.tpl-midnight_navy .cal-wedding{color:#0e1d3d}.tpl-midnight_navy .cal-wedding svg{color:#d4b679}
.tpl-midnight_navy .pill-btn{background:#d4b679;border-color:#d4b679;color:#0e1d3d}
.tpl-midnight_navy .pill-btn.ghost{background:transparent;color:#e6d3a7;border-color:rgba(230,211,167,.58)}
.cal-head{font-family:var(--font-serif);font-size:clamp(19px,4vw,24px);font-weight:700;color:var(--primary);margin-bottom:14px}
.cal-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:clamp(3px,1vw,7px);font-size:clamp(11.5px,2.6vw,13.5px);color:var(--ink)}
.cal-dow{font-weight:700;color:var(--accent);font-size:clamp(10px,2.2vw,11.5px);padding-bottom:4px}
.cal-day{aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;border-radius:50%;position:relative;color:var(--ink)}
.cal-wedding{color:${isDarkTpl ? '#0e1d3d' : '#fff'};font-weight:700}
.cal-wedding svg{position:absolute;inset:0;width:100%;height:100%;color:var(--primary);z-index:0}
.cal-wedding span{position:relative;z-index:1;font-size:clamp(11px,2.4vw,12.5px)}

/* Scratch Cards (Single Rect, Single Big Glitter Heart, 3-Heart Foil Trio) */
.scratch-single{position:relative;width:min(92vw,340px);aspect-ratio:16/11;margin:0 auto;border-radius:24px;overflow:hidden;border:2px solid var(--accent);box-shadow:0 18px 40px rgba(0,0,0,.18);background:var(--surface)}
.scratch-big-heart{position:relative;width:min(88vw,310px);aspect-ratio:1/0.92;margin:0 auto;background:var(--surface);-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 92'%3E%3Cpath fill='%23000' d='M50 88 C50 88 4 58 4 27 C4 11 17 2 30 2 C39 2 46 7 50 14 C54 7 61 2 70 2 C83 2 96 11 96 27 C96 58 50 88 50 88 Z'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 92'%3E%3Cpath fill='%23000' d='M50 88 C50 88 4 58 4 27 C4 11 17 2 30 2 C39 2 46 7 50 14 C54 7 61 2 70 2 C83 2 96 11 96 27 C96 58 50 88 50 88 Z'/%3E%3C/svg%3E") center/contain no-repeat;filter:drop-shadow(0 14px 26px rgba(0,0,0,.22))}
.scratch-big-heart .scratch-secret{padding:10px 26px 34px}
.scratch-secret{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:var(--primary);font-family:var(--font-serif);padding:12px;text-align:center}
.scratch-cv{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none}
.scratch-trio{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(8px,2.2vw,18px);max-width:540px;margin:0 auto;filter:drop-shadow(0 8px 14px rgba(0,0,0,.16))}
.scratch-heart-box{position:relative;aspect-ratio:1/0.92;background:var(--surface);margin:0 auto;width:100%;max-width:168px;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 92'%3E%3Cpath fill='%23000' d='M50 88 C50 88 4 58 4 27 C4 11 17 2 30 2 C39 2 46 7 50 14 C54 7 61 2 70 2 C83 2 96 11 96 27 C96 58 50 88 50 88 Z'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 92'%3E%3Cpath fill='%23000' d='M50 88 C50 88 4 58 4 27 C4 11 17 2 30 2 C39 2 46 7 50 14 C54 7 61 2 70 2 C83 2 96 11 96 27 C96 58 50 88 50 88 Z'/%3E%3C/svg%3E") center/contain no-repeat}
.scratch-heart-box .scratch-secret{padding:6px 10px 18px}.scratch-heart-box .scratch-secret strong{font-size:clamp(14px,3.6vw,24px);color:var(--primary)}
.scratch-actions{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:18px}

/* Buttons */
.pill-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:clamp(10px,2.2vw,12px) clamp(18px,4vw,24px);border-radius:999px;border:1.5px solid var(--primary);background:var(--primary);color:${isDarkTpl ? '#0e1d3d' : '#fffaf2'};font-family:var(--font-body);font-size:clamp(12.5px,2.4vw,13.5px);font-weight:600;text-decoration:none;cursor:pointer;transition:transform .16s ease,opacity .16s ease;position:relative;z-index:2}
.pill-btn:hover{transform:translateY(-2px);opacity:.94}
.pill-btn.ghost{background:transparent;color:var(--primary);border-color:color-mix(in srgb,var(--primary) 55%,transparent)}

/* Countdown (distinct per theme) */
.cd-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(6px,2vw,16px);max-width:600px;margin:0 auto}
@media(max-width:340px){.cd-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
.cd-box{background:var(--surface);border:1.5px solid color-mix(in srgb,var(--accent) 55%,transparent);border-radius:clamp(12px,3vw,18px);padding:clamp(12px,3vw,20px) 6px;box-shadow:0 10px 24px rgba(0,0,0,${isDarkTpl ? '.25' : '.06'})}
.cd-hindi_patrika .cd-box{background:linear-gradient(160deg,#c8643c,#9e2c2b);color:#fff;border-color:#e9bc74}
.cd-hindi_patrika .cd-box span,.cd-hindi_patrika .cd-box label{color:#fff7e8}
.cd-midnight_navy .cd-box{background:transparent;border:none;border-top:1px solid rgba(212,182,121,.5);border-bottom:1px solid rgba(212,182,121,.5);border-radius:0;box-shadow:none}
.cd-box span{display:block;font-family:var(--font-serif);font-size:clamp(24px,6vw,46px);font-weight:700;color:var(--primary);line-height:1}
.cd-box label{display:block;font-size:clamp(9.5px,2vw,11.5px);letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-top:6px}

/* Couple */
.couple-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(18px,4vw,36px);max-width:820px;margin:0 auto}
@media(max-width:620px){.couple-grid{grid-template-columns:1fr}}
.person-card{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px}
.arch-frame{width:min(74vw,260px);aspect-ratio:4/5;border-radius:160px 160px 18px 18px;overflow:hidden;border:3px solid var(--accent);box-shadow:0 18px 40px rgba(0,0,0,.16);padding:5px;background:var(--surface)}
.arch-scalloped{border-radius:50% 50% 18px 18px / 34% 34% 18px 18px;border:4px double #c99742}
.arch-frame img{width:100%;height:100%;object-fit:cover;border-radius:inherit}
.person-role{font-size:10.5px;letter-spacing:.22em;text-transform:uppercase;color:var(--accent);font-weight:700;margin-top:8px}
.person-name{font-family:var(--font-serif);font-size:clamp(21px,4vw,26px);color:var(--primary)}
.person-parents{font-size:clamp(12px,2.2vw,13px);color:var(--accent);font-weight:600}
.person-bio{font-size:clamp(13.5px,2.2vw,15px);color:var(--muted);max-width:320px}

/* ═════════ 5 DISTINCT EVENT LAYOUTS ═════════ */
/* 1) Udaipur Peacock-Teal Curtain Pavilions */
.events-band{background:linear-gradient(180deg,#0f6e86,#0a4859 55%,#0e6379);color:#fffaf2;padding:clamp(48px,7vw,84px) 16px;text-align:center;position:relative;scroll-margin-top:72px}
.events-band .sec-kicker{color:#f5d58e}.events-band .sec-title{color:#fff7eb;margin-bottom:24px}
.pav-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:26px;max-width:960px;margin:0 auto}
.pav-card{position:relative}
.pav-dome{height:38px;width:62%;margin:0 auto -6px;background:linear-gradient(180deg,#f59cb4,#c94370);border:2px solid #e6be6c;border-radius:100px 100px 0 0;position:relative;z-index:2}
.pav-inner{position:relative;background:#fbf4e8;color:#3d1a22;border:3px solid #d9ab56;border-radius:18px;overflow:hidden;min-height:220px;box-shadow:0 20px 44px rgba(0,0,0,.32)}
.pav-content{padding:26px 20px;text-align:center}
.pav-curtain{position:absolute;inset:0;z-index:4;background:repeating-linear-gradient(90deg,var(--pav) 0 24px,color-mix(in srgb,var(--pav) 82%,#000) 24px 44px);color:#fff8ea;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;cursor:pointer;transition:transform .85s cubic-bezier(.76,0,.24,1);border-bottom:4px solid #e6be6c}
.pav-curtain-lbl{font-family:var(--font-script);font-size:clamp(34px,7vw,44px);text-shadow:0 4px 12px rgba(0,0,0,.4)}
.pav-curtain small{font-size:11px;letter-spacing:.18em;text-transform:uppercase;opacity:.88}
.pav-card.lifted .pav-curtain{transform:translateY(-94%)}

/* 2) Sage Garden Numbered Vertical Node Timeline */
.num-timeline{max-width:680px;margin:0 auto;display:flex;flex-direction:column;gap:22px;position:relative;text-align:left}
.num-timeline::before{content:"";position:absolute;left:22px;top:12px;bottom:12px;width:1.5px;background:color-mix(in srgb,var(--primary) 35%,transparent)}
.num-ev{display:grid;grid-template-columns:46px minmax(0,1fr);gap:18px;align-items:start}
.num-node{width:46px;height:46px;border-radius:50%;background:var(--primary);color:#fff;font-family:var(--font-serif);font-size:16px;font-weight:700;display:flex;align-items:center;justify-content:center;position:relative;z-index:2;border:3px solid var(--bg)}
.num-body{padding:6px 0 18px;border-bottom:1px solid color-mix(in srgb,var(--accent) 32%,transparent)}

/* 3) Temple Royal Stacked Gold-Arched Maroon Dome Cards */
.dome-stack{max-width:540px;margin:0 auto;display:flex;flex-direction:column;gap:26px}
.dome-card{background:linear-gradient(165deg,#6f1420,#41070d);color:#fff3df;border:2.5px solid #d9a848;border-radius:140px 140px 18px 18px;padding:34px 24px 26px;text-align:center;position:relative;box-shadow:0 18px 42px rgba(60,10,15,.26)}
.dome-finial{width:38px;height:38px;border-radius:50%;background:#d9a848;color:#3d070c;display:flex;align-items:center;justify-content:center;margin:-54px auto 14px;border:3px solid #fff6e6}
.dome-card .ev-meta{color:#f4cf7e}.dome-card .ev-title{color:#fff7e8}.dome-card .ev-venue span,.dome-card .ev-attire{color:rgba(255,238,210,.84)}.dome-card .ev-map-btn{color:#f5d27e}

/* 4) Midnight Navy Minimal Gold-Hairline List */
.hairline-events{max-width:740px;margin:0 auto;border-top:1px solid rgba(212,182,121,.45)}
.hl-ev{display:grid;grid-template-columns:160px minmax(0,1fr);gap:20px;padding:22px 10px;border-bottom:1px solid rgba(212,182,121,.35);text-align:left;align-items:center}
@media(max-width:560px){.hl-ev{grid-template-columns:1fr;gap:6px}}
.hl-date{font-family:var(--font-serif);font-size:16px;color:var(--primary);font-weight:700}.hl-date small{display:block;font-size:12px;color:var(--muted);font-weight:400;margin-top:2px}

/* 5) Heritage Palace Wide Sandstone Grid */
.sandstone-band{max-width:100%;background:linear-gradient(180deg,#f3e6cf,#ebd7b8);border-top:1px solid #d4ae6d;border-bottom:1px solid #d4ae6d}
.sand-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px;max-width:1040px;margin:0 auto}
.sand-card{background:#fffaf0;border:1.5px solid #c99742;border-radius:16px;padding:24px 18px;text-align:center;box-shadow:0 12px 26px rgba(80,40,20,.08)}
.sand-ic{width:46px;height:46px;border-radius:50%;background:rgba(127,20,34,.09);color:var(--primary);display:flex;align-items:center;justify-content:center;margin:0 auto 10px}

/* 6) Pearl Blush / Hindi Patrika Alternating Spine */
.ev-timeline{position:relative;max-width:960px;margin:0 auto;display:flex;flex-direction:column;gap:clamp(14px,3vw,24px);text-align:left}
.ev-timeline::before{content:"";position:absolute;left:18px;top:12px;bottom:12px;width:2px;background:linear-gradient(180deg,transparent,var(--accent),var(--primary),transparent)}
.ev-card{display:grid;grid-template-columns:38px minmax(0,1fr);gap:12px;align-items:start;position:relative}
.ev-node{width:38px;height:38px;border-radius:50%;background:var(--surface);border:2px solid var(--accent);color:var(--primary);display:flex;align-items:center;justify-content:center;position:relative;z-index:2}
.ev-body{background:var(--surface);border:1.5px solid color-mix(in srgb,var(--accent) 50%,transparent);border-radius:18px;padding:clamp(16px,3.2vw,24px);box-shadow:0 12px 30px rgba(0,0,0,.07)}
.ev-patrika .ev-body{border-top:5px solid #e08724;border-radius:42px 42px 14px 14px}
@media(min-width:860px){
  .ev-timeline::before{left:50%;transform:translateX(-50%)}
  .ev-card{grid-template-columns:minmax(0,1fr) 48px minmax(0,1fr);gap:20px;align-items:center}
  .ev-card .ev-node{grid-column:2;justify-self:center;width:46px;height:46px}
  .ev-card:nth-child(odd) .ev-body{grid-column:1;text-align:right}
  .ev-card:nth-child(even) .ev-body{grid-column:3;text-align:left}
  .ev-card:nth-child(odd) .ev-actions{justify-content:flex-end}
}

.ev-meta{font-size:clamp(11px,2vw,12px);font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--accent)}
.ev-title{font-family:var(--font-serif);font-size:clamp(20px,3.6vw,28px);color:var(--primary);margin:4px 0}
.ev-venue{font-size:clamp(13.5px,2.2vw,15px);font-weight:600}.ev-venue span{font-weight:400;color:var(--muted)}
.ev-attire{font-size:clamp(12px,2vw,13.5px);color:var(--muted);margin-top:6px}
.ev-actions{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:10px}
.pav-content .ev-actions,.dome-card .ev-actions,.sand-card .ev-actions{justify-content:center}
.ev-map-btn{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--primary);text-decoration:none;border-bottom:1.5px solid currentColor;padding-bottom:2px}
.ev-ics-btn{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:999px;border:1px solid color-mix(in srgb,var(--accent) 55%,transparent);background:color-mix(in srgb,var(--accent) 14%,transparent);color:inherit;font-size:11px;font-weight:600;cursor:pointer}

/* ═════════ GALLERY (GRID / MEDALLIONS / CURVED ARC / SWIPE CAROUSEL) ═════════ */
.gal-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(10px,2.2vw,18px)}
@media(max-width:600px){
  .gal-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .gal-grid > .gal-item:last-child:nth-child(odd){grid-column:1 / -1;justify-self:center;width:min(62%,210px)}
}
@media(max-width:340px){.gal-grid{grid-template-columns:1fr}}
.gal-arc{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:8px 0}
@media(min-width:740px){
  .gal-arc{display:flex;justify-content:center;align-items:flex-end;gap:18px;flex-wrap:wrap;padding:30px 10px 18px}
  .gal-arc .gal-item{width:clamp(185px,20vw,235px)}
  .gal-arc .gal-arc-0{transform:rotate(-7deg) translateY(16px)}
  .gal-arc .gal-arc-1{transform:rotate(0) translateY(-14px) scale(1.07);z-index:2}
  .gal-arc .gal-arc-2{transform:rotate(7deg) translateY(16px)}
  .gal-arc .gal-item:hover{transform:rotate(0) translateY(-16px) scale(1.09);z-index:5}
}
.gal-item{background:var(--surface);border:1.5px solid color-mix(in srgb,var(--accent) 52%,transparent);border-radius:16px;padding:clamp(5px,1.4vw,8px);box-shadow:0 14px 30px rgba(0,0,0,${isDarkTpl ? '.26' : '.1'});cursor:pointer;transition:transform .3s ease}
.gal-img-box{overflow:hidden;border-radius:11px;background:${isDarkTpl ? '#0f2042' : '#fffaf2'};display:flex;align-items:center;justify-content:center}
.gal-item img{width:100%;aspect-ratio:4/5;object-fit:cover}
.gal-art-box{background:radial-gradient(circle at 50% 45%,${isDarkTpl ? '#1d3668,#0e1d3d' : '#fffdf8,var(--bg)'});padding:12px}.gal-art-box img{object-fit:contain;padding:4px}
.gal-medallion{background:transparent;border:none;box-shadow:none}
.gal-medallion .gal-img-box{border-radius:50%;aspect-ratio:1/1;border:4px solid var(--accent);box-shadow:0 14px 28px rgba(0,0,0,.15);padding:10px;background:#fffaf2}
.gal-medallion img{border-radius:50%;aspect-ratio:1/1}
.gal-item figcaption{font-family:var(--font-serif);font-size:clamp(12.5px,2.2vw,14.5px);color:var(--muted);padding:7px 4px 2px}

/* Swipeable Horizontal Carousel w/ Dots */
.car-wrap{position:relative;max-width:440px;margin:0 auto;overflow:hidden;border-radius:20px}
.car-track{display:flex;transition:transform .48s cubic-bezier(.22,1,.36,1)}
.car-slide{flex:0 0 100%;margin:0;border-radius:20px}
.car-arrow{position:absolute;top:44%;transform:translateY(-50%);width:36px;height:36px;border-radius:50%;border:1px solid var(--accent);background:rgba(14,20,30,.68);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:5}
.car-prev{left:10px}.car-next{right:10px}
.car-dots{display:flex;justify-content:center;gap:8px;margin-top:12px}
.car-dots button{width:9px;height:9px;border-radius:50%;border:1px solid var(--accent);background:transparent;cursor:pointer;padding:0}
.car-dots button.active{background:var(--primary);width:24px;border-radius:99px}

/* Swatches, Women/Men Dress Code, Guide, Stay & Gifts */
.swatch-rod-wrap{max-width:440px;margin:0 auto 24px}
.swatch-rod{height:5px;border-radius:99px;background:linear-gradient(90deg,transparent,#c99a49,#e6be6c,#c99a49,transparent)}
.swatch-row{display:flex;justify-content:space-around;gap:8px;padding:0 12px}
.swatch-drape{display:flex;flex-direction:column;align-items:center;gap:5px}
.swatch-drape span{display:block;width:clamp(38px,10vw,54px);height:clamp(58px,13vw,78px);border-radius:0 0 26px 26px;border:1px solid rgba(0,0,0,.12);box-shadow:0 10px 18px rgba(0,0,0,.14)}
.swatch-drape small{font-size:11px;color:var(--muted);font-weight:600}
.wm-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;max-width:640px;margin:0 auto 24px}
@media(max-width:520px){.wm-grid{grid-template-columns:1fr}}
.wm-card{background:var(--surface);border:1.5px solid color-mix(in srgb,var(--accent) 45%,transparent);border-radius:14px;padding:16px 18px;display:flex;flex-direction:column;gap:5px}
.wm-card strong{font-size:11.5px;letter-spacing:.18em;text-transform:uppercase;color:var(--accent)}
.wm-card span{font-family:var(--font-serif);font-size:16px;color:var(--ink)}

.guide-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(10px,2vw,16px);margin-top:20px}
@media(max-width:760px){.guide-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:340px){.guide-grid{grid-template-columns:1fr}}
.guide-item{background:var(--surface);border:1.5px solid color-mix(in srgb,var(--accent) 45%,transparent);border-radius:18px;padding:clamp(14px,3vw,22px) 12px;display:flex;flex-direction:column;align-items:center;gap:6px;word-break:break-word}
.guide-ic{width:42px;height:42px;border-radius:50%;background:color-mix(in srgb,var(--accent) 18%,transparent);color:var(--primary);display:flex;align-items:center;justify-content:center;margin:0 auto}
.guide-item strong{font-family:var(--font-serif);font-size:clamp(15.5px,2.6vw,18px);color:var(--primary)}.guide-item span{font-size:clamp(11.5px,2vw,13px);color:var(--muted)}
.dress-pill{display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center;margin:8px auto 12px;padding:10px 18px;border-radius:20px;background:color-mix(in srgb,var(--accent) 15%,var(--surface));border:1px solid color-mix(in srgb,var(--accent) 45%,transparent);font-size:clamp(12.5px,2.3vw,14px);color:var(--ink)}
.stay-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:18px;max-width:760px;margin:0 auto}
.stay-card{display:flex;flex-direction:column;align-items:center;gap:8px}
.stay-card h3{font-family:var(--font-serif);font-size:22px;color:var(--primary)}.stay-card p{font-size:14px;color:var(--muted);position:relative;z-index:2}
.promo-pill{margin-top:4px;padding:5px 12px;border-radius:999px;background:color-mix(in srgb,var(--accent) 20%,transparent);border:1px dashed var(--accent);font-size:12px;color:var(--ink);display:inline-flex;align-items:center;gap:6px;cursor:pointer}

/* Wishes 2-Tab Switcher (Hindi Patrika) */
.wish-tabs{display:inline-flex;gap:6px;margin-bottom:14px;background:color-mix(in srgb,var(--accent) 15%,transparent);padding:4px;border-radius:999px;position:relative;z-index:2}
.wish-tab{padding:6px 14px;border-radius:999px;border:none;background:transparent;color:var(--primary);font-size:12px;font-weight:700;cursor:pointer}
.wish-tab.active{background:var(--primary);color:#fffaf2}

/* RSVP & Map */
.split-rsvp{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(16px,3vw,24px);text-align:left;align-items:stretch}
.split-rsvp.rsvp-solo{grid-template-columns:minmax(0,560px);justify-content:center}
@media(max-width:820px){.split-rsvp{grid-template-columns:1fr}}
.map-card{background:var(--surface);border:1.5px solid color-mix(in srgb,var(--accent) 55%,transparent);border-radius:20px;overflow:hidden;display:flex;flex-direction:column;min-height:clamp(280px,42vh,380px)}
.map-card iframe{width:100%;flex:1;min-height:220px;border:0}
.map-foot{padding:14px 16px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;font-size:13px}
.rsvp-card{max-width:none;margin:0}
.rsvp-form{display:flex;flex-direction:column;gap:12px;position:relative;z-index:2}
.rsvp-form input,.rsvp-form select,.rsvp-form textarea,.wishes-card .rsvp-form input,.wishes-card .rsvp-form textarea{width:100%;min-width:0;padding:11px 13px;border-radius:11px;border:1.5px solid color-mix(in srgb,var(--accent) 45%,transparent);background:${isDarkTpl ? '#f6f0e4' : 'color-mix(in srgb,var(--bg) 55%,#fff)'};color:${isDarkTpl ? '#142038' : 'var(--ink)'};font-family:var(--font-body);font-size:14px;outline:none}
.rsvp-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}@media(max-width:420px){.rsvp-row{grid-template-columns:1fr}}
.rsvp-events{display:flex;flex-wrap:wrap;gap:8px}.rsvp-check{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:999px;background:color-mix(in srgb,var(--accent) 16%,transparent);font-size:12px;cursor:pointer}.rsvp-check input{width:auto}
.rsvp-msg{font-size:13px;font-weight:600;color:var(--primary);min-height:18px}
.wishes-card{text-align:left}.wish-list{margin-top:16px;display:flex;flex-direction:column;gap:10px;position:relative;z-index:2}
.wish-item{padding:12px 14px;border-radius:12px;background:color-mix(in srgb,var(--bg) 75%,var(--surface));border:1px solid color-mix(in srgb,var(--accent) 30%,transparent);font-size:13.5px}
.wish-item strong{color:var(--primary);display:block;font-family:var(--font-serif);font-size:16px}

/* Dividers & Footer */
.motif-lotus{width:clamp(46px,9vw,64px);height:auto;color:var(--primary)}.motif-kalash{width:clamp(42px,8vw,58px);height:auto;color:var(--accent);margin:0 auto 10px}
.motif-divider{display:flex;align-items:center;justify-content:center;gap:12px;max-width:300px;margin:0 auto 18px;color:var(--accent)}
.motif-divider span{flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--accent),transparent)}.motif-divider .motif-lotus{width:34px;color:var(--accent)}
footer{padding:48px 20px 92px;text-align:center;color:var(--muted);position:relative;z-index:5}
.foot-names{font-family:var(--font-script);font-size:clamp(34px,7vw,48px);color:var(--primary);margin:8px 0}.foot-sign{font-family:var(--font-serif);font-size:17px;color:var(--ink)}
.foot-credit{margin-top:18px;font-size:11.5px;opacity:.72}.foot-credit a{color:var(--primary);text-decoration:none;border-bottom:1px dotted currentColor}

/* Lightbox */
.lb-modal{display:none;position:fixed;inset:0;z-index:1200;background:rgba(8,6,10,.92);backdrop-filter:blur(6px);align-items:center;justify-content:center;padding:20px}
.lb-modal.open{display:flex}.lb-inner{position:relative;max-width:min(92vw,720px);max-height:88vh;display:flex;flex-direction:column;align-items:center;gap:12px}
.lb-inner img{max-width:100%;max-height:72vh;border-radius:14px;border:2px solid var(--accent);object-fit:contain;background:${isDarkTpl ? '#0e1d3d' : '#fffaf2'}}
.lb-cap{color:#f7eee0;font-family:var(--font-serif);font-size:17px;text-align:center}
.lb-btn,.lb-close{position:fixed;width:40px;height:40px;border-radius:50%;border:1.5px solid rgba(255,240,210,.5);background:rgba(15,12,18,.75);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center}
.lb-btn{top:50%;transform:translateY(-50%)}.lb-prev{left:14px}.lb-next{right:14px}.lb-close{top:16px;right:16px}
/* ═════════ LIVING AMBIENT MOTION (60fps GPU, Reduced-Motion Safe) ═════════ */
@keyframes jhulaSway{0%,100%{transform:rotate(-2.4deg) translateY(0)}50%{transform:rotate(2.4deg) translateY(-4px)}}
@keyframes softFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes baraatMarch{0%,100%{transform:translateX(-7px) translateY(0)}25%{transform:translateX(-2px) translateY(-3px)}50%{transform:translateX(7px) translateY(0)}75%{transform:translateX(2px) translateY(-3px)}}
@keyframes silkSway{0%,100%{transform:rotate(-2.6deg)}50%{transform:rotate(2.6deg)}}
@keyframes frameBreathe{0%,100%{transform:scale(1)}50%{transform:scale(1.018)}}
@keyframes goldGlow{0%,100%{transform:scale(1);filter:${isDarkTpl ? 'brightness(1.22) contrast(1.08) saturate(1.18) drop-shadow(0 2px 8px rgba(212,182,121,.34))' : 'contrast(1.05) drop-shadow(0 2px 6px rgba(201,154,73,.16))'}}50%{transform:scale(1.04);filter:${isDarkTpl ? 'brightness(1.32) contrast(1.1) saturate(1.24) drop-shadow(0 4px 16px rgba(235,204,132,.62))' : 'contrast(1.08) drop-shadow(0 4px 14px rgba(201,154,73,.38))'}}}
@keyframes heartBeat{0%,100%{transform:scale(1)}14%{transform:scale(1.14)}28%{transform:scale(1)}42%{transform:scale(1.09)}60%{transform:scale(1)}}
@keyframes haloPulse{0%,100%{box-shadow:0 8px 22px color-mix(in srgb,var(--accent) 28%,transparent),0 0 0 0 color-mix(in srgb,var(--accent) 34%,transparent)}50%{box-shadow:0 10px 26px color-mix(in srgb,var(--accent) 44%,transparent),0 0 0 9px transparent}}
@keyframes curtainBreathe{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@keyframes backdropDrift{0%,100%{background-position-x:center}50%{background-position-x:calc(50% + 6px)}}

.udaipur-swing-art{transform-origin:50% 3%;animation:jhulaSway 5.8s ease-in-out infinite;will-change:transform}
.hero-frame-art{transform-origin:50% 25%;animation:frameBreathe 9.5s ease-in-out infinite;will-change:transform}
.ganesha-art{animation:goldGlow 4.4s ease-in-out infinite;will-change:transform,filter}
.couple-spot-art{animation:softFloat 6.2s ease-in-out infinite;will-change:transform}
.couple-spot-cameo .couple-spot-art{animation:none}
.couple-spot-cameo{animation:softFloat 6.8s ease-in-out infinite;will-change:transform}
.garden-fountain-art{animation:softFloat 7.2s ease-in-out infinite;will-change:transform}
.hands-divider{animation:softFloat 6.4s ease-in-out infinite;will-change:transform}
.baraat-divider{animation:baraatMarch 5.2s ease-in-out infinite;will-change:transform}
.swatch-drape{transform-origin:top center;animation:silkSway 4.8s ease-in-out infinite;will-change:transform}
.swatch-drape:nth-child(2){animation-delay:-0.9s;animation-duration:5.3s}
.swatch-drape:nth-child(3){animation-delay:-1.7s;animation-duration:4.5s}
.swatch-drape:nth-child(4){animation-delay:-2.5s;animation-duration:5.7s}
.swatch-drape:nth-child(5){animation-delay:-3.2s;animation-duration:5.0s}
.cal-wedding svg{animation:heartBeat 2.4s ease-in-out infinite;transform-origin:center}
.pull-lotus,.lotus-clasp-btn,.wax-mini,.dome-finial{animation:haloPulse 3.2s ease-in-out infinite}
.pav-card:not(.lifted) .pav-curtain{animation:curtainBreathe 4.2s ease-in-out infinite}
.pav-card:nth-child(2):not(.lifted) .pav-curtain{animation-delay:-1.1s}
.pav-card:nth-child(3):not(.lifted) .pav-curtain{animation-delay:-2.2s}
.pav-card:nth-child(4):not(.lifted) .pav-curtain{animation-delay:-3.1s}
.hero-udaipur{animation:backdropDrift 16s ease-in-out infinite;background-position-y:calc(100% + var(--sy,0px) * 0.14)}
.hero-palace-bleed{background-position-y:calc(100% + var(--sy,0px) * 0.12)}
.bg-mandala-fixed{margin-top:calc(var(--sy,0px) * -0.06)}

@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms !important;transition-duration:.01ms !important}.reveal{opacity:1 !important;transform:none !important}}
</style>
</head>
<body class="gate-locked tpl-${tpl.id} anim-${esc(cfg.scrollAnim || 'fade_up')}">
<div class="scroll-bar" id="scrollBar"></div>
<canvas id="fxCanvas" aria-hidden="true"></canvas>
<canvas id="confettiCanvas" aria-hidden="true"></canvas>
${mandalaSvg(0.14).replace('class="motif-mandala"', 'class="bg-mandala-fixed"')}

${buildGateMarkup(cfg, tpl, weddingDateLabel)}

${(() => {
  const mode = cfg.showMiniNav === false ? 'off' : (cfg.navMode || 'corner');
  if (mode === 'off') return '';
  const navLinks = [
    `<a href="#top">${isHi ? 'प्रारंभ' : 'Home'}</a>`,
    cfg.showInvite !== false ? `<a href="#sec-invite">${isHi ? 'निमंत्रण' : 'Invite'}</a>` : '',
    cfg.showEvents !== false ? `<a href="#sec-events">${isHi ? 'कार्यक्रम' : 'Events'}</a>` : '',
    cfg.showStory ? `<a href="#sec-couple">${isHi ? 'परिचय' : 'Couple'}</a>` : '',
    cfg.showGallery ? `<a href="#sec-gallery">${isHi ? 'गैलरी' : 'Gallery'}</a>` : '',
    cfg.showRsvp ? `<a href="#sec-rsvp">RSVP</a>` : ''
  ].filter(Boolean).join('\n  ');
  if (mode === 'bar') {
    return `<nav class="mini-nav" aria-label="Invitation sections">\n  ${navLinks}\n</nav>`;
  }
  return `<button type="button" class="corner-menu-fab" id="cornerMenuBtn" aria-label="Open invitation menu" aria-expanded="false">${svgIcon('menu', 18)}</button>
<nav class="corner-drawer" id="cornerDrawer" aria-label="Invitation sections">\n  ${navLinks}\n</nav>`;
})()}

${cfg.showMusicFab !== false ? `<button type="button" class="music-fab" id="musicFab" aria-label="Toggle music">
  <span class="music-disc" id="musicDiscIcon">${svgIcon('music', 14)}</span>
  <span class="music-meta">
    <span class="music-title">${esc(cfg.songTitle || 'Wedding Melody')}</span>
    <span class="music-artist" id="musicStatusText">${esc(cfg.songArtist || 'Tap to play')}</span>
  </span>
</button>` : ''}

<main id="top">
  ${renderHero()}
  ${orderedBody}
</main>

<footer>
  ${kalashSvg()}
  ${dividerSvg()}
  <div class="foot-names">${esc(cfg.brideName)} &amp; ${esc(cfg.groomName)}</div>
  <div class="foot-sign">${esc(cfg.familySignoff)}</div>
  ${cfg.showCreatorCredit ? `<div class="foot-credit">Created with <a href="https://alltoolsinone.com/tools/wedding-website-generator.html" target="_blank" rel="noopener">AllToolsInOne Wedding Website Generator</a></div>` : ''}
</footer>

<div class="lb-modal" id="lbModal" role="dialog" aria-label="Gallery Photo Viewer">
  <button type="button" class="lb-close" id="lbClose" aria-label="Close">${svgIcon('close', 18)}</button>
  <button type="button" class="lb-btn lb-prev" id="lbPrev" aria-label="Previous">${svgIcon('chevL', 20)}</button>
  <div class="lb-inner"><img id="lbImg" src="" alt=""><div class="lb-cap" id="lbCap"></div></div>
  <button type="button" class="lb-btn lb-next" id="lbNext" aria-label="Next">${svgIcon('chevR', 20)}</button>
</div>

<script>
const CFG=${runtimeData};
(function(){
  const gate=document.getElementById('invGate'),openBtn=document.getElementById('openGateBtn'),skipBtn=document.getElementById('skipGateBtn');
  const musicFab=document.getElementById('musicFab'),musicStatus=document.getElementById('musicStatusText');
  const defaultArtist=musicStatus?musicStatus.textContent:'Instrumental';
  let playing=false,audioEl=null,ac=null,chordTimer=null,droneGain=null,step=0;
  const MELODY=[293.66,329.63,369.99,415.30,440.00,493.88,554.37,587.33];
  const PHRASES=[[0,2,4,5,4,2,1,0],[4,5,6,7,6,4,2,4],[2,3,4,6,5,4,2,1],[0,1,2,4,2,1,0,0]];
  function setMusicUi(on,label){if(musicFab)musicFab.classList.toggle('playing',!!on);if(musicStatus)musicStatus.textContent=label||defaultArtist;}
  function startAudio(){
    if(playing)return;
    const src=CFG.audioDataUrl||CFG.audioUrl;
    if((CFG.audioMode==='upload'||CFG.audioMode==='url')&&src){
      if(!audioEl){audioEl=new Audio(src);audioEl.loop=true;audioEl.volume=0.88;}
      audioEl.play().then(()=>{playing=true;setMusicUi(true,CFG.isHi?'चल रहा है':'Now Playing');}).catch(()=>{setMusicUi(false,CFG.isHi?'चलाने के लिए टैप करें':'Tap to play song');});
      return;
    }
    if(CFG.audioMode==='silent'){setMusicUi(false,CFG.isHi?'म्यूट':'Muted');return;}
    try{
      const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
      if(!ac)ac=new AC();if(ac.state==='suspended')ac.resume();
      if(!droneGain){
        droneGain=ac.createGain();droneGain.gain.setValueAtTime(0.014,ac.currentTime);droneGain.connect(ac.destination);
        const d1=ac.createOscillator();d1.type='triangle';d1.frequency.setValueAtTime(146.83,ac.currentTime);d1.connect(droneGain);d1.start();
        const d2=ac.createOscillator();d2.type='sine';d2.frequency.setValueAtTime(220.00,ac.currentTime);d2.connect(droneGain);d2.start();
      }else droneGain.gain.setTargetAtTime(0.014,ac.currentTime,0.18);
      playing=true;setMusicUi(true,CFG.isHi?'चल रहा है':'Playing Melody');
      const tick=()=>{if(!playing||!ac||ac.state==='closed')return;const ph=PHRASES[Math.floor(step/8)%PHRASES.length],f=MELODY[ph[step%8]],t=ac.currentTime;const o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain(),g2=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(f,t);o2.type='sine';o2.frequency.setValueAtTime(f*2,t);g2.gain.setValueAtTime(0.012,t);g2.gain.exponentialRampToValueAtTime(0.0001,t+1);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.042,t+0.05);g.gain.exponentialRampToValueAtTime(0.0001,t+1.65);o.connect(g);o2.connect(g2);g.connect(ac.destination);g2.connect(ac.destination);o.start(t);o2.start(t);o.stop(t+1.7);o2.stop(t+1.05);step++;};
      tick();chordTimer=setInterval(tick,780);
    }catch(e){}
  }
  function stopAudio(){playing=false;setMusicUi(false,CFG.isHi?'रोका गया':'Paused');if(audioEl){try{audioEl.pause();}catch(e){}}if(droneGain&&ac){try{droneGain.gain.setTargetAtTime(0.0001,ac.currentTime,0.15);}catch(e){}}if(chordTimer){clearInterval(chordTimer);chordTimer=null;}}
  if(musicFab)musicFab.addEventListener('click',()=>playing?stopAudio():startAudio());

  function unlockGate(playMusic){if(gate){gate.classList.add('opened');setTimeout(()=>gate.classList.add('hidden'),1150);}document.body.classList.remove('gate-locked');if(playMusic&&CFG.autoPlayMusic)startAudio();}
  if(openBtn)openBtn.addEventListener('click',()=>unlockGate(true));
  if(skipBtn)skipBtn.addEventListener('click',()=>unlockGate(false));

  // Smooth anchor scroll for both Top Bar & Corner Floating Drawer
  const cBtn=document.getElementById('cornerMenuBtn'),cDraw=document.getElementById('cornerDrawer');
  if(cBtn&&cDraw){
    cBtn.addEventListener('click',e=>{e.stopPropagation();const o=cDraw.classList.toggle('open');cBtn.setAttribute('aria-expanded',String(o));});
    document.addEventListener('click',e=>{if(!cDraw.contains(e.target)&&e.target!==cBtn){cDraw.classList.remove('open');cBtn.setAttribute('aria-expanded','false');}});
  }
  document.querySelectorAll('.mini-nav a[href^="#"],.corner-drawer a[href^="#"]').forEach(a=>{a.addEventListener('click',e=>{const id=a.getAttribute('href').slice(1);const target=id==='top'?document.body:document.getElementById(id);if(target){e.preventDefault();if(cDraw)cDraw.classList.remove('open');if(cBtn)cBtn.setAttribute('aria-expanded','false');if(id==='top')window.scrollTo({top:0,behavior:'smooth'});else target.scrollIntoView({behavior:'smooth',block:'start'});}});});

  // Udaipur Pull-Open Lotus Invitation Letter
  const lpBtn=document.getElementById('lotusPullBtn'),lpCard=document.getElementById('lotusPullCard');
  if(lpBtn&&lpCard)lpBtn.addEventListener('click',()=>{const open=lpCard.classList.toggle('open');lpBtn.setAttribute('aria-expanded',String(open));});

  // Udaipur Pavilion Curtain-Lift Reveal
  document.querySelectorAll('.pav-curtain').forEach(el=>{const lift=()=>el.closest('.pav-card').classList.toggle('lifted');el.addEventListener('click',lift);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();lift();}});});

  // Swipeable Horizontal Carousel w/ Dots
  const track=document.getElementById('carTrack'),dots=Array.from(document.querySelectorAll('#carDots button'));
  if(track&&dots.length){
    let cur=0,tx0=0;
    const go=i=>{cur=(i+dots.length)%dots.length;track.style.transform='translateX(-'+(cur*100)+'%)';dots.forEach((d,idx)=>d.classList.toggle('active',idx===cur));};
    dots.forEach((d,i)=>d.addEventListener('click',()=>go(i)));
    document.getElementById('carPrev')?.addEventListener('click',()=>go(cur-1));
    document.getElementById('carNext')?.addEventListener('click',()=>go(cur+1));
    track.addEventListener('touchstart',e=>{tx0=e.touches[0].clientX;},{passive:true});
    track.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx0;if(Math.abs(dx)>40)go(dx<0?cur+1:cur-1);},{passive:true});
  }

  // Confetti burst on Scratch Heart reveal!
  function burstConfetti(){
    const cv=document.getElementById('confettiCanvas');if(!cv)return;
    cv.width=window.innerWidth;cv.height=window.innerHeight;
    const ctx=cv.getContext('2d'),cols=[CFG.accent||'#d4b679',CFG.primary||'#8c2447','#f6e3b4','#f4a6b8','#fff'];
    const bits=Array.from({length:65},()=>({x:cv.width/2+(Math.random()-0.5)*140,y:cv.height*0.42,vx:(Math.random()-0.5)*12,vy:-6-Math.random()*8,r:3+Math.random()*4,rot:Math.random()*6,vr:(Math.random()-0.5)*0.3,c:cols[Math.floor(Math.random()*cols.length)]}));
    let frames=0;(function anim(){ctx.clearRect(0,0,cv.width,cv.height);bits.forEach(b=>{b.vy+=0.26;b.x+=b.vx;b.y+=b.vy;b.rot+=b.vr;ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.rot);ctx.fillStyle=b.c;ctx.globalAlpha=Math.max(0,1-frames/95);ctx.fillRect(-b.r,-b.r/2,b.r*2,b.r);ctx.restore();});if(++frames<96)requestAnimationFrame(anim);else ctx.clearRect(0,0,cv.width,cv.height);})();
  }

  // Scratch Cards
  function initScratch(cv){
    const ctx=cv.getContext('2d'),w=cv.width,h=cv.height,grad=ctx.createLinearGradient(0,0,w,h);
    const isSage=CFG.templateId==='sage_garden';
    grad.addColorStop(0,isSage?'#46634b':(CFG.accent||'#c99742'));grad.addColorStop(0.5,isSage?'#7ea085':'#f3deb0');grad.addColorStop(1,isSage?'#2c4230':(CFG.primary||'#7b1e24'));
    ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
    for(let i=0;i<90;i++){ctx.fillStyle='rgba(255,255,255,'+(0.14+Math.random()*0.32)+')';ctx.beginPath();ctx.arc(Math.random()*w,Math.random()*h,Math.random()*2.6+0.6,0,Math.PI*2);ctx.fill();}
    ctx.fillStyle=isSage?'#f6f8f4':'#4a2511';ctx.font='700 14px Georgia,serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(CFG.isHi?'खुरचें':'Scratch Foil',w/2,h/2);
    let down=false,moves=0,bursted=false;
    const scratch=(cx,cy)=>{const r=cv.getBoundingClientRect(),x=(cx-r.left)*(w/r.width),y=(cy-r.top)*(h/r.height);ctx.globalCompositeOperation='destination-out';ctx.beginPath();ctx.arc(x,y,24,0,Math.PI*2);ctx.fill();if(!bursted&&++moves>16){bursted=true;burstConfetti();}};
    cv.addEventListener('pointerdown',e=>{down=true;scratch(e.clientX,e.clientY);});
    window.addEventListener('pointerup',()=>{down=false;});
    cv.addEventListener('pointermove',e=>{if(down)scratch(e.clientX,e.clientY);});
    cv.addEventListener('touchmove',e=>{e.preventDefault();if(e.touches[0])scratch(e.touches[0].clientX,e.touches[0].clientY);},{passive:false});
  }
  document.querySelectorAll('.scratch-cv').forEach(initScratch);
  const rvBtn=document.getElementById('btnRevealScratch');
  if(rvBtn)rvBtn.addEventListener('click',()=>{document.querySelectorAll('.scratch-cv').forEach(c=>{c.style.transition='opacity .6s';c.style.opacity='0';c.style.pointerEvents='none';});burstConfetti();});

  // Scroll bar, gentle parallax depth & Intersection reveals
  const sb=document.getElementById('scrollBar');
  let scrollRaf=0;
  window.addEventListener('scroll',()=>{
    const h=document.documentElement,st=h.scrollTop,max=Math.max(1,h.scrollHeight-h.clientHeight);
    if(sb)sb.style.width=((st/max)*100).toFixed(1)+'%';
    if(!scrollRaf){scrollRaf=requestAnimationFrame(()=>{document.documentElement.style.setProperty('--sy',Math.min(st,900)+'px');scrollRaf=0;});}
  },{passive:true});
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');io.unobserve(e.target);}});},{threshold:0.14});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // Countdown
  function tickCountdown(){const elD=document.getElementById('cdDays');if(!elD)return;const target=new Date((CFG.weddingDate||'2027-11-22')+'T'+(CFG.weddingTime||'18:30')+':00');const diff=Math.max(0,target.getTime()-Date.now());elD.textContent=String(Math.floor(diff/86400000)).padStart(2,'0');document.getElementById('cdHours').textContent=String(Math.floor((diff%86400000)/3600000)).padStart(2,'0');document.getElementById('cdMins').textContent=String(Math.floor((diff%3600000)/60000)).padStart(2,'0');document.getElementById('cdSecs').textContent=String(Math.floor((diff%60000)/1000)).padStart(2,'0');}
  tickCountdown();setInterval(tickCountdown,1000);

  // Per-event & save-the-date .ics
  function downloadIcsFor(title,isoDate,timeStr,location){
    let dt=String(isoDate||CFG.weddingDate||'2027-11-22').trim();
    if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(dt)){const parsed=new Date(dt);dt=!isNaN(parsed)?parsed.toISOString().slice(0,10):String(CFG.weddingDate||'2027-11-22');}
    const cleanDt=dt.replace(/-/g,'');let hh='18',mm='30';const tm=String(timeStr||CFG.weddingTime||'18:30').match(/(\\d{1,2}):(\\d{2})\\s*(AM|PM)?/i);
    if(tm){let h=parseInt(tm[1],10);if(tm[3]&&tm[3].toUpperCase()==='PM'&&h<12)h+=12;if(tm[3]&&tm[3].toUpperCase()==='AM'&&h===12)h=0;hh=String(h).padStart(2,'0');mm=tm[2];}
    const endH=String(Math.min(23,parseInt(hh,10)+2)).padStart(2,'0'),slug=String(title||'wedding').toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,32);
    const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//AllToolsInOne//WeddingInvite//EN','BEGIN:VEVENT','DTSTART:'+cleanDt+'T'+hh+mm+'00','DTEND:'+cleanDt+'T'+endH+mm+'00','SUMMARY:'+title,'LOCATION:'+(location||CFG.mainVenue||CFG.city),'END:VEVENT','END:VCALENDAR'].join('\\r\\n');
    const a=document.createElement('a');a.download=slug+'.ics';a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  }
  ['btnAddCal','btnCalTop'].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('click',()=>downloadIcsFor(CFG.brideName+' & '+CFG.groomName+' Wedding',CFG.weddingDate,CFG.weddingTime,CFG.mainVenue||CFG.city));});
  document.querySelectorAll('[data-ev-ics]').forEach(btn=>{btn.addEventListener('click',e=>{e.stopPropagation();const ev=(CFG.events||[])[parseInt(btn.getAttribute('data-ev-ics'),10)];if(ev)downloadIcsFor(ev.title+' — '+CFG.brideName+' & '+CFG.groomName,ev.date,ev.time,[ev.venue,ev.address].filter(Boolean).join(', '));});});

  // Promo code copy
  document.querySelectorAll('[data-copy-code]').forEach(btn=>{btn.addEventListener('click',()=>{const code=btn.getAttribute('data-copy-code')||'';const done=()=>{const old=btn.innerHTML;btn.innerHTML='<strong>'+(CFG.isHi?'कॉपी हो गया!':'Copied: '+code)+'</strong>';setTimeout(()=>{btn.innerHTML=old;},1800);};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(code).then(done).catch(done);else{const ta=document.createElement('textarea');ta.value=code;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');}catch(_){}ta.remove();done();}});});

  // Lightbox
  const lbModal=document.getElementById('lbModal'),lbImg=document.getElementById('lbImg'),lbCap=document.getElementById('lbCap'),galCards=Array.from(document.querySelectorAll('.gal-item[data-lb-idx]'));let lbCur=0;
  function showLb(idx){if(!lbModal||!galCards.length)return;lbCur=(idx+galCards.length)%galCards.length;const c=galCards[lbCur],img=c.querySelector('img'),cap=c.querySelector('figcaption');if(lbImg&&img)lbImg.src=img.currentSrc||img.src;if(lbCap)lbCap.textContent=cap?cap.textContent:'';lbModal.classList.add('open');}
  function closeLb(){if(lbModal)lbModal.classList.remove('open');}
  galCards.forEach((c,i)=>{c.addEventListener('click',()=>showLb(i));c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showLb(i);}});});
  document.getElementById('lbClose')?.addEventListener('click',closeLb);document.getElementById('lbPrev')?.addEventListener('click',()=>showLb(lbCur-1));document.getElementById('lbNext')?.addEventListener('click',()=>showLb(lbCur+1));
  lbModal?.addEventListener('click',e=>{if(e.target===lbModal)closeLb();});window.addEventListener('keydown',e=>{if(!lbModal||!lbModal.classList.contains('open'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowLeft')showLb(lbCur-1);if(e.key==='ArrowRight')showLb(lbCur+1);});

  // Wishes (supports 2-tab switcher on Hindi Patrika!)
  let curWTab='love';
  const wKey='wishes_'+CFG.brideName+'_'+CFG.groomName;
  function renderWishes(){
    const box=document.getElementById('wishList');if(!box)return;
    let items=[];try{items=JSON.parse(localStorage.getItem(wKey)||'[]');}catch(e){}
    if(!items.length)items=[{n:CFG.isHi?'शुभचिंतक':'Family & Friends',m:CFG.isHi?'आप दोनों को जीवन भर की ढेर सारी खुशियां और प्यार!':'Wishing you both a lifetime of love, laughter, and magic.',t:'all'}];
    const filtered=document.querySelector('.wish-tabs')?items.filter(x=>curWTab==='all'||(x.t||'love')===curWTab):items;
    box.innerHTML=(filtered.length?filtered:items).slice(0,12).map(x=>'<div class="wish-item"><strong>'+String(x.n).replace(/</g,'&lt;')+'</strong>'+String(x.m).replace(/</g,'&lt;')+'</div>').join('');
  }
  document.querySelectorAll('.wish-tab').forEach(btn=>{btn.addEventListener('click',()=>{curWTab=btn.dataset.wtab;document.querySelectorAll('.wish-tab').forEach(b=>b.classList.toggle('active',b===btn));renderWishes();});});
  renderWishes();
  const wf=document.getElementById('wishForm');
  if(wf)wf.addEventListener('submit',e=>{e.preventDefault();const n=document.getElementById('wishName').value.trim(),m=document.getElementById('wishMsg').value.trim();if(!n||!m)return;let items=[];try{items=JSON.parse(localStorage.getItem(wKey)||'[]');}catch(_){}items.unshift({n,m,t:curWTab});try{localStorage.setItem(wKey,JSON.stringify(items.slice(0,30)));}catch(_){}wf.reset();renderWishes();});

  // RSVP
  const rf=document.getElementById('rsvpForm');
  if(rf)rf.addEventListener('submit',e=>{e.preventDefault();const name=document.getElementById('rsvpName').value.trim(),status=document.getElementById('rsvpStatus').value,guests=document.getElementById('rsvpGuests').value||'1',meal=document.getElementById('rsvpMeal').value;const evs=Array.from(rf.querySelectorAll('input[name="rsvpEv"]:checked')).map(c=>c.value).join(', ');const msg=document.getElementById('rsvpMsg');const txt='RSVP for '+CFG.brideName+' & '+CFG.groomName+' Wedding\\nName: '+name+'\\nResponse: '+status+'\\nGuests: '+guests+'\\nMeal: '+meal+(evs?'\\nEvents: '+evs:'');if(CFG.whatsappNumber){window.open('https://wa.me/'+CFG.whatsappNumber+'?text='+encodeURIComponent(txt),'_blank','noopener');if(msg)msg.textContent=CFG.isHi?'WhatsApp खुल गया है — संदेश भेज दें!':'Opening WhatsApp with your RSVP...';}else if(msg){msg.textContent=CFG.isHi?'धन्यवाद! आपका RSVP सहेज लिया गया है।':'Thank you. Your RSVP has been recorded.';}});

  // Falling Petals / Marigolds / Sparkles
  const fc=document.getElementById('fxCanvas');
  if(fc&&CFG.fx&&CFG.fx!=='none'){
    const fx=fc.getContext('2d'),resize=()=>{fc.width=window.innerWidth;fc.height=window.innerHeight;};resize();window.addEventListener('resize',resize);
    const cols=CFG.fx==='marigold'?['#f59e0b','#fbbf24','#f97316','#fde047']:CFG.fx==='sparkles'?['#f5d78e','#fff3cc','#d4a13f']:['#f4a6b8','#fbcfe8','#d96b88','#fce7f3'];
    const parts=Array.from({length:CFG.fx==='sparkles'?24:20},()=>({x:Math.random()*window.innerWidth,y:Math.random()*window.innerHeight,r:CFG.fx==='sparkles'?1.4+Math.random()*2.3:4+Math.random()*4.5,vy:0.5+Math.random()*1,vx:(Math.random()-0.5)*0.55,rot:Math.random()*Math.PI*2,vr:(Math.random()-0.5)*0.03,c:cols[Math.floor(Math.random()*cols.length)]}));
    function drawFx(){fx.clearRect(0,0,fc.width,fc.height);parts.forEach(p=>{p.y+=p.vy;p.x+=p.vx+Math.sin(p.y*0.015)*0.32;p.rot+=p.vr;if(p.y>fc.height+16){p.y=-16;p.x=Math.random()*fc.width;}fx.save();fx.translate(p.x,p.y);fx.rotate(p.rot);fx.fillStyle=p.c;fx.globalAlpha=CFG.fx==='sparkles'?0.7:0.52;if(CFG.fx==='sparkles'){fx.beginPath();fx.arc(0,0,p.r,0,Math.PI*2);fx.fill();}else{fx.beginPath();fx.ellipse(0,0,p.r*1.2,p.r*0.65,0,0,Math.PI*2);fx.fill();}fx.restore();});requestAnimationFrame(drawFx);}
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
