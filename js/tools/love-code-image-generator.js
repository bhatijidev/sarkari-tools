/**
 * AllToolsInOne — Girlfriend Code Image Generator ("I love you" in 62 Languages)
 * 100% client-side HTML5 Canvas portrait mosaic, cinematic pull-out reveal,
 * interactive spotlight glow, standalone HTML gift export, hash share link & reel recorder.
 */
(function () {
  'use strict';

  /* ───────── 62 AUTHENTIC LANGUAGES DICTIONARY ───────── */
  const LANGUAGES_62 = [
    { lang: 'English', text: 'I love you', g: ['short', 'european'] },
    { lang: 'Hindi', text: 'मुझे तुमसे प्यार है', g: ['indian'] },
    { lang: 'Marathi', text: 'माझं तुझ्यावर प्रेम आहे', g: ['indian'] },
    { lang: 'Spanish', text: 'Te amo', g: ['short', 'european'] },
    { lang: 'French', text: "Je t'aime", g: ['short', 'european'] },
    { lang: 'Italian', text: 'Ti amo', g: ['short', 'european'] },
    { lang: 'Portuguese', text: 'Eu te amo', g: ['short', 'european'] },
    { lang: 'German', text: 'Ich liebe dich', g: ['european'] },
    { lang: 'Japanese', text: '愛してる', g: ['short', 'asian'] },
    { lang: 'Korean', text: '사랑해', g: ['short', 'asian'] },
    { lang: 'Mandarin', text: '我爱你', g: ['short', 'asian'] },
    { lang: 'Arabic', text: 'أحبك', g: ['short'] },
    { lang: 'Persian', text: 'دوستت دارم', g: ['indian'] },
    { lang: 'Urdu', text: 'مجھے تم سے پیار ہے', g: ['indian'] },
    { lang: 'Bengali', text: 'আমি তোমায় ভালোবাসি', g: ['indian'] },
    { lang: 'Punjabi', text: 'ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ', g: ['indian'] },
    { lang: 'Tamil', text: 'நான் உன்னை காதலிக்கிறேன்', g: ['indian'] },
    { lang: 'Telugu', text: 'నేను నిన్ను ప్రేమిస్తున్నాను', g: ['indian'] },
    { lang: 'Kannada', text: 'ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ', g: ['indian'] },
    { lang: 'Malayalam', text: 'ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു', g: ['indian'] },
    { lang: 'Gujarati', text: 'હું તને પ્રેમ કરું છું', g: ['indian'] },
    { lang: 'Nepali', text: 'म तिमीलाई माया गर्छु', g: ['indian'] },
    { lang: 'Sinhala', text: 'මම ඔයාට ආදරෙයි', g: ['indian'] },
    { lang: 'Russian', text: 'Я тебя люблю', g: ['european'] },
    { lang: 'Turkish', text: 'Seni seviyorum', g: ['european'] },
    { lang: 'Polish', text: 'Kocham Cię', g: ['short', 'european'] },
    { lang: 'Czech', text: 'Miluji tě', g: ['short', 'european'] },
    { lang: 'Slovak', text: 'Ľúbim ťa', g: ['short', 'european'] },
    { lang: 'Dutch', text: 'Ik hou van jou', g: ['european'] },
    { lang: 'Swedish', text: 'Jag älskar dig', g: ['european'] },
    { lang: 'Norwegian', text: 'Jeg elsker deg', g: ['european'] },
    { lang: 'Danish', text: 'Jeg elsker dig', g: ['european'] },
    { lang: 'Finnish', text: 'Rakastan sinua', g: ['european'] },
    { lang: 'Icelandic', text: 'Ég elska þig', g: ['european'] },
    { lang: 'Greek', text: "Σ' αγαπώ", g: ['short', 'european'] },
    { lang: 'Hebrew', text: 'אני אוהב אותך', g: ['short'] },
    { lang: 'Thai', text: 'ฉันรักคุณ', g: ['short', 'asian'] },
    { lang: 'Vietnamese', text: 'Anh yêu em', g: ['short', 'asian'] },
    { lang: 'Indonesian', text: 'Aku cinta kamu', g: ['asian'] },
    { lang: 'Malay', text: 'Saya cintakan awak', g: ['asian'] },
    { lang: 'Filipino', text: 'Mahal kita', g: ['short', 'asian'] },
    { lang: 'Burmese', text: 'ချစ်တယ်', g: ['short', 'asian'] },
    { lang: 'Khmer', text: 'បងស្រឡាញ់អូន', g: ['asian'] },
    { lang: 'Swahili', text: 'Nakupenda', g: ['short'] },
    { lang: 'Hawaiian', text: 'Aloha au iā ʻoe', g: [] },
    { lang: 'Irish', text: 'Is breá liom tú', g: ['european'] },
    { lang: 'Welsh', text: "Rwy'n dy garu di", g: ['european'] },
    { lang: 'Scottish', text: 'Tha gaol agam ort', g: ['european'] },
    { lang: 'Basque', text: 'Maite zaitut', g: ['european'] },
    { lang: 'Catalan', text: "T'estimo", g: ['short', 'european'] },
    { lang: 'Romanian', text: 'Te iubesc', g: ['short', 'european'] },
    { lang: 'Hungarian', text: 'Szeretlek', g: ['short', 'european'] },
    { lang: 'Ukrainian', text: 'Я тебе кохаю', g: ['european'] },
    { lang: 'Bulgarian', text: 'Обичам те', g: ['short', 'european'] },
    { lang: 'Croatian', text: 'Volim te', g: ['short', 'european'] },
    { lang: 'Serbian', text: 'Волим те', g: ['short', 'european'] },
    { lang: 'Slovenian', text: 'Ljubim te', g: ['short', 'european'] },
    { lang: 'Latvian', text: 'Es tevi mīlu', g: ['european'] },
    { lang: 'Lithuanian', text: 'Aš tave myliu', g: ['european'] },
    { lang: 'Estonian', text: 'Ma armastan sind', g: ['european'] },
    { lang: 'Albanian', text: 'Të dua', g: ['short', 'european'] },
    { lang: 'Esperanto', text: 'Mi amas vin', g: ['short'] }
  ];

  const PALETTES = {
    gold: {
      name: 'Champagne Gold',
      bg: '#080503',
      bgEdge: '#040201',
      stops: [
        [0.00, [18, 10, 5]],
        [0.24, [72, 42, 19]],
        [0.52, [168, 112, 62]],
        [0.78, [238, 196, 134]],
        [1.00, [255, 245, 224]]
      ],
      glow: 'rgba(232, 174, 102, 0.72)',
      accent: '#f0c98d'
    },
    rose: {
      name: 'Rose Quartz',
      bg: '#0a0407',
      bgEdge: '#040103',
      stops: [
        [0.00, [22, 8, 14]],
        [0.26, [92, 28, 52]],
        [0.55, [196, 86, 122]],
        [0.80, [246, 180, 200]],
        [1.00, [255, 240, 246]]
      ],
      glow: 'rgba(232, 120, 158, 0.72)',
      accent: '#f4a8c1'
    },
    silver: {
      name: 'Moonlit Silver',
      bg: '#05070b',
      bgEdge: '#020306',
      stops: [
        [0.00, [12, 16, 24]],
        [0.28, [54, 65, 85]],
        [0.56, [132, 149, 176]],
        [0.82, [214, 224, 238]],
        [1.00, [250, 252, 255]]
      ],
      glow: 'rgba(182, 204, 235, 0.65)',
      accent: '#cbd5e1'
    },
    emerald: {
      name: 'Starlit Emerald',
      bg: '#030806',
      bgEdge: '#010403',
      stops: [
        [0.00, [6, 22, 17]],
        [0.28, [18, 86, 66]],
        [0.56, [52, 178, 134]],
        [0.82, [168, 240, 212]],
        [1.00, [238, 255, 248]]
      ],
      glow: 'rgba(64, 210, 158, 0.68)',
      accent: '#6ee7b7'
    },
    photo: {
      name: 'True Photo Color',
      bg: '#070504',
      bgEdge: '#030202',
      isPhoto: true,
      glow: 'rgba(244, 205, 160, 0.55)',
      accent: '#f5d4a8'
    }
  };

  const ASPECT_DIMS = {
    '4:5':  { w: 1200, h: 1500, expW: 1200, expH: 1500 },
    '9:16': { w: 960,  h: 1706, expW: 1080, expH: 1920 },
    '1:1':  { w: 1200, h: 1200, expW: 1200, expH: 1200 },
    '16:9': { w: 1440, h: 810,  expW: 1920, expH: 1080 }
  };

  /* ───────── DOM REFERENCES ───────── */
  const $ = (id) => document.getElementById(id);
  const canvas = $('lgCanvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: false });
  const viewport = $('lgViewport');
  const statsLabel = $('lgStatsLabel');
  const captionWrap = $('lgViewportCaption');
  const captionTop = $('lgCaptionTop');
  const captionSub = $('lgCaptionSub');
  const interactHint = $('lgInteractHint');
  const codeCard = $('lgCodeCard');
  const codeFilename = $('lgCodeFilename');
  const codeCounter = $('lgCodeCounter');
  const codeBody = $('lgCodeBody');
  const toastEl = $('lgToast');

  /* ───────── STATE ───────── */
  const state = {
    aspect: '4:5',
    palette: 'gold',
    fontSize: 7,
    contrast: 1.30,
    brightness: 1.08,
    bloom: 0.72,
    floor: 0.14,
    autoTone: true,
    zoom: 1,
    panX: 0,
    panY: 0,
    spotRadius: 115,
    langPack: 'all62',
    heroWord: 'I love you',
    customPhrases: '',
    titleStart: 'before the year ends',
    titleEnd: 'until it became you',
    subCaption: 'one love, every language',
    codeFile: 'for-her.ts',
    signature: 'made with love',
    showCode: true,
    showCaption: true,
    colorReveal: true,
    filmGrain: true,
    giftCredit: true,
    sampleType: 'heart',
    userImage: null,
    soundOn: false,
    theaterMode: false,
    recording: false,
    videoDuration: 7.4,
    videoAudio: 'chime',
    customAudioFile: null,
    lastVideoUrl: null,
    lastVideoName: 'love-code-reveal-4x5.mp4'
  };

  /* Offscreen cached layers */
  let sourceCanvas = document.createElement('canvas');
  let textMaskCanvas = document.createElement('canvas');
  let palettePhotoCanvas = document.createElement('canvas');
  let colorLitCanvas = document.createElement('canvas');
  let litTextCanvas = document.createElement('canvas');
  let bloomLowCanvas = document.createElement('canvas');
  let compositeCanvas = document.createElement('canvas');
  let spotScratchCanvas = document.createElement('canvas');
  let grainCanvas = document.createElement('canvas');

  let hitRows = []; // [{ yTop, yBot, items: [{ x0, x1, lang, text }] }]
  let totalWords = 0;
  let activeLangList = LANGUAGES_62.slice();
  let paletteLUT = null;

  /* Animation & pointer state */
  const REVEAL_DURATION = 5.9; // seconds
  let animStart = performance.now();
  let animProgress = 0; // 0..1 of reveal
  let animRunning = true;
  let rafId = null;
  let lastCodeHtml = '';

  const pointer = {
    active: false,
    tx: 450,
    ty: 560,
    x: 450,
    y: 560,
    alpha: 0,
    everMoved: false
  };

  /* Audio ambient music box */
  let audioCtx = null;
  let audioTimer = null;
  let audioStep = 0;

  /* ───────── UTILITIES ───────── */
  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function easeOutQuart(t) { return 1 - Math.pow(1 - t, 4); }
  function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  /* Deterministic fast PRNG for organic text weaving */
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildPaletteLUT(paletteKey) {
    const pal = PALETTES[paletteKey] || PALETTES.gold;
    if (pal.isPhoto) return null;
    const lut = new Uint8ClampedArray(256 * 3);
    const stops = pal.stops;
    for (let i = 0; i < 256; i++) {
      const t = i / 255;
      let s0 = stops[0], s1 = stops[stops.length - 1];
      for (let k = 0; k < stops.length - 1; k++) {
        if (t >= stops[k][0] && t <= stops[k + 1][0]) {
          s0 = stops[k]; s1 = stops[k + 1]; break;
        }
      }
      const span = Math.max(0.0001, s1[0] - s0[0]);
      const f = (t - s0[0]) / span;
      lut[i * 3]     = Math.round(lerp(s0[1][0], s1[1][0], f));
      lut[i * 3 + 1] = Math.round(lerp(s0[1][1], s1[1][1], f));
      lut[i * 3 + 2] = Math.round(lerp(s0[1][2], s1[1][2], f));
    }
    return lut;
  }

  /* ───────── BUILT-IN PROCEDURAL DEMO PORTRAITS ───────── */
  function createSampleSource(type, w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    const minD = Math.min(w, h);
    const cx = w * 0.5;
    const cy = h * 0.49;

    // Deep velvet studio backdrop with soft rim light
    const bg = g.createRadialGradient(cx, cy * 0.92, minD * 0.05, cx, cy, minD * 0.85);
    bg.addColorStop(0, '#443225');
    bg.addColorStop(0.55, '#19110c');
    bg.addColorStop(1, '#050302');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Subtle romantic bokeh specks in background
    const rand = mulberry32(202612);
    for (let i = 0; i < 42; i++) {
      const bx = rand() * w;
      const by = rand() * h;
      const br = minD * (0.01 + rand() * 0.05);
      const bGrad = g.createRadialGradient(bx, by, 0, bx, by, br);
      bGrad.addColorStop(0, `rgba(255, 224, 180, ${0.06 + rand() * 0.14})`);
      bGrad.addColorStop(1, 'rgba(255, 224, 180, 0)');
      g.fillStyle = bGrad;
      g.beginPath();
      g.arc(bx, by, br, 0, Math.PI * 2);
      g.fill();
    }

    if (type === 'heart') {
      const scale = minD * 0.0235;
      g.save();
      g.translate(cx, cy + minD * 0.03);

      // Soft outer aura
      const aura = g.createRadialGradient(0, 0, scale * 2, 0, 0, scale * 22);
      aura.addColorStop(0, 'rgba(255, 195, 150, 0.52)');
      aura.addColorStop(0.55, 'rgba(210, 90, 90, 0.20)');
      aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
      g.fillStyle = aura;
      g.beginPath();
      g.arc(0, 0, scale * 22, 0, Math.PI * 2);
      g.fill();

      // Heart path
      const drawHeartPath = (s) => {
        g.beginPath();
        for (let a = 0; a <= Math.PI * 2 + 0.02; a += 0.04) {
          const hx = 16 * Math.pow(Math.sin(a), 3) * s;
          const hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * s;
          if (a === 0) g.moveTo(hx, hy); else g.lineTo(hx, hy);
        }
        g.closePath();
      };

      // Outer 3D velvet body
      drawHeartPath(scale);
      const hg = g.createRadialGradient(-scale * 5, -scale * 6, scale * 1.2, 0, scale * 1, scale * 19);
      hg.addColorStop(0, '#fff4df');
      hg.addColorStop(0.22, '#ff9aa8');
      hg.addColorStop(0.52, '#d4425c');
      hg.addColorStop(0.84, '#6b162a');
      hg.addColorStop(1, '#2a070f');
      g.fillStyle = hg;
      g.fill();

      // Crisp specular highlight rim left lobe
      g.save();
      drawHeartPath(scale * 0.96);
      g.clip();
      const spec = g.createRadialGradient(-scale * 6.5, -scale * 6.5, 0, -scale * 6.5, -scale * 6.5, scale * 8.5);
      spec.addColorStop(0, 'rgba(255, 252, 240, 0.95)');
      spec.addColorStop(0.4, 'rgba(255, 210, 195, 0.35)');
      spec.addColorStop(1, 'rgba(255, 210, 195, 0)');
      g.fillStyle = spec;
      g.beginPath();
      g.arc(-scale * 6.5, -scale * 6.5, scale * 8.5, 0, Math.PI * 2);
      g.fill();

      // Right soft rim reflection
      const specR = g.createRadialGradient(scale * 7.2, -scale * 5.2, 0, scale * 7.2, -scale * 5.2, scale * 6.2);
      specR.addColorStop(0, 'rgba(255, 232, 200, 0.65)');
      specR.addColorStop(1, 'rgba(255, 232, 200, 0)');
      g.fillStyle = specR;
      g.beginPath();
      g.arc(scale * 7.2, -scale * 5.2, scale * 6.2, 0, Math.PI * 2);
      g.fill();
      g.restore();

      // Delicate glowing inner contour
      drawHeartPath(scale * 0.72);
      g.strokeStyle = 'rgba(255, 235, 210, 0.48)';
      g.lineWidth = Math.max(2, minD * 0.004);
      g.stroke();

      // Starlight sparkle on top-left lobe
      drawStarGlint(g, -scale * 7.5, -scale * 7.8, scale * 2.8);
      drawStarGlint(g, scale * 9.8, scale * 2.5, scale * 1.4);
      g.restore();
    } else if (type === 'rose') {
      g.save();
      g.translate(cx, cy);
      const R = minD * 0.36;

      // Halo
      const halo = g.createRadialGradient(0, 0, R * 0.1, 0, 0, R * 1.45);
      halo.addColorStop(0, 'rgba(255, 210, 175, 0.5)');
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = halo;
      g.beginPath(); g.arc(0, 0, R * 1.45, 0, Math.PI * 2); g.fill();

      // Layered glowing rose petals from outside in
      for (let layer = 5; layer >= 0; layer--) {
        const count = layer === 0 ? 3 : 6 + layer;
        const rad = R * (0.2 + layer * 0.145);
        for (let i = 0; i < count; i++) {
          const ang = (i / count) * Math.PI * 2 + layer * 0.48;
          g.save();
          g.rotate(ang);
          const pw = rad * 0.62;
          const ph = rad * 0.78;
          g.beginPath();
          g.ellipse(0, -rad * 0.42, pw, ph * 0.62, 0, 0, Math.PI * 2);
          const bright = Math.round(90 + (5 - layer) * 32);
          const pg = g.createRadialGradient(0, -rad * 0.75, 2, 0, -rad * 0.35, ph);
          pg.addColorStop(0, `rgb(${Math.min(255, bright + 75)}, ${Math.min(255, bright + 25)}, ${Math.min(255, bright + 15)})`);
          pg.addColorStop(0.55, `rgb(${bright + 20}, ${Math.round(bright * 0.32)}, ${Math.round(bright * 0.44)})`);
          pg.addColorStop(1, `rgb(24, 6, 12)`);
          g.fillStyle = pg;
          g.fill();
          g.strokeStyle = `rgba(255, 232, 200, ${0.14 + (5 - layer) * 0.08})`;
          g.lineWidth = 2;
          g.stroke();
          g.restore();
        }
      }
      // Glowing pearl core
      const core = g.createRadialGradient(0, 0, 0, 0, 0, R * 0.22);
      core.addColorStop(0, '#ffffff');
      core.addColorStop(0.45, '#ffe0b5');
      core.addColorStop(1, 'rgba(200, 60, 80, 0)');
      g.fillStyle = core;
      g.beginPath(); g.arc(0, 0, R * 0.22, 0, Math.PI * 2); g.fill();
      g.restore();
    } else {
      // Dual Infinity light ribbon
      g.save();
      g.translate(cx, cy);
      const A = minD * 0.34;
      const halo = g.createRadialGradient(0, 0, A * 0.1, 0, 0, A * 1.45);
      halo.addColorStop(0, 'rgba(255, 224, 178, 0.34)');
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = halo;
      g.beginPath(); g.arc(0, 0, A * 1.45, 0, Math.PI * 2); g.fill();

      for (let pass = 0; pass < 3; pass++) {
        g.beginPath();
        for (let t = 0; t <= Math.PI * 2 + 0.02; t += 0.02) {
          const denom = 1 + Math.sin(t) * Math.sin(t);
          const x = (A * Math.cos(t)) / denom;
          const y = (A * Math.sin(t) * Math.cos(t)) / denom;
          if (t === 0) g.moveTo(x, y); else g.lineTo(x, y);
        }
        g.closePath();
        if (pass === 0) {
          g.strokeStyle = 'rgba(218, 128, 72, 0.36)';
          g.lineWidth = minD * 0.095;
        } else if (pass === 1) {
          g.strokeStyle = 'rgba(255, 200, 140, 0.72)';
          g.lineWidth = minD * 0.042;
        } else {
          g.strokeStyle = 'rgba(255, 249, 232, 0.96)';
          g.lineWidth = minD * 0.015;
        }
        g.stroke();
      }
      drawStarGlint(g, 0, 0, minD * 0.09);
      drawStarGlint(g, -A * 0.82, 0, minD * 0.045);
      drawStarGlint(g, A * 0.82, 0, minD * 0.045);
      g.restore();
    }

    return c;
  }

  function drawStarGlint(g, x, y, r) {
    g.save();
    g.translate(x, y);
    const rg = g.createRadialGradient(0, 0, 0, 0, 0, r);
    rg.addColorStop(0, 'rgba(255, 255, 248, 1)');
    rg.addColorStop(0.25, 'rgba(255, 224, 170, 0.75)');
    rg.addColorStop(1, 'rgba(255, 224, 170, 0)');
    g.fillStyle = rg;
    g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,250,0.9)';
    g.beginPath();
    g.ellipse(0, 0, r * 1.1, r * 0.08, 0, 0, Math.PI * 2);
    g.ellipse(0, 0, r * 0.08, r * 1.1, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  /* ───────── LANGUAGE PACK RESOLUTION ───────── */
  function getActivePhrases() {
    const customList = state.customPhrases
      .split(/[,;\n]+/)
      .map(s => s.trim())
      .filter(Boolean)
      .slice(0, 60)
      .map(t => ({ lang: 'Custom', text: t, g: ['custom'] }));

    if (state.langPack === 'custom') {
      if (customList.length) return customList;
      const fallback = (state.heroWord || 'I love you').trim();
      return [{ lang: 'Dedicated', text: fallback, g: ['custom'] }];
    }

    let pool = LANGUAGES_62;
    if (state.langPack === 'indian') pool = LANGUAGES_62.filter(x => x.g.includes('indian'));
    else if (state.langPack === 'european') pool = LANGUAGES_62.filter(x => x.g.includes('european'));
    else if (state.langPack === 'asian') pool = LANGUAGES_62.filter(x => x.g.includes('asian'));
    else if (state.langPack === 'global_short') pool = LANGUAGES_62.filter(x => x.g.includes('short'));

    if (!pool.length) pool = LANGUAGES_62;
    const hero = (state.heroWord || '').trim();
    const out = pool.slice();
    if (hero && hero.toLowerCase() !== 'i love you') {
      out.unshift({ lang: 'Hero', text: hero, g: ['custom'] });
    }
    if (customList.length) {
      return customList.concat(out);
    }
    return out;
  }

  function renderLangPreviewPills() {
    const box = $('lgLangPreview');
    const cnt = $('lgActiveLangCount');
    if (cnt) cnt.textContent = String(activeLangList.length);
    if (!box) return;
    box.innerHTML = activeLangList
      .slice(0, 64)
      .map(item => `<span class="lg-lang-pill" title="${escapeHtml(item.lang)}">${escapeHtml(item.text)}</span>`)
      .join('');
  }

  /* ───────── TEXT MASK + HIT-MAP BUILDER ───────── */
  function buildTextMask(w, h) {
    textMaskCanvas.width = w;
    textMaskCanvas.height = h;
    const tc = textMaskCanvas.getContext('2d');
    tc.clearRect(0, 0, w, h);

    activeLangList = getActivePhrases();
    renderLangPreviewPills();

    const fs = state.fontSize;
    const lineHeight = Math.max(fs * 1.03, fs + 0.6);
    tc.font = `700 ${fs}px "Inter", "Noto Sans", system-ui, -apple-system, sans-serif`;
    tc.textBaseline = 'top';
    tc.fillStyle = '#ffffff';

    // Pre-measure phrase widths once
    const measured = activeLangList.map(item => {
      const str = item.text;
      return {
        lang: item.lang,
        text: str,
        w: Math.max(fs * 1.5, tc.measureText(str).width)
      };
    });
    const gap = Math.max(2, Math.round(fs * 0.32));
    const rand = mulberry32(42069 + measured.length * 13);

    hitRows = [];
    let count = 0;

    for (let y = -2; y < h + lineHeight; y += lineHeight) {
      const rowItems = [];
      // Start off-screen left for seamless edge-to-edge organic bricking
      let x = -Math.floor(rand() * (fs * 14));
      let idx = Math.floor(rand() * measured.length);

      while (x < w + fs * 2) {
        const pick = measured[idx % measured.length];
        // Slight pseudo-random jump so languages interleave organically without repeating diagonals
        idx += 1 + Math.floor(rand() * Math.min(7, measured.length));
        tc.fillText(pick.text, x, y);
        const x1 = x + pick.w;
        if (x1 > 0 && x < w && y + lineHeight > 0 && y < h) {
          rowItems.push({ x0: x, x1, lang: pick.lang, text: pick.text });
          count++;
        }
        x = x1 + gap;
      }

      hitRows.push({ yTop: y, yBot: y + lineHeight, items: rowItems });
    }

    totalWords = count;
  }

  function lookupLanguageAt(px, py) {
    if (!hitRows.length) return null;
    const rowH = hitRows[0].yBot - hitRows[0].yTop;
    const rIdx = Math.floor((py - hitRows[0].yTop) / rowH);
    if (rIdx < 0 || rIdx >= hitRows.length) return null;
    const items = hitRows[rIdx].items;
    // Binary search along x
    let lo = 0, hi = items.length - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const it = items[mid];
      if (px < it.x0) hi = mid - 1;
      else if (px > it.x1) lo = mid + 1;
      else return it;
    }
    return null;
  }

  /* ───────── SOURCE PHOTO CROP & TONE MAPPING ───────── */
  function buildSourceAndComposite(rebuildMask) {
    const dim = ASPECT_DIMS[state.aspect] || ASPECT_DIMS['4:5'];
    const w = dim.w;
    const h = dim.h;

    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      rebuildMask = true;
    }

    // 1. Draw photo or procedural sample into sourceCanvas (cover crop + zoom + pan)
    sourceCanvas.width = w;
    sourceCanvas.height = h;
    const sc = sourceCanvas.getContext('2d', { willReadFrequently: true });
    sc.fillStyle = '#060403';
    sc.fillRect(0, 0, w, h);

    if (state.userImage) {
      const iw = state.userImage.naturalWidth || state.userImage.width;
      const ih = state.userImage.naturalHeight || state.userImage.height;
      const coverScale = Math.max(w / iw, h / ih) * state.zoom;
      const dw = iw * coverScale;
      const dh = ih * coverScale;
      const dx = (w - dw) * 0.5 + (state.panX / 100) * w;
      const dy = (h - dh) * 0.5 + (state.panY / 100) * h;
      sc.drawImage(state.userImage, dx, dy, dw, dh);
    } else {
      const sample = createSampleSource(state.sampleType, w, h);
      const dw = w * state.zoom;
      const dh = h * state.zoom;
      const dx = (w - dw) * 0.5 + (state.panX / 100) * w;
      const dy = (h - dh) * 0.5 + (state.panY / 100) * h;
      sc.drawImage(sample, dx, dy, dw, dh);
    }

    // 2. Rebuild text mask if needed
    if (rebuildMask || !hitRows.length || textMaskCanvas.width !== w || textMaskCanvas.height !== h) {
      buildTextMask(w, h);
    }

    // 3. Process pixels -> palettePhotoCanvas & colorLitCanvas (enhanced real color for spotlight!)
    const imgData = sc.getImageData(0, 0, w, h);
    const data = imgData.data;
    const totalPx = w * h;

    // Optional percentile auto-stretch for crisp cinema contrast on any selfie
    let pLow = 0, pHigh = 255;
    if (state.autoTone) {
      const hist = new Uint32Array(256);
      // Sample every 4th pixel for speed
      for (let i = 0; i < data.length; i += 16) {
        const lum = Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]);
        hist[lum]++;
      }
      const samples = totalPx / 4;
      let acc = 0;
      for (let v = 0; v < 256; v++) {
        acc += hist[v];
        if (acc >= samples * 0.03) { pLow = v; break; }
      }
      acc = 0;
      for (let v = 255; v >= 0; v--) {
        acc += hist[v];
        if (acc >= samples * 0.025) { pHigh = v; break; }
      }
      if (pHigh - pLow < 32) { pLow = 0; pHigh = 255; }
    }
    const pSpan = Math.max(1, pHigh - pLow);

    paletteLUT = buildPaletteLUT(state.palette);
    const pal = PALETTES[state.palette] || PALETTES.gold;

    palettePhotoCanvas.width = w;
    palettePhotoCanvas.height = h;
    const pc = palettePhotoCanvas.getContext('2d');
    const outPal = pc.createImageData(w, h);
    const op = outPal.data;

    const colorPhotoCanvas = document.createElement('canvas');
    colorPhotoCanvas.width = w;
    colorPhotoCanvas.height = h;
    const cc = colorPhotoCanvas.getContext('2d');
    const outCol = cc.createImageData(w, h);
    const oc = outCol.data;

    const bri = state.brightness;
    const con = state.contrast;
    const floor = state.floor;

    for (let i = 0; i < data.length; i += 4) {
      const r0 = data[i];
      const g0 = data[i + 1];
      const b0 = data[i + 2];

      let lum = (0.299 * r0 + 0.587 * g0 + 0.114 * b0);
      // Auto-tone percentile stretch
      lum = ((lum - pLow) / pSpan);
      lum = clamp(lum, 0, 1);

      // Contrast S-curve around midpoint + brightness boost
      lum = clamp(((lum - 0.5) * con + 0.5) * bri, 0, 1);
      // Gentle gamma lifting midtones for silky facial detail in glowing typography
      const mapped = clamp(floor + Math.pow(lum, 0.84) * (1 - floor), 0, 1);

      if (pal.isPhoto) {
        const gain = mapped / Math.max(0.08, (0.299 * r0 + 0.587 * g0 + 0.114 * b0) / 255);
        op[i]     = clamp(Math.round(r0 * gain * 1.08), 0, 255);
        op[i + 1] = clamp(Math.round(g0 * gain * 1.05), 0, 255);
        op[i + 2] = clamp(Math.round(b0 * gain * 1.02), 0, 255);
      } else {
        const li = Math.min(255, Math.round(mapped * 255)) * 3;
        op[i]     = paletteLUT[li];
        op[i + 1] = paletteLUT[li + 1];
        op[i + 2] = paletteLUT[li + 2];
      }
      op[i + 3] = 255;

      // Spotlight color-reveal photo (vivid warm natural colors peeking through text!)
      const boost = clamp(0.45 + mapped * 1.15, 0, 1.55);
      const mean = (r0 + g0 + b0) / 3;
      const sat = 1.48;
      oc[i]     = clamp(Math.round((mean + (r0 - mean) * sat) * boost + 18 * mapped), 0, 255);
      oc[i + 1] = clamp(Math.round((mean + (g0 - mean) * sat) * boost + 10 * mapped), 0, 255);
      oc[i + 2] = clamp(Math.round((mean + (b0 - mean) * sat) * boost + 6 * mapped), 0, 255);
      oc[i + 3] = 255;
    }

    pc.putImageData(outPal, 0, 0);
    cc.putImageData(outCol, 0, 0);

    // 4. Mask palette photo through crisp text glyphs -> litTextCanvas
    litTextCanvas.width = w;
    litTextCanvas.height = h;
    const lc = litTextCanvas.getContext('2d');
    lc.clearRect(0, 0, w, h);
    lc.drawImage(palettePhotoCanvas, 0, 0);
    lc.globalCompositeOperation = 'destination-in';
    lc.drawImage(textMaskCanvas, 0, 0);
    lc.globalCompositeOperation = 'source-over';

    // 5. Mask vivid real photo through crisp text glyphs -> colorLitCanvas (hover lens!)
    colorLitCanvas.width = w;
    colorLitCanvas.height = h;
    const clc = colorLitCanvas.getContext('2d');
    clc.clearRect(0, 0, w, h);
    clc.drawImage(colorPhotoCanvas, 0, 0);
    clc.globalCompositeOperation = 'destination-in';
    clc.drawImage(textMaskCanvas, 0, 0);
    clc.globalCompositeOperation = 'source-over';

    // 6. Fast cross-browser hardware-accelerated bloom pass (downscale 1/4)
    const bw = Math.max(80, Math.round(w * 0.25));
    const bh = Math.max(80, Math.round(h * 0.25));
    bloomLowCanvas.width = bw;
    bloomLowCanvas.height = bh;
    const blc = bloomLowCanvas.getContext('2d');
    blc.clearRect(0, 0, bw, bh);
    blc.drawImage(litTextCanvas, 0, 0, bw, bh);

    // 7. Build film grain tile once per size
    if (grainCanvas.width !== 256 || grainCanvas.height !== 256) {
      grainCanvas.width = 256;
      grainCanvas.height = 256;
      const gc = grainCanvas.getContext('2d');
      const gd = gc.createImageData(256, 256);
      const gr = mulberry32(99117);
      for (let i = 0; i < gd.data.length; i += 4) {
        const v = Math.floor(gr() * 255);
        gd.data[i] = v; gd.data[i + 1] = v; gd.data[i + 2] = v; gd.data[i + 3] = 16;
      }
      gc.putImageData(gd, 0, 0);
    }

    // 8. Bake composite portrait canvas
    compositeCanvas.width = w;
    compositeCanvas.height = h;
    const fc = compositeCanvas.getContext('2d');
    const bgGrad = fc.createRadialGradient(w * 0.5, h * 0.44, w * 0.08, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    bgGrad.addColorStop(0, pal.bg);
    bgGrad.addColorStop(1, pal.bgEdge);
    fc.fillStyle = bgGrad;
    fc.fillRect(0, 0, w, h);

    // Subtle soft atmospheric wash of underlying photo (depth purely supporting typography)
    fc.save();
    fc.globalAlpha = 0.14;
    fc.drawImage(palettePhotoCanvas, 0, 0);
    fc.restore();

    // Bloom halation under crisp text
    if (state.bloom > 0) {
      fc.save();
      fc.globalCompositeOperation = 'screen';
      fc.globalAlpha = clamp(state.bloom * 0.82, 0, 0.96);
      fc.drawImage(bloomLowCanvas, 0, 0, w, h);
      fc.restore();
    }

    // Crisp luminous multilingual text portrait
    fc.drawImage(litTextCanvas, 0, 0);

    // Gentle vignette for cinema framing
    const vig = fc.createRadialGradient(w * 0.5, h * 0.46, Math.min(w, h) * 0.28, w * 0.5, h * 0.5, Math.max(w, h) * 0.68);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(0,0,0,0.52)');
    fc.fillStyle = vig;
    fc.fillRect(0, 0, w, h);

    // Subtle film grain
    if (state.filmGrain) {
      fc.save();
      const pat = fc.createPattern(grainCanvas, 'repeat');
      if (pat) {
        fc.globalAlpha = 0.55;
        fc.globalCompositeOperation = 'overlay';
        fc.fillStyle = pat;
        fc.fillRect(0, 0, w, h);
      }
      fc.restore();
    }

    updateStatsUI();
  }

  function updateStatsUI() {
    if (statsLabel) {
      const labelWord = state.langPack === 'custom' ? 'phrases' : `"${state.heroWord || 'I love you'}"s`;
      statsLabel.textContent = `${totalWords.toLocaleString()} ${labelWord} · ${activeLangList.length} ${state.langPack === 'custom' ? 'entries' : 'languages'}`;
    }
    if (codeFilename) codeFilename.textContent = state.codeFile || 'for-her.ts';
  }

  /* ───────── CINEMATIC CODE CARD SYNTAX RENDER ───────── */
  function renderCodeCard(progressSec) {
    if (!codeCard) return;
    codeCard.classList.toggle('hidden', !state.showCode);
    if (!state.showCode) return;

    const hero = (state.heroWord || 'I love you').trim();
    const langCount = activeLangList.length;
    const rawLines = [
      `type('${hero}')`,
      `const words = inEveryLanguage(${langCount})`,
      `camera.pullOut({ slowly: true })`,
      `words.turnInto(herPhoto)`,
      `touch(eyes, smile, pearl).glow()`,
      `send(herLink)`
    ];

    // Map elapsed seconds to typed characters across 6 lines
    const lineTimings = [0.1, 0.85, 1.75, 2.85, 4.1, 5.1];
    let html = '';
    for (let i = 0; i < rawLines.length; i++) {
      const start = lineTimings[i];
      const elapsed = progressSec - start;
      if (elapsed <= 0) {
        html += `<div class="lg-code-line"><span class="lg-ln">${i + 1}</span><span></span></div>`;
        continue;
      }
      const line = rawLines[i];
      const chars = Math.min(line.length, Math.floor(elapsed * 42));
      const slice = line.slice(0, chars);
      const isTyping = chars < line.length;
      const styled = colorizeCodeLine(slice);
      html += `<div class="lg-code-line"><span class="lg-ln">${i + 1}</span><span>${styled}${isTyping ? '<span class="lg-caret"></span>' : ''}</span></div>`;
    }

    if (html !== lastCodeHtml) {
      lastCodeHtml = html;
      codeBody.innerHTML = html;
    }

    // Animated phrase count matching the video!
    const countT = clamp((progressSec - 0.5) / 3.4, 0, 1);
    const displayCount = Math.round(totalWords * easeOutQuart(countT));
    if (codeCounter) {
      codeCounter.textContent = `${displayCount.toLocaleString()} "${hero}"s`;
    }
  }

  function colorizeCodeLine(raw) {
    const tokenRe = /('(?:[^'\\]|\\.)*')|\b(const)\b|\b(type|inEveryLanguage|pullOut|turnInto|touch|glow|send)\b|\b(true|\d+)\b|\b(slowly)\b/g;
    let out = '';
    let last = 0;
    let m;
    while ((m = tokenRe.exec(raw)) !== null) {
      if (m.index > last) out += escapeHtml(raw.slice(last, m.index));
      const tok = escapeHtml(m[0]);
      if (m[1]) out += `<span class="lg-tok-str">${tok}</span>`;
      else if (m[2]) out += `<span class="lg-tok-kw">${tok}</span>`;
      else if (m[3]) out += `<span class="lg-tok-fn">${tok}</span>`;
      else if (m[4]) out += `<span class="lg-tok-num">${tok}</span>`;
      else if (m[5]) out += `<span class="lg-tok-prop">${tok}</span>`;
      last = tokenRe.lastIndex;
    }
    if (last < raw.length) out += escapeHtml(raw.slice(last));
    return out;
  }

  /* ───────── MAIN FRAME RENDERER (60 FPS) ───────── */
  function drawFrame(targetCtx, w, h, elapsedSec, opts) {
    const pal = PALETTES[state.palette] || PALETTES.gold;
    const isReveal = !opts.staticMode;
    const p = isReveal ? clamp(elapsedSec / REVEAL_DURATION, 0, 1) : 1;

    // Camera zoom-out scale curve: starts at 6.8x deep inside "I love you", lands cleanly at 1.0x
    let zoom = 1;
    if (isReveal) {
      const zt = clamp((elapsedSec - 0.65) / 3.45, 0, 1);
      const ease = easeOutQuart(zt);
      zoom = lerp(6.2, 1.0, ease);
    }

    targetCtx.save();
    targetCtx.fillStyle = pal.bgEdge;
    targetCtx.fillRect(0, 0, w, h);

    // Draw zoomed portrait mosaic
    targetCtx.save();
    targetCtx.translate(w * 0.5, h * 0.5);
    targetCtx.scale(zoom, zoom);
    targetCtx.translate(-w * 0.5, -h * 0.5);
    targetCtx.drawImage(compositeCanvas, 0, 0, w, h);
    targetCtx.restore();

    // Subtle soft warm light sweep across portrait right as it finishes zooming out
    if (isReveal && elapsedSec > 3.6 && elapsedSec < 5.6) {
      const st = (elapsedSec - 3.6) / 2.0;
      const sx = lerp(-w * 0.4, w * 1.4, easeInOutCubic(st));
      targetCtx.save();
      targetCtx.globalCompositeOperation = 'screen';
      const sg = targetCtx.createLinearGradient(sx - w * 0.25, 0, sx + w * 0.25, h * 0.35);
      sg.addColorStop(0, 'rgba(255, 224, 175, 0)');
      sg.addColorStop(0.5, 'rgba(255, 224, 175, 0.16)');
      sg.addColorStop(1, 'rgba(255, 224, 175, 0)');
      targetCtx.fillStyle = sg;
      targetCtx.fillRect(0, 0, w, h);
      targetCtx.restore();
    }

    // Opening giant glowing hero phrase ("I love you") fading smoothly into the sea of 62 languages!
    if (isReveal && elapsedSec < 2.2) {
      const fadeIn = clamp(elapsedSec / 0.35, 0, 1);
      const fadeOut = 1 - easeInOutCubic(clamp((elapsedSec - 0.85) / 1.25, 0, 1));
      const heroAlpha = fadeIn * fadeOut;
      const heroScale = lerp(1.0, 0.38, clamp((elapsedSec - 0.65) / 1.55, 0, 1));
      if (heroAlpha > 0.01) {
        const heroTxt = (state.heroWord || 'I love you').trim();
        targetCtx.save();
        // Slight warm dark scrim so the hero word pops cleanly
        targetCtx.fillStyle = `rgba(8, 5, 3, ${heroAlpha * 0.62})`;
        targetCtx.fillRect(0, 0, w, h);

        // Soft glowing flanking languages in background
        targetCtx.textAlign = 'center';
        targetCtx.textBaseline = 'middle';
        const flank = activeLangList.slice(1, 10);
        targetCtx.font = `italic 500 ${Math.round(Math.min(w, h) * 0.045)}px "Cormorant Garamond", Georgia, serif`;
        flank.forEach((item, idx) => {
          const angle = idx * 0.72 + elapsedSec * 0.08;
          const fx = w * 0.5 + Math.cos(angle) * w * (0.28 + (idx % 3) * 0.09);
          const fy = h * 0.5 + Math.sin(angle * 1.1) * h * (0.19 + (idx % 2) * 0.11);
          targetCtx.fillStyle = `rgba(244, 200, 138, ${heroAlpha * 0.28})`;
          targetCtx.fillText(item.text, fx, fy);
        });

        // Main hero phrase
        targetCtx.translate(w * 0.5, h * 0.5);
        targetCtx.scale(heroScale, heroScale);
        const hfs = clamp(Math.min(w, h) * 0.125, 42, 118);
        targetCtx.font = `600 ${Math.round(hfs)}px "Cormorant Garamond", Georgia, serif`;
        targetCtx.shadowColor = pal.glow;
        targetCtx.shadowBlur = 42;
        targetCtx.fillStyle = `rgba(255, 245, 224, ${heroAlpha})`;
        targetCtx.fillText(heroTxt, 0, 0);
        targetCtx.shadowBlur = 14;
        targetCtx.fillText(heroTxt, 0, 0);
        targetCtx.restore();
      }
    }

    // Interactive Spotlight Hover / Demo Sweep Lens!
    const spot = opts.spotlight;
    if (spot && spot.alpha > 0.01 && zoom < 1.18) {
      const sx = spot.x;
      const sy = spot.y;
      const r = spot.radius;

      // Softly feathered radial spotlight (no hard cutout seam!)
      const d = Math.max(40, Math.ceil(r * 2));
      if (spotScratchCanvas.width !== d || spotScratchCanvas.height !== d) {
        spotScratchCanvas.width = d;
        spotScratchCanvas.height = d;
      }
      const spc = spotScratchCanvas.getContext('2d');
      spc.clearRect(0, 0, d, d);
      spc.globalCompositeOperation = 'source-over';

      const layer = state.colorReveal ? colorLitCanvas : litTextCanvas;
      const srcX = clamp(sx - r, 0, w);
      const srcY = clamp(sy - r, 0, h);
      const srcX2 = clamp(sx + r, 0, w);
      const srcY2 = clamp(sy + r, 0, h);
      const sw = srcX2 - srcX;
      const sh = srcY2 - srcY;
      if (sw > 0 && sh > 0) {
        const dx = srcX - (sx - r);
        const dy = srcY - (sy - r);
        const glowG = spc.createRadialGradient(r, r, 0, r, r, r);
        glowG.addColorStop(0, `rgba(255, 224, 180, ${0.26 * spot.alpha})`);
        glowG.addColorStop(0.55, `rgba(232, 158, 108, ${0.12 * spot.alpha})`);
        glowG.addColorStop(1, 'rgba(0,0,0,0)');
        spc.fillStyle = glowG;
        spc.fillRect(0, 0, d, d);

        spc.globalAlpha = 1;
        spc.drawImage(layer, srcX, srcY, sw, sh, dx, dy, sw, sh);
        spc.globalCompositeOperation = 'screen';
        spc.globalAlpha = 0.48;
        spc.drawImage(layer, srcX, srcY, sw, sh, dx, dy, sw, sh);

        // Feather edge smoothly to zero
        spc.globalCompositeOperation = 'destination-in';
        spc.globalAlpha = 1;
        const feather = spc.createRadialGradient(r, r, r * 0.25, r, r, r);
        feather.addColorStop(0, 'rgba(0,0,0,1)');
        feather.addColorStop(0.62, 'rgba(0,0,0,0.88)');
        feather.addColorStop(1, 'rgba(0,0,0,0)');
        spc.fillStyle = feather;
        spc.fillRect(0, 0, d, d);

        targetCtx.save();
        targetCtx.globalAlpha = spot.alpha;
        targetCtx.drawImage(spotScratchCanvas, sx - r, sy - r);
        targetCtx.restore();
      }

      // Sleek minimal glass reticle circle (signature touch from the video!)
      targetCtx.save();
      targetCtx.strokeStyle = `rgba(255, 244, 226, ${0.85 * spot.alpha})`;
      targetCtx.lineWidth = Math.max(1.5, w * 0.002);
      targetCtx.beginPath();
      targetCtx.arc(sx, sy, Math.max(14, w * 0.02), 0, Math.PI * 2);
      targetCtx.stroke();

      // Tiny inner crosshair dot
      targetCtx.fillStyle = `rgba(255, 244, 226, ${0.75 * spot.alpha})`;
      targetCtx.beginPath();
      targetCtx.arc(sx, sy, 2, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.restore();

      // Floating italic serif language pill above cursor!
      const hit = lookupLanguageAt(sx, sy);
      if (hit) {
        const pillText = hit.lang === 'Custom' || hit.lang === 'Dedicated' ? hit.text : hit.lang;
        const pfs = clamp(Math.round(w * 0.027), 16, 26);
        targetCtx.save();
        targetCtx.font = `italic 600 ${pfs}px "Cormorant Garamond", Georgia, serif`;
        const tw = targetCtx.measureText(pillText).width;
        const subTxt = hit.lang === 'Custom' || hit.lang === 'Dedicated' ? '' : hit.text;
        const padX = pfs * 0.85;
        const boxW = Math.max(tw + padX * 2, subTxt ? 96 : 64);
        const boxH = pfs * 1.48;
        const px = clamp(sx - boxW * 0.5, 12, w - boxW - 12);
        const py = clamp(sy - r * 0.36 - boxH - 18, 14, h - boxH - 14);

        targetCtx.globalAlpha = spot.alpha;
        targetCtx.fillStyle = 'rgba(18, 12, 8, 0.82)';
        targetCtx.strokeStyle = 'rgba(244, 212, 162, 0.55)';
        targetCtx.lineWidth = 1.25;
        roundRect(targetCtx, px, py, boxW, boxH, boxH * 0.5);
        targetCtx.fill();
        targetCtx.stroke();

        targetCtx.fillStyle = '#fff5e4';
        targetCtx.textAlign = 'center';
        targetCtx.textBaseline = 'middle';
        targetCtx.fillText(pillText, px + boxW * 0.5, py + boxH * 0.52);

        if (subTxt && w >= 600) {
          targetCtx.font = `500 ${Math.round(pfs * 0.58)}px "Inter", system-ui, sans-serif`;
          targetCtx.fillStyle = 'rgba(248, 226, 192, 0.88)';
          targetCtx.shadowColor = 'rgba(0,0,0,0.95)';
          targetCtx.shadowBlur = 8;
          targetCtx.fillText(subTxt, px + boxW * 0.5, py + boxH + pfs * 0.52);
        }
        targetCtx.restore();
      }
    }

    targetCtx.restore();

    // Update top caption DOM overlay during live preview
    if (opts.updateDom) {
      if (captionWrap) {
        captionWrap.style.display = state.showCaption ? 'block' : 'none';
        if (state.showCaption) {
          const showingEnd = elapsedSec > 3.9;
          captionTop.textContent = showingEnd ? (state.titleEnd || 'until it became you') : (state.titleStart || 'before the year ends');
          captionSub.textContent = state.subCaption || '';
        }
      }
      if (interactHint) {
        interactHint.classList.toggle('hidden', elapsedSec < 4.5 || pointer.everMoved);
      }
      renderCodeCard(elapsedSec);
    }

    return p;
  }

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function loop(now) {
    const elapsedSec = (now - animStart) / 1000;
    pointer.x = lerp(pointer.x, pointer.tx, 0.22);
    pointer.y = lerp(pointer.y, pointer.ty, 0.22);
    pointer.alpha = lerp(pointer.alpha, pointer.active ? 1 : 0, 0.14);

    drawFrame(ctx, canvas.width, canvas.height, elapsedSec, {
      staticMode: false,
      updateDom: true,
      spotlight: { x: pointer.x, y: pointer.y, radius: state.spotRadius, alpha: pointer.alpha }
    });

    if (elapsedSec >= REVEAL_DURATION) animRunning = false;
    rafId = requestAnimationFrame(loop);
  }

  function restartReveal() {
    animStart = performance.now();
    animRunning = true;
    lastCodeHtml = '';
    if (!rafId) rafId = requestAnimationFrame(loop);
  }

  /* ───────── SOFT AMBIENT MUSIC BOX CHIME (WEB AUDIO API) ───────── */
  const CHORD_NOTES = [
    [261.63, 329.63, 392.00, 493.88], // Cmaj7
    [220.00, 261.63, 329.63, 392.00], // Am7
    [174.61, 220.00, 261.63, 329.63], // Fmaj7
    [196.00, 246.94, 293.66, 392.00]  // G6
  ];

  function playSoftTone(freq, dur) {
    if (!state.soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.05);
    } catch (e) {}
  }

  function toggleSound() {
    state.soundOn = !state.soundOn;
    const label = state.soundOn ? '🔊 Chime On' : '🔇 Chime Off';
    const b1 = $('btnSoundToggle');
    const b2 = $('lgTheaterSound');
    if (b1) { b1.textContent = label; b1.setAttribute('aria-pressed', String(state.soundOn)); b1.classList.toggle('is-active', state.soundOn); }
    if (b2) { b2.textContent = state.soundOn ? '🔊 Sound' : '🔇 Sound'; }

    if (state.soundOn) {
      playSoftTone(523.25, 1.4);
      audioStep = 0;
      clearInterval(audioTimer);
      audioTimer = setInterval(() => {
        if (!state.soundOn) return;
        const chord = CHORD_NOTES[Math.floor(audioStep / 4) % CHORD_NOTES.length];
        const note = chord[audioStep % 4];
        playSoftTone(note * (audioStep % 8 === 3 ? 2 : 1), 1.8);
        audioStep++;
      }, 650);
    } else {
      clearInterval(audioTimer);
      audioTimer = null;
    }
  }

  /* ───────── BAKED CODE CARD + CAPTION RENDER FOR PNG & VIDEO ───────── */
  function drawBakedOverlay(c, w, h, elapsedSec) {
    const pal = PALETTES[state.palette] || PALETTES.gold;

    if (state.showCaption) {
      const showingEnd = elapsedSec > 3.9;
      const top = showingEnd ? (state.titleEnd || 'until it became you') : (state.titleStart || 'before the year ends');
      const sub = state.subCaption || '';
      const tfs = clamp(Math.round(w * 0.050), 28, 64);
      c.save();
      // Top dark fade scrim so captions stay legible over highlights/hair
      const scrimH = Math.round(h * 0.14);
      const tScrim = c.createLinearGradient(0, 0, 0, scrimH);
      tScrim.addColorStop(0, 'rgba(6, 4, 3, 0.80)');
      tScrim.addColorStop(0.55, 'rgba(6, 4, 3, 0.36)');
      tScrim.addColorStop(1, 'rgba(6, 4, 3, 0)');
      c.fillStyle = tScrim;
      c.fillRect(0, 0, w, scrimH);

      c.textAlign = 'center';
      c.textBaseline = 'top';
      c.font = `italic 500 ${tfs}px "Cormorant Garamond", Georgia, serif`;
      c.shadowColor = 'rgba(0,0,0,0.92)';
      c.shadowBlur = 18;
      c.fillStyle = '#fff5e4';
      c.fillText(top, w * 0.5, h * 0.025);
      if (sub) {
        c.font = `400 ${Math.round(tfs * 0.33)}px "Inter", sans-serif`;
        c.fillStyle = 'rgba(248, 232, 210, 0.86)';
        c.fillText(sub, w * 0.5, h * 0.025 + tfs * 1.06);
      }
      c.restore();
    }

    if (state.showCode) {
      const cardW = Math.min(w * 0.9, 980);
      const cardH = Math.round(clamp(h * 0.165, 165, 250));
      const cx = (w - cardW) * 0.5;
      const cy = h - cardH - Math.round(h * 0.042);

      c.save();
      roundRect(c, cx, cy, cardW, cardH, 16);
      c.fillStyle = 'rgba(16, 11, 7, 0.92)';
      c.fill();
      c.strokeStyle = 'rgba(240, 201, 141, 0.34)';
      c.lineWidth = 1.5;
      c.stroke();

      // Header row
      const headH = Math.round(cardH * 0.21);
      c.beginPath();
      c.moveTo(cx, cy + headH);
      c.lineTo(cx + cardW, cy + headH);
      c.strokeStyle = 'rgba(240, 201, 141, 0.16)';
      c.stroke();

      // Warm coral dot beside filename
      c.fillStyle = '#e88e68';
      c.beginPath();
      c.arc(cx + 22, cy + headH * 0.52, 4.5, 0, Math.PI * 2);
      c.fill();

      const mfs = clamp(Math.round(cardW * 0.021), 13, 21);
      c.font = `500 ${mfs}px "JetBrains Mono", monospace`;
      c.textBaseline = 'middle';
      c.fillStyle = '#f4d6a8';
      c.textAlign = 'left';
      c.fillText(state.codeFile || 'for-her.ts', cx + 36, cy + headH * 0.52);

      const hero = (state.heroWord || 'I love you').trim();
      const countT = clamp((elapsedSec - 0.5) / 3.4, 0, 1);
      const dispN = Math.round(totalWords * easeOutQuart(countT));
      c.textAlign = 'right';
      c.fillStyle = pal.accent;
      c.fillText(`${dispN.toLocaleString()} "${hero}"s`, cx + cardW - 20, cy + headH * 0.52);

      // Syntax-highlighted 6 lines on Canvas
      const lines = [
        `type('${hero}')`,
        `const words = inEveryLanguage(${activeLangList.length})`,
        `camera.pullOut({ slowly: true })`,
        `words.turnInto(herPhoto)`,
        `touch(eyes, smile, pearl).glow()`,
        `send(herLink)`
      ];
      const lineTimings = [0.1, 0.85, 1.75, 2.85, 4.1, 5.1];
      const bodyTop = cy + headH + 10;
      const lineGap = (cardH - headH - 18) / 6;
      c.font = `500 ${Math.round(mfs * 0.94)}px "JetBrains Mono", monospace`;
      c.textAlign = 'left';
      const tokRe = /('(?:[^'\\]|\\.)*')|\b(const)\b|\b(type|inEveryLanguage|pullOut|turnInto|touch|glow|send)\b|\b(true|\d+)\b|\b(slowly)\b/g;

      for (let i = 0; i < lines.length; i++) {
        const el = elapsedSec - lineTimings[i];
        if (el <= 0) continue;
        const txt = lines[i].slice(0, Math.min(lines[i].length, Math.floor(el * 42)));
        const ly = bodyTop + i * lineGap + lineGap * 0.5;
        c.fillStyle = 'rgba(196, 168, 136, 0.45)';
        c.fillText(String(i + 1), cx + 18, ly);

        let tx = cx + 44;
        let last = 0;
        let m;
        tokRe.lastIndex = 0;
        while ((m = tokRe.exec(txt)) !== null) {
          if (m.index > last) {
            const plain = txt.slice(last, m.index);
            c.fillStyle = '#efe3d2';
            c.fillText(plain, tx, ly);
            tx += c.measureText(plain).width;
          }
          const tok = m[0];
          c.fillStyle = m[1] ? '#f2b4b4' : m[2] ? '#e9a366' : m[3] ? '#f6d59f' : m[4] ? '#9cd9b3' : '#d5c1a8';
          c.fillText(tok, tx, ly);
          tx += c.measureText(tok).width;
          last = tokRe.lastIndex;
        }
        if (last < txt.length) {
          c.fillStyle = '#efe3d2';
          c.fillText(txt.slice(last), tx, ly);
        }
      }
      c.restore();
    }

    if (state.signature) {
      c.save();
      c.textAlign = 'center';
      c.textBaseline = 'bottom';
      c.font = `500 ${clamp(Math.round(w * 0.018), 11, 16)}px "Inter", sans-serif`;
      c.fillStyle = 'rgba(244, 214, 168, 0.62)';
      c.fillText(state.signature, w * 0.5, h - Math.round(h * 0.014));
      c.restore();
    }
  }

  /* ───────── EXPORT 1: HD POSTER PNG ───────── */
  function downloadPngPoster() {
    const dim = ASPECT_DIMS[state.aspect] || ASPECT_DIMS['4:5'];
    const exp = document.createElement('canvas');
    exp.width = dim.expW;
    exp.height = dim.expH;
    const ec = exp.getContext('2d');
    ec.imageSmoothingEnabled = true;
    ec.imageSmoothingQuality = 'high';
    ec.drawImage(compositeCanvas, 0, 0, dim.expW, dim.expH);
    drawBakedOverlay(ec, dim.expW, dim.expH, REVEAL_DURATION + 2);

    const a = document.createElement('a');
    a.download = `love-code-portrait-${state.aspect.replace(':', 'x')}.png`;
    a.href = exp.toDataURL('image/png');
    a.click();
    showToast('HD Poster PNG downloaded!');
  }

  /* ───────── EXPORT 2: STANDALONE INTERACTIVE HTML GIFT CARD ───────── */
  function getCompressedSourceDataUrl(maxDim, mime, quality) {
    const sw = sourceCanvas.width;
    const sh = sourceCanvas.height;
    const scale = Math.min(1, maxDim / Math.max(sw, sh));
    const tmp = document.createElement('canvas');
    tmp.width = Math.max(48, Math.round(sw * scale));
    tmp.height = Math.max(48, Math.round(sh * scale));
    const tc = tmp.getContext('2d');
    tc.drawImage(sourceCanvas, 0, 0, tmp.width, tmp.height);
    let url = tmp.toDataURL(mime, quality);
    if (mime === 'image/webp' && !url.startsWith('data:image/webp')) {
      url = tmp.toDataURL('image/jpeg', quality);
    }
    return url;
  }

  function downloadInteractiveHtmlGift() {
    const imgDataUrl = getCompressedSourceDataUrl(640, 'image/jpeg', 0.80);
    const payload = {
      img: imgDataUrl,
      aspect: state.aspect,
      palette: state.palette,
      fontSize: state.fontSize,
      contrast: state.contrast,
      brightness: state.brightness,
      bloom: state.bloom,
      floor: state.floor,
      autoTone: state.autoTone,
      spotRadius: state.spotRadius,
      heroWord: state.heroWord,
      titleStart: state.titleStart,
      titleEnd: state.titleEnd,
      subCaption: state.subCaption,
      codeFile: state.codeFile,
      signature: state.signature,
      showCode: state.showCode,
      showCaption: state.showCaption,
      colorReveal: state.colorReveal,
      giftCredit: state.giftCredit,
      phrases: activeLangList.map(p => ({ l: p.lang, t: p.text }))
    };
    // Prevent premature closing script tag injection
    const safeJson = JSON.stringify(payload).replace(/</g, '\\u003c');
    const safeTitle = escapeHtml((state.titleEnd || 'A Gift For You').slice(0, 60));
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${safeTitle}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{background:#060403;color:#f7efe4;font-family:Inter,system-ui,sans-serif;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px;overflow:hidden;user-select:none}
.wrap{width:100%;max-width:760px;display:flex;flex-direction:column;gap:10px;align-items:center;position:relative}
.cap{text-align:center;min-height:54px}
.cap-t{font-family:'Cormorant Garamond',Georgia,serif;font-style:italic;font-size:clamp(22px,4.5vw,38px);color:#fff5e4;text-shadow:0 0 24px rgba(240,190,120,.45)}
.cap-s{font-size:12.5px;color:rgba(247,239,228,.75);margin-top:2px}
canvas{max-width:100%;max-height:calc(100vh - 235px);width:auto;height:auto;border-radius:16px;border:1px solid rgba(240,201,141,.24);box-shadow:0 24px 60px rgba(0,0,0,.65);cursor:crosshair;touch-action:none}
.code{width:100%;max-width:640px;background:rgba(16,11,7,.95);border:1px solid rgba(240,201,141,.24);border-radius:12px;font-family:'JetBrains Mono',monospace;overflow:hidden}
.ch{display:flex;justify-content:space-between;padding:6px 12px;border-bottom:1px solid rgba(240,201,141,.14);font-size:11px;color:#f4d6a8}
.cb{padding:8px 14px;font-size:11.5px;line-height:1.55;color:#f5e6d2;white-space:pre;overflow-x:auto}
.ctrl{position:fixed;top:12px;right:12px;display:flex;gap:8px;z-index:10}
button{padding:6px 12px;border-radius:999px;border:1px solid rgba(240,201,141,.36);background:rgba(18,12,8,.78);color:#ffefd2;font-size:12px;cursor:pointer;backdrop-filter:blur(8px)}
.sig{font-size:11px;color:rgba(240,201,141,.55);letter-spacing:.04em;text-align:center}
.sig a{color:rgba(240,201,141,.72);text-decoration:none;border-bottom:1px dotted rgba(240,201,141,.35)}
.sig a:hover{color:#fff5e4}
</style>
</head>
<body>
<div class="ctrl"><button id="rp">▶ Replay</button><button id="vd">↓ Save Video</button></div>
<div class="wrap">
  <div class="cap" id="cap"><div class="cap-t" id="ct"></div><div class="cap-s" id="cs"></div></div>
  <canvas id="cv"></canvas>
  <div class="code" id="cd"><div class="ch"><span id="cf"></span><span id="cc"></span></div><div class="cb" id="cb"></div></div>
  <div class="sig" id="sg"></div>
</div>
<script>
const D=${safeJson};
const PALS={
  gold:{bg:'#080503',e:'#040201',s:[[0,[18,10,5]],[.24,[72,42,19]],[.52,[168,112,62]],[.78,[238,196,134]],[1,[255,245,224]]],g:'rgba(232,174,102,.72)'},
  rose:{bg:'#0a0407',e:'#040103',s:[[0,[22,8,14]],[.26,[92,28,52]],[.55,[196,86,122]],[.8,[246,180,200]],[1,[255,240,246]]],g:'rgba(232,120,158,.72)'},
  silver:{bg:'#05070b',e:'#020306',s:[[0,[12,16,24]],[.28,[54,65,85]],[.56,[132,149,176]],[.82,[214,224,238]],[1,[250,252,255]]],g:'rgba(182,204,235,.65)'},
  emerald:{bg:'#030806',e:'#010403',s:[[0,[6,22,17]],[.28,[18,86,66]],[.56,[52,178,134]],[.82,[168,240,212]],[1,[238,255,248]]],g:'rgba(64,210,158,.68)'},
  photo:{bg:'#070504',e:'#030202',p:1,g:'rgba(244,205,160,.55)'}
};
const DIMS={'4:5':[1200,1500],'9:16':[960,1706],'1:1':[1200,1200],'16:9':[1440,810]};
const [W,H]=DIMS[D.aspect]||DIMS['4:5'];
const cv=document.getElementById('cv');cv.width=W;cv.height=H;const ctx=cv.getContext('2d');
const pal=PALS[D.palette]||PALS.gold;
if(!D.showCaption)document.getElementById('cap').style.display='none';
if(!D.showCode)document.getElementById('cd').style.display='none';
document.getElementById('cf').textContent=D.codeFile||'for-her.ts';
const sg=document.getElementById('sg');
sg.textContent=D.signature||'';
if(D.giftCredit){const sp=document.createElement('span');sp.innerHTML=(D.signature?' · ':'')+'<a href="https://alltoolsinone.com/tools/love-code-image-generator.html" target="_blank" rel="noopener">create yours on AllToolsInOne</a>';sg.appendChild(sp);}
document.getElementById('cs').textContent=D.subCaption||'';
function cl(v,a,b){return Math.max(a,Math.min(b,v))}function lr(a,b,t){return a+(b-a)*t}function eo(t){return 1-Math.pow(1-t,4)}
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const img=new Image();img.onload=()=>{
  const sc=document.createElement('canvas');sc.width=W;sc.height=H;const sx=sc.getContext('2d');
  sx.drawImage(img,0,0,W,H);const px=sx.getImageData(0,0,W,H).data;
  const tm=document.createElement('canvas');tm.width=W;tm.height=H;const tx=tm.getContext('2d');
  const fs=D.fontSize||7,lh=Math.max(fs*1.03,fs+.6);tx.font='700 '+fs+'px Inter,system-ui,sans-serif';tx.textBaseline='top';tx.fillStyle='#fff';
  const list=D.phrases.map(i=>({l:i.l,t:i.t,w:Math.max(fs*1.5,tx.measureText(i.t).width)})),gap=Math.max(2,Math.round(fs*.32)),rd=rng(42069);
  const rows=[];let tot=0;
  for(let y=-2;y<H+lh;y+=lh){const it=[];let x=-Math.floor(rd()*fs*14),idx=Math.floor(rd()*list.length);
    while(x<W+fs*2){const p=list[idx%list.length];idx+=1+Math.floor(rd()*Math.min(7,list.length));tx.fillText(p.t,x,y);if(x+p.w>0&&x<W){it.push([x,x+p.w,p.l,p.t]);tot++}x+=p.w+gap}rows.push([y,y+lh,it])}
  const lut=pal.p?null:new Uint8ClampedArray(768);
  if(lut)for(let i=0;i<256;i++){const t=i/255;let a=pal.s[0],b=pal.s[pal.s.length-1];for(let k=0;k<pal.s.length-1;k++)if(t>=pal.s[k][0]&&t<=pal.s[k+1][0]){a=pal.s[k];b=pal.s[k+1];break}const f=(t-a[0])/Math.max(.0001,b[0]-a[0]);lut[i*3]=Math.round(lr(a[1][0],b[1][0],f));lut[i*3+1]=Math.round(lr(a[1][1],b[1][1],f));lut[i*3+2]=Math.round(lr(a[1][2],b[1][2],f))}
  let pl=0,ph=255;if(D.autoTone){const h=new Uint32Array(256);for(let i=0;i<px.length;i+=16)h[Math.round(.299*px[i]+.587*px[i+1]+.114*px[i+2])]++;const n=W*H/4;let ac=0;for(let v=0;v<256;v++){ac+=h[v];if(ac>=n*.03){pl=v;break}}ac=0;for(let v=255;v>=0;v--){ac+=h[v];if(ac>=n*.025){ph=v;break}}if(ph-pl<32){pl=0;ph=255}}
  const pc=document.createElement('canvas');pc.width=W;pc.height=H;const pctx=pc.getContext('2d');const op=pctx.createImageData(W,H);
  const col=document.createElement('canvas');col.width=W;col.height=H;const cctx=col.getContext('2d');const oc=cctx.createImageData(W,H);
  for(let i=0;i<px.length;i+=4){const r=px[i],g=px[i+1],b=px[i+2];let l=cl(((.299*r+.587*g+.114*b)-pl)/Math.max(1,ph-pl),0,1);l=cl(((l-.5)*D.contrast+.5)*D.brightness,0,1);const m=cl(D.floor+Math.pow(l,.84)*(1-D.floor),0,1);
    if(pal.p){const gn=m/Math.max(.08,(.299*r+.587*g+.114*b)/255);op.data[i]=cl(r*gn*1.08,0,255);op.data[i+1]=cl(g*gn*1.05,0,255);op.data[i+2]=cl(b*gn*1.02,0,255)}else{const li=Math.min(255,Math.round(m*255))*3;op.data[i]=lut[li];op.data[i+1]=lut[li+1];op.data[i+2]=lut[li+2]}op.data[i+3]=255;
    const mn=(r+g+b)/3,bo=cl(.45+m*1.15,0,1.55);oc.data[i]=cl((mn+(r-mn)*1.48)*bo+18*m,0,255);oc.data[i+1]=cl((mn+(g-mn)*1.48)*bo+10*m,0,255);oc.data[i+2]=cl((mn+(b-mn)*1.48)*bo+6*m,0,255);oc.data[i+3]=255}
  pctx.putImageData(op,0,0);cctx.putImageData(oc,0,0);
  const lit=document.createElement('canvas');lit.width=W;lit.height=H;const lx=lit.getContext('2d');lx.drawImage(pc,0,0);lx.globalCompositeOperation='destination-in';lx.drawImage(tm,0,0);
  const clit=document.createElement('canvas');clit.width=W;clit.height=H;const clx=clit.getContext('2d');clx.drawImage(col,0,0);clx.globalCompositeOperation='destination-in';clx.drawImage(tm,0,0);
  const comp=document.createElement('canvas');comp.width=W;comp.height=H;const fx=comp.getContext('2d');
  fx.fillStyle=pal.e;fx.fillRect(0,0,W,H);fx.globalAlpha=.14;fx.drawImage(pc,0,0);fx.globalAlpha=1;
  const bl=document.createElement('canvas');bl.width=W/4;bl.height=H/4;bl.getContext('2d').drawImage(lit,0,0,bl.width,bl.height);
  fx.globalCompositeOperation='screen';fx.globalAlpha=cl(D.bloom*.78,0,.92);fx.drawImage(bl,0,0,W,H);fx.globalCompositeOperation='source-over';fx.globalAlpha=1;fx.drawImage(lit,0,0);
  let t0=performance.now(),ptr={a:0,tx:W/2,ty:H/2,x:W/2,y:H/2,al:0};
  const hit=(x,y)=>{const ri=Math.floor((y-rows[0][0])/lh);if(ri<0||ri>=rows.length)return null;const arr=rows[ri][2];let lo=0,hi=arr.length-1;while(lo<=hi){const m=(lo+hi)>>1,it=arr[m];if(x<it[0])hi=m-1;else if(x>it[1])lo=m+1;else return it}return null};
  const mv=e=>{const r=cv.getBoundingClientRect();const p=e.touches?e.touches[0]:e;ptr.tx=(p.clientX-r.left)*(W/r.width);ptr.ty=(p.clientY-r.top)*(H/r.height);ptr.a=1};
  cv.addEventListener('pointermove',mv);cv.addEventListener('pointerdown',mv);cv.addEventListener('touchmove',e=>{e.preventDefault();mv(e)},{passive:false});cv.addEventListener('pointerleave',()=>ptr.a=0);
  document.getElementById('rp').onclick=()=>{t0=performance.now()};
  document.getElementById('vd').onclick=()=>{if(typeof MediaRecorder==='undefined'||!cv.captureStream){alert('Video export needs Chrome, Edge, or Safari.');return}const b=document.getElementById('vd');b.disabled=true;b.textContent='● 7s…';t0=performance.now();const st=cv.captureStream(30),m=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm'].find(x=>MediaRecorder.isTypeSupported(x))||'',rc=new MediaRecorder(st,m?{mimeType:m,videoBitsPerSecond:4000000}:undefined),ck=[];rc.ondataavailable=e=>{if(e.data.size)ck.push(e.data)};rc.onstop=()=>{b.disabled=false;b.textContent='↓ Save Video';const ex=m.includes('mp4')?'mp4':'webm',bl=new Blob(ck,{type:m||'video/webm'}),a=document.createElement('a');a.download='love-code-gift.'+ex;a.href=URL.createObjectURL(bl);a.click()};rc.start(200);setTimeout(()=>{try{rc.stop()}catch(_){}},7200)};
  const lines=["type('"+D.heroWord+"')","const words = inEveryLanguage("+list.length+")","camera.pullOut({ slowly: true })","words.turnInto(herPhoto)","touch(eyes, smile, pearl).glow()","send(herLink)"];
  const lT=[.1,.85,1.75,2.85,4.1,5.1];
  function tick(now){
    const el=(now-t0)/1000,z=lr(6.2,1,eo(cl((el-.65)/3.45,0,1)));
    ctx.fillStyle=pal.e;ctx.fillRect(0,0,W,H);ctx.save();ctx.translate(W/2,H/2);ctx.scale(z,z);ctx.translate(-W/2,-H/2);ctx.drawImage(comp,0,0);ctx.restore();
    if(el<2.2){const al=cl(el/.35,0,1)*(1-cl((el-.85)/1.25,0,1));ctx.save();ctx.fillStyle='rgba(8,5,3,'+(al*.62)+')';ctx.fillRect(0,0,W,H);ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='600 '+Math.round(Math.min(W,H)*.12)+'px "Cormorant Garamond",Georgia,serif';ctx.shadowColor=pal.g;ctx.shadowBlur=40;ctx.fillStyle='rgba(255,245,224,'+al+')';ctx.fillText(D.heroWord,W/2,H/2);ctx.restore()}
    ptr.x=lr(ptr.x,ptr.tx,.22);ptr.y=lr(ptr.y,ptr.ty,.22);ptr.al=lr(ptr.al,ptr.a?1:0,.14);
    if(ptr.al>.01&&z<1.18){ctx.save();ctx.beginPath();ctx.arc(ptr.x,ptr.y,D.spotRadius,0,Math.PI*2);ctx.clip();ctx.drawImage(D.colorReveal?clit:lit,0,0);ctx.globalCompositeOperation='screen';ctx.globalAlpha=.4*ptr.al;ctx.drawImage(D.colorReveal?clit:lit,0,0);ctx.restore();
      ctx.save();ctx.strokeStyle='rgba(255,244,226,'+(.85*ptr.al)+')';ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(ptr.x,ptr.y,17,0,Math.PI*2);ctx.stroke();ctx.restore();
      const h=hit(ptr.x,ptr.y);if(h){const txt=h[2]==='Custom'?h[3]:h[2];ctx.save();ctx.font='italic 600 22px "Cormorant Garamond",Georgia,serif';const tw=ctx.measureText(txt).width+34,px=cl(ptr.x-tw/2,12,W-tw-12),py=cl(ptr.y-D.spotRadius*.36-50,14,H-48);ctx.fillStyle='rgba(18,12,8,.84)';ctx.strokeStyle='rgba(244,212,162,.55)';ctx.beginPath();ctx.moveTo(px+17,py);ctx.arcTo(px+tw,py,px+tw,py+34,17);ctx.arcTo(px+tw,py+34,px,py+34,17);ctx.arcTo(px,py+34,px,py,17);ctx.arcTo(px,py,px+tw,py,17);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#fff5e4';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,px+tw/2,py+17);ctx.restore()}}
    document.getElementById('ct').textContent=el>3.9?D.titleEnd:D.titleStart;
    document.getElementById('cc').textContent=Math.round(tot*eo(cl((el-.5)/3.4,0,1))).toLocaleString()+' "'+D.heroWord+'"s';
    document.getElementById('cb').textContent=lines.map((ln,i)=>el>lT[i]?(i+1)+'  '+ln.slice(0,Math.floor((el-lT[i])*42)):(i+1)).join('\\n');
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
};img.src=D.img;
<\/script>
</body></html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const a = document.createElement('a');
    const baseName = (state.codeFile || 'for-her').replace(/\.[a-z0-9]+$/i, '').replace(/[^a-z0-9-_]/gi, '') || 'for-her';
    a.download = `love-code-gift-${baseName}.html`;
    a.href = URL.createObjectURL(blob);
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    showToast('Interactive Gift (.html) downloaded — send it offline!');
  }

  /* ───────── EXPORT 3: ZERO-SERVER SHAREABLE LINK (#gift=...) ───────── */
  function bytesToBase64Url(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function base64UrlToBytes(str) {
    let b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function packGiftHash(obj) {
    const raw = new TextEncoder().encode(JSON.stringify(obj));
    if (typeof CompressionStream === 'function') {
      try {
        const cs = new CompressionStream('deflate-raw');
        const writer = cs.writable.getWriter();
        writer.write(raw);
        writer.close();
        const buf = await new Response(cs.readable).arrayBuffer();
        return 'z.' + bytesToBase64Url(new Uint8Array(buf));
      } catch (e) {}
    }
    return 'u.' + bytesToBase64Url(raw);
  }

  async function unpackGiftHash(token) {
    if (!token || token.length < 4) return null;
    const mode = token.slice(0, 2);
    const bytes = base64UrlToBytes(token.slice(2));
    if (mode === 'z.' && typeof DecompressionStream === 'function') {
      const ds = new DecompressionStream('deflate-raw');
      const writer = ds.writable.getWriter();
      writer.write(bytes);
      writer.close();
      const text = await new Response(ds.readable).text();
      return JSON.parse(text);
    }
    if (mode === 'u.') {
      return JSON.parse(new TextDecoder().decode(bytes));
    }
    return null;
  }

  async function generateAndCopyShareLink() {
    const btn = $('btnCopyLink');
    if (btn) btn.disabled = true;
    try {
      const thumb = getCompressedSourceDataUrl(220, 'image/webp', 0.62);
      const compact = {
        v: 1,
        i: thumb,
        a: state.aspect,
        p: state.palette,
        f: state.fontSize,
        c: state.contrast,
        b: state.brightness,
        bl: state.bloom,
        lp: state.langPack,
        hw: state.heroWord,
        cp: state.customPhrases,
        ts: state.titleStart,
        te: state.titleEnd,
        sc: state.subCaption,
        cf: state.codeFile,
        sg: state.signature
      };
      const packed = await packGiftHash(compact);
      const url = `${location.origin}${location.pathname}#gift=${packed}`;

      const box = $('lgShareResult');
      const inp = $('lgShareUrlInput');
      const info = $('lgShareInfo');
      if (box) box.style.display = 'block';
      if (inp) inp.value = url;
      if (info) {
        const kb = (url.length / 1024).toFixed(1);
        info.textContent = `Private hash link ready (${kb} KB — never uploaded to any server). For very long links on chat apps, use Download Gift (.html) too!`;
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
        showToast('Gift link copied to clipboard!');
      } else {
        if (inp) { inp.select(); document.execCommand('copy'); }
        showToast('Gift link ready — copied!');
      }
    } catch (e) {
      showToast('Could not pack link — try Download Gift (.html)');
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  async function loadGiftFromHashIfPresent() {
    const h = location.hash || '';
    if (!h.startsWith('#gift=')) return false;
    try {
      const data = await unpackGiftHash(h.slice(6));
      if (!data || !data.i) return false;
      state.aspect = ASPECT_DIMS[data.a] ? data.a : '4:5';
      state.palette = PALETTES[data.p] ? data.p : 'gold';
      if (data.f) state.fontSize = clamp(Number(data.f), 5, 16);
      if (data.c) state.contrast = clamp(Number(data.c), 0.8, 2.4);
      if (data.b) state.brightness = clamp(Number(data.b), 0.6, 1.6);
      if (typeof data.bl === 'number') state.bloom = clamp(data.bl, 0, 1.2);
      if (data.lp) state.langPack = data.lp;
      if (data.hw) state.heroWord = String(data.hw).slice(0, 40);
      if (data.cp) state.customPhrases = String(data.cp).slice(0, 400);
      if (data.ts) state.titleStart = String(data.ts).slice(0, 60);
      if (data.te) state.titleEnd = String(data.te).slice(0, 60);
      if (data.sc) state.subCaption = String(data.sc).slice(0, 80);
      if (data.cf) state.codeFile = String(data.cf).slice(0, 32);
      if (data.sg) state.signature = String(data.sg).slice(0, 50);

      const im = new Image();
      im.onload = () => {
        state.userImage = im;
        syncControlsFromState();
        buildSourceAndComposite(true);
        setTheaterMode(true);
        restartReveal();
        showToast('Gift loaded! Move cursor or touch to glow ✨');
      };
      im.src = data.i;
      return true;
    } catch (e) {
      return false;
    }
  }

  /* ───────── EXPORT 4: RECORD & PREVIEW REVEAL VIDEO (.mp4 / .webm + optional audio!) ───────── */
  function triggerVideoDownload(url, filename) {
    const a = document.createElement('a');
    a.download = filename;
    a.href = url;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function setupRecordingAudio(mode, durationSec) {
    if (mode === 'silent') return { track: null, cleanup: () => {} };
    let recAudioCtx = null;
    let chordTimer = null;
    let songSource = null;

    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return { track: null, cleanup: () => {} };
      recAudioCtx = new AC();
      if (recAudioCtx.state === 'suspended') await recAudioCtx.resume();
      const dest = recAudioCtx.createMediaStreamDestination();
      const masterGain = recAudioCtx.createGain();
      masterGain.gain.setValueAtTime(0.001, recAudioCtx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.85, recAudioCtx.currentTime + 0.5);
      // Smooth fade-out at end
      if (durationSec > 1.8) {
        masterGain.gain.setValueAtTime(0.85, recAudioCtx.currentTime + durationSec - 1.2);
        masterGain.gain.exponentialRampToValueAtTime(0.001, recAudioCtx.currentTime + durationSec);
      }
      masterGain.connect(dest);

      if (mode === 'upload' && state.customAudioFile) {
        const arrBuf = await state.customAudioFile.arrayBuffer();
        const decoded = await recAudioCtx.decodeAudioData(arrBuf);
        songSource = recAudioCtx.createBufferSource();
        songSource.buffer = decoded;
        songSource.loop = decoded.duration < durationSec;
        songSource.connect(masterGain);
        songSource.start(recAudioCtx.currentTime);
      } else {
        // Gentle synthesized music-box chimes baked straight into the video!
        let step = 0;
        const playNote = () => {
          if (!recAudioCtx || recAudioCtx.state === 'closed') return;
          const chord = CHORD_NOTES[Math.floor(step / 4) % CHORD_NOTES.length];
          const freq = chord[step % 4] * (step % 8 === 3 ? 2 : 1);
          const now = recAudioCtx.currentTime;
          const osc = recAudioCtx.createOscillator();
          const g = recAudioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.exponentialRampToValueAtTime(0.11, now + 0.04);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);
          osc.connect(g);
          g.connect(masterGain);
          osc.start(now);
          osc.stop(now + 1.7);
          step++;
        };
        playNote();
        chordTimer = setInterval(playNote, 620);
      }

      const audioTrack = dest.stream.getAudioTracks()[0] || null;
      return {
        track: audioTrack,
        cleanup: () => {
          if (chordTimer) clearInterval(chordTimer);
          try { if (songSource) songSource.stop(); } catch (e) {}
          try { if (recAudioCtx && recAudioCtx.state !== 'closed') recAudioCtx.close(); } catch (e) {}
        }
      };
    } catch (e) {
      try { if (recAudioCtx && recAudioCtx.state !== 'closed') recAudioCtx.close(); } catch (_) {}
      return { track: null, cleanup: () => {} };
    }
  }

  async function recordRevealVideo() {
    if (state.recording) return;
    if (typeof MediaRecorder === 'undefined' || !HTMLCanvasElement.prototype.captureStream) {
      showToast('Video export is not supported in this browser — try Chrome, Edge, or Safari!');
      return;
    }

    const dim = ASPECT_DIMS[state.aspect] || ASPECT_DIMS['4:5'];
    const recCanvas = document.createElement('canvas');
    recCanvas.width = dim.w;
    recCanvas.height = dim.h;
    const rc = recCanvas.getContext('2d');

    const totalSec = clamp(parseFloat($('lgVideoDuration')?.value || state.videoDuration) || 7.4, 6, 15);
    const totalMs = totalSec * 1000;
    const audioMode = $('lgVideoAudio')?.value || state.videoAudio || 'chime';

    const btn = $('btnRecordVideo');
    const qBtn = $('btnQuickVideo');
    const tBtn = $('lgTheaterVideo');
    const progWrap = $('lgVideoProgressWrap');
    const progBar = $('lgVideoProgressBar');
    const progPct = $('lgVideoPct');
    const progTxt = $('lgVideoStatusText');
    const prevCard = $('lgVideoPreviewCard');
    const prevEl = $('lgVideoPreviewEl');
    const metaEl = $('lgVideoMetaText');

    state.recording = true;
    const labelBusy = `● Rendering ${Math.round(totalSec)}s…`;
    if (btn) { btn.classList.add('lg-recording'); btn.disabled = true; btn.innerHTML = `<span>${labelBusy}</span>`; }
    if (qBtn) { qBtn.disabled = true; qBtn.textContent = `● ${Math.round(totalSec)}s…`; }
    if (tBtn) { tBtn.disabled = true; tBtn.textContent = `● ${Math.round(totalSec)}s…`; }
    if (progWrap) progWrap.classList.add('visible');
    if (progBar) progBar.style.width = '2%';
    if (progPct) progPct.textContent = '0%';
    if (progTxt) progTxt.textContent = audioMode === 'upload' && state.customAudioFile ? 'Mixing song + video…' : 'Rendering cinematic video…';

    const audioSetup = await setupRecordingAudio(audioMode, totalSec);
    const hasAudio = !!audioSetup.track;

    const mimeCandidates = hasAudio
      ? ['video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm']
      : ['video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
    let chosenMime = '';
    for (const m of mimeCandidates) {
      if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) { chosenMime = m; break; }
    }

    const canvasStream = recCanvas.captureStream(30);
    if (audioSetup.track) canvasStream.addTrack(audioSetup.track);

    let recorder;
    try {
      recorder = new MediaRecorder(
        canvasStream,
        chosenMime ? { mimeType: chosenMime, videoBitsPerSecond: 4800000 } : undefined
      );
    } catch (e) {
      audioSetup.cleanup();
      resetVideoButtons();
      if (progWrap) progWrap.classList.remove('visible');
      showToast('Could not start video encoder — try switching Audio to Silent!');
      return;
    }

    function resetVideoButtons() {
      state.recording = false;
      if (btn) { btn.classList.remove('lg-recording'); btn.disabled = false; btn.innerHTML = '<span>🎬 Download Video (MP4 / Reel)</span>'; }
      if (qBtn) { qBtn.disabled = false; qBtn.textContent = '↓ Video'; }
      if (tBtn) { tBtn.disabled = false; tBtn.textContent = '↓ Save Video'; }
    }

    const chunks = [];
    recorder.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) chunks.push(ev.data); };
    recorder.onerror = () => {
      audioSetup.cleanup();
      resetVideoButtons();
      if (progWrap) progWrap.classList.remove('visible');
      showToast('Video recording failed — please try again!');
    };
    recorder.onstop = () => {
      audioSetup.cleanup();
      resetVideoButtons();
      if (progBar) progBar.style.width = '100%';
      if (progPct) progPct.textContent = '100%';
      setTimeout(() => { if (progWrap) progWrap.classList.remove('visible'); }, 700);

      const finalMime = chosenMime || (chunks[0] && chunks[0].type) || 'video/webm';
      const ext = finalMime.includes('mp4') ? 'mp4' : 'webm';
      const blob = new Blob(chunks, { type: finalMime });
      if (blob.size < 2000) {
        showToast('Video came out empty — keep this tab active and retry!');
        return;
      }

      if (state.lastVideoUrl) {
        try { URL.revokeObjectURL(state.lastVideoUrl); } catch (e) {}
      }
      const url = URL.createObjectURL(blob);
      const filename = `love-code-reveal-${state.aspect.replace(':', 'x')}-${Math.round(totalSec)}s.${ext}`;
      state.lastVideoUrl = url;
      state.lastVideoName = filename;

      if (prevEl) {
        prevEl.src = url;
        prevEl.muted = !hasAudio;
        prevEl.load();
      }
      if (metaEl) {
        const mb = (blob.size / (1024 * 1024)).toFixed(1);
        metaEl.textContent = `${ext.toUpperCase()} · ${mb} MB · ${Math.round(totalSec)}s${hasAudio ? ' ♪' : ''}`;
      }
      if (prevCard) prevCard.classList.add('visible');

      triggerVideoDownload(url, filename);
      showToast(`Video ready (${ext.toUpperCase()})! Saved & playable below.`);
    };

    showToast(`Creating ${Math.round(totalSec)}s reveal video${hasAudio ? ' with music ♪' : ''}…`);
    const recStart = performance.now();
    recorder.start(200);

    function recStep(now) {
      const elMs = now - recStart;
      const elSec = elMs / 1000;
      const pct = clamp(Math.round((elMs / totalMs) * 100), 0, 100);
      if (progBar) progBar.style.width = `${pct}%`;
      if (progPct) progPct.textContent = `${pct}%`;
      if (progTxt) progTxt.textContent = `Rendering ${Math.min(totalSec, elSec).toFixed(1)}s / ${totalSec.toFixed(0)}s…`;

      // Auto cinematic spotlight tour across eyes, smile & jewelry after zoom-out finishes!
      const spotStart = 4.3;
      const spotEnd = totalSec - 0.35;
      let spot = { x: dim.w * 0.5, y: dim.h * 0.48, radius: state.spotRadius, alpha: 0 };
      if (elSec > spotStart && elSec < spotEnd) {
        const t = (elSec - spotStart) / Math.max(0.5, spotEnd - spotStart);
        spot.alpha = Math.min(1, t * 5) * Math.min(1, (1 - t) * 5);
        spot.x = dim.w * (0.5 + 0.20 * Math.sin(t * Math.PI * 2));
        spot.y = dim.h * (0.44 + 0.11 * Math.cos(t * Math.PI * 2.5));
      }

      drawFrame(rc, dim.w, dim.h, elSec, { staticMode: false, updateDom: false, spotlight: spot });
      drawBakedOverlay(rc, dim.w, dim.h, elSec);

      if (elMs < totalMs) {
        requestAnimationFrame(recStep);
      } else {
        try { recorder.stop(); } catch (e) { audioSetup.cleanup(); resetVideoButtons(); }
      }
    }
    requestAnimationFrame(recStep);
  }

  /* ───────── THEATER MODE ───────── */
  function setTheaterMode(on) {
    state.theaterMode = !!on;
    document.body.classList.toggle('lg-theater-mode', state.theaterMode);
    if (state.theaterMode) {
      pointer.everMoved = false;
      restartReveal();
    }
  }

  /* ───────── FILE / IMAGE LOADING ───────── */
  function loadPhotoFile(file) {
    if (!file || !file.type.startsWith('image/')) {
      showToast('Please select a valid image file (JPG, PNG, WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        state.userImage = img;
        state.zoom = 1; state.panX = 0; state.panY = 0;
        const z = $('lgZoom'), px = $('lgPanX'), py = $('lgPanY');
        if (z) z.value = '1'; if (px) px.value = '0'; if (py) py.value = '0';
        syncValueLabels();
        document.querySelectorAll('.lg-sample-btn').forEach(b => b.classList.remove('active'));
        const ut = $('lgUploadTitle');
        if (ut) ut.textContent = `Loaded: ${file.name.slice(0, 26)}`;
        buildSourceAndComposite(true);
        restartReveal();
        showToast('Photo transformed into 62 languages! Hover or touch to glow ✨');
      };
      img.onerror = () => showToast('Could not read that image. Try JPG or PNG.');
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  /* ───────── CONTROL BINDING ───────── */
  function syncValueLabels() {
    if ($('lgPaletteLabel')) $('lgPaletteLabel').textContent = (PALETTES[state.palette] || PALETTES.gold).name;
    if ($('lgFontSizeVal')) $('lgFontSizeVal').textContent = `${state.fontSize <= 7 ? 'Ultra' : state.fontSize <= 10 ? 'Fine' : state.fontSize <= 13 ? 'Medium' : 'Bold'} (${state.fontSize}px)`;
    if ($('lgContrastVal')) $('lgContrastVal').textContent = state.contrast.toFixed(2);
    if ($('lgBrightnessVal')) $('lgBrightnessVal').textContent = state.brightness.toFixed(2);
    if ($('lgBloomVal')) $('lgBloomVal').textContent = `${Math.round(state.bloom * 100)}%`;
    if ($('lgZoomVal')) $('lgZoomVal').textContent = `${state.zoom.toFixed(2)}×`;
    if ($('lgPanXVal')) $('lgPanXVal').textContent = `${state.panX}%`;
    if ($('lgPanYVal')) $('lgPanYVal').textContent = `${state.panY}%`;
    if ($('lgFloorVal')) $('lgFloorVal').textContent = `${Math.round(state.floor * 100)}%`;
    if ($('lgSpotVal')) $('lgSpotVal').textContent = `${state.spotRadius}px`;
  }

  function syncControlsFromState() {
    if ($('lgAspect')) $('lgAspect').value = state.aspect;
    if ($('lgFontSize')) $('lgFontSize').value = String(state.fontSize);
    if ($('lgContrast')) $('lgContrast').value = String(state.contrast);
    if ($('lgBrightness')) $('lgBrightness').value = String(state.brightness);
    if ($('lgBloom')) $('lgBloom').value = String(Math.round(state.bloom * 100));
    if ($('lgLangPack')) $('lgLangPack').value = state.langPack;
    if ($('lgHeroWord')) $('lgHeroWord').value = state.heroWord;
    if ($('lgCustomPhrases')) $('lgCustomPhrases').value = state.customPhrases;
    if ($('lgTitleStart')) $('lgTitleStart').value = state.titleStart;
    if ($('lgTitleEnd')) $('lgTitleEnd').value = state.titleEnd;
    if ($('lgSubCaption')) $('lgSubCaption').value = state.subCaption;
    if ($('lgCodeFile')) $('lgCodeFile').value = state.codeFile;
    if ($('lgSignature')) $('lgSignature').value = state.signature;
    document.querySelectorAll('.lg-swatch').forEach(sw => sw.classList.toggle('active', sw.dataset.palette === state.palette));
    syncValueLabels();
  }

  let rebuildDebounce = null;
  function scheduleRebuild(rebuildMask, delay = 45) {
    clearTimeout(rebuildDebounce);
    rebuildDebounce = setTimeout(() => {
      buildSourceAndComposite(!!rebuildMask);
    }, delay);
  }

  function bindEvents() {
    // Control tabs
    document.querySelectorAll('.lg-ctrl-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const pane = tab.dataset.pane;
        document.querySelectorAll('.lg-ctrl-tab').forEach(t => t.classList.toggle('active', t === tab));
        document.querySelectorAll('.lg-ctrl-pane').forEach(p => p.classList.toggle('active', p.id === `pane-${pane}`));
      });
    });

    // File input
    $('lgPhotoInput')?.addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (f) loadPhotoFile(f);
    });

    // Drag & drop on entire viewport
    ['dragenter', 'dragover'].forEach(ev => {
      viewport?.addEventListener(ev, (e) => {
        e.preventDefault();
        viewport.classList.add('drag-over');
      });
    });
    ['dragleave', 'drop'].forEach(ev => {
      viewport?.addEventListener(ev, (e) => {
        e.preventDefault();
        viewport.classList.remove('drag-over');
      });
    });
    viewport?.addEventListener('drop', (e) => {
      const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f) loadPhotoFile(f);
    });

    // Paste image from clipboard
    window.addEventListener('paste', (e) => {
      const items = e.clipboardData && e.clipboardData.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith('image/')) {
          const f = items[i].getAsFile();
          if (f) loadPhotoFile(f);
          break;
        }
      }
    });

    // Built-in sample templates
    document.querySelectorAll('.lg-sample-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.userImage = null;
        state.sampleType = btn.dataset.sample || 'heart';
        state.zoom = 1; state.panX = 0; state.panY = 0;
        if ($('lgZoom')) $('lgZoom').value = '1';
        if ($('lgPanX')) $('lgPanX').value = '0';
        if ($('lgPanY')) $('lgPanY').value = '0';
        if ($('lgUploadTitle')) $('lgUploadTitle').textContent = 'Upload Her Photo';
        document.querySelectorAll('.lg-sample-btn').forEach(b => b.classList.toggle('active', b === btn));
        syncValueLabels();
        buildSourceAndComposite(false);
        restartReveal();
      });
    });

    // Palette swatches
    document.querySelectorAll('.lg-swatch').forEach(sw => {
      sw.addEventListener('click', () => {
        state.palette = sw.dataset.palette || 'gold';
        document.querySelectorAll('.lg-swatch').forEach(s => s.classList.toggle('active', s === sw));
        syncValueLabels();
        buildSourceAndComposite(false);
      });
    });

    // Aspect ratio
    $('lgAspect')?.addEventListener('change', (e) => {
      state.aspect = e.target.value;
      buildSourceAndComposite(true);
      restartReveal();
    });

    // Auto tone toggle
    $('btnAutoTone')?.addEventListener('click', (e) => {
      state.autoTone = !state.autoTone;
      e.currentTarget.classList.toggle('is-active', state.autoTone);
      e.currentTarget.textContent = state.autoTone ? '✨ Balanced Glow' : 'Manual Tone';
      buildSourceAndComposite(false);
    });

    // Sliders
    const bindRange = (id, handler) => {
      const el = $(id);
      if (!el) return;
      el.addEventListener('input', () => {
        handler(parseFloat(el.value));
        syncValueLabels();
      });
    };
    bindRange('lgFontSize', (v) => { state.fontSize = v; scheduleRebuild(true, 90); });
    bindRange('lgContrast', (v) => { state.contrast = v; scheduleRebuild(false, 40); });
    bindRange('lgBrightness', (v) => { state.brightness = v; scheduleRebuild(false, 40); });
    bindRange('lgBloom', (v) => { state.bloom = v / 100; scheduleRebuild(false, 40); });
    bindRange('lgZoom', (v) => { state.zoom = v; scheduleRebuild(false, 35); });
    bindRange('lgPanX', (v) => { state.panX = v; scheduleRebuild(false, 35); });
    bindRange('lgPanY', (v) => { state.panY = v; scheduleRebuild(false, 35); });
    bindRange('lgFloor', (v) => { state.floor = v / 100; scheduleRebuild(false, 45); });
    bindRange('lgSpotRadius', (v) => { state.spotRadius = v; });

    // Words & gift inputs
    $('lgLangPack')?.addEventListener('change', (e) => {
      state.langPack = e.target.value;
      buildSourceAndComposite(true);
    });
    $('lgHeroWord')?.addEventListener('input', (e) => {
      state.heroWord = e.target.value;
      scheduleRebuild(true, 180);
    });
    $('lgCustomPhrases')?.addEventListener('input', (e) => {
      state.customPhrases = e.target.value;
      if (state.langPack === 'custom' || state.customPhrases.trim().length > 0) {
        scheduleRebuild(true, 220);
      }
    });
    $('lgTitleStart')?.addEventListener('input', (e) => { state.titleStart = e.target.value; });
    $('lgTitleEnd')?.addEventListener('input', (e) => { state.titleEnd = e.target.value; });
    $('lgSubCaption')?.addEventListener('input', (e) => { state.subCaption = e.target.value; });
    $('lgCodeFile')?.addEventListener('input', (e) => {
      state.codeFile = e.target.value;
      if (codeFilename) codeFilename.textContent = state.codeFile || 'for-her.ts';
    });
    $('lgSignature')?.addEventListener('input', (e) => { state.signature = e.target.value; });

    // Toggles
    $('lgShowCode')?.addEventListener('change', (e) => { state.showCode = e.target.checked; });
    $('lgShowCaption')?.addEventListener('change', (e) => { state.showCaption = e.target.checked; });
    $('lgColorReveal')?.addEventListener('change', (e) => { state.colorReveal = e.target.checked; });
    $('lgFilmGrain')?.addEventListener('change', (e) => {
      state.filmGrain = e.target.checked;
      buildSourceAndComposite(false);
    });
    $('lgGiftCredit')?.addEventListener('change', (e) => {
      state.giftCredit = e.target.checked;
    });
    $('btnCopyEmbedCode')?.addEventListener('click', async () => {
      const box = $('lgEmbedCode');
      if (!box) return;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(box.value);
        } else {
          box.select();
          document.execCommand('copy');
        }
        showToast('Embed code copied! Paste into any blog or HTML page.');
      } catch (e) {
        box.select();
        showToast('Press Ctrl+C to copy the embed snippet.');
      }
    });

    // Stage buttons
    $('btnReplayReveal')?.addEventListener('click', restartReveal);
    $('btnQuickVideo')?.addEventListener('click', recordRevealVideo);
    $('btnSoundToggle')?.addEventListener('click', toggleSound);
    $('btnTheaterPreview')?.addEventListener('click', () => setTheaterMode(true));
    $('lgTheaterReplay')?.addEventListener('click', restartReveal);
    $('lgTheaterVideo')?.addEventListener('click', recordRevealVideo);
    $('lgTheaterSound')?.addEventListener('click', toggleSound);
    $('lgTheaterExit')?.addEventListener('click', () => {
      setTheaterMode(false);
      if (location.hash.startsWith('#gift=')) {
        history.replaceState(null, '', location.pathname + location.search);
      }
    });

    // Video options
    $('lgVideoDuration')?.addEventListener('change', (e) => {
      state.videoDuration = parseFloat(e.target.value) || 7.4;
    });
    $('lgVideoAudio')?.addEventListener('change', (e) => {
      state.videoAudio = e.target.value;
      const lbl = $('lgAudioUploadLabel');
      if (lbl) lbl.classList.toggle('visible', state.videoAudio === 'upload');
    });
    $('lgAudioInput')?.addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      state.customAudioFile = f;
      const nm = $('lgAudioFileName');
      if (nm) nm.textContent = `🎵 ${f.name.slice(0, 26)}`;
      showToast('Song loaded! Click Download Video to mix it in.');
    });
    $('btnSavePreviewVideo')?.addEventListener('click', () => {
      if (state.lastVideoUrl) triggerVideoDownload(state.lastVideoUrl, state.lastVideoName);
    });

    // Exports
    $('btnDownloadPng')?.addEventListener('click', downloadPngPoster);
    $('btnDownloadHtml')?.addEventListener('click', downloadInteractiveHtmlGift);
    $('btnCopyLink')?.addEventListener('click', generateAndCopyShareLink);
    $('btnRecordVideo')?.addEventListener('click', recordRevealVideo);

    // Interactive Spotlight Pointer Events (mouse + touch)
    const updatePointer = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.tx = (clientX - rect.left) * (canvas.width / rect.width);
      pointer.ty = (clientY - rect.top) * (canvas.height / rect.height);
      pointer.active = true;
      pointer.everMoved = true;
    };
    canvas.addEventListener('pointermove', (e) => updatePointer(e.clientX, e.clientY));
    canvas.addEventListener('pointerdown', (e) => updatePointer(e.clientX, e.clientY));
    canvas.addEventListener('pointerleave', () => { pointer.active = false; });
    canvas.addEventListener('touchstart', (e) => {
      if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    canvas.addEventListener('touchmove', (e) => {
      if (e.touches[0]) {
        e.preventDefault();
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: false });
    canvas.addEventListener('touchend', () => { pointer.active = false; });

    // Esc exits Theater Mode
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.theaterMode) setTheaterMode(false);
    });
  }

  /* ───────── INIT ───────── */
  async function init() {
    syncControlsFromState();
    bindEvents();
    buildSourceAndComposite(true);
    restartReveal();

    // Check if opened as a gift share link (#gift=...)
    const loadedGift = await loadGiftFromHashIfPresent();
    if (!loadedGift && document.fonts && document.fonts.ready) {
      // Once webfonts (Inter / Cormorant Garamond / JetBrains Mono) finish loading, rebuild mask for ultra-crisp spacing!
      document.fonts.ready.then(() => {
        if (!state.recording) buildSourceAndComposite(true);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
