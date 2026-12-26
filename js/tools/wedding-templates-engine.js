/**
 * AllToolsInOne — Luxury Wedding / Marriage Website Compiler Engine (v2.0)
 * 7 fully responsive, scroll-triggered, zero-emoji editorial templates inspired by
 * trending Indian & luxury wedding invitations — featuring original hand-painted
 * watercolor stationery illustrations & crisp inline SVG vector icons.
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
    pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
    shirt: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    chevL: '<polyline points="15 18 9 12 15 6"/>',
    chevR: '<polyline points="9 18 15 12 9 6"/>'
  };

  function svgIcon(name, size) {
    const s = size || 18;
    const p = ICONS[name] || ICONS.sparkles;
    return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  }

  /* ───────── 7 LUXURY TEMPLATES ───────── */
  const TEMPLATES = {
    pearl_blush: {
      id: 'pearl_blush',
      name: 'Blush Velvet & Pearl Curtain',
      short: 'Pearl Curtain',
      badge: 'Signature 01',
      gateType: 'curtain',
      gateLabel: 'Pull the Pearls to Open',
      swatch: ['#5b1b3a', '#f7dce7', '#c88c9a'],
      frameArt: 'floral_arch',
      coupleArt: 'couple_pastel',
      accentArt: 'hands_mehndi',
      isDark: false,
      defaultColors: { bg: '#fcf2f5', surface: '#ffffff', ink: '#3a1829', muted: '#7a4f63', primary: '#631d3f', accent: '#c98a6f' },
      fonts: {
        script: "'Great Vibes', cursive",
        serif: "'Cormorant Garamond', 'Noto Serif Devanagari', Georgia, serif",
        body: "'Inter', 'Noto Sans Devanagari', system-ui, sans-serif",
        gfonts: 'family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600&family=Noto+Serif+Devanagari:wght@400;600;700'
      },
      fxDefault: 'petals',
      desc: 'Plum satin ribbon & pearl curtain, watercolor couple, rose floral arch, stitched letter & wax-seal calendar.'
    },
    sage_garden: {
      id: 'sage_garden',
      name: 'Ivory Garden & Scratch Heart',
      short: 'Scratch Heart',
      badge: 'Signature 02',
      gateType: 'drape',
      gateLabel: 'Open the Garden Curtains',
      swatch: ['#4d6b53', '#f7f2e8', '#c8a96e'],
      frameArt: 'floral_arch',
      coupleArt: 'couple_pastel',
      accentArt: 'hands_mehndi',
      isDark: false,
      defaultColors: { bg: '#f8f3e9', surface: '#fffdf8', ink: '#283329', muted: '#5a685b', primary: '#46634b', accent: '#b89452' },
      fonts: {
        script: "'Pinyon Script', 'Great Vibes', cursive",
        serif: "'Cormorant Garamond', 'Noto Serif Devanagari', Georgia, serif",
        body: "'Inter', 'Noto Sans Devanagari', system-ui, sans-serif",
        gfonts: 'family=Pinyon+Script&family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&family=Noto+Serif+Devanagari:wght@400;600'
      },
      fxDefault: 'sparkles',
      desc: 'Champagne draped curtains, botanical rose & eucalyptus arch, henna hands art & glittery heart scratch reveal.'
    },
    temple_royal: {
      id: 'temple_royal',
      name: 'Royal Temple Doors & Gold Mandap',
      short: 'Temple Doors',
      badge: 'Signature 03',
      gateType: 'doors',
      gateLabel: 'Open Temple Doors',
      swatch: ['#64111b', '#fbf0e4', '#d4a13f'],
      frameArt: 'marigold_lotus',
      coupleArt: 'couple_royal_maroon',
      accentArt: 'hands_mehndi',
      isDark: false,
      defaultColors: { bg: '#fcf4e8', surface: '#5f0f19', ink: '#3a0d12', muted: '#7c4940', primary: '#64111b', accent: '#c99335' },
      fonts: {
        script: "'Great Vibes', cursive",
        serif: "'Cinzel', 'Cormorant Garamond', 'Noto Serif Devanagari', Georgia, serif",
        body: "'Inter', 'Noto Sans Devanagari', system-ui, sans-serif",
        gfonts: 'family=Cinzel:wght@500;600;700&family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,500&family=Inter:wght@400;500;600&family=Noto+Serif+Devanagari:wght@400;600;700'
      },
      fxDefault: 'marigold',
      desc: '3D swinging carved temple doors, marigold & brass-diya watercolor border, gold Ganesha crest & maroon ceremony arches.'
    },
    hindi_patrika: {
      id: 'hindi_patrika',
      name: 'Royal Hindi Patrika & 3-Heart Foil',
      short: 'Hindi Patrika',
      badge: 'Signature 04',
      gateType: 'wax',
      gateLabel: 'Break Wax Seal to Open',
      swatch: ['#7b1e24', '#faf3e6', '#c8923e'],
      frameArt: 'marigold_lotus',
      coupleArt: 'couple_royal_maroon',
      accentArt: 'hands_mehndi',
      isDark: false,
      defaultColors: { bg: '#faf3e6', surface: '#fffaf0', ink: '#401417', muted: '#7a5248', primary: '#7b1e24', accent: '#c9883b' },
      fonts: {
        script: "'Great Vibes', cursive",
        serif: "'Noto Serif Devanagari', 'Cormorant Garamond', Georgia, serif",
        body: "'Noto Sans Devanagari', 'Inter', system-ui, sans-serif",
        gfonts: 'family=Great+Vibes&family=Cormorant+Garamond:wght@500;600;700&family=Noto+Serif+Devanagari:wght@400;600;700&family=Noto+Sans+Devanagari:wght@400;500;600&family=Inter:wght@400;500;600'
      },
      fxDefault: 'petals',
      desc: 'Traditional Hindi patrika with antique gold-foil Ganesha, marigold-lotus frame, 3-heart foil scratch & blessings wall.'
    },
    heritage_palace: {
      id: 'heritage_palace',
      name: 'Heritage Palace & Curved Arc Gallery',
      short: 'Palace Arc',
      badge: 'Signature 05',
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
      desc: 'Crimson velvet curtains, chandelier glow, painted couple art, curved arc gallery & 4-icon guest guide.'
    },
    udaipur_lake: {
      id: 'udaipur_lake',
      name: 'Udaipur Lake & Curtain Pavilions',
      short: 'Udaipur Teal',
      badge: 'New · Reel A',
      gateType: 'lotus_gate',
      gateLabel: 'Turn the Lotus to Open',
      swatch: ['#0f5e75', '#fbf5ee', '#c94370'],
      frameArt: 'marigold_lotus',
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
      desc: 'Lotus-clasp palace doors, peacock-teal lake event section with tap-to-lift colored curtains, medallions & draped attire swatches.'
    },
    midnight_navy: {
      id: 'midnight_navy',
      name: 'Midnight Navy & Gold Filigree',
      short: 'Navy & Gold',
      badge: 'New · Reel B',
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
      desc: 'Ivory V-flap envelope with navy wax seal, midnight navy ornate gold filigree frame, scratch heart, Accommodation & Gifts cards.'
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
        showMiniNav: true,
        showMusicFab: true,
        showInvite: true,
        scratchEnabled: true,
        scratchStyle: 'three_hearts',
        scratchHint: 'शुभ तिथि देखने के लिए तीनों कार्ड खुरचें',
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
      showMiniNav: true,
      showMusicFab: true,
      showInvite: true,
      scratchEnabled: true,
      scratchStyle: 'heart',
      scratchHint: 'Scratch the gold foil to reveal our wedding date',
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
      <path d="M22 24 C17 18 14 14 14 12 C20 14 25 18 28 24"/>
      <path d="M42 24 C47 18 50 14 50 12 C44 14 39 18 36 24"/>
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

  function buildGateMarkup(cfg, tpl) {
    const initials = esc(cfg.coupleInitials || `${(cfg.brideName || 'T')[0]} & ${(cfg.groomName || 'V')[0]}`);
    const coupleLine = `${esc(cfg.brideName)} <span class="amp">&amp;</span> ${esc(cfg.groomName)}`;
    const btnText = esc(cfg.gateButton || tpl.gateLabel);
    const inv = esc(cfg.invocation || '');
    const gateTitle = esc(cfg.gateTitle || 'Save the Date');
    const skipText = cfg.language === 'hi' ? 'सीधे देखें' : 'Skip opening';

    if (tpl.gateType === 'lotus_gate') {
      return `
      <div class="inv-gate gate-lotus" id="invGate" role="dialog" aria-label="Open Palace Doors">
        <div class="door-panel ldoor-l"><div class="ldoor-arch">${mandalaSvg(0.28)}</div></div>
        <div class="door-panel ldoor-r"><div class="ldoor-arch">${mandalaSvg(0.28)}</div></div>
        <div class="gate-center">
          <div class="gate-inv">${inv}</div>
          <div class="gate-names">${coupleLine}</div>
          <div class="lotus-clasp-bar">
            <button type="button" class="lotus-clasp-btn" id="openGateBtn" aria-label="${btnText}">
              ${lotusSvg()}
            </button>
          </div>
          <div class="gate-sub">${btnText}</div>
          <button type="button" class="gate-skip" id="skipGateBtn">${skipText}</button>
        </div>
      </div>`;
    }

    if (tpl.gateType === 'navy_env') {
      return `
      <div class="inv-gate gate-navy-env" id="invGate" role="dialog" aria-label="Open Wedding Envelope">
        <div class="nenv-shell">
          ${cornerFiligreeSvg().replace('class="filigree-corner"', 'class="filigree-corner fc-tl"')}
          ${cornerFiligreeSvg().replace('class="filigree-corner"', 'class="filigree-corner fc-tr"')}
          <div class="nenv-flap"></div>
          <div class="env-card">
            <div class="gate-inv" style="color:#6d5a3e">${inv}</div>
            <div class="gate-sub" style="color:#52442d">${gateTitle}</div>
            <div class="gate-names" style="color:#0e1d3d">${coupleLine}</div>
            <button type="button" class="navy-seal-btn" id="openGateBtn" aria-label="${btnText}">
              <span class="wax-inner">${initials}</span>
            </button>
            <div class="wax-hint" style="color:#0e1d3d">${btnText}</div>
            <button type="button" class="gate-skip" id="skipGateBtn" style="color:#6c5c45">${skipText}</button>
          </div>
        </div>
      </div>`;
    }

    if (tpl.gateType === 'doors') {
      return `
      <div class="inv-gate gate-doors" id="invGate" role="dialog" aria-label="Open Temple Doors">
        <div class="door-panel door-left">
          <div class="door-carving"><div class="door-orn">${mandalaSvg(0.42)}</div></div>
          <div class="door-handle"></div>
        </div>
        <div class="door-panel door-right">
          <div class="door-carving"><div class="door-orn">${mandalaSvg(0.42)}</div></div>
          <div class="door-handle"></div>
        </div>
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
      return `
      <div class="inv-gate ${cls}" id="invGate" role="dialog" aria-label="Open Wedding Invitation">
        <div class="curtain-half curtain-l"></div>
        <div class="curtain-half curtain-r"></div>
        ${tpl.gateType === 'curtain' ? '<div class="pearl-strand"></div>' : ''}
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

    // Wax Seal Envelope (Hindi Patrika)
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

  function buildGalleryCardsHtml(cfg, colors, tpl) {
    const pics = Array.isArray(cfg.gallery) ? cfg.gallery.filter(p => safeUrl(p.src || p)) : [];
    const artCouple = cfg.showArt ? getArt('couple_pastel') : '';
    const artHands = cfg.showArt ? getArt('hands_mehndi') : '';
    const artGanesha = cfg.showArt ? getArt('ganesha_gold') : '';
    const isDarkTpl = !!tpl.isDark;
    const items = pics.length
      ? pics.map((p, i) => ({ src: safeUrl(p.src || p), cap: p.caption || `Moment ${i + 1}`, isPhoto: true }))
      : [
          { src: artHands || buildCoupleDefaultPhoto(cfg.brideName, colors, 0, isDarkTpl), cap: cfg.language === 'hi' ? 'प्यार भरा बंधन' : 'Hands Held in Promise', isArt: !!artHands },
          { src: artCouple || buildCoupleDefaultPhoto(cfg.coupleInitials || 'T&V', { primary: colors.accent, accent: colors.primary }, 1, isDarkTpl), cap: cfg.language === 'hi' ? 'साथ चलने का वादा' : 'Walking Into Forever', isArt: !!artCouple },
          { src: artGanesha || buildCoupleDefaultPhoto(cfg.groomName, colors, 1, isDarkTpl), cap: cfg.language === 'hi' ? 'शुभ आशीर्वाद' : 'With Divine Blessings', isArt: !!artGanesha }
        ];
    const clsExtra = tpl.id === 'udaipur_lake' ? 'gal-medallion' : '';
    return items.map((it, idx) => `
      <figure class="gal-item ${clsExtra} gal-arc-${idx % 5}" style="--i:${idx}" data-lb-idx="${idx}" role="button" tabindex="0" aria-label="View ${esc(it.cap)}">
        <div class="gal-img-box ${it.isArt ? 'gal-art-box' : ''}"><img src="${it.src}" alt="${esc(it.cap)}" loading="lazy"></div>
        <figcaption>${esc(it.cap)}</figcaption>
      </figure>`).join('');
  }

  function compileWeddingSiteHtml(rawConfig) {
    const tpl = TEMPLATES[rawConfig.templateId] || TEMPLATES.udaipur_lake;
    const cfg = Object.assign(getDefaultConfig(rawConfig.language || 'en'), rawConfig);
    const colors = Object.assign({}, tpl.defaultColors, cfg.colors || {});
    const isHi = cfg.language === 'hi';
    const isDarkTpl = !!tpl.isDark;
    const isUdaipur = tpl.id === 'udaipur_lake';
    const isDarkEventCard = tpl.id === 'temple_royal';
    const weddingDateLabel = formatDateDisplay(cfg.weddingDate, isHi);
    const mapEmbedSrc = buildMapEmbedUrl(cfg.mapUrl, cfg.mainVenue || cfg.city);
    const mapExternalUrl = safeUrl(cfg.mapUrl) || ('https://maps.google.com/?q=' + encodeURIComponent(cfg.mainVenue || cfg.city || 'India'));

    // Editorial Watercolor Art Assets (embedded RGBA WebP Data URLs -> 100% offline!)
    const frameArtUrl = cfg.showArt ? getArt(tpl.frameArt) : '';
    const coupleArtUrl = cfg.showArt ? getArt(tpl.coupleArt) : '';
    const ganeshaUrl = cfg.showArt ? getArt('ganesha_gold') : '';
    const handsUrl = cfg.showArt ? getArt('hands_mehndi') : '';
    const baraatUrl = cfg.showArt ? getArt('baraat_procession') : '';

    const brideImg = safeUrl(cfg.bridePhoto) || buildCoupleDefaultPhoto(cfg.brideName, colors, 0, isDarkTpl);
    const groomImg = safeUrl(cfg.groomPhoto) || buildCoupleDefaultPhoto(cfg.groomName, colors, 1, isDarkTpl);
    const heroPhoto = safeUrl(cfg.heroPhoto);

    // Events (Curtain-lift pavilions for Udaipur Lake, arched maroon for Temple Royal, 2-col spine for others + per-event .ics!)
    const events = Array.isArray(cfg.events) && cfg.events.length ? cfg.events : getDefaultConfig(cfg.language).events;
    const pavColors = ['#186048', '#5b2875', '#c88c1e', '#8c1d2b'];
    const eventsHtml = isUdaipur
      ? events.map((ev, i) => `
        <article class="pav-card reveal" style="--pav:${pavColors[i % pavColors.length]}">
          <div class="pav-dome"></div>
          <div class="pav-inner">
            <div class="pav-curtain" role="button" tabindex="0" aria-label="Tap to lift curtain for ${esc(ev.title)}">
              <span class="pav-curtain-lbl">${esc(ev.title)}</span>
              <small>${isHi ? 'देखने के लिए टैप करें' : 'Tap to reveal details'}</small>
            </div>
            <div class="pav-content">
              <div class="ev-meta">${esc(ev.date)} · ${esc(ev.time)}</div>
              <h3 class="ev-title">${esc(ev.title)}</h3>
              <div class="ev-venue">${esc(ev.venue)}${ev.address ? ` — <span>${esc(ev.address)}</span>` : ''}</div>
              ${ev.attire ? `<div class="ev-attire"><strong>${isHi ? 'परिधान:' : 'Attire:'}</strong> ${esc(ev.attire)}</div>` : ''}
              <div class="ev-actions">
                ${safeUrl(ev.mapUrl) ? `<a class="ev-map-btn" href="${safeUrl(ev.mapUrl)}" target="_blank" rel="noopener">${isHi ? 'दिशा देखें' : 'View Location'} ${svgIcon('arrowRight', 13)}</a>` : ''}
                <button type="button" class="ev-ics-btn" data-ev-ics="${i}">${svgIcon('calendar', 12)} ${isHi ? 'कैलेंडर' : 'Add .ics'}</button>
              </div>
            </div>
          </div>
        </article>`).join('')
      : events.map((ev, i) => `
        <article class="ev-card reveal ${isDarkEventCard ? 'ev-royal' : ''}" style="transition-delay:${Math.min(i * 90, 360)}ms">
          <div class="ev-node">${svgIcon(ev.icon || 'sparkles', 19)}</div>
          <div class="ev-body">
            <div class="ev-meta">${esc(ev.date)} · ${esc(ev.time)}</div>
            <h3 class="ev-title">${esc(ev.title)}</h3>
            <div class="ev-venue">${esc(ev.venue)}${ev.address ? ` — <span>${esc(ev.address)}</span>` : ''}</div>
            ${ev.attire ? `<div class="ev-attire"><strong>${isHi ? 'परिधान:' : 'Attire:'}</strong> ${esc(ev.attire)}</div>` : ''}
            <div class="ev-actions">
              ${safeUrl(ev.mapUrl) ? `<a class="ev-map-btn" href="${safeUrl(ev.mapUrl)}" target="_blank" rel="noopener">${isHi ? 'दिशा देखें' : 'View Location'} ${svgIcon('arrowRight', 13)}</a>` : ''}
              <button type="button" class="ev-ics-btn" data-ev-ics="${i}">${svgIcon('calendar', 12)} ${isHi ? 'कैलेंडर' : 'Add .ics'}</button>
            </div>
          </div>
        </article>`).join('');

    const eventCheckboxes = events.map(ev => `
      <label class="rsvp-check"><input type="checkbox" name="rsvpEv" value="${esc(ev.title)}" checked><span>${esc(ev.title)}</span></label>`).join('');

    // Hanging Fabric Dress-Code Swatches (tailored palette on ALL 7 templates!)
    const pal = TEMPLATE_PALETTES[tpl.id] || TEMPLATE_PALETTES.udaipur_lake;
    const swatchStripHtml = cfg.showSwatches !== false ? `
      <div class="swatch-rod-wrap">
        <div class="swatch-rod"></div>
        <div class="swatch-row">
          ${pal.map(([hex, lbl]) => `<div class="swatch-drape"><span style="background:${hex}"></span><small>${lbl}</small></div>`).join('')}
        </div>
      </div>` : '';

    // Accommodation & Gifts cards (each independently toggleable!)
    const showStayCard = cfg.showStay !== false && Boolean(cfg.hotelName);
    const showGiftsCard = cfg.showGifts !== false && Boolean(cfg.giftsNote);
    const stayGiftsHtml = (showStayCard || showGiftsCard) ? `
      <section class="sec reveal" id="sec-stay">
        <div class="sec-kicker">${isHi ? 'आवास एवं शुभकामनाएं' : 'Details &amp; Hospitality'}</div>
        <h2 class="sec-title">${isHi ? 'ठहरने की व्यवस्था एवं उपहार' : 'Stay &amp; Blessings'}</h2>
        <div class="stay-grid">
          ${showStayCard ? `
          <div class="stitched-card stay-card">
            <div class="guide-ic">${svgIcon('hotel', 20)}</div>
            <h3>${isHi ? 'आवास (Hotel)' : 'Accommodation'}</h3>
            <p>${esc(cfg.hotelName)}</p>
            ${cfg.hotelCode ? `<button type="button" class="promo-pill promo-copy-btn" data-copy-code="${esc(cfg.hotelCode)}">${isHi ? 'कोड:' : 'Code:'} <strong>${esc(cfg.hotelCode)}</strong> ${svgIcon('copy', 12)}</button>` : ''}
          </div>` : ''}
          ${showGiftsCard ? `
          <div class="stitched-card stay-card">
            <div class="guide-ic">${svgIcon('gift', 20)}</div>
            <h3>${isHi ? 'उपहार' : 'Gifts &amp; Blessings'}</h3>
            <p>${esc(cfg.giftsNote)}</p>
          </div>` : ''}
        </div>
      </section>` : '';

    const scratchHtml = cfg.scratchEnabled ? `
      <section class="sec reveal" id="sec-scratch">
        <div class="sec-kicker">${isHi ? 'सरप्राइज़ रिवील' : 'Interactive Reveal'}</div>
        <h2 class="sec-title">${isHi ? 'सेव द डेट' : 'Scratch to Reveal'}</h2>
        <p class="sec-lead">${esc(cfg.scratchHint || (isHi ? 'शुभ तिथि देखने के लिए ऊपर खुरचें' : 'Scratch the gold foil below with finger or mouse'))}</p>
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
          <button type="button" class="pill-btn" id="btnRevealScratch">${svgIcon('sparkles', 15)} ${isHi ? 'पूरा दिखाएं' : 'Reveal Date'}</button>
          <button type="button" class="pill-btn ghost" id="btnAddCal">${svgIcon('calendar', 15)} ${isHi ? 'कैलेंडर में जोड़ें' : 'Add to Calendar'}</button>
        </div>
      </section>` : '';

    const calendarHtml = cfg.showCalendar ? `
      <section class="sec reveal" id="sec-cal">
        <div class="sec-kicker">${isHi ? 'शुभ दिन' : 'Mark Your Calendar'}</div>
        <h2 class="sec-title">${isHi ? 'शुभ तिथि' : 'Save the Date'}</h2>
        <div class="stitched-card cal-card">
          <div class="wax-mini">${esc(cfg.coupleInitials || 'TV')}</div>
          ${buildCalendarHtml(cfg.weddingDate, isHi)}
          <div style="margin-top:16px">
            <button type="button" class="pill-btn" id="btnCalTop">${svgIcon('calendar', 15)} ${isHi ? 'कैलेंडर में सेव करें' : 'Save to Calendar'}</button>
          </div>
        </div>
      </section>` : '';

    const countdownHtml = cfg.showCountdown ? `
      <section class="sec reveal" id="sec-countdown">
        <div class="sec-kicker">${isHi ? 'एक खूबसूरत सफर की शुरुआत' : 'Almost Time to Celebrate'}</div>
        <h2 class="sec-title">${isHi ? 'काउंटडाउन शुरू' : 'Counting Down to Forever'}</h2>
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
            <div class="person-role">${isHi ? 'वधू' : 'The Bride'}</div>
            <h3 class="person-name">${esc(cfg.brideFull || cfg.brideName)}</h3>
            <div class="person-parents">${esc(cfg.brideParents)}</div>
            <p class="person-bio">${esc(cfg.brideBio)}</p>
          </div>
          <div class="person-card reveal" style="transition-delay:120ms">
            <div class="arch-frame"><img src="${groomImg}" alt="${esc(cfg.groomFull)}"></div>
            <div class="person-role">${isHi ? 'वर' : 'The Groom'}</div>
            <h3 class="person-name">${esc(cfg.groomFull || cfg.groomName)}</h3>
            <div class="person-parents">${esc(cfg.groomParents)}</div>
            <p class="person-bio">${esc(cfg.groomBio)}</p>
          </div>
        </div>
      </section>` : '';

    const galleryHtml = cfg.showGallery ? `
      <section class="sec reveal" id="sec-gallery">
        <div class="sec-kicker">${isHi ? 'यादगार पल' : 'Little Moments'}</div>
        <h2 class="sec-title">${isHi ? 'खूबसूरत झलकियां' : 'Our Gallery'}</h2>
        <div class="gal-wrap ${tpl.id === 'heritage_palace' ? 'gal-arc' : 'gal-grid'}">
          ${buildGalleryCardsHtml(cfg, colors, tpl)}
        </div>
      </section>` : '';

    const guestGuideHtml = cfg.showGuestGuide ? `
      <section class="sec reveal" id="sec-guide">
        <div class="sec-kicker">${isHi ? 'मेहमानों के लिए' : 'What to Know'}</div>
        <h2 class="sec-title">${isHi ? 'ज़रूरी जानकारी' : 'What to Wear &amp; Guide'}</h2>
        ${swatchStripHtml}
        <div class="guide-grid">
          <div class="guide-item"><div class="guide-ic">${svgIcon('hash', 18)}</div><strong>${isHi ? 'हैशटैग' : 'Hashtag'}</strong><span>${esc(cfg.hashtag || `#${cfg.groomName}Weds${cfg.brideName}`)}</span></div>
          <div class="guide-item"><div class="guide-ic">${svgIcon('cloudSun', 18)}</div><strong>${isHi ? 'मौसम' : 'Weather'}</strong><span>${esc(cfg.weatherInfo)}</span></div>
          <div class="guide-item"><div class="guide-ic">${svgIcon('phone', 18)}</div><strong>${isHi ? 'सहायता' : 'Hospitality'}</strong><span>${esc(cfg.hospitalityPhone)}</span></div>
          <div class="guide-item"><div class="guide-ic">${svgIcon('car', 18)}</div><strong>${isHi ? 'पार्किंग' : 'Parking'}</strong><span>${esc(cfg.parkingInfo)}</span></div>
        </div>
        ${cfg.dressCode ? `<div class="dress-pill">${svgIcon('shirt', 15)} <strong>${isHi ? 'ड्रेस कोड:' : 'Dress Code:'}</strong> ${esc(cfg.dressCode)}</div>` : ''}
      </section>` : '';

    const wishesHtml = cfg.showWishes ? `
      <section class="sec reveal" id="sec-wishes">
        <div class="sec-kicker">${isHi ? 'दिल से एक संदेश' : 'Blessings Wall'}</div>
        <h2 class="sec-title">${isHi ? 'शुभकामनाएं भेजें' : 'Leave a Wish'}</h2>
        <div class="stitched-card wishes-card">
          <form id="wishForm" class="rsvp-form">
            <input type="text" id="wishName" required placeholder="${isHi ? 'आपका नाम' : 'Your Name'}">
            <textarea id="wishMsg" rows="3" required placeholder="${isHi ? 'वर-वधू के लिए अपना प्यार और आशीर्वाद लिखें…' : 'Write a sweet blessing or memory for the couple…'}"></textarea>
            <button type="submit" class="pill-btn">${svgIcon('heart', 14)} ${isHi ? 'आशीर्वाद जोड़ें' : 'Post Blessing'}</button>
          </form>
          <div id="wishList" class="wish-list"></div>
        </div>
      </section>` : '';

    const rsvpHtml = cfg.showRsvp ? `
      <section class="sec reveal" id="sec-rsvp">
        <div class="sec-kicker">${isHi ? 'आमंत्रण स्वीकार करें' : 'Meet Us in ' + esc(cfg.city)}</div>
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
              <div class="rsvp-events">${eventCheckboxes}</div>
              <button type="submit" class="pill-btn">${cfg.whatsappNumber ? (isHi ? 'WhatsApp पर RSVP भेजें' : 'Confirm via WhatsApp') : (isHi ? 'RSVP सहेजें' : 'Confirm Presence')} ${svgIcon('arrowRight', 14)}</button>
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
html{scroll-behavior:smooth;overflow-x:clip}
body{background:var(--bg);color:var(--ink);font-family:var(--font-body);line-height:1.65;overflow-x:clip;-webkit-font-smoothing:antialiased;text-size-adjust:100%}
body.gate-locked{overflow:hidden;height:100vh;height:100dvh}
img{max-width:100%;display:block}
a{color:inherit}

/* Subtle ornate filigree border for Midnight Navy theme */
${isDarkTpl ? `
body::after{content:"";position:fixed;inset:8px;border:1.5px solid rgba(212,182,121,.48);outline:6px solid #f4efe6;pointer-events:none;z-index:900;border-radius:4px}
` : `
body::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:0;opacity:${tpl.id === 'hindi_patrika' ? '0.07' : '0.035'};background-image:radial-gradient(var(--accent) 1px,transparent 1px);background-size:28px 28px}
`}
.bg-mandala-fixed{position:fixed;width:clamp(260px,42vw,560px);height:clamp(260px,42vw,560px);right:clamp(-200px,-12vw,-90px);top:18vh;color:var(--accent);pointer-events:none;z-index:0;opacity:${tpl.id === 'hindi_patrika' ? '0.16' : '0.08'};animation:slowSpin 75s linear infinite}
@keyframes slowSpin{to{transform:rotate(360deg)}}
.scroll-bar{position:fixed;top:0;left:0;height:3px;width:0%;background:linear-gradient(90deg,var(--primary),var(--accent));z-index:990}
#fxCanvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:45}

/* Top Sticky Mini Nav */
.mini-nav{position:fixed;top:calc(${isDarkTpl ? '22px' : '10px'} + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);z-index:80;display:flex;align-items:center;gap:4px;padding:6px 10px;border-radius:999px;background:${isDarkTpl ? 'rgba(14,29,61,.92)' : 'rgba(255,252,248,.90)'};backdrop-filter:blur(12px);border:1px solid color-mix(in srgb,var(--accent) 52%,transparent);box-shadow:0 8px 24px rgba(0,0,0,.16);font-size:clamp(11px,2.4vw,12.5px);font-weight:500;color:var(--ink);max-width:calc(100vw - 24px);overflow-x:auto;scrollbar-width:none}
.mini-nav::-webkit-scrollbar{display:none}
.mini-nav a{text-decoration:none;padding:5px 10px;border-radius:999px;white-space:nowrap;flex-shrink:0}
.mini-nav a:hover{background:color-mix(in srgb,var(--accent) 22%,transparent)}

/* Floating Music Player Pill (Crisp SVG Icon, Zero Emoji) */
.music-fab{position:fixed;bottom:calc(${isDarkTpl ? '20px' : '12px'} + env(safe-area-inset-bottom,0px));left:${isDarkTpl ? '20px' : '12px'};z-index:90;display:flex;align-items:center;gap:7px;padding:5px 11px 5px 5px;border-radius:999px;background:${isDarkTpl ? '#142850' : 'var(--primary)'};color:#fffaf0;border:1.5px solid color-mix(in srgb,var(--accent) 72%,#fff);box-shadow:0 10px 24px rgba(0,0,0,.28);cursor:pointer;max-width:min(220px,calc(100vw - 24px))}
.music-disc{width:28px;height:28px;border-radius:50%;background:radial-gradient(circle,var(--accent) 18%,#1a110e 22%,#2f1e18 60%,#110a08 100%);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:#fff7e8}
.music-fab.playing .music-disc{animation:slowSpin 4.5s linear infinite}
.music-meta{text-align:left;overflow:hidden;line-height:1.2}
.music-title{display:block;font-size:11.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.music-artist{display:block;font-size:10px;opacity:.78;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

/* Filigree Corners */
.filigree-corner{position:absolute;width:clamp(42px,8vw,66px);height:clamp(42px,8vw,66px);color:var(--accent);pointer-events:none;opacity:.85}
.fc-tl{top:8px;left:8px}.fc-tr{top:8px;right:8px;transform:scaleX(-1)}.fc-bl{bottom:8px;left:8px;transform:scaleY(-1)}.fc-br{bottom:8px;right:8px;transform:scale(-1,-1)}

/* ═════════ OPENING GATES (ALL 7 STYLES) ═════════ */
.inv-gate{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;overflow:hidden;padding:16px;transition:opacity .7s ease,visibility .7s ease;background:#1e0c14}
.inv-gate.opened{pointer-events:none}
.inv-gate.hidden{opacity:0;visibility:hidden;pointer-events:none}
.gate-center{position:relative;z-index:10;text-align:center;color:#fff7ec;padding:clamp(16px,4vw,28px);width:min(100%,520px);display:flex;flex-direction:column;align-items:center;gap:clamp(8px,2vh,14px);transition:opacity .45s ease,transform .65s ease}
.inv-gate.opened .gate-center{opacity:0;transform:scale(.92)}
.gate-inv{font-family:var(--font-serif);font-size:clamp(12px,2.8vw,15px);letter-spacing:.12em;color:color-mix(in srgb,var(--accent) 85%,#fff);text-transform:uppercase}
.gate-names{font-family:var(--font-script);font-size:clamp(38px,10.5vw,78px);line-height:1.08;text-shadow:0 6px 24px rgba(0,0,0,.45)}
.gate-names .amp{color:var(--accent);font-size:.8em}
.gate-sub{font-family:var(--font-serif);font-size:clamp(12.5px,2.8vw,16px);letter-spacing:.18em;text-transform:uppercase;opacity:.92}
.wax-badge{width:clamp(64px,16vw,84px);height:clamp(64px,16vw,84px);border-radius:50%;background:radial-gradient(circle at 30% 30%,color-mix(in srgb,var(--accent) 95%,#fff),var(--primary) 82%);border:3px solid rgba(255,245,220,.55);display:flex;align-items:center;justify-content:center;font-family:var(--font-serif);font-size:clamp(16px,4vw,22px);font-weight:700;color:#fff8ea;box-shadow:0 12px 30px rgba(0,0,0,.45)}
.gate-btn{margin-top:6px;padding:clamp(11px,2.4vw,14px) clamp(20px,5vw,30px);border-radius:999px;border:1.5px solid rgba(255,244,210,.7);background:linear-gradient(135deg,var(--accent),color-mix(in srgb,var(--accent) 65%,var(--primary)));color:#1b0b09;font-family:var(--font-body);font-size:clamp(12.5px,2.6vw,14px);font-weight:700;letter-spacing:.05em;cursor:pointer;box-shadow:0 10px 28px rgba(0,0,0,.4)}
.gate-skip{background:transparent;border:none;color:rgba(255,245,230,.8);font-size:12px;cursor:pointer;text-decoration:underline;padding:4px 8px}

/* Curtain / Drape / Mandap halves */
.curtain-half{position:absolute;top:0;bottom:0;width:51%;z-index:2;transition:transform 1.15s cubic-bezier(.76,0,.24,1)}
.curtain-l{left:0}.curtain-r{right:0}
.inv-gate.opened .curtain-l{transform:translateX(-102%)}.inv-gate.opened .curtain-r{transform:translateX(102%)}
.gate-curtain .curtain-half{background:repeating-linear-gradient(90deg,#4a132e 0 28px,#6b1e44 28px 54px,#3c0f25 54px 72px)}
.gate-drape .curtain-half{background:repeating-linear-gradient(90deg,#a68854 0 30px,#cfb583 30px 58px,#8c6e3e 58px 76px)}
.gate-mandap .curtain-half{background:repeating-linear-gradient(90deg,#5b0a14 0 32px,#891727 32px 62px,#480810 62px 84px)}
.pearl-strand{position:absolute;top:0;bottom:0;left:50%;width:12px;transform:translateX(-50%);z-index:4;background:radial-gradient(circle,#fffaf5 45%,transparent 48%) 0 0/12px 16px repeat-y;transition:opacity .5s}
.inv-gate.opened .pearl-strand{opacity:0}
.chandelier-glow{position:absolute;top:-60px;left:50%;transform:translateX(-50%);width:min(92vw,520px);height:260px;border-radius:50%;background:radial-gradient(circle,rgba(255,228,162,.62),transparent 70%);z-index:3;pointer-events:none}

/* 3D Temple Doors + Lotus Gate */
.gate-doors{perspective:1400px;background:radial-gradient(circle,#f3b25a 0%,#6c131d 55%,#220408 100%)}
.gate-lotus{perspective:1400px;background:linear-gradient(180deg,#127a94,#0a4659)}
.door-panel{position:absolute;top:0;bottom:0;width:50%;z-index:3;background:linear-gradient(180deg,#5d1118,#3d080c 55%,#2a0406);border:clamp(2px,0.6vw,5px) solid #c9963c;display:flex;align-items:center;justify-content:center;transition:transform 1.3s cubic-bezier(.68,0,.22,1)}
.ldoor-l,.ldoor-r{background:linear-gradient(180deg,#fbf4ea,#ecdcc7);border-color:#c99a49}
.ldoor-l{left:0;transform-origin:left center}.ldoor-r{right:0;transform-origin:right center}
.door-left{left:0;transform-origin:left center}.door-right{right:0;transform-origin:right center}
.inv-gate.opened .door-left,.inv-gate.opened .ldoor-l{transform:rotateY(-102deg)}
.inv-gate.opened .door-right,.inv-gate.opened .ldoor-r{transform:rotateY(102deg)}
.door-carving,.ldoor-arch{position:relative;width:82%;height:84%;border:2px solid rgba(201,154,73,.65);border-radius:160px 160px 8px 8px;display:flex;align-items:center;justify-content:center;overflow:hidden}
.door-orn{width:76%;max-width:260px;color:#e0b45a}
.ldoor-arch .motif-mandala{width:74%;color:#c99a49}
.door-handle{position:absolute;top:52%;width:clamp(8px,1.5vw,12px);height:clamp(28px,6vh,44px);border-radius:8px;background:linear-gradient(180deg,#f5d88f,#9c6b1f)}
.door-left .door-handle{left:clamp(6px,2vw,18px)}.door-right .door-handle{right:clamp(6px,2vw,18px)}
.gate-lotus .gate-center{color:#5e1d35}
.gate-lotus .gate-inv{color:#8c2447}.gate-lotus .gate-names{color:#8c2447;text-shadow:none}.gate-lotus .gate-sub,.gate-lotus .gate-skip{color:#39525c}
.lotus-clasp-bar{display:flex;align-items:center;justify-content:center;width:180px;height:4px;background:linear-gradient(90deg,transparent,#c99a49,transparent);margin:14px 0}
.lotus-clasp-btn{width:76px;height:76px;border-radius:50%;border:2px solid #c99a49;background:#fff7f8;color:#c94370;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 26px rgba(140,36,71,.24);transition:transform .5s ease}
.lotus-clasp-btn:hover{transform:rotate(90deg) scale(1.06)}

/* Wax Seal Envelope + Midnight Navy Envelope */
.gate-wax{background:radial-gradient(circle at 50% 35%,#fff6e6,#e9d2b0 70%,#b38a5c)}
.gate-navy-env{background:radial-gradient(circle at 50% 35%,#f6efe4,#e4d4b7 75%,#b99b6a)}
.env-shell,.nenv-shell{position:relative;width:min(92vw,440px);min-height:clamp(300px,56svh,440px);max-height:92dvh;background:linear-gradient(160deg,#fffaf0,#f1e1c6);border:2px solid var(--accent);border-radius:20px;box-shadow:0 30px 70px rgba(20,14,16,.28);display:flex;align-items:center;justify-content:center;overflow:hidden;padding:clamp(22px,5vw,32px) clamp(14px,4vw,24px);transition:transform .9s ease,opacity .7s ease}
.nenv-shell{background:linear-gradient(160deg,#fbf7f0,#ede2ce);border-color:#c9a96e}
.inv-gate.opened .env-shell,.inv-gate.opened .nenv-shell{transform:translateY(-40px) scale(.94);opacity:0}
.env-bg-mandala{position:absolute;inset:-40px;color:var(--accent);display:flex;align-items:center;justify-content:center;pointer-events:none}
.env-flap,.nenv-flap{position:absolute;top:0;left:0;right:0;height:36%;background:linear-gradient(180deg,rgba(201,154,73,.28),transparent);clip-path:polygon(0 0,100% 0,50% 96%);border-top:2px solid var(--accent);transition:transform .8s ease}
.inv-gate.opened .env-flap,.inv-gate.opened .nenv-flap{transform:rotateX(160deg);transform-origin:top}
.env-card{position:relative;z-index:2;text-align:center;display:flex;flex-direction:column;align-items:center;gap:clamp(8px,2vh,13px);width:100%}
.env-card .gate-names{color:var(--primary);text-shadow:none}
.nenv-shell .gate-names{color:#0e1d3d;text-shadow:none}
.nenv-shell .gate-names .amp{color:#8c6a2d}
.nenv-shell .gate-inv,.nenv-shell .gate-sub,.nenv-shell .gate-skip,.nenv-shell .wax-hint{color:#2c3a57}
.env-card .gate-inv,.env-card .gate-sub,.env-card .gate-skip{color:var(--muted)}
.wax-seal-btn,.navy-seal-btn{width:clamp(74px,18vw,94px);height:clamp(74px,18vw,94px);border-radius:50%;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;animation:pulseSeal 2.2s ease-in-out infinite}
.wax-seal-btn{background:radial-gradient(circle at 30% 30%,#c93a3d,#7b1e24 68%,#4a0f14);box-shadow:0 12px 26px rgba(90,15,20,.45)}
.navy-seal-btn{background:radial-gradient(circle at 30% 30%,#274580,#0e1d3d 70%,#071024);box-shadow:0 12px 28px rgba(14,29,61,.48)}
@keyframes pulseSeal{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
.wax-inner{width:74%;height:74%;border-radius:50%;border:1.5px solid rgba(255,222,160,.65);display:flex;align-items:center;justify-content:center;color:#ffeed0;font-family:var(--font-serif);font-size:clamp(14px,3.8vw,19px);font-weight:700}
.wax-hint{font-size:clamp(12px,2.8vw,13.5px);font-weight:600;color:var(--primary);letter-spacing:.04em}

/* ═════════ HERO WITH HAND-PAINTED WATERCOLOR STATIONERY ART ═════════ */
main{position:relative;z-index:5}
.hero{min-height:100svh;min-height:100dvh;padding:calc(${isDarkTpl ? '84px' : '74px'} + env(safe-area-inset-top,0px)) clamp(12px,3.5vw,28px) clamp(48px,6vh,72px);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;position:relative;overflow:hidden;background:radial-gradient(circle at 50% 24%,color-mix(in srgb,var(--accent) 14%,var(--bg)),var(--bg) 74%)}
${heroPhoto ? `.hero::after{content:"";position:absolute;inset:0;background:url("${heroPhoto}") center/cover no-repeat;opacity:.16;z-index:0}` : ''}
.hero-stationery{position:relative;z-index:2;width:min(94vw,520px);min-height:clamp(500px,78svh,660px);border-radius:26px;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:clamp(44px,8vw,72px) clamp(38px,10vw,74px);background:var(--bg);border:1.5px solid color-mix(in srgb,var(--accent) 55%,transparent);box-shadow:0 24px 60px rgba(0,0,0,${isDarkTpl ? '.38' : '.10'})}
.hero-frame-art{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;z-index:0;opacity:.96}
.hero-content{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:clamp(5px,1.4vh,10px);max-width:340px;width:100%}
.ganesha-art{width:clamp(56px,13vw,84px);height:auto;object-fit:contain;filter:${isDarkTpl ? 'brightness(1.24) contrast(1.08) saturate(1.18) drop-shadow(0 2px 10px rgba(212,182,121,.4))' : 'contrast(1.04)'};opacity:.98}
.hero-inv{font-family:var(--font-serif);font-size:clamp(12px,2.4vw,14.5px);letter-spacing:.12em;color:var(--primary);font-weight:600}
.hero-eyebrow{font-size:clamp(9.5px,1.9vw,11px);letter-spacing:.18em;text-transform:uppercase;color:var(--muted);max-width:240px;line-height:1.4}
.hero-names{font-family:var(--font-script);font-size:clamp(38px,9.2vw,68px);color:var(--primary);line-height:1.08;word-break:break-word}
.hero-names .amp{color:var(--accent);font-size:.82em}
.hero-date{font-family:var(--font-serif);font-size:clamp(16px,2.8vw,22px);letter-spacing:.08em;color:var(--ink);font-weight:600}
.hero-city{font-size:clamp(11px,2vw,13px);letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.hero-tagline{font-family:var(--font-serif);font-style:italic;font-size:clamp(14.5px,2.3vw,18px);color:var(--muted);max-width:330px}
.couple-spot-art{width:clamp(145px,36vw,215px);max-height:clamp(190px,30vh,260px);height:auto;object-fit:contain;margin-top:6px;filter:${isDarkTpl ? 'drop-shadow(0 8px 18px rgba(0,0,0,.45))' : 'drop-shadow(0 4px 10px rgba(90,40,40,.08))'}}
.couple-spot-cameo{width:clamp(180px,46vw,248px);padding:14px 14px 8px;border-radius:140px 140px 16px 16px;background:radial-gradient(circle at 50% 35%,#fffcf5,#f1e7d2);border:2px solid #d4b679;box-shadow:0 14px 32px rgba(0,0,0,.42),inset 0 0 0 4px rgba(212,182,121,.22);margin-top:10px}
.couple-spot-cameo .couple-spot-art{margin:0 auto;max-height:240px;filter:none}
.motif-lotus{width:clamp(46px,9vw,64px);height:auto;color:var(--primary)}
.motif-kalash{width:clamp(42px,8vw,58px);height:auto;color:var(--accent);margin:0 auto 10px}
.motif-divider{display:flex;align-items:center;justify-content:center;gap:12px;max-width:300px;margin:0 auto 18px;color:var(--accent)}
.motif-divider span{flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--accent),transparent)}
.motif-divider .motif-lotus{width:34px;color:var(--accent)}
.person-role{font-size:10.5px;letter-spacing:.22em;text-transform:uppercase;color:var(--accent);font-weight:700;margin-top:8px}
.ev-actions{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:10px}
.ev-card:nth-child(odd) .ev-actions{justify-content:flex-end}
@media(max-width:859px){.ev-card:nth-child(odd) .ev-actions{justify-content:flex-start}}
.ev-royal .ev-actions,.pav-content .ev-actions{justify-content:center !important}
.ev-map-btn{margin-top:0 !important}
.ev-ics-btn{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:999px;border:1px solid color-mix(in srgb,var(--accent) 55%,transparent);background:color-mix(in srgb,var(--accent) 14%,transparent);color:inherit;font-size:11px;font-weight:600;cursor:pointer;transition:transform .15s ease,background .15s ease}
.ev-ics-btn:hover{transform:translateY(-1px);background:color-mix(in srgb,var(--accent) 26%,transparent)}
.promo-copy-btn{display:inline-flex;align-items:center;gap:6px;cursor:pointer;transition:transform .15s ease,border-color .15s ease}
.promo-copy-btn:hover{transform:translateY(-1px);border-color:var(--primary)}
.gal-item{cursor:pointer}
.lb-modal{display:none;position:fixed;inset:0;z-index:1200;background:rgba(8,6,10,.92);backdrop-filter:blur(6px);align-items:center;justify-content:center;padding:20px}
.lb-modal.open{display:flex}
.lb-inner{position:relative;max-width:min(92vw,720px);max-height:88vh;display:flex;flex-direction:column;align-items:center;gap:12px}
.lb-inner img{max-width:100%;max-height:72vh;border-radius:14px;border:2px solid var(--accent);object-fit:contain;background:${isDarkTpl ? '#0e1d3d' : '#fffaf2'}}
.lb-cap{color:#f7eee0;font-family:var(--font-serif);font-size:17px;text-align:center}
.lb-btn{position:fixed;top:50%;transform:translateY(-50%);width:42px;height:42px;border-radius:50%;border:1.5px solid rgba(255,240,210,.5);background:rgba(15,12,18,.75);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center}
.lb-prev{left:14px}.lb-next{right:14px}
.lb-close{position:fixed;top:16px;right:16px;width:40px;height:40px;border-radius:50%;border:1.5px solid rgba(255,240,210,.5);background:rgba(15,12,18,.75);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center}
.hero-scroll{display:inline-flex;align-items:center;gap:6px;margin-top:16px;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--muted);animation:bounceY 2.2s ease-in-out infinite;position:relative;z-index:2}
@keyframes bounceY{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}

/* Sections */
.sec{width:100%;max-width:1120px;margin:0 auto;padding:clamp(44px,7vw,84px) clamp(14px,4vw,32px);text-align:center;position:relative;scroll-margin-top:72px}
.sec-kicker{font-size:clamp(10.5px,2vw,12px);letter-spacing:.24em;text-transform:uppercase;color:var(--accent);font-weight:700;margin-bottom:6px}
.sec-title{font-family:var(--font-script);font-size:clamp(34px,7.2vw,60px);color:var(--primary);line-height:1.15;margin-bottom:10px;word-break:break-word}
.sec-lead{font-family:var(--font-serif);font-size:clamp(15px,2.4vw,20px);color:var(--muted);max-width:640px;margin:0 auto clamp(18px,3.5vw,28px)}
.hands-divider{width:clamp(190px,46vw,300px);max-height:220px;object-fit:contain;margin:0 auto 14px;filter:${isDarkTpl ? 'drop-shadow(0 8px 20px rgba(0,0,0,.45))' : 'none'}}
.baraat-divider{width:min(94vw,640px);max-height:220px;height:auto;object-fit:contain;margin:0 auto 18px;filter:${isDarkTpl ? 'drop-shadow(0 8px 24px rgba(0,0,0,.42))' : 'drop-shadow(0 6px 14px rgba(70,30,20,.10))'}}

/* Scroll-triggered reveals */
.reveal{opacity:0;transition:opacity .85s ease,transform .85s cubic-bezier(.22,1,.36,1);will-change:transform,opacity}
.anim-fade_up .reveal{transform:translateY(32px)}.anim-zoom_soft .reveal{transform:scale(.93)}.anim-slide_side .reveal{transform:translateX(-24px)}
.reveal.in-view{opacity:1;transform:none}

/* Cards */
.stitched-card{background:var(--surface);border:1.5px solid color-mix(in srgb,var(--accent) 55%,transparent);border-radius:20px;padding:clamp(22px,4.5vw,38px) clamp(16px,4vw,34px);width:100%;max-width:700px;margin:0 auto;position:relative;box-shadow:0 20px 50px rgba(0,0,0,${isDarkTpl ? '.28' : '.07'})}
.stitched-card::after{content:"";position:absolute;inset:8px;border:1px dashed color-mix(in srgb,var(--accent) 45%,transparent);border-radius:14px;pointer-events:none}
.letter-parents{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin-top:20px;padding-top:18px;border-top:1px solid color-mix(in srgb,var(--accent) 30%,transparent);font-family:var(--font-serif);font-size:clamp(14.5px,2.4vw,17px)}
@media(max-width:560px){.letter-parents{grid-template-columns:1fr;gap:14px}}
.letter-parents strong{display:block;font-family:var(--font-script);font-size:clamp(24px,5vw,30px);color:var(--primary);font-weight:400}

/* Calendar */
.cal-card{max-width:420px;padding-top:44px;margin-top:28px}
.wax-mini{position:absolute;top:-22px;left:50%;transform:translateX(-50%);width:48px;height:48px;border-radius:50%;background:radial-gradient(circle at 30% 30%,color-mix(in srgb,var(--accent) 60%,var(--primary)),var(--primary));color:${isDarkTpl ? '#0e1d3d' : '#fff8ea'};display:flex;align-items:center;justify-content:center;font-family:var(--font-serif);font-size:12px;font-weight:700;border:2px solid #fff;box-shadow:0 6px 16px rgba(0,0,0,.25);z-index:2}
.cal-head{font-family:var(--font-serif);font-size:clamp(19px,4vw,24px);font-weight:700;color:var(--primary);margin-bottom:14px}
.cal-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:clamp(3px,1vw,7px);font-size:clamp(11.5px,2.6vw,13.5px)}
.cal-dow{font-weight:700;color:var(--accent);font-size:clamp(10px,2.2vw,11.5px);padding-bottom:4px}
.cal-day{aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;border-radius:50%;position:relative}
.cal-wedding{color:${isDarkTpl ? '#0e1d3d' : '#fff'};font-weight:700}
.cal-wedding svg{position:absolute;inset:0;width:100%;height:100%;color:var(--primary);z-index:0}
.cal-wedding span{position:relative;z-index:1;font-size:clamp(11px,2.4vw,12.5px)}

/* Scratch Cards */
.scratch-single{position:relative;width:min(92vw,340px);aspect-ratio:16/11;margin:0 auto;border-radius:24px;overflow:hidden;border:2px solid var(--accent);box-shadow:0 18px 40px rgba(0,0,0,.18);background:var(--surface)}
.scratch-secret{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:var(--primary);font-family:var(--font-serif);padding:12px;text-align:center}
.scratch-cv{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none}
.scratch-trio{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(8px,2.2vw,18px);max-width:540px;margin:0 auto;filter:drop-shadow(0 8px 14px rgba(0,0,0,.16))}
.scratch-heart-box{position:relative;aspect-ratio:1/0.92;background:var(--surface);border:none;margin:0 auto;width:100%;max-width:168px;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 92'%3E%3Cpath fill='%23000' d='M50 88 C50 88 4 58 4 27 C4 11 17 2 30 2 C39 2 46 7 50 14 C54 7 61 2 70 2 C83 2 96 11 96 27 C96 58 50 88 50 88 Z'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 92'%3E%3Cpath fill='%23000' d='M50 88 C50 88 4 58 4 27 C4 11 17 2 30 2 C39 2 46 7 50 14 C54 7 61 2 70 2 C83 2 96 11 96 27 C96 58 50 88 50 88 Z'/%3E%3C/svg%3E") center/contain no-repeat}
.scratch-heart-box .scratch-secret{padding:6px 10px 18px}
.scratch-heart-box .scratch-secret strong{font-size:clamp(14px,3.6vw,24px);color:var(--primary)}
.scratch-actions{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:18px}

/* Buttons */
.pill-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:clamp(10px,2.2vw,12px) clamp(18px,4vw,24px);border-radius:999px;border:1.5px solid var(--primary);background:var(--primary);color:${isDarkTpl ? '#0e1d3d' : '#fffaf2'};font-family:var(--font-body);font-size:clamp(12.5px,2.4vw,13.5px);font-weight:600;text-decoration:none;cursor:pointer;transition:transform .16s ease,opacity .16s ease;position:relative;z-index:2}
.pill-btn:hover{transform:translateY(-2px);opacity:.94}
.pill-btn.ghost{background:transparent;color:var(--primary);border-color:color-mix(in srgb,var(--primary) 55%,transparent)}

/* Countdown */
.cd-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(6px,2vw,16px);max-width:600px;margin:0 auto}
@media(max-width:340px){.cd-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
.cd-box{background:var(--surface);border:1.5px solid color-mix(in srgb,var(--accent) 55%,transparent);border-radius:clamp(12px,3vw,18px);padding:clamp(12px,3vw,20px) 6px;box-shadow:0 12px 28px rgba(0,0,0,${isDarkTpl ? '.25' : '.06'})}
.cd-box span{display:block;font-family:var(--font-serif);font-size:clamp(24px,6vw,46px);font-weight:700;color:var(--primary);line-height:1}
.cd-box label{display:block;font-size:clamp(9.5px,2vw,11.5px);letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-top:6px}

/* Couple */
.couple-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(18px,4vw,36px);max-width:820px;margin:0 auto}
@media(max-width:620px){.couple-grid{grid-template-columns:1fr}}
.person-card{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px}
.arch-frame{width:min(74vw,260px);aspect-ratio:4/5;border-radius:160px 160px 18px 18px;overflow:hidden;border:3px solid var(--accent);box-shadow:0 18px 40px rgba(0,0,0,.16);padding:5px;background:var(--surface)}
.arch-frame img{width:100%;height:100%;object-fit:cover;border-radius:155px 155px 13px 13px}
.person-name{font-family:var(--font-serif);font-size:clamp(21px,4vw,26px);color:var(--primary);margin-top:6px}
.person-parents{font-size:clamp(12px,2.2vw,13px);color:var(--accent);font-weight:600}
.person-bio{font-size:clamp(13.5px,2.2vw,15px);color:var(--muted);max-width:320px}

/* Events — Udaipur Peacock-Teal Water Section w/ Tap-to-Lift Colored Curtains! */
${isUdaipur ? `
.events-band{background:linear-gradient(180deg,#0f6e86,#0a4859 55%,#0e6379);color:#fffaf2;padding:clamp(48px,7vw,84px) 16px;text-align:center;position:relative;scroll-margin-top:72px}
.events-band .sec-kicker{color:#f5d58e;padding:0 12px}.events-band .sec-title{color:#fff7eb;padding:0 12px;margin-bottom:24px}
.pav-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:26px;max-width:960px;margin:0 auto;padding:0 16px}
.pav-card{position:relative}
.pav-dome{height:38px;width:62%;margin:0 auto -6px;background:linear-gradient(180deg,#f59cb4,#c94370);border:2px solid #e6be6c;border-radius:100px 100px 0 0;position:relative;z-index:2}
.pav-inner{position:relative;background:#fbf4e8;color:#3d1a22;border:3px solid #d9ab56;border-radius:18px;overflow:hidden;min-height:220px;box-shadow:0 20px 44px rgba(0,0,0,.32)}
.pav-content{padding:26px 20px;text-align:center}
.pav-curtain{position:absolute;inset:0;z-index:4;background:repeating-linear-gradient(90deg,var(--pav) 0 24px,color-mix(in srgb,var(--pav) 82%,#000) 24px 44px);color:#fff8ea;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;cursor:pointer;transition:transform .85s cubic-bezier(.76,0,.24,1);border-bottom:4px solid #e6be6c}
.pav-curtain-lbl{font-family:var(--font-script);font-size:clamp(34px,7vw,44px);text-shadow:0 4px 12px rgba(0,0,0,.4)}
.pav-curtain small{font-size:11px;letter-spacing:.18em;text-transform:uppercase;opacity:.88}
.pav-card.lifted .pav-curtain{transform:translateY(-94%)}
` : `
.ev-timeline{position:relative;max-width:960px;margin:0 auto;display:flex;flex-direction:column;gap:clamp(14px,3vw,24px);text-align:left}
.ev-timeline::before{content:"";position:absolute;left:18px;top:12px;bottom:12px;width:2px;background:linear-gradient(180deg,transparent,var(--accent),var(--primary),transparent)}
.ev-card{display:grid;grid-template-columns:38px minmax(0,1fr);gap:12px;align-items:start;position:relative}
.ev-node{width:38px;height:38px;border-radius:50%;background:var(--surface);border:2px solid var(--accent);color:var(--primary);display:flex;align-items:center;justify-content:center;position:relative;z-index:2}
.ev-body{background:var(--surface);border:1.5px solid color-mix(in srgb,var(--accent) 50%,transparent);border-radius:18px;padding:clamp(16px,3.2vw,24px);box-shadow:0 12px 32px rgba(0,0,0,${isDarkTpl ? '.25' : '.07'})}
.ev-royal .ev-body{background:linear-gradient(160deg,#6b131e,#42080f);color:#fff3df;border:2px solid #d9a848;border-radius:48px 48px 18px 18px;padding:clamp(22px,4vw,28px) clamp(16px,3.5vw,28px);text-align:center}
@media(min-width:860px){
  .ev-timeline::before{left:50%;transform:translateX(-50%)}
  .ev-card{grid-template-columns:minmax(0,1fr) 48px minmax(0,1fr);gap:20px;align-items:center}
  .ev-card .ev-node{grid-column:2;justify-self:center;width:46px;height:46px}
  .ev-card:nth-child(odd) .ev-body{grid-column:1;text-align:right}
  .ev-card:nth-child(even) .ev-body{grid-column:3;text-align:left}
  .ev-royal .ev-body{border-radius:80px 80px 18px 18px;text-align:center !important}
}
.ev-royal .ev-meta{color:#f2cb79}.ev-royal .ev-title{color:#fff7e8}.ev-royal .ev-venue span,.ev-royal .ev-attire{color:rgba(255,238,210,.82)}.ev-royal .ev-map-btn{color:#f5d27e}
`}
.ev-meta{font-size:clamp(11px,2vw,12px);font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--accent)}
.ev-title{font-family:var(--font-serif);font-size:clamp(20px,3.6vw,29px);color:var(--primary);margin:4px 0}
.ev-venue{font-size:clamp(13.5px,2.2vw,15px);font-weight:600}
.ev-venue span{font-weight:400;color:var(--muted)}
.ev-attire{font-size:clamp(12px,2vw,13.5px);color:var(--muted);margin-top:6px}
.ev-map-btn{display:inline-flex;align-items:center;gap:5px;margin-top:10px;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--primary);text-decoration:none;border-bottom:1.5px solid currentColor;padding-bottom:2px}

/* Gallery (Grid + Curved Arc + Udaipur Circular Medallions!) */
.gal-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(10px,2.2vw,18px)}
@media(max-width:600px){.gal-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:340px){.gal-grid{grid-template-columns:1fr}}
.gal-arc{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:8px 0}
@media(min-width:740px){
  .gal-arc{display:flex;justify-content:center;align-items:flex-end;gap:16px;flex-wrap:wrap;padding:28px 10px 16px}
  .gal-arc .gal-item{width:clamp(175px,18vw,220px)}
  .gal-arc .gal-arc-0{transform:rotate(-5deg) translateY(14px)}
  .gal-arc .gal-arc-1{transform:rotate(0) translateY(-10px) scale(1.06);z-index:2}
  .gal-arc .gal-arc-2{transform:rotate(5deg) translateY(14px)}
  .gal-arc .gal-item:hover{transform:rotate(0) translateY(-14px) scale(1.08);z-index:5}
}
.gal-item{background:var(--surface);border:1.5px solid color-mix(in srgb,var(--accent) 52%,transparent);border-radius:16px;padding:clamp(5px,1.4vw,8px);box-shadow:0 14px 30px rgba(0,0,0,${isDarkTpl ? '.26' : '.1'});transition:transform .3s ease}
.gal-img-box{overflow:hidden;border-radius:11px;background:${isDarkTpl ? '#0f2042' : '#fffaf2'};display:flex;align-items:center;justify-content:center}
.gal-item img{width:100%;aspect-ratio:4/5;object-fit:cover;mix-blend-mode:normal}
.gal-art-box{background:radial-gradient(circle at 50% 45%,${isDarkTpl ? '#1d3668,#0e1d3d' : '#fffdf8,var(--bg)'});padding:12px}
.gal-art-box img{object-fit:contain;padding:4px}
.gal-medallion{background:transparent;border:none;box-shadow:none}
.gal-medallion .gal-img-box{border-radius:50%;aspect-ratio:1/1;border:4px solid var(--accent);box-shadow:0 14px 28px rgba(0,0,0,.15);padding:10px;background:${isDarkTpl ? '#102145' : '#fffaf2'}}
.gal-medallion img{border-radius:50%;aspect-ratio:1/1}
.gal-item figcaption{font-family:var(--font-serif);font-size:clamp(12.5px,2.2vw,14.5px);color:var(--muted);padding:7px 4px 2px}

/* Hanging Fabric Swatches (Udaipur What to Wear) */
.swatch-rod-wrap{max-width:440px;margin:0 auto 24px}
.swatch-rod{height:5px;border-radius:99px;background:linear-gradient(90deg,transparent,#c99a49,#e6be6c,#c99a49,transparent)}
.swatch-row{display:flex;justify-content:space-around;gap:8px;padding:0 12px}
.swatch-drape{display:flex;flex-direction:column;align-items:center;gap:5px}
.swatch-drape span{display:block;width:clamp(38px,10vw,54px);height:clamp(58px,13vw,78px);border-radius:0 0 26px 26px;border:1px solid rgba(0,0,0,.12);box-shadow:0 10px 18px rgba(0,0,0,.14)}
.swatch-drape small{font-size:11px;color:var(--muted);font-weight:600}

/* Guest Guide + Stay & Gifts */
.guide-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(10px,2vw,16px)}
@media(max-width:760px){.guide-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:340px){.guide-grid{grid-template-columns:1fr}}
.guide-item{background:var(--surface);border:1.5px solid color-mix(in srgb,var(--accent) 45%,transparent);border-radius:18px;padding:clamp(14px,3vw,22px) 12px;display:flex;flex-direction:column;align-items:center;gap:6px;word-break:break-word}
.guide-ic{width:42px;height:42px;border-radius:50%;background:color-mix(in srgb,var(--accent) 18%,transparent);color:var(--primary);display:flex;align-items:center;justify-content:center;margin:0 auto}
.guide-item strong{font-family:var(--font-serif);font-size:clamp(15.5px,2.6vw,18px);color:var(--primary)}
.guide-item span{font-size:clamp(11.5px,2vw,13px);color:var(--muted)}
.dress-pill{display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:20px;padding:10px 18px;border-radius:20px;background:color-mix(in srgb,var(--accent) 15%,var(--surface));border:1px solid color-mix(in srgb,var(--accent) 45%,transparent);font-size:clamp(12.5px,2.3vw,14px);color:var(--ink)}
.stay-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:18px;max-width:760px;margin:0 auto}
.stay-card{display:flex;flex-direction:column;align-items:center;gap:8px}
.stay-card h3{font-family:var(--font-serif);font-size:22px;color:var(--primary)}
.stay-card p{font-size:14px;color:var(--muted);position:relative;z-index:2}
.promo-pill{margin-top:4px;padding:5px 12px;border-radius:999px;background:color-mix(in srgb,var(--accent) 20%,transparent);border:1px dashed var(--accent);font-size:12px;color:var(--ink)}

/* RSVP & Map */
.split-rsvp{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(16px,3vw,24px);text-align:left;align-items:stretch}
.split-rsvp.rsvp-solo{grid-template-columns:minmax(0,560px);justify-content:center}
@media(max-width:820px){.split-rsvp{grid-template-columns:1fr}}
.map-card{background:var(--surface);border:1.5px solid color-mix(in srgb,var(--accent) 55%,transparent);border-radius:20px;overflow:hidden;display:flex;flex-direction:column;min-height:clamp(280px,42vh,380px)}
.map-card iframe{width:100%;flex:1;min-height:220px;border:0}
.map-foot{padding:14px 16px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;font-size:13px}
.rsvp-card{max-width:none;margin:0}
.rsvp-form{display:flex;flex-direction:column;gap:12px;position:relative;z-index:2}
.rsvp-form input,.rsvp-form select,.rsvp-form textarea{width:100%;min-width:0;padding:11px 13px;border-radius:11px;border:1.5px solid color-mix(in srgb,var(--accent) 45%,transparent);background:${isDarkTpl ? '#f6f0e4' : 'color-mix(in srgb,var(--bg) 55%,#fff)'};color:${isDarkTpl ? '#142038' : 'var(--ink)'};font-family:var(--font-body);font-size:14px;outline:none}
.rsvp-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
@media(max-width:420px){.rsvp-row{grid-template-columns:1fr}}
.rsvp-events{display:flex;flex-wrap:wrap;gap:8px}
.rsvp-check{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:999px;background:color-mix(in srgb,var(--accent) 16%,transparent);font-size:12px;cursor:pointer}
.rsvp-check input{width:auto}
.rsvp-msg{font-size:13px;font-weight:600;color:var(--primary);min-height:18px}

/* Also ensure Blessings/Wishes inputs look crisp on dark navy */
.wishes-card .rsvp-form input,.wishes-card .rsvp-form textarea{background:${isDarkTpl ? '#f6f0e4' : 'color-mix(in srgb,var(--bg) 55%,#fff)'};color:${isDarkTpl ? '#142038' : 'var(--ink)'}}
.wishes-card{text-align:left}
.wish-list{margin-top:16px;display:flex;flex-direction:column;gap:10px;position:relative;z-index:2}
.wish-item{padding:12px 14px;border-radius:12px;background:color-mix(in srgb,var(--bg) 75%,var(--surface));border:1px solid color-mix(in srgb,var(--accent) 30%,transparent);font-size:13.5px}
.wish-item strong{color:var(--primary);display:block;font-family:var(--font-serif);font-size:16px}

/* Footer */
footer{padding:48px 20px 92px;text-align:center;color:var(--muted);position:relative;z-index:5}
.foot-names{font-family:var(--font-script);font-size:clamp(34px,7vw,48px);color:var(--primary);margin:8px 0}
.foot-sign{font-family:var(--font-serif);font-size:17px;color:var(--ink)}
.foot-credit{margin-top:18px;font-size:11.5px;opacity:.72}
.foot-credit a{color:var(--primary);text-decoration:none;border-bottom:1px dotted currentColor}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms !important;transition-duration:.01ms !important}.reveal{opacity:1 !important;transform:none !important}}
</style>
</head>
<body class="gate-locked anim-${esc(cfg.scrollAnim || 'fade_up')}">
<div class="scroll-bar" id="scrollBar"></div>
<canvas id="fxCanvas" aria-hidden="true"></canvas>
${mandalaSvg(0.14).replace('class="motif-mandala"', 'class="bg-mandala-fixed"')}

${buildGateMarkup(cfg, tpl)}

${cfg.showMiniNav !== false ? `<nav class="mini-nav" aria-label="Invitation sections">
  <a href="#top">${isHi ? 'प्रारंभ' : 'Home'}</a>
  ${cfg.showInvite !== false ? `<a href="#sec-invite">${isHi ? 'निमंत्रण' : 'Invite'}</a>` : ''}
  ${cfg.showStory ? `<a href="#sec-couple">${isHi ? 'परिचय' : 'Couple'}</a>` : ''}
  ${cfg.showEvents !== false ? `<a href="#sec-events">${isHi ? 'कार्यक्रम' : 'Events'}</a>` : ''}
  ${cfg.showGallery ? `<a href="#sec-gallery">${isHi ? 'गैलरी' : 'Gallery'}</a>` : ''}
  ${cfg.showRsvp ? `<a href="#sec-rsvp">RSVP</a>` : ''}
</nav>` : ''}

${cfg.showMusicFab !== false ? `<button type="button" class="music-fab" id="musicFab" aria-label="Toggle music">
  <span class="music-disc" id="musicDiscIcon">${svgIcon('music', 14)}</span>
  <span class="music-meta">
    <span class="music-title">${esc(cfg.songTitle || 'Wedding Melody')}</span>
    <span class="music-artist" id="musicStatusText">${esc(cfg.songArtist || 'Tap to play')}</span>
  </span>
</button>` : ''}

<main id="top">
  <section class="hero">
    <div class="hero-stationery reveal in-view">
      ${frameArtUrl ? `<img class="hero-frame-art" src="${frameArtUrl}" alt="">` : ''}
      ${isDarkTpl ? `${cornerFiligreeSvg().replace('class="filigree-corner"', 'class="filigree-corner fc-tl"')}${cornerFiligreeSvg().replace('class="filigree-corner"', 'class="filigree-corner fc-tr"')}${cornerFiligreeSvg().replace('class="filigree-corner"', 'class="filigree-corner fc-bl"')}${cornerFiligreeSvg().replace('class="filigree-corner"', 'class="filigree-corner fc-br"')}` : ''}
      <div class="hero-content">
        ${ganeshaUrl ? `<img class="ganesha-art" src="${ganeshaUrl}" alt="">` : lotusSvg()}
        ${cfg.invocation ? `<div class="hero-inv">${esc(cfg.invocation)}</div>` : ''}
        <div class="hero-eyebrow">${esc(cfg.eyebrow)}</div>
        <h1 class="hero-names">${esc(cfg.brideName)} <span class="amp">&amp;</span> ${esc(cfg.groomName)}</h1>
        <div class="hero-date">${esc(weddingDateLabel)}</div>
        <div class="hero-city">${esc(cfg.city)}</div>
        <p class="hero-tagline">${esc(cfg.tagline)}</p>
        ${coupleArtUrl ? (isDarkTpl && tpl.coupleArt === 'couple_navy_gold_lineart'
          ? `<div class="couple-spot-cameo"><img class="couple-spot-art" src="${coupleArtUrl}" alt=""></div>`
          : `<img class="couple-spot-art" src="${coupleArtUrl}" alt="">`) : ''}
      </div>
    </div>
    <div class="hero-scroll">${svgIcon('arrowDown', 13)} ${isHi ? 'नीचे स्क्रॉल करें' : 'Scroll to explore'}</div>
  </section>

  ${cfg.showInvite !== false ? `<section class="sec reveal" id="sec-invite">
    ${handsUrl ? `<img class="hands-divider" src="${handsUrl}" alt="">` : dividerSvg()}
    <div class="sec-kicker">${esc(cfg.subInvocation)}</div>
    <h2 class="sec-title">${isHi ? 'सादर निमंत्रण' : 'Our Invitation'}</h2>
    <div class="stitched-card">
      <p style="font-family:var(--font-serif);font-size:clamp(17px,2.8vw,21px);line-height:1.7;position:relative;z-index:2">${esc(cfg.welcomeMsg)}</p>
      <div class="letter-parents" style="position:relative;z-index:2">
        <div><strong>${esc(cfg.brideName)}</strong><span>${esc(cfg.brideParents)}</span></div>
        <div><strong>${esc(cfg.groomName)}</strong><span>${esc(cfg.groomParents)}</span></div>
      </div>
    </div>
  </section>` : ''}

  ${scratchHtml}
  ${calendarHtml}
  ${countdownHtml}
  ${storyHtml}

  ${cfg.showEvents !== false ? `<section class="${isUdaipur ? 'events-band' : 'sec'} reveal" id="sec-events">
    ${baraatUrl ? `<img class="baraat-divider" src="${baraatUrl}" alt="Wedding Baraat Procession">` : ''}
    <div class="sec-kicker">${isHi ? 'विवाह के शुभ आयोजन' : 'The Celebrations'}</div>
    <h2 class="sec-title">${isHi ? 'कार्यक्रम विवरण' : 'Program Timeline'}</h2>
    ${isUdaipur ? `<div class="pav-grid">${eventsHtml}</div>` : `<div class="ev-timeline">${eventsHtml}</div>`}
  </section>` : ''}

  ${galleryHtml}
  ${guestGuideHtml}
  ${stayGiftsHtml}
  ${wishesHtml}
  ${rsvpHtml}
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
  <div class="lb-inner">
    <img id="lbImg" src="" alt="">
    <div class="lb-cap" id="lbCap"></div>
  </div>
  <button type="button" class="lb-btn lb-next" id="lbNext" aria-label="Next">${svgIcon('chevR', 20)}</button>
</div>

<script>
const CFG=${runtimeData};
(function(){
  const gate=document.getElementById('invGate');
  const openBtn=document.getElementById('openGateBtn');
  const skipBtn=document.getElementById('skipGateBtn');
  const musicFab=document.getElementById('musicFab');
  const musicStatus=document.getElementById('musicStatusText');
  const defaultArtist=musicStatus?musicStatus.textContent:'Instrumental';
  let playing=false,audioEl=null,ac=null,chordTimer=null,droneOsc=null,droneOsc2=null,droneGain=null,step=0;
  // Raag Yaman inspired warm royal Indian melody notes (Sa Re Ga Ma# Pa Dha Ni Sa')
  const MELODY=[293.66,329.63,369.99,415.30,440.00,493.88,554.37,587.33];
  const PHRASES=[[0,2,4,5,4,2,1,0],[4,5,6,7,6,4,2,4],[2,3,4,6,5,4,2,1],[0,1,2,4,2,1,0,0]];

  function setMusicUi(on,label){
    if(musicFab)musicFab.classList.toggle('playing',!!on);
    if(musicStatus)musicStatus.textContent=label||defaultArtist;
  }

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
      // Subtle tanpura Sa-Pa drone for authentic Indian warmth
      if(!droneGain){
        droneGain=ac.createGain();droneGain.gain.setValueAtTime(0.014,ac.currentTime);droneGain.connect(ac.destination);
        droneOsc=ac.createOscillator();droneOsc.type='triangle';droneOsc.frequency.setValueAtTime(146.83,ac.currentTime);droneOsc.connect(droneGain);droneOsc.start();
        droneOsc2=ac.createOscillator();droneOsc2.type='sine';droneOsc2.frequency.setValueAtTime(220.00,ac.currentTime);droneOsc2.connect(droneGain);droneOsc2.start();
      }else{
        droneGain.gain.setTargetAtTime(0.014,ac.currentTime,0.18);
      }
      playing=true;setMusicUi(true,CFG.isHi?'चल रहा है':'Playing Melody');
      const tick=()=>{
        if(!playing||!ac||ac.state==='closed')return;
        const phrase=PHRASES[Math.floor(step/8)%PHRASES.length];
        const f=MELODY[phrase[step%8]];
        const t=ac.currentTime;
        const o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain();
        o.type='triangle';o.frequency.setValueAtTime(f,t);
        o2.type='sine';o2.frequency.setValueAtTime(f*2,t);
        const g2=ac.createGain();g2.gain.setValueAtTime(0.012,t);g2.gain.exponentialRampToValueAtTime(0.0001,t+1.0);
        g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.042,t+0.05);g.gain.exponentialRampToValueAtTime(0.0001,t+1.65);
        o.connect(g);o2.connect(g2);g.connect(ac.destination);g2.connect(ac.destination);
        o.start(t);o2.start(t);o.stop(t+1.7);o2.stop(t+1.05);step++;
      };
      tick();chordTimer=setInterval(tick,780);
    }catch(e){}
  }
  function stopAudio(){
    playing=false;setMusicUi(false,CFG.isHi?'रोका गया':'Paused');
    if(audioEl){try{audioEl.pause();}catch(e){}}
    if(droneGain&&ac){try{droneGain.gain.setTargetAtTime(0.0001,ac.currentTime,0.15);}catch(e){}}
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

  // Safe smooth scroll for srcdoc iframe previews + standalone HTML
  document.querySelectorAll('.mini-nav a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const id=a.getAttribute('href').slice(1);
      const target=id==='top'?document.body:document.getElementById(id);
      if(target){e.preventDefault();if(id==='top')window.scrollTo({top:0,behavior:'smooth'});else target.scrollIntoView({behavior:'smooth',block:'start'});}
    });
  });

  // Udaipur Pavilion Curtain-Lift Reveal on Tap or Keyboard
  document.querySelectorAll('.pav-curtain').forEach(el=>{
    const lift=()=>el.closest('.pav-card').classList.toggle('lifted');
    el.addEventListener('click',lift);
    el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();lift();}});
  });

  const sb=document.getElementById('scrollBar');
  window.addEventListener('scroll',()=>{const h=document.documentElement,max=Math.max(1,h.scrollHeight-h.clientHeight);if(sb)sb.style.width=((h.scrollTop/max)*100).toFixed(1)+'%';},{passive:true});
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');io.unobserve(e.target);}});},{threshold:0.14});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  function tickCountdown(){
    const elD=document.getElementById('cdDays');if(!elD)return;
    const target=new Date((CFG.weddingDate||'2027-11-22')+'T'+(CFG.weddingTime||'18:30')+':00');
    const diff=Math.max(0,target.getTime()-Date.now());
    elD.textContent=String(Math.floor(diff/86400000)).padStart(2,'0');
    document.getElementById('cdHours').textContent=String(Math.floor((diff%86400000)/3600000)).padStart(2,'0');
    document.getElementById('cdMins').textContent=String(Math.floor((diff%3600000)/60000)).padStart(2,'0');
    document.getElementById('cdSecs').textContent=String(Math.floor((diff%60000)/1000)).padStart(2,'0');
  }
  tickCountdown();setInterval(tickCountdown,1000);

  function initScratch(cv){
    const ctx=cv.getContext('2d'),w=cv.width,h=cv.height;
    const grad=ctx.createLinearGradient(0,0,w,h);
    grad.addColorStop(0,CFG.accent||'#c99742');grad.addColorStop(0.5,'#f3deb0');grad.addColorStop(1,CFG.primary||'#7b1e24');
    ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
    for(let i=0;i<70;i++){ctx.fillStyle='rgba(255,255,255,'+(0.12+Math.random()*0.26)+')';ctx.beginPath();ctx.arc(Math.random()*w,Math.random()*h,Math.random()*2.6+0.6,0,Math.PI*2);ctx.fill();}
    ctx.fillStyle='#4a2511';ctx.font='700 14px Georgia,serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(CFG.isHi?'खुरचें':'Scratch Foil',w/2,h/2);
    let down=false;
    const scratch=(cx,cy)=>{const r=cv.getBoundingClientRect(),x=(cx-r.left)*(w/r.width),y=(cy-r.top)*(h/r.height);ctx.globalCompositeOperation='destination-out';ctx.beginPath();ctx.arc(x,y,24,0,Math.PI*2);ctx.fill();};
    cv.addEventListener('pointerdown',e=>{down=true;scratch(e.clientX,e.clientY);});
    window.addEventListener('pointerup',()=>{down=false;});
    cv.addEventListener('pointermove',e=>{if(down)scratch(e.clientX,e.clientY);});
    cv.addEventListener('touchmove',e=>{e.preventDefault();if(e.touches[0])scratch(e.touches[0].clientX,e.touches[0].clientY);},{passive:false});
  }
  document.querySelectorAll('.scratch-cv').forEach(initScratch);
  const rvBtn=document.getElementById('btnRevealScratch');
  if(rvBtn)rvBtn.addEventListener('click',()=>{document.querySelectorAll('.scratch-cv').forEach(c=>{c.style.transition='opacity .6s';c.style.opacity='0';c.style.pointerEvents='none';});});

  function downloadIcsFor(title,isoDate,timeStr,location){
    let dt=String(isoDate||CFG.weddingDate||'2027-11-22').trim();
    if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(dt)){const parsed=new Date(dt);dt=!isNaN(parsed)?parsed.toISOString().slice(0,10):String(CFG.weddingDate||'2027-11-22');}
    const cleanDt=dt.replace(/-/g,'');
    let hh='18',mm='30';
    const tmMatch=String(timeStr||CFG.weddingTime||'18:30').match(/(\\d{1,2}):(\\d{2})\\s*(AM|PM)?/i);
    if(tmMatch){let h=parseInt(tmMatch[1],10);if(tmMatch[3]&&tmMatch[3].toUpperCase()==='PM'&&h<12)h+=12;if(tmMatch[3]&&tmMatch[3].toUpperCase()==='AM'&&h===12)h=0;hh=String(h).padStart(2,'0');mm=tmMatch[2];}
    const endH=String(Math.min(23,parseInt(hh,10)+2)).padStart(2,'0');
    const slug=String(title||'wedding').toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,32);
    const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//AllToolsInOne//WeddingInvite//EN','BEGIN:VEVENT','DTSTART:'+cleanDt+'T'+hh+mm+'00','DTEND:'+cleanDt+'T'+endH+mm+'00','SUMMARY:'+title,'LOCATION:'+(location||CFG.mainVenue||CFG.city),'END:VEVENT','END:VCALENDAR'].join('\\r\\n');
    const a=document.createElement('a');a.download=slug+'.ics';a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  }
  function downloadIcs(){downloadIcsFor(CFG.brideName+' & '+CFG.groomName+' Wedding',CFG.weddingDate,CFG.weddingTime,CFG.mainVenue||CFG.city);}
  ['btnAddCal','btnCalTop'].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('click',downloadIcs);});
  document.querySelectorAll('[data-ev-ics]').forEach(btn=>{
    btn.addEventListener('click',e=>{
      e.stopPropagation();
      const ev=(CFG.events||[])[parseInt(btn.getAttribute('data-ev-ics'),10)];
      if(ev)downloadIcsFor(ev.title+' — '+CFG.brideName+' & '+CFG.groomName,ev.date,ev.time,[ev.venue,ev.address].filter(Boolean).join(', '));
    });
  });

  // Interactive Promo Code Copy (works on HTTPS + file://)
  document.querySelectorAll('[data-copy-code]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const code=btn.getAttribute('data-copy-code')||'';
      const done=()=>{const old=btn.innerHTML;btn.innerHTML='<strong>'+(CFG.isHi?'कॉपी हो गया!':'Copied: '+code)+'</strong>';setTimeout(()=>{btn.innerHTML=old;},1800);};
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(code).then(done).catch(()=>{const ta=document.createElement('textarea');ta.value=code;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');}catch(_){}ta.remove();done();});}
      else{const ta=document.createElement('textarea');ta.value=code;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');}catch(_){}ta.remove();done();}
    });
  });

  // Interactive Gallery Lightbox
  const lbModal=document.getElementById('lbModal'),lbImg=document.getElementById('lbImg'),lbCap=document.getElementById('lbCap');
  const galCards=Array.from(document.querySelectorAll('.gal-item[data-lb-idx]'));
  let lbCur=0;
  function showLb(idx){
    if(!lbModal||!galCards.length)return;
    lbCur=(idx+galCards.length)%galCards.length;
    const card=galCards[lbCur],img=card.querySelector('img'),cap=card.querySelector('figcaption');
    if(lbImg&&img)lbImg.src=img.currentSrc||img.src;
    if(lbCap)lbCap.textContent=cap?cap.textContent:'';
    lbModal.classList.add('open');
  }
  function closeLb(){if(lbModal)lbModal.classList.remove('open');}
  galCards.forEach((c,i)=>{c.addEventListener('click',()=>showLb(i));c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showLb(i);}});});
  document.getElementById('lbClose')?.addEventListener('click',closeLb);
  document.getElementById('lbPrev')?.addEventListener('click',()=>showLb(lbCur-1));
  document.getElementById('lbNext')?.addEventListener('click',()=>showLb(lbCur+1));
  lbModal?.addEventListener('click',e=>{if(e.target===lbModal)closeLb();});
  window.addEventListener('keydown',e=>{if(!lbModal||!lbModal.classList.contains('open'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowLeft')showLb(lbCur-1);if(e.key==='ArrowRight')showLb(lbCur+1);});

  const wKey='wishes_'+CFG.brideName+'_'+CFG.groomName;
  function renderWishes(){
    const box=document.getElementById('wishList');if(!box)return;
    let items=[];try{items=JSON.parse(localStorage.getItem(wKey)||'[]');}catch(e){}
    if(!items.length)items=[{n:CFG.isHi?'शुभचिंतक':'Family & Friends',m:CFG.isHi?'आप दोनों को जीवन भर की ढेर सारी खुशियां और प्यार!':'Wishing you both a lifetime of love, laughter, and magic.'}];
    box.innerHTML=items.slice(0,12).map(x=>'<div class="wish-item"><strong>'+String(x.n).replace(/</g,'&lt;')+'</strong>'+String(x.m).replace(/</g,'&lt;')+'</div>').join('');
  }
  renderWishes();
  const wf=document.getElementById('wishForm');
  if(wf)wf.addEventListener('submit',e=>{e.preventDefault();const n=document.getElementById('wishName').value.trim(),m=document.getElementById('wishMsg').value.trim();if(!n||!m)return;let items=[];try{items=JSON.parse(localStorage.getItem(wKey)||'[]');}catch(_){}items.unshift({n,m});try{localStorage.setItem(wKey,JSON.stringify(items.slice(0,30)));}catch(_){}wf.reset();renderWishes();});

  const rf=document.getElementById('rsvpForm');
  if(rf)rf.addEventListener('submit',e=>{
    e.preventDefault();
    const name=document.getElementById('rsvpName').value.trim(),status=document.getElementById('rsvpStatus').value,guests=document.getElementById('rsvpGuests').value||'1',meal=document.getElementById('rsvpMeal').value;
    const evs=Array.from(rf.querySelectorAll('input[name="rsvpEv"]:checked')).map(c=>c.value).join(', ');
    const msg=document.getElementById('rsvpMsg');
    const txt='RSVP for '+CFG.brideName+' & '+CFG.groomName+' Wedding\\nName: '+name+'\\nResponse: '+status+'\\nGuests: '+guests+'\\nMeal: '+meal+(evs?'\\nEvents: '+evs:'');
    if(CFG.whatsappNumber){window.open('https://wa.me/'+CFG.whatsappNumber+'?text='+encodeURIComponent(txt),'_blank','noopener');if(msg)msg.textContent=CFG.isHi?'WhatsApp खुल गया है — संदेश भेज दें!':'Opening WhatsApp with your RSVP...';}
    else if(msg){msg.textContent=CFG.isHi?'धन्यवाद! आपका RSVP सहेज लिया गया है।':'Thank you. Your RSVP has been recorded.';}
  });

  const fc=document.getElementById('fxCanvas');
  if(fc&&CFG.fx&&CFG.fx!=='none'){
    const fx=fc.getContext('2d'),resize=()=>{fc.width=window.innerWidth;fc.height=window.innerHeight;};
    resize();window.addEventListener('resize',resize);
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
