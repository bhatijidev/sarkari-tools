/**
 * AllToolsInOne — Etsy & eBay Keyword Intelligence + Title & 13-Tag Studio
 * 100% Client-Side Engine:
 *   1. Live Multi-Source Keyword Expansion (Google Shopping JSONP, Etsy/eBay intent JSONP,
 *      optional eBay official autosug via CORS proxy, A-Z Deep Expand, smart modifier fallbacks)
 *   2. Deterministic Market Estimator & 40/30/20/10 Opportunity Scoring Engine
 *      (with customizable live scoring weights, SVG Opportunity Quadrant, Shortlist & CSV export)
 *   3. eBay 75-80 Char Title Studio (20 distinct Cassini-ranked formulas + Item Specifics)
 *   4. Etsy 140-Char Title & 13-Tags Studio (strictly <= 20 chars/tag, inline edit & reserve swap)
 */
(function () {
  'use strict';

  /* ═══════════════════════════════════════════════════
     CONSTANTS & STORAGE KEYS
     ═══════════════════════════════════════════════════ */
  const STORAGE_HISTORY = 'ekr_search_history_v1';
  const STORAGE_STARS = 'ekr_starred_keywords_v1';
  const STORAGE_WEIGHTS = 'ekr_scoring_weights_v1';

  const DEFAULT_WEIGHTS = { demand: 40, competition: 30, price: 20, freshness: 10 };

  const PRESET_SAMPLES = {
    leather: {
      productName: 'Biker Leather Jacket',
      material: 'Genuine Cowhide Leather',
      size: 'Men L Large Regular Fit',
      feature: 'Waterproof Thermal Quilted Lining Zipper',
      category: 'Men Outerwear Motorcycle Riding',
      recipient: 'Gift For Him Anniversary',
      extra: 'Vintage, Minimalist, Custom Fit, Classic'
    },
    ring: {
      productName: 'Pear Sapphire Ring',
      material: '14k White Gold',
      size: 'US Size 7 Band 2mm',
      feature: 'Teardrop Solitaire Promise Minimalist',
      category: 'Fine Jewelry Engagement Rings',
      recipient: 'Bridal Gift For Her Anniversary',
      extra: 'Dainty, September Birthstone, Bespoke, Halo'
    },
    candle: {
      productName: 'Soy Wax Candle',
      material: 'Natural Essential Oils Amber Glass',
      size: '9oz Jar 50 Hour Burn',
      feature: 'Hand Poured Lavender Vanilla Aromatherapy',
      category: 'Home Decor Scented Candles',
      recipient: 'Housewarming Gift For Her',
      extra: 'Eco Friendly, Spa Night, Cozy, Self Care'
    },
    lens: {
      productName: 'Canon FD 50mm Lens',
      material: 'Multi Coated Optical Glass Metal',
      size: '50mm f1.4 Mount 52mm Filter',
      feature: 'Manual Focus Prime Clean Tested Optics',
      category: 'Vintage Camera Lenses Photography',
      recipient: 'Gift For Photographer Filmmaker',
      extra: 'Japan, Retro Cine, Bokeh, Film Camera'
    }
  };

  const ETSY_HOT_WORDS = new Set([
    'gift', 'custom', 'personalized', 'wedding', 'birthday', 'christmas',
    'vintage', 'handmade', 'gold', 'silver', 'ring', 'necklace', 'earring',
    'candle', 'mug', 'shirt', 'print', 'art', 'decor', 'holder', 'set',
    'wallet', 'leather', 'bag', 'boho', 'minimalist', 'aesthetic'
  ]);

  const EBAY_HOT_WORDS = new Set([
    'vintage', 'lot', 'new', 'used', 'rare', 'set', 'bundle', 'wholesale',
    'handmade', 'custom', 'original', 'holder', 'kit', 'candle', 'glass',
    'lamp', 'decor', 'gift', 'christmas', 'halloween', 'leather', 'mens',
    'womens', 'genuine', 'tested', 'oem', 'retro', 'collector'
  ]);

  const CONVERSION_FILLERS = [
    'Gift', 'New', 'Luxury', 'Premium', 'Best', 'High', 'Quality', 'Classic',
    'Modern', 'Design', 'Collection', 'Handmade', 'Vintage', 'Original',
    'Style', 'Durable', 'Daily', 'Accessories', 'Special', 'Fashion'
  ];

  const BUYER_INTENT_POOLS = {
    gift: ['Gift', 'For', 'Men', 'Women', 'Him', 'Her', 'Birthday', 'Holiday', 'Present', 'Box'],
    luxury: ['Luxury', 'Premium', 'Designer', 'Executive', 'High', 'End', 'Sleek', 'Polished'],
    utility: ['Daily', 'Travel', 'Business', 'Outdoor', 'Heavy', 'Duty', 'Compact', 'Portable'],
    vintage: ['Vintage', 'Retro', 'Antique', 'Classic', 'Rustic', 'Authentic', 'Handcrafted'],
    modern: ['Modern', 'Ultra', 'Slim', 'Minimalist', 'Smart', 'Ergonomic', 'Lightweight'],
    quality: ['Durable', 'Strong', 'Top', 'Rated', 'Original', 'Genuine', 'Official', 'Grade']
  };

  const ETSY_TITLE_FILLERS = [
    'Unique Keepsake', 'Personalized Gift', 'Custom Aesthetic',
    'Artisan Craft', 'Everyday Essential', 'Vintage Style', 'Handmade Gift'
  ];

  const ETSY_UNIVERSAL_TAGS = [
    'Handmade Gift', 'Gift For Him', 'Gift For Her', 'Birthday Present',
    'Unique Gifts', 'Artisan Made', 'Custom Order', 'Trending Now',
    'Aesthetic Decor', 'Everyday Wear', 'Vintage Style', 'Shop Small',
    'Bespoke Design', 'Cozy Vibes', 'Statement Piece', 'Minimalist Style',
    'Handcrafted Item', 'Gifts Under 50', 'Exclusive Design',
    'Bespoke Goods', 'Artisan Quality', 'Made To Order', 'Anniversary Gift',
    'Thoughtful Gift', 'Small Batch', 'Modern Classic'
  ];

  const STOP_WORDS = new Set(['for', 'and', 'with', 'the', 'of', 'in', 'to', 'by', 'on', 'a', 'an', 'or', 'at', 'is']);

  const TOP_LETTERS = ['a', 'b', 'c', 'd', 'e', 'g', 'h', 'm', 'p', 's', 't', 'v', 'w'];
  const ALL_LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');

  /* ═══════════════════════════════════════════════════
     APPLICATION STATE
     ═══════════════════════════════════════════════════ */
  const state = {
    activeTab: 'research',
    platform: 'both',
    depth: 'fast',
    sortKey: 'opportunity_score',
    sortDir: 'desc',
    filterText: '',
    lowCompOnly: false,
    starredOnly: false,
    lastSeed: '',
    lastSources: [],
    results: [],
    selectedKeyword: null,
    weights: loadWeights(),
    history: loadJson(STORAGE_HISTORY, []),
    stars: new Set(loadJson(STORAGE_STARS, [])),
    ebayVariations: [],
    ebayFilterText: '',
    ebayItemSpecifics: {},
    etsyTitle: '',
    etsyTags: [],
    etsyReserveTags: [],
    etsyEditingIdx: -1
  };

  /* ═══════════════════════════════════════════════════
     UTILITIES (Safe DOM, Hashing, Storage, Clipboard)
     ═══════════════════════════════════════════════════ */
  function $(id) { return document.getElementById(id); }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  function loadWeights() {
    const saved = loadJson(STORAGE_WEIGHTS, null);
    if (!saved || typeof saved !== 'object') return { ...DEFAULT_WEIGHTS };
    return {
      demand: clampInt(saved.demand, 0, 100, DEFAULT_WEIGHTS.demand),
      competition: clampInt(saved.competition, 0, 100, DEFAULT_WEIGHTS.competition),
      price: clampInt(saved.price, 0, 100, DEFAULT_WEIGHTS.price),
      freshness: clampInt(saved.freshness, 0, 100, DEFAULT_WEIGHTS.freshness)
    };
  }

  function clampInt(val, min, max, fallback) {
    const n = parseInt(val, 10);
    if (Number.isNaN(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  /** FNV-1a deterministic hash + Mulberry32 PRNG so estimates never randomly jitter */
  function hashSeed(str) {
    let h = 2166136261;
    const s = String(str || '').toLowerCase();
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function makeRng(seedStr) {
    let a = hashSeed(seedStr) || 1;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function randInt(rng, min, max) {
    return Math.floor(rng() * (max - min + 1)) + min;
  }

  function randFloat(rng, min, max) {
    return min + rng() * (max - min);
  }

  function formatCompact(n) {
    const num = Number(n) || 0;
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return String(Math.round(num));
  }

  function toTitleCase(text) {
    return String(text || '')
      .split(/\s+/)
      .filter(Boolean)
      .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(' ');
  }

  function cleanWord(word) {
    return String(word || '').replace(/[^a-zA-Z0-9]/g, '').trim();
  }

  function cleanTag(text) {
    return String(text || '')
      .replace(/[^a-zA-Z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function trimEdgeStopWords(phrase) {
    const parts = cleanTag(phrase).split(' ').filter(Boolean);
    while (parts.length > 1 && STOP_WORDS.has(parts[0].toLowerCase())) parts.shift();
    while (parts.length > 1 && STOP_WORDS.has(parts[parts.length - 1].toLowerCase())) parts.pop();
    return parts.join(' ');
  }

  function showToast(msg, tone) {
    const el = $('ekrToast');
    if (!el) return;
    el.textContent = msg;
    el.dataset.tone = tone || 'success';
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('show'), 2300);
  }

  async function copyText(text, successMsg) {
    const str = String(text || '');
    if (!str) return false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(str);
        showToast(successMsg || 'Copied to clipboard');
        return true;
      }
    } catch (_) {}
    // Fallback textarea copy (works over HTTP / LAN / mobile)
    try {
      const ta = document.createElement('textarea');
      ta.value = str;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      if (ok) {
        showToast(successMsg || 'Copied to clipboard');
        return true;
      }
    } catch (_) {}
    showToast('Copy failed — please select and copy manually', 'warn');
    return false;
  }

  function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType || 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function csvCell(val) {
    const s = String(val == null ? '' : val);
    return `"${s.replace(/"/g, '""')}"`;
  }

  function slugify(str) {
    return String(str || 'export')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 48) || 'export';
  }

  /* ═══════════════════════════════════════════════════
     MODULE 1: LIVE KEYWORD EXPANDER (100% Browser)
     ═══════════════════════════════════════════════════ */
  let jsonpSeq = 0;

  function fetchGoogleSuggestJsonp(query, isShopping, timeoutMs) {
    return new Promise((resolve) => {
      if (typeof document === 'undefined') {
        resolve([]);
        return;
      }
      const cbName = `__ekrSuggestCb_${Date.now()}_${++jsonpSeq}`;
      let done = false;
      const script = document.createElement('script');

      const cleanup = () => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        if (script.parentNode) script.parentNode.removeChild(script);
        try { delete window[cbName]; } catch (_) { window[cbName] = undefined; }
      };

      const timer = setTimeout(() => {
        cleanup();
        resolve([]);
      }, timeoutMs || 2800);

      window[cbName] = function (data) {
        cleanup();
        if (Array.isArray(data) && Array.isArray(data[1])) {
          resolve(data[1].map(x => String(x || '').trim()).filter(Boolean));
        } else {
          resolve([]);
        }
      };

      script.onerror = function () {
        cleanup();
        resolve([]);
      };

      const dsParam = isShopping ? '&ds=sh' : '';
      script.src = `https://suggestqueries.google.com/complete/search?client=chrome${dsParam}&hl=en&gl=us&q=${encodeURIComponent(query)}&callback=${cbName}`;
      script.async = true;
      document.head.appendChild(script);
    });
  }

  async function fetchEbayAutosugProxy(seed, timeoutMs) {
    const target = `https://autosug.ebay.com/autosug?kwd=${encodeURIComponent(seed)}&sId=0&fmt=osr`;
    const proxyUrls = [
      `https://api.allorigins.win/raw?url=${encodeURIComponent(target)}`,
      `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(target)}`
    ];
    for (const pUrl of proxyUrls) {
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const t = controller ? setTimeout(() => controller.abort(), timeoutMs || 2600) : null;
      try {
        const resp = await fetch(pUrl, controller ? { signal: controller.signal } : undefined);
        if (t) clearTimeout(t);
        if (!resp.ok) continue;
        const data = await resp.json();
        if (data && typeof data === 'object' && Array.isArray(data.res)) {
          return data.res.map(x => String(x || '').trim()).filter(Boolean);
        }
        if (Array.isArray(data) && Array.isArray(data[1])) {
          return data[1].map(x => String(x || '').trim()).filter(Boolean);
        }
      } catch (_) {
        if (t) clearTimeout(t);
      }
    }
    return [];
  }

  function cleanSuggestion(raw, stripPlatformWords) {
    let s = String(raw || '').toLowerCase().trim();
    if (stripPlatformWords) {
      s = s.replace(/\b(etsy|ebay|amazon|reddit|near me|login|seller)\b/gi, ' ');
    }
    s = s.replace(/[^\w\s'-]/g, ' ').replace(/\s+/g, ' ').trim();
    if (s.length < 3 || s.startsWith('http')) return '';
    return s;
  }

  function generateSmartFallbacks(seed) {
    const clean = String(seed || '').trim().toLowerCase();
    return [
      clean,
      `${clean} gift`,
      `${clean} set`,
      `vintage ${clean}`,
      `handmade ${clean}`,
      `custom ${clean}`,
      `personalized ${clean}`,
      `${clean} for men`,
      `${clean} for women`,
      `${clean} accessories`,
      `small ${clean}`,
      `luxury ${clean}`,
      `${clean} collection`,
      `${clean} box`,
      `rare ${clean}`,
      `${clean} holder`,
      `${clean} design`,
      `best ${clean}`,
      `${clean} decor`,
      `antique ${clean}`,
      `minimalist ${clean}`,
      `engraved ${clean}`,
      `artisan ${clean}`,
      `eco friendly ${clean}`
    ];
  }

  async function expandKeywords(seed, platform, depth, onProgress) {
    const cleanSeed = String(seed || '').trim().toLowerCase();
    const keywordMap = new Map(); // keyword -> { keyword, live, rankSum, rankCount, channels: Set }
    const sources = new Set();

    const record = (raw, channel, rankIdx, isLive) => {
      const cleaned = cleanSuggestion(raw, isLive);
      if (!cleaned) return;
      if (!keywordMap.has(cleaned)) {
        keywordMap.set(cleaned, {
          keyword: cleaned,
          live: isLive,
          rankSum: rankIdx,
          rankCount: 1,
          channels: new Set([channel])
        });
      } else {
        const entry = keywordMap.get(cleaned);
        if (isLive) entry.live = true;
        entry.rankSum += rankIdx;
        entry.rankCount += 1;
        entry.channels.add(channel);
      }
    };

    record(cleanSeed, platform, 0, true);
    if (onProgress) onProgress('Querying live buyer autocomplete feeds...', 22);

    const tasks = [];
    // Google Shopping (ds=sh) — strongest real buyer-intent feed for both marketplaces
    tasks.push(
      fetchGoogleSuggestJsonp(cleanSeed, true, 2800).then(arr => {
        if (arr.length) sources.add('Google Shopping Live');
        arr.forEach((kw, i) => record(kw, 'shopping', i, true));
      })
    );
    tasks.push(
      fetchGoogleSuggestJsonp(cleanSeed, false, 2800).then(arr => {
        if (arr.length) sources.add('Google Suggest Live');
        arr.forEach((kw, i) => record(kw, 'google', i, true));
      })
    );

    if (platform === 'etsy' || platform === 'both') {
      tasks.push(
        fetchGoogleSuggestJsonp(`etsy ${cleanSeed}`, false, 2800).then(arr => {
          if (arr.length) sources.add('Etsy Intent Live');
          arr.forEach((kw, i) => record(kw, 'etsy', i, true));
        })
      );
      tasks.push(
        fetchGoogleSuggestJsonp(`${cleanSeed} etsy`, true, 2800).then(arr => {
          if (arr.length) sources.add('Etsy Shopping Live');
          arr.forEach((kw, i) => record(kw, 'etsy', i, true));
        })
      );
    }

    if (platform === 'ebay' || platform === 'both') {
      tasks.push(
        fetchGoogleSuggestJsonp(`ebay ${cleanSeed}`, false, 2800).then(arr => {
          if (arr.length) sources.add('eBay Intent Live');
          arr.forEach((kw, i) => record(kw, 'ebay', i, true));
        })
      );
      tasks.push(
        fetchEbayAutosugProxy(cleanSeed, 2800).then(arr => {
          if (arr.length) sources.add('eBay Autosug Live');
          arr.forEach((kw, i) => record(kw, 'ebay', i, true));
        })
      );
    }

    await Promise.all(tasks);

    // Alphabet A-Z expansion (always when Deep, or when Fast returns fewer than 22 unique)
    const shouldExpandAlpha = depth === 'deep' || keywordMap.size < 22;
    if (shouldExpandAlpha) {
      const letters = depth === 'deep' ? ALL_LETTERS : TOP_LETTERS;
      if (onProgress) onProgress(`Running A–Z expansion (${letters.length} prefixes)...`, 58);

      const batchSize = 6;
      for (let i = 0; i < letters.length; i += batchSize) {
        const chunk = letters.slice(i, i + batchSize);
        await Promise.all(chunk.map(letter => {
          const q = platform === 'etsy' ? `etsy ${cleanSeed} ${letter}` : `${cleanSeed} ${letter}`;
          return fetchGoogleSuggestJsonp(q, platform !== 'etsy', 2400).then(arr => {
            if (arr.length) sources.add('A–Z Live');
            arr.slice(0, 6).forEach((kw, idx) => record(kw, platform === 'both' ? 'shopping' : platform, idx + 2, true));
          });
        }));
      }
    }

    if (onProgress) onProgress('Computing market depth & opportunity rankings...', 86);

    // Smart modifier fallbacks when live results are sparse or offline
    if (keywordMap.size < 16) {
      sources.add(keywordMap.size <= 1 ? 'Smart Niche Model (Offline Fallback)' : 'Smart Modifiers Supplement');
      const fallbacks = generateSmartFallbacks(cleanSeed);
      fallbacks.forEach((kw, idx) => {
        if (!keywordMap.has(kw)) {
          record(kw, 'model', idx + 3, false);
        }
      });
    }

    // Limit to a crisp, high-signal set so scatter plot & table remain scannable
    const maxCap = depth === 'deep' ? 60 : 30;
    const allEntries = Array.from(keywordMap.values())
      .filter(e => e.keyword.length >= 3)
      .sort((a, b) => {
        if (a.live !== b.live) return a.live ? -1 : 1;
        if (a.keyword === cleanSeed) return -1;
        if (b.keyword === cleanSeed) return 1;
        return (b.rankCount - a.rankCount) || (a.rankSum / a.rankCount) - (b.rankSum / b.rankCount);
      })
      .slice(0, maxCap);

    return {
      entries: allEntries,
      sources: Array.from(sources)
    };
  }

  /* ═══════════════════════════════════════════════════
     MODULE 1B: DETERMINISTIC ESTIMATOR & SCORING ENGINE
     ═══════════════════════════════════════════════════ */
  function estimateEtsyData(keyword, liveBoost) {
    const rng = makeRng(`etsy:${keyword}`);
    const words = keyword.toLowerCase().split(/\s+/).filter(Boolean);
    const wordCount = words.length;
    const hotCount = words.reduce((acc, w) => acc + (ETSY_HOT_WORDS.has(w) ? 1 : 0), 0);

    let baseListings, basePrice, baseReviews;
    if (wordCount === 1) {
      baseListings = randInt(rng, 50000, 200000);
      basePrice = randFloat(rng, 16, 48);
      baseReviews = randInt(rng, 140, 820);
    } else if (wordCount === 2) {
      baseListings = randInt(rng, 5000, 78000);
      basePrice = randFloat(rng, 14, 58);
      baseReviews = randInt(rng, 70, 520);
    } else if (wordCount === 3) {
      baseListings = randInt(rng, 600, 15000);
      basePrice = randFloat(rng, 12, 68);
      baseReviews = randInt(rng, 30, 320);
    } else {
      baseListings = randInt(rng, 80, 3200);
      basePrice = randFloat(rng, 10, 76);
      baseReviews = randInt(rng, 10, 165);
    }

    baseListings = Math.round(baseListings * (1 + hotCount * 0.28));
    const boostedReviews = Math.round(baseReviews * (1 + liveBoost));
    const soldCount = Math.round(boostedReviews * randFloat(rng, 3.0, 7.6));
    const freshnessData = Math.min(10, wordCount * 1.9 + randFloat(rng, 1.0, 3.0));

    return {
      total_listings: baseListings,
      avg_price: round2(basePrice),
      avg_reviews: boostedReviews,
      sold_count: soldCount,
      freshness_data: round2(freshnessData)
    };
  }

  function estimateEbayData(keyword, liveBoost) {
    const rng = makeRng(`ebay:${keyword}`);
    const words = keyword.toLowerCase().split(/\s+/).filter(Boolean);
    const wordCount = words.length;
    const hotCount = words.reduce((acc, w) => acc + (EBAY_HOT_WORDS.has(w) ? 1 : 0), 0);

    let baseListings, basePrice, baseSold;
    if (wordCount === 1) {
      baseListings = randInt(rng, 95000, 480000);
      basePrice = randFloat(rng, 12, 46);
      baseSold = randInt(rng, 220, 1900);
    } else if (wordCount === 2) {
      baseListings = randInt(rng, 9500, 135000);
      basePrice = randFloat(rng, 14, 54);
      baseSold = randInt(rng, 80, 820);
    } else if (wordCount === 3) {
      baseListings = randInt(rng, 900, 28000);
      basePrice = randFloat(rng, 16, 66);
      baseSold = randInt(rng, 35, 420);
    } else {
      baseListings = randInt(rng, 120, 5200);
      basePrice = randFloat(rng, 14, 82);
      baseSold = randInt(rng, 12, 180);
    }

    baseListings = Math.round(baseListings * (1 + hotCount * 0.24));
    const boostedSold = Math.round(baseSold * (1 + liveBoost));
    const avgReviews = Math.round(boostedSold * 0.12);
    const freshnessData = Math.min(10, wordCount * 1.8 + randFloat(rng, 0.5, 2.8));

    return {
      total_listings: baseListings,
      avg_price: round2(basePrice),
      avg_reviews: avgReviews,
      sold_count: boostedSold,
      freshness_data: round2(freshnessData)
    };
  }

  function analyzeMarketEntry(entry, platform) {
    const avgRank = entry.rankCount ? entry.rankSum / entry.rankCount : 6;
    const liveBoost = entry.live ? clamp((8 - Math.min(avgRank, 8)) * 0.045, 0.03, 0.34) : 0;

    let metrics;
    if (platform === 'etsy') {
      metrics = estimateEtsyData(entry.keyword, liveBoost);
    } else if (platform === 'ebay') {
      metrics = estimateEbayData(entry.keyword, liveBoost);
    } else {
      const e1 = estimateEtsyData(entry.keyword, liveBoost);
      const e2 = estimateEbayData(entry.keyword, liveBoost);
      metrics = {
        total_listings: e1.total_listings + e2.total_listings,
        avg_price: round2((e1.avg_price + e2.avg_price) / 2),
        avg_reviews: Math.round((e1.avg_reviews + e2.avg_reviews) / 2),
        sold_count: Math.round((e1.sold_count + e2.sold_count) * 0.72),
        freshness_data: round2((e1.freshness_data + e2.freshness_data) / 2)
      };
    }

    return {
      keyword: entry.keyword,
      platform,
      live: entry.live,
      channels: Array.from(entry.channels),
      word_count: entry.keyword.split(/\s+/).filter(Boolean).length,
      ...metrics
    };
  }

  function round2(n) {
    return Math.round((Number(n) || 0) * 100) / 100;
  }

  function calculateDemandScore(avgReviews, soldCount) {
    const raw = (avgReviews * 0.5) + (soldCount * 2);
    return round2(clamp((raw / 1000) * 100, 0, 100));
  }

  function calculateCompetitionScore(totalListings) {
    if (!totalListings || totalListings <= 0) return 100;
    const logListings = Math.log10(totalListings);
    const maxLog = Math.log10(1000000);
    return round2(clamp(100 * (1 - (logListings / maxLog)), 0, 100));
  }

  function calculatePriceScore(avgPrice) {
    if (!avgPrice || avgPrice <= 0) return 0;
    if (avgPrice >= 20 && avgPrice <= 100) return 100;
    if (avgPrice < 20) return round2(clamp((avgPrice / 20) * 100, 0, 100));
    return round2(Math.max(50, 100 - ((avgPrice - 100) * 0.1)));
  }

  function calculateFreshnessScore(freshnessData) {
    return round2(clamp(freshnessData * 10, 0, 100));
  }

  function normalizedWeights(w) {
    const sum = (w.demand || 0) + (w.competition || 0) + (w.price || 0) + (w.freshness || 0);
    if (sum <= 0) return { demand: 0.4, competition: 0.3, price: 0.2, freshness: 0.1 };
    return {
      demand: (w.demand || 0) / sum,
      competition: (w.competition || 0) / sum,
      price: (w.price || 0) / sum,
      freshness: (w.freshness || 0) / sum
    };
  }

  function scoreAndRank(rows, weights) {
    const nw = normalizedWeights(weights || state.weights);
    const scored = rows.map(row => {
      const demand_score = calculateDemandScore(row.avg_reviews, row.sold_count);
      const competition_score = calculateCompetitionScore(row.total_listings);
      const price_score = calculatePriceScore(row.avg_price);
      const freshness_score = calculateFreshnessScore(row.freshness_data);
      const opportunity_score = round2(
        demand_score * nw.demand +
        competition_score * nw.competition +
        price_score * nw.price +
        freshness_score * nw.freshness
      );
      return {
        ...row,
        demand_score,
        competition_score,
        price_score,
        freshness_score,
        opportunity_score
      };
    });

    scored.sort((a, b) => b.opportunity_score - a.opportunity_score);
    scored.forEach((row, idx) => { row.rank = idx + 1; });
    return scored;
  }

  /* ═══════════════════════════════════════════════════
     MODULE 2: eBAY 75-80 CHAR TITLE STUDIO (20 Formulas)
     ═══════════════════════════════════════════════════ */
  function packTitleToTarget(wordSequence, fillerPool, minChars, maxChars) {
    minChars = minChars || 75;
    maxChars = maxChars || 80;
    const currentWords = [];
    const seen = new Set();

    const tryAdd = (w) => {
      const cw = cleanWord(w);
      if (!cw) return false;
      const lower = cw.toLowerCase();
      if (seen.has(lower)) return false;
      const formatted = cw.length === 1 ? cw.toUpperCase() : toTitleCase(cw);
      const candidate = currentWords.length ? `${currentWords.join(' ')} ${formatted}` : formatted;
      if (candidate.length <= maxChars) {
        seen.add(lower);
        currentWords.push(formatted);
        return true;
      }
      return false;
    };

    wordSequence.forEach(tryAdd);

    for (const fw of fillerPool) {
      const curLen = currentWords.join(' ').length;
      if (curLen >= minChars && curLen <= maxChars) break;
      tryAdd(fw);
    }

    // Second pass: if still < minChars, fit shortest unused high-intent words cleanly
    let finalLen = currentWords.join(' ').length;
    if (finalLen < minChars) {
      const shortFillers = ['For', 'All', 'New', 'Men', 'Her', 'Him', 'Pro', 'Top', 'Box', 'Set', 'Art', 'Usa', 'Fit', 'Zip', 'Bag', 'Max', 'Eco', 'Lux', 'Gift', 'Home', 'Sale', 'Rare', 'Soft', 'Fine', 'Pure', 'Sleek', 'Daily', 'Style', 'Craft', 'Smart', 'Decor', 'Trend', 'Carry', 'Classic', 'Modern', 'Premium', 'Custom', 'Vintage', 'Durable'];
      for (const sw of shortFillers) {
        finalLen = currentWords.join(' ').length;
        if (finalLen >= minChars) break;
        const remaining = maxChars - finalLen - 1;
        if (sw.length <= remaining) {
          tryAdd(sw);
        }
      }
    }

    const title = currentWords.join(' ');
    const charCount = title.length;
    let status = 'Short';
    let tone = 'warn';
    if (charCount >= 75 && charCount <= 80) {
      status = 'Optimal (75–80)';
      tone = 'ok';
    } else if (charCount >= 70 && charCount < 75) {
      status = 'Good (70–74)';
      tone = 'mid';
    } else if (charCount > 80) {
      status = 'Over 80 Limit';
      tone = 'bad';
    }

    return {
      title,
      char_count: charCount,
      max_chars: maxChars,
      status,
      tone,
      mobilePreview: title.length > 65 ? `${title.slice(0, 65)}…` : title
    };
  }

  function generateEbayTitles(params) {
    const productName = String(params.productName || '').trim();
    const material = String(params.material || '').trim();
    const size = String(params.size || '').trim();
    const feature = String(params.feature || '').trim();
    const category = String(params.category || '').trim();
    const extraRaw = String(params.extraKeywords || '');

    const splitWords = (s) => s.split(/\s+/).filter(Boolean);
    const pnW = splitWords(productName);
    const matW = splitWords(material);
    const sizeW = splitWords(size);
    const featW = splitWords(feature);
    const catW = splitWords(category);
    const extraW = extraRaw.split(/[,\n]+/).flatMap(splitWords);

    const allFillers = [...extraW, ...CONVERSION_FILLERS];
    const luxuryFillers = [...extraW, ...BUYER_INTENT_POOLS.luxury, ...CONVERSION_FILLERS];
    const giftFillers = [...extraW, ...BUYER_INTENT_POOLS.gift, ...CONVERSION_FILLERS];
    const utilityFillers = [...extraW, ...BUYER_INTENT_POOLS.utility, ...CONVERSION_FILLERS];
    const vintageFillers = [...extraW, ...BUYER_INTENT_POOLS.vintage, ...CONVERSION_FILLERS];
    const modernFillers = [...extraW, ...BUYER_INTENT_POOLS.modern, ...CONVERSION_FILLERS];
    const qualityFillers = [...extraW, ...BUYER_INTENT_POOLS.quality, ...CONVERSION_FILLERS];

    const formulas = [
      { seq: [...pnW, ...featW, ...matW, ...sizeW, ...catW], fill: allFillers, label: 'Cassini Algorithm Top Ranker', desc: 'Primary high-volume sequence matching top-selling eBay catalog titles.', tag: 'Core' },
      { seq: [...featW, ...pnW, ...matW, ...sizeW, ...catW], fill: qualityFillers, label: 'Feature & Benefit Dominant', desc: 'Targets buyers filtering by specific functional specs and features.', tag: 'Feature' },
      { seq: [...matW, ...pnW, ...featW, ...sizeW, ...catW], fill: luxuryFillers, label: 'Premium Material & Build', desc: 'Attracts quality-conscious shoppers searching genuine materials.', tag: 'Material' },
      { seq: [...pnW, ...sizeW, ...matW, ...featW, ...catW], fill: modernFillers, label: 'Size & Dimension Focused', desc: 'Captures high-intent buyers looking for exact fit or measurements.', tag: 'Fit' },
      { seq: [...pnW, 'Gift', ...matW, ...featW, ...sizeW, ...catW], fill: giftFillers, label: 'Gifting & Occasion Magnet', desc: 'Captures birthday, anniversary, and holiday present searches.', tag: 'Gift' },
      { seq: ['Luxury', ...matW, ...pnW, ...featW, ...sizeW], fill: luxuryFillers, label: 'Luxury & Executive Presentation', desc: 'Positions higher-margin items with premium search modifiers.', tag: 'Luxury' },
      { seq: [...catW, ...pnW, ...featW, ...matW, ...sizeW], fill: allFillers, label: 'Department & Category Matched', desc: 'Aligns directly with eBay browse nodes and department filters.', tag: 'Category' },
      { seq: ['Minimalist', ...sizeW, ...pnW, ...matW, ...featW], fill: modernFillers, label: 'Minimalist & Everyday Carry', desc: 'Appeals to modern, sleek, and compact lifestyle searches.', tag: 'Style' },
      { seq: ['Vintage', ...pnW, ...matW, ...featW, ...sizeW], fill: vintageFillers, label: 'Vintage & Classic Craft', desc: 'Reaches collectors and retro/heritage enthusiast shoppers.', tag: 'Vintage' },
      { seq: ['Durable', ...matW, ...pnW, ...featW, ...sizeW], fill: qualityFillers, label: 'Heavy Duty & Long-Lasting', desc: 'Highlights ruggedness, build reliability, and longevity.', tag: 'Durable' },
      { seq: ['Top', 'Rated', ...pnW, ...featW, ...matW, ...sizeW], fill: allFillers, label: 'Social Proof & High Trust', desc: 'Trust-oriented wording — verify your category allows "Top Rated" before listing.', tag: 'Trust', caution: true },
      { seq: ['Handmade', ...matW, ...pnW, ...sizeW, ...featW], fill: vintageFillers, label: 'Artisan & Handcrafted Touch', desc: 'Attracts shoppers searching bespoke craftsmanship and unique items.', tag: 'Artisan' },
      { seq: ['New', ...pnW, ...matW, ...featW, ...sizeW, ...catW], fill: allFillers, label: 'Pristine & New Condition', desc: 'Signals factory-new or unworn condition right inside the title.', tag: 'Condition' },
      { seq: [...pnW, 'Travel', ...featW, ...matW, ...sizeW, ...catW], fill: utilityFillers, label: 'Travel & Business Everyday', desc: 'Tailored for commuters, professionals, and frequent travelers.', tag: 'Travel' },
      { seq: ['Slim', ...pnW, ...featW, ...matW, ...catW, ...sizeW], fill: modernFillers, label: 'Ultra Compact & Portable', desc: 'Emphasizes sleek, lightweight, and space-saving form factor.', tag: 'Compact' },
      { seq: ['Classic', ...matW, ...pnW, ...sizeW, ...featW, ...catW], fill: allFillers, label: 'Timeless & Everyday Style', desc: 'Broad evergreen keyword balance for year-round search traffic.', tag: 'Evergreen' },
      { seq: [...featW, ...matW, ...pnW, ...catW, ...sizeW], fill: qualityFillers, label: 'Protection & Security Spec', desc: 'Leads with performance and protective functional attributes.', tag: 'Spec' },
      { seq: ['Designer', ...pnW, ...matW, ...featW, ...sizeW], fill: luxuryFillers, label: 'High-End Designer Aesthetic', desc: 'Targets higher-AOV buyers searching elevated visual styling.', tag: 'Designer' },
      { seq: [...pnW, ...catW, ...matW, ...sizeW, ...featW], fill: allFillers, label: 'Comprehensive Item Specifics', desc: 'Packs every core attribute early so Cassini indexes all filters.', tag: 'Full Spec' },
      { seq: ['Premium', ...pnW, ...featW, ...matW, ...sizeW, 'Gift'], fill: giftFillers, label: 'High-CTR Conversion Magnet', desc: 'Balanced readability + keyword density built to earn clicks.', tag: 'CTR' }
    ];

    const seenTitles = new Set();
    const variations = [];

    for (const f of formulas) {
      const packed = packTitleToTarget(f.seq, f.fill, 75, 80);
      const norm = packed.title.toLowerCase();
      if (!seenTitles.has(norm)) {
        seenTitles.add(norm);
        variations.push({
          ...packed,
          index: variations.length + 1,
          label: f.label,
          description: f.desc,
          tag: f.tag,
          caution: Boolean(f.caution)
        });
      }
    }

    return {
      item_specifics: {
        'Product Name': productName,
        'Material': material || 'Standard',
        'Size / Dimensions': size || 'Regular',
        'Key Feature': feature || 'High Quality',
        'Category': category || 'General'
      },
      variations
    };
  }

  /* ═══════════════════════════════════════════════════
     MODULE 3: ETSY 140-CHAR TITLE & 13-TAGS STUDIO
     ═══════════════════════════════════════════════════ */
  function generateEtsyAssets(params) {
    const pn = cleanTag(params.productName);
    const mat = cleanTag(params.material);
    const occ = cleanTag(params.recipient);
    const feat = cleanTag(params.feature);
    const cat = cleanTag(params.category);
    const extraList = String(params.extraKeywords || '')
      .split(/[,\n]+/)
      .map(s => cleanTag(s))
      .filter(s => s.length >= 2);

    // 1. Etsy Title <= 140 chars separated by " | "
    const titleComponents = [];
    if (pn) titleComponents.push(toTitleCase(pn));
    if (feat) titleComponents.push(toTitleCase(feat));
    else titleComponents.push('Handmade');
    if (mat) {
      const combo = `${toTitleCase(mat)} ${toTitleCase(pn)}`;
      titleComponents.push(pn && combo.length < 36 ? combo : toTitleCase(mat));
    }
    if (occ) titleComponents.push(toTitleCase(occ));
    else titleComponents.push('Gift For Him');
    if (cat) titleComponents.push(toTitleCase(cat));
    extraList.forEach(ek => titleComponents.push(toTitleCase(ek)));
    ETSY_TITLE_FILLERS.forEach(f => titleComponents.push(f));

    const finalParts = [];
    let currentLen = 0;
    const seenPhrases = new Set();

    for (const comp of titleComponents) {
      const c = comp.trim();
      const lower = c.toLowerCase();
      if (!c || seenPhrases.has(lower)) continue;
      const needed = c.length + (finalParts.length ? 3 : 0);
      if (currentLen + needed <= 140) {
        finalParts.push(c);
        seenPhrases.add(lower);
        currentLen += needed;
      }
    }

    const etsyTitle = finalParts.join(' | ');

    // 2. Etsy 13 Tags (strictly <= 20 chars, refined cross-combinations + stop-word cleanup)
    const candidates = [];
    const pushCand = (raw) => {
      const trimmed = trimEdgeStopWords(raw);
      if (trimmed.length >= 3 && trimmed.length <= 20) {
        candidates.push(trimmed);
      }
    };

    if (pn) pushCand(pn);
    if (mat && pn) pushCand(`${mat} ${pn}`);
    if (feat && pn) pushCand(`${feat} ${pn}`);
    if (occ && pn) pushCand(`${occ} ${pn}`);

    // Sub-phrases from Product Name
    const pnWords = pn.split(' ').filter(Boolean);
    if (pnWords.length >= 2) {
      for (let i = 0; i < pnWords.length; i++) {
        for (let j = i + 1; j <= pnWords.length; j++) {
          const sub = pnWords.slice(i, j).join(' ');
          if (sub.toLowerCase() !== pn.toLowerCase() && sub.length >= 4) {
            pushCand(sub);
          }
        }
      }
    }

    // Cross combinations with core noun (refined Step 744 logic)
    const coreNoun = pnWords.length ? pnWords[pnWords.length - 1] : '';
    [mat, feat, occ, cat].forEach(prefix => {
      if (!prefix) return;
      if (coreNoun) {
        pushCand(`${prefix} ${coreNoun}`);
        const firstWord = prefix.split(' ')[0];
        if (firstWord && firstWord.toLowerCase() !== coreNoun.toLowerCase()) {
          pushCand(`${firstWord} ${coreNoun}`);
        }
      }
      pushCand(prefix);
    });

    // Meaningful adjacent word pairs across inputs (skipping stop-words-only junk)
    const featOccWords = `${mat} ${feat} ${occ} ${cat}`.split(' ').filter(w => w.length > 2 && !STOP_WORDS.has(w.toLowerCase()));
    for (let i = 0; i < featOccWords.length - 1; i++) {
      pushCand(`${featOccWords[i]} ${featOccWords[i + 1]}`);
    }

    // Extra user keywords
    extraList.forEach(pushCand);

    // High-converting evergreen Etsy tags
    ETSY_UNIVERSAL_TAGS.forEach(pushCand);

    const seen = new Set();
    const allUnique = [];
    for (const raw of candidates) {
      const t = toTitleCase(raw);
      const lower = t.toLowerCase();
      if (t && t.length <= 20 && !seen.has(lower)) {
        seen.add(lower);
        allUnique.push(t);
      }
    }

    return {
      title: etsyTitle,
      tags: allUnique.slice(0, 13),
      reserveTags: allUnique.slice(13, 25)
    };
  }

  /* ═══════════════════════════════════════════════════
     RENDERING — TABS & HEADER BADGES
     ═══════════════════════════════════════════════════ */
  function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll('.ekr-tab-btn').forEach(btn => {
      const active = btn.dataset.tab === tabId;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('.ekr-panel').forEach(panel => {
      panel.classList.toggle('active', panel.dataset.panel === tabId);
    });
  }

  function updateTabCounters() {
    const kwBadge = $('ekrTabKwCount');
    const ebayBadge = $('ekrTabEbayCount');
    const etsyBadge = $('ekrTabEtsyCount');
    if (kwBadge) kwBadge.textContent = state.results.length ? `${state.results.length}` : 'Live';
    if (ebayBadge) ebayBadge.textContent = state.ebayVariations.length ? `${state.ebayVariations.length}` : '20';
    if (etsyBadge) etsyBadge.textContent = state.etsyTags.length ? `${state.etsyTags.length}/13` : '13';
  }

  /* ═══════════════════════════════════════════════════
     RENDERING — MODULE 1 (KPIs, Quadrant, Picks, Table)
     ═══════════════════════════════════════════════════ */
  function getFilteredRows() {
    let rows = [...state.results];
    const q = state.filterText.trim().toLowerCase();
    if (q) rows = rows.filter(r => r.keyword.toLowerCase().includes(q));
    if (state.lowCompOnly) rows = rows.filter(r => r.competition_score >= 45);
    if (state.starredOnly) rows = rows.filter(r => state.stars.has(r.keyword));

    const key = state.sortKey;
    const dir = state.sortDir === 'asc' ? 1 : -1;
    rows.sort((a, b) => {
      if (key === 'keyword') return a.keyword.localeCompare(b.keyword) * dir;
      return ((Number(a[key]) || 0) - (Number(b[key]) || 0)) * dir;
    });
    return rows;
  }

  function scoreClass(val) {
    if (val >= 70) return 'high';
    if (val >= 45) return 'mid';
    return 'low';
  }

  function renderResearchSummary() {
    const total = state.results.length;
    const topScore = total ? Math.max(...state.results.map(r => r.opportunity_score)) : 0;
    const avgPrice = total ? state.results.reduce((s, r) => s + r.avg_price, 0) / total : 0;
    const lowCompGems = state.results.filter(r => r.competition_score >= 45 && r.opportunity_score >= 60).length;
    const liveCount = state.results.filter(r => r.live).length;

    $('kpiTotal').textContent = String(total);
    $('kpiTotalMeta').textContent = total ? `${liveCount} live suggest • ${state.platform.toUpperCase()}` : 'Run a keyword search';

    $('kpiTop').textContent = total ? topScore.toFixed(1) : '—';
    $('kpiTopBar').style.width = `${total ? topScore : 0}%`;

    $('kpiPrice').textContent = total ? `$${avgPrice.toFixed(2)}` : '—';
    const priceSweet = avgPrice >= 20 && avgPrice <= 100;
    $('kpiPriceMeta').textContent = !total
      ? 'Sweet spot: $20–$100'
      : (priceSweet ? 'Inside $20–$100 sweet spot' : (avgPrice < 20 ? 'Low ticket (< $20)' : 'High ticket (> $100)'));

    $('kpiLowComp').textContent = String(lowCompGems);
    $('kpiLowCompMeta').textContent = `Comp ≥ 45 & Opp ≥ 60`;

    // Source strip
    const srcWrap = $('ekrSourceBadges');
    if (srcWrap) {
      if (!state.lastSources.length) {
        srcWrap.innerHTML = '';
      } else {
        srcWrap.innerHTML = state.lastSources.map(s => `<span class="ekr-src-pill">${escapeHtml(s)}</span>`).join('');
      }
    }

    renderQuickWins();
    renderScatterPlot();
  }

  function renderQuickWins() {
    const wrap = $('ekrQuickWins');
    if (!wrap) return;
    if (!state.results.length) {
      wrap.innerHTML = '<div class="ekr-empty-inline">Analyze a seed keyword to see the top 3 quick-win picks.</div>';
      return;
    }

    const sorted = [...state.results].sort((a, b) => b.opportunity_score - a.opportunity_score);
    const top3 = sorted.slice(0, 3);
    wrap.innerHTML = top3.map((row, idx) => `
      <div class="ekr-win-card">
        <div class="ekr-win-head">
          <span class="ekr-win-rank">#${idx + 1}</span>
          <span class="ekr-win-score ${scoreClass(row.opportunity_score)}">${row.opportunity_score.toFixed(1)}</span>
        </div>
        <div class="ekr-win-kw">${escapeHtml(row.keyword)}</div>
        <div class="ekr-win-meta">
          <span>Demand ${row.demand_score.toFixed(0)}</span>
          <span>•</span>
          <span>Comp ${row.competition_score.toFixed(0)}</span>
          <span>•</span>
          <span>$${row.avg_price.toFixed(2)}</span>
        </div>
        <div class="ekr-win-actions">
          <button type="button" class="ekr-mini-btn ebay" data-jump-ebay="${escapeHtml(row.keyword)}">eBay Title</button>
          <button type="button" class="ekr-mini-btn etsy" data-jump-etsy="${escapeHtml(row.keyword)}">Etsy Tags</button>
        </div>
      </div>
    `).join('');
  }

  function renderScatterPlot() {
    const svg = $('ekrScatterSvg');
    const tip = $('ekrScatterTooltip');
    if (!svg) return;
    if (!state.results.length) {
      svg.innerHTML = '<text x="280" y="128" text-anchor="middle" fill="currentColor" opacity="0.45" font-size="13">Run a search to map keywords across Demand vs. Competition</text>';
      return;
    }

    const W = 560, H = 250;
    const padL = 44, padR = 18, padT = 20, padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const xOf = (comp) => padL + (clamp(comp, 0, 100) / 100) * plotW;
    const yOf = (dem) => padT + (1 - clamp(dem, 0, 100) / 100) * plotH;

    // Golden Opportunity Quadrant (top-right: comp >= 45, demand >= 60)
    const gx = xOf(45);
    const gy = yOf(100);
    const gw = xOf(100) - gx;
    const gh = yOf(60) - gy;

    const gridLines = [0, 25, 50, 75, 100].map(v => {
      const x = xOf(v);
      const y = yOf(v);
      return `
        <line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + plotH}" class="ekr-grid-line"/>
        <line x1="${padL}" y1="${y}" x2="${padL + plotW}" y2="${y}" class="ekr-grid-line"/>
        <text x="${x}" y="${H - 12}" text-anchor="middle" class="ekr-axis-tick">${v}</text>
        <text x="${padL - 8}" y="${y + 4}" text-anchor="end" class="ekr-axis-tick">${v}</text>
      `;
    }).join('');

    const dots = state.results.map(r => {
      const cx = xOf(r.competition_score);
      const cy = yOf(r.demand_score);
      const rad = 4.5 + (clamp(r.opportunity_score, 20, 100) - 20) * 0.065;
      const cls = scoreClass(r.opportunity_score);
      const isStar = state.stars.has(r.keyword);
      const isSel = state.selectedKeyword === r.keyword;
      return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rad.toFixed(1)}" class="ekr-dot ${cls}${isStar ? ' starred' : ''}${isSel ? ' selected' : ''}" data-kw="${escapeHtml(r.keyword)}" data-opp="${r.opportunity_score.toFixed(1)}" data-dem="${r.demand_score.toFixed(1)}" data-comp="${r.competition_score.toFixed(1)}" data-price="${r.avg_price.toFixed(2)}" data-list="${formatCompact(r.total_listings)}"></circle>`;
    }).join('');

    svg.innerHTML = `
      <rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" rx="6" class="ekr-golden-zone"></rect>
      <text x="${gx + gw - 8}" y="${gy + 15}" text-anchor="end" class="ekr-golden-label">Sweet Spot Zone</text>
      ${gridLines}
      <text x="${padL + plotW / 2}" y="${H - 0}" text-anchor="middle" class="ekr-axis-title">Low-Competition Score → (Higher = Easier to Rank)</text>
      <text x="13" y="${padT + plotH / 2}" text-anchor="middle" transform="rotate(-90 13 ${padT + plotH / 2})" class="ekr-axis-title">Demand Score →</text>
      ${dots}
    `;

    svg.querySelectorAll('.ekr-dot').forEach(dot => {
      dot.addEventListener('mouseenter', (e) => {
        if (!tip) return;
        const d = e.target.dataset;
        tip.innerHTML = `<strong>${escapeHtml(d.kw)}</strong><br>Opp <b>${d.opp}</b> • Demand ${d.dem} • Comp ${d.comp}<br>Avg $${d.price} • ~${d.list} listings`;
        tip.style.display = 'block';
        positionTooltip(e, tip);
      });
      dot.addEventListener('mousemove', (e) => {
        if (tip) positionTooltip(e, tip);
      });
      dot.addEventListener('mouseleave', () => {
        if (tip) tip.style.display = 'none';
      });
      dot.addEventListener('click', (e) => {
        const kw = e.target.dataset.kw;
        state.selectedKeyword = kw;
        renderResultsTable();
        const rowEl = document.querySelector(`tr[data-row-kw="${CSS.escape(kw)}"]`);
        if (rowEl) {
          rowEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    });
  }

  function positionTooltip(e, tip) {
    const wrap = tip.parentElement;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    let x = e.clientX - rect.left + 12;
    let y = e.clientY - rect.top - 10;
    const tw = tip.offsetWidth || 180;
    if (x + tw > rect.width - 8) x = e.clientX - rect.left - tw - 12;
    if (y < 6) y = 8;
    tip.style.left = `${Math.max(6, x)}px`;
    tip.style.top = `${y}px`;
  }

  function renderResultsTable() {
    const tbody = $('ekrTableBody');
    const countLabel = $('ekrTableCount');
    if (!tbody) return;

    const rows = getFilteredRows();
    if (countLabel) {
      countLabel.textContent = `${rows.length} of ${state.results.length} keywords`;
    }

    if (!rows.length) {
      tbody.innerHTML = `<tr><td colspan="9" class="ekr-empty-cell">${
        state.results.length
          ? 'No keywords match your active filter.'
          : 'Enter a product seed keyword above and click <strong>Analyze Market</strong>.'
      }</td></tr>`;
      return;
    }

    tbody.innerHTML = rows.map(r => {
      const oppCls = scoreClass(r.opportunity_score);
      const demCls = scoreClass(r.demand_score);
      const compCls = scoreClass(r.competition_score);
      const starred = state.stars.has(r.keyword);
      const selected = state.selectedKeyword === r.keyword;
      const enc = encodeURIComponent(r.keyword);

      return `
        <tr data-row-kw="${escapeHtml(r.keyword)}" class="${selected ? 'is-selected' : ''}">
          <td class="ekr-td-rank">
            <button type="button" class="ekr-star-btn ${starred ? 'active' : ''}" data-star="${escapeHtml(r.keyword)}" title="${starred ? 'Remove from shortlist' : 'Save to shortlist'}" aria-label="Star keyword">
              <svg viewBox="0 0 24 24" fill="${starred ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            </button>
            <span class="ekr-rank-num ${r.rank <= 3 ? 'top' : ''}">${r.rank}</span>
          </td>
          <td class="ekr-td-kw">
            <div class="ekr-kw-text">${escapeHtml(r.keyword)}</div>
            <div class="ekr-kw-sub">
              <span class="ekr-origin-dot ${r.live ? 'live' : 'model'}" title="${r.live ? 'Live autocomplete suggestion' : 'Smart niche modifier'}"></span>
              <span>${r.word_count}w</span>
              <a href="https://www.etsy.com/search?q=${enc}" target="_blank" rel="noopener noreferrer" class="ekr-ext-link" title="Check live Etsy competition">Etsy ↗</a>
              <a href="https://www.ebay.com/sch/i.html?_nkw=${enc}" target="_blank" rel="noopener noreferrer" class="ekr-ext-link" title="Check active eBay listings">eBay ↗</a>
              <a href="https://www.ebay.com/sch/i.html?_nkw=${enc}&LH_Complete=1&LH_Sold=1" target="_blank" rel="noopener noreferrer" class="ekr-ext-link" title="Check completed/sold eBay items">Sold ↗</a>
            </div>
          </td>
          <td>
            <div class="ekr-score-cell">
              <span class="ekr-score-val ${oppCls}">${r.opportunity_score.toFixed(1)}</span>
              <div class="ekr-bar"><div class="ekr-bar-fill ${oppCls}" style="width:${r.opportunity_score}%"></div></div>
            </div>
          </td>
          <td>
            <div class="ekr-score-cell">
              <span class="ekr-score-val ${demCls}">${r.demand_score.toFixed(0)}</span>
              <div class="ekr-bar"><div class="ekr-bar-fill ${demCls}" style="width:${r.demand_score}%"></div></div>
            </div>
          </td>
          <td>
            <div class="ekr-score-cell">
              <span class="ekr-score-val ${compCls}">${r.competition_score.toFixed(0)}</span>
              <div class="ekr-bar"><div class="ekr-bar-fill ${compCls}" style="width:${r.competition_score}%"></div></div>
            </div>
          </td>
          <td class="ekr-num">${formatCompact(r.total_listings)}</td>
          <td class="ekr-num">$${r.avg_price.toFixed(2)}</td>
          <td class="ekr-num">${formatCompact(r.sold_count)}</td>
          <td class="ekr-td-actions">
            <div class="ekr-row-actions">
              <button type="button" class="ekr-mini-btn ebay" data-jump-ebay="${escapeHtml(r.keyword)}" title="Send to eBay 75-80 Title Studio">eBay Title</button>
              <button type="button" class="ekr-mini-btn etsy" data-jump-etsy="${escapeHtml(r.keyword)}" title="Send to Etsy 13-Tags Studio">Etsy Tags</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  function renderSortHeaders() {
    document.querySelectorAll('th[data-sort]').forEach(th => {
      const k = th.dataset.sort;
      th.classList.toggle('sort-active', k === state.sortKey);
      th.dataset.dir = k === state.sortKey ? state.sortDir : '';
    });
  }

  function renderHistory() {
    const wrap = $('ekrHistoryList');
    const clearBtn = $('btnClearHistory');
    if (!wrap) return;
    if (!state.history.length) {
      wrap.innerHTML = '<span class="ekr-history-empty">No recent searches yet. Try a quick seed above.</span>';
      if (clearBtn) clearBtn.style.display = 'none';
      return;
    }
    if (clearBtn) clearBtn.style.display = 'inline-flex';
    wrap.innerHTML = state.history.map(item => `
      <button type="button" class="ekr-history-chip" data-h-seed="${escapeHtml(item.seed)}" data-h-plat="${escapeHtml(item.platform)}">
        <span>${escapeHtml(item.seed)}</span>
        <span class="ekr-h-plat">${escapeHtml(item.platform)}</span>
      </button>
    `).join('');
  }

  function pushHistory(seed, platform) {
    const clean = seed.trim().toLowerCase();
    state.history = state.history.filter(h => !(h.seed === clean && h.platform === platform));
    state.history.unshift({ seed: clean, platform, at: Date.now() });
    state.history = state.history.slice(0, 14);
    saveJson(STORAGE_HISTORY, state.history);
    renderHistory();
  }

  function renderShortlistCount() {
    const el = $('ekrStarCount');
    if (el) el.textContent = String(state.stars.size);
  }

  async function runKeywordResearch(seedOverride, platformOverride) {
    const seedInput = $('ekrSeedInput');
    const seed = String(seedOverride != null ? seedOverride : (seedInput ? seedInput.value : '')).trim();
    if (!seed) {
      showToast('Enter a seed keyword first (e.g. leather wallet)', 'warn');
      if (seedInput) seedInput.focus();
      return;
    }
    if (seedInput) seedInput.value = seed;
    if (platformOverride) {
      state.platform = platformOverride;
      document.querySelectorAll('.ekr-plat-btn').forEach(b => b.classList.toggle('active', b.dataset.platform === state.platform));
    }

    const btn = $('btnAnalyze');
    const prog = $('ekrProgressWrap');
    const progText = $('ekrProgressText');
    const progBar = $('ekrProgressBar');

    if (btn) btn.disabled = true;
    if (prog) prog.style.display = 'block';
    if (progBar) progBar.style.width = '10%';
    if (progText) progText.textContent = `Expanding "${seed}"...`;

    try {
      const { entries, sources } = await expandKeywords(seed, state.platform, state.depth, (msg, pct) => {
        if (progText) progText.textContent = msg;
        if (progBar) progBar.style.width = `${pct}%`;
      });

      const analyzed = entries.map(e => analyzeMarketEntry(e, state.platform));
      state.results = scoreAndRank(analyzed, state.weights);
      state.lastSeed = seed;
      state.lastSources = sources;
      state.selectedKeyword = null;

      pushHistory(seed, state.platform);
      renderResearchSummary();
      renderResultsTable();
      renderSortHeaders();
      updateTabCounters();

      if (progBar) progBar.style.width = '100%';
      setTimeout(() => { if (prog) prog.style.display = 'none'; }, 350);
    } catch (err) {
      showToast('Something went wrong analyzing keywords. Try again.', 'warn');
      if (prog) prog.style.display = 'none';
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  function exportResearchCsv(starredOnly) {
    const list = starredOnly
      ? state.results.filter(r => state.stars.has(r.keyword))
      : getFilteredRows();

    if (!list.length) {
      showToast(starredOnly ? 'No starred keywords in this result set yet' : 'Analyze keywords first to export CSV', 'warn');
      return;
    }

    const headers = [
      'Rank', 'Keyword', 'Platform', 'Source', 'Opportunity Score', 'Demand Score',
      'Competition Score', 'Price Score', 'Freshness Score',
      'Est. Total Listings', 'Est. Avg Price (USD)', 'Est. Avg Reviews', 'Est. Sold Count',
      'Etsy Search URL', 'eBay Active URL', 'eBay Sold URL'
    ];
    const lines = [headers.map(csvCell).join(',')];
    list.forEach(r => {
      const enc = encodeURIComponent(r.keyword);
      lines.push([
        r.rank, r.keyword, r.platform.toUpperCase(), r.live ? 'Live Suggest + Model' : 'Modifier Model',
        r.opportunity_score.toFixed(2), r.demand_score.toFixed(1), r.competition_score.toFixed(1),
        r.price_score.toFixed(1), r.freshness_score.toFixed(1),
        r.total_listings, r.avg_price.toFixed(2), r.avg_reviews, r.sold_count,
        `https://www.etsy.com/search?q=${enc}`,
        `https://www.ebay.com/sch/i.html?_nkw=${enc}`,
        `https://www.ebay.com/sch/i.html?_nkw=${enc}&LH_Complete=1&LH_Sold=1`
      ].map(csvCell).join(','));
    });

    downloadFile(lines.join('\n'), `ebay_etsy_keywords_${slugify(state.lastSeed || 'research')}.csv`, 'text/csv;charset=utf-8;');
    showToast(`Exported ${list.length} keywords to CSV`);
  }

  /* ═══════════════════════════════════════════════════
     RENDERING — MODULE 2 (eBay 75-80 Char Title Studio)
     ═══════════════════════════════════════════════════ */
  function readEbayForm() {
    return {
      productName: ($('ebayProductName') || {}).value || '',
      material: ($('ebayMaterial') || {}).value || '',
      size: ($('ebaySize') || {}).value || '',
      feature: ($('ebayFeature') || {}).value || '',
      category: ($('ebayCategory') || {}).value || '',
      extraKeywords: ($('ebayExtraKeywords') || {}).value || ''
    };
  }

  function runEbayStudio() {
    const form = readEbayForm();
    if (!form.productName.trim()) {
      showToast('Enter a Product Name for eBay titles', 'warn');
      return;
    }
    const out = generateEbayTitles(form);
    state.ebayVariations = out.variations;
    state.ebayItemSpecifics = out.item_specifics;
    renderEbayStudio();
    updateTabCounters();
  }

  function renderEbayStudio() {
    const grid = $('ebayTitlesGrid');
    const summary = $('ebaySummaryMeta');
    const specsGrid = $('ebaySpecsGrid');
    if (!grid) return;

    const q = state.ebayFilterText.trim().toLowerCase();
    const list = q
      ? state.ebayVariations.filter(v => v.title.toLowerCase().includes(q) || v.label.toLowerCase().includes(q) || v.tag.toLowerCase().includes(q))
      : state.ebayVariations;

    const optimalCount = state.ebayVariations.filter(v => v.char_count >= 75 && v.char_count <= 80).length;
    const avgLen = state.ebayVariations.length
      ? (state.ebayVariations.reduce((s, v) => s + v.char_count, 0) / state.ebayVariations.length).toFixed(1)
      : '0';

    if (summary) {
      summary.innerHTML = `<strong>${state.ebayVariations.length}</strong> unique titles &nbsp;•&nbsp; <strong>${optimalCount}</strong> in 75–80 sweet spot &nbsp;•&nbsp; Avg <strong>${avgLen}</strong> chars`;
    }

    if (!list.length) {
      grid.innerHTML = '<div class="ekr-empty-inline">No titles match your filter.</div>';
    } else {
      grid.innerHTML = list.map(v => {
        const pct = Math.min(100, (v.char_count / 80) * 100);
        const mobileCutPct = (65 / 80) * 100;
        return `
          <article class="ekr-ebay-card">
            <div class="ekr-ebay-card-top">
              <div class="ekr-ebay-label-row">
                <span class="ekr-opt-num">#${v.index}</span>
                <span class="ekr-opt-tag">${escapeHtml(v.tag)}</span>
                ${v.caution ? '<span class="ekr-caution-pill" title="Check marketplace policy before using promotional claim">Policy Note</span>' : ''}
              </div>
              <span class="ekr-char-pill ${v.tone}">${v.char_count}/80 • ${escapeHtml(v.status)}</span>
            </div>
            <div class="ekr-ebay-title-name">${escapeHtml(v.label)}</div>
            <p class="ekr-ebay-title-text">${escapeHtml(v.title)}</p>
            <div class="ekr-ruler-wrap" title="Vertical notch marks ~65-char mobile truncation point">
              <div class="ekr-ruler-fill ${v.tone}" style="width:${pct.toFixed(1)}%"></div>
              <div class="ekr-ruler-mobile-mark" style="left:${mobileCutPct.toFixed(1)}%"></div>
            </div>
            <div class="ekr-ebay-card-foot">
              <span class="ekr-ebay-desc">${escapeHtml(v.description)}</span>
              <button type="button" class="ekr-copy-btn" data-copy-title="${escapeHtml(v.title)}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                <span>Copy</span>
              </button>
            </div>
          </article>
        `;
      }).join('');
    }

    if (specsGrid) {
      const entries = Object.entries(state.ebayItemSpecifics);
      specsGrid.innerHTML = entries.map(([k, val]) => `
        <button type="button" class="ekr-spec-cell" data-copy-spec="${escapeHtml(val)}" title="Click to copy value">
          <span class="ekr-spec-k">${escapeHtml(k)}</span>
          <span class="ekr-spec-v">${escapeHtml(val)}</span>
        </button>
      `).join('');
    }
  }

  /* ═══════════════════════════════════════════════════
     RENDERING — MODULE 3 (Etsy 140-Char Title & 13 Tags)
     ═══════════════════════════════════════════════════ */
  function readEtsyForm() {
    return {
      productName: ($('etsyProductName') || {}).value || '',
      material: ($('etsyMaterial') || {}).value || '',
      recipient: ($('etsyRecipient') || {}).value || '',
      feature: ($('etsyFeature') || {}).value || '',
      category: ($('etsyCategory') || {}).value || '',
      extraKeywords: ($('etsyExtraKeywords') || {}).value || ''
    };
  }

  function runEtsyStudio() {
    const form = readEtsyForm();
    if (!form.productName.trim()) {
      showToast('Enter a Product Name for Etsy listing assets', 'warn');
      return;
    }
    const out = generateEtsyAssets(form);
    state.etsyTitle = out.title;
    state.etsyTags = out.tags;
    state.etsyReserveTags = out.reserveTags;
    state.etsyEditingIdx = -1;
    renderEtsyStudio();
    updateTabCounters();
  }

  function renderEtsyStudio() {
    const titleOut = $('etsyTitleOutput');
    const titleCount = $('etsyTitleCountBadge');
    const titleMeter = $('etsyTitleMeterFill');
    const mobilePreview = $('etsyMobilePreview');
    const tagsGrid = $('etsyTagsGrid');
    const tagCountBadge = $('etsyTagCountBadge');
    const dotsWrap = $('etsyTagDots');
    const csvStringBox = $('etsyCopyStringBox');
    const reserveWrap = $('etsyReserveTags');

    const titleLen = state.etsyTitle.length;
    if (titleOut) titleOut.textContent = state.etsyTitle || '—';
    if (titleCount) {
      titleCount.textContent = `${titleLen} / 140 chars${titleLen >= 115 && titleLen <= 140 ? ' • Optimal' : ''}`;
      titleCount.className = `ekr-char-pill ${titleLen <= 140 ? (titleLen >= 100 ? 'ok' : 'mid') : 'bad'}`;
    }
    if (titleMeter) titleMeter.style.width = `${Math.min(100, (titleLen / 140) * 100)}%`;
    if (mobilePreview) {
      mobilePreview.textContent = state.etsyTitle
        ? (state.etsyTitle.length > 60 ? `${state.etsyTitle.slice(0, 60)}…` : state.etsyTitle)
        : '—';
    }

    const validCount = state.etsyTags.filter(t => t.length > 0 && t.length <= 20).length;
    if (tagCountBadge) {
      tagCountBadge.textContent = `${validCount} / 13 Valid`;
      tagCountBadge.className = `ekr-char-pill ${validCount === 13 ? 'ok' : 'warn'}`;
    }
    if (dotsWrap) {
      dotsWrap.innerHTML = Array.from({ length: 13 }, (_, i) => {
        const tag = state.etsyTags[i];
        const cls = !tag ? '' : (tag.length <= 20 ? 'ok' : 'bad');
        return `<span class="ekr-slot-dot ${cls}" title="Slot ${i + 1}"></span>`;
      }).join('');
    }

    if (tagsGrid) {
      tagsGrid.innerHTML = state.etsyTags.map((tag, i) => {
        const over = tag.length > 20;
        if (state.etsyEditingIdx === i) {
          return `
            <div class="ekr-tag-card editing">
              <span class="ekr-tag-idx">${i + 1}</span>
              <input type="text" class="ekr-tag-edit-input" data-tag-input="${i}" value="${escapeHtml(tag)}" maxlength="28" aria-label="Edit Etsy tag ${i + 1}">
              <button type="button" class="ekr-tag-save-btn" data-tag-save="${i}" title="Save tag">✓</button>
            </div>
          `;
        }
        return `
          <div class="ekr-tag-card ${over ? 'over' : ''}">
            <button type="button" class="ekr-tag-main" data-copy-tag="${escapeHtml(tag)}" title="Click to copy tag">
              <span class="ekr-tag-idx">${i + 1}</span>
              <span class="ekr-tag-text">${escapeHtml(tag)}</span>
            </button>
            <div class="ekr-tag-right">
              <span class="ekr-tag-len ${over ? 'bad' : (tag.length >= 16 ? 'near' : 'ok')}">${tag.length}/20</span>
              <button type="button" class="ekr-tag-icon-btn" data-edit-tag="${i}" title="Edit tag" aria-label="Edit tag ${i + 1}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
              </button>
            </div>
          </div>
        `;
      }).join('');
    }

    if (csvStringBox) {
      csvStringBox.textContent = state.etsyTags.join(', ');
    }

    if (reserveWrap) {
      if (!state.etsyReserveTags.length) {
        reserveWrap.innerHTML = '<span class="ekr-history-empty">No extra reserve tags generated.</span>';
      } else {
        reserveWrap.innerHTML = state.etsyReserveTags.map((t, idx) => `
          <button type="button" class="ekr-reserve-chip" data-swap-idx="${idx}" title="Click to swap into slot #13 (or active edit slot)">
            <span>+ ${escapeHtml(t)}</span>
            <small>${t.length}</small>
          </button>
        `).join('');
      }
    }
  }

  function applyPreset(presetKey, target) {
    const p = PRESET_SAMPLES[presetKey];
    if (!p) return;
    if (target === 'ebay' || target === 'both') {
      if ($('ebayProductName')) $('ebayProductName').value = p.productName;
      if ($('ebayMaterial')) $('ebayMaterial').value = p.material;
      if ($('ebaySize')) $('ebaySize').value = p.size;
      if ($('ebayFeature')) $('ebayFeature').value = p.feature;
      if ($('ebayCategory')) $('ebayCategory').value = p.category;
      if ($('ebayExtraKeywords')) $('ebayExtraKeywords').value = p.extra;
      runEbayStudio();
    }
    if (target === 'etsy' || target === 'both') {
      if ($('etsyProductName')) $('etsyProductName').value = p.productName;
      if ($('etsyMaterial')) $('etsyMaterial').value = p.material;
      if ($('etsyRecipient')) $('etsyRecipient').value = p.recipient;
      if ($('etsyFeature')) $('etsyFeature').value = p.feature;
      if ($('etsyCategory')) $('etsyCategory').value = p.category;
      if ($('etsyExtraKeywords')) $('etsyExtraKeywords').value = p.extra;
      runEtsyStudio();
    }
  }

  /* ═══════════════════════════════════════════════════
     WEIGHT SLIDERS & EVENT WIRING
     ═══════════════════════════════════════════════════ */
  function syncWeightUI() {
    const map = [
      ['wDemand', 'wDemandVal', 'demand'],
      ['wComp', 'wCompVal', 'competition'],
      ['wPrice', 'wPriceVal', 'price'],
      ['wFresh', 'wFreshVal', 'freshness']
    ];
    map.forEach(([inputId, valId, key]) => {
      const inp = $(inputId);
      const val = $(valId);
      if (inp) inp.value = state.weights[key];
      if (val) val.textContent = `${state.weights[key]}%`;
    });
    const sum = state.weights.demand + state.weights.competition + state.weights.price + state.weights.freshness;
    const sumEl = $('ekrWeightSum');
    if (sumEl) {
      sumEl.textContent = sum === 100 ? 'Total: 100%' : `Total: ${sum}% (auto-normalized)`;
    }
  }

  function applyWeightsChange() {
    saveJson(STORAGE_WEIGHTS, state.weights);
    syncWeightUI();
    if (state.results.length) {
      state.results = scoreAndRank(state.results, state.weights);
      renderResearchSummary();
      renderResultsTable();
    }
  }

  function jumpToStudio(keyword, target) {
    const clean = toTitleCase(keyword);
    if (target === 'ebay') {
      if ($('ebayProductName')) $('ebayProductName').value = clean;
      runEbayStudio();
      switchTab('ebay');
    } else {
      if ($('etsyProductName')) $('etsyProductName').value = clean;
      runEtsyStudio();
      switchTab('etsy');
    }
    const workspace = document.querySelector('.ekr-shell');
    if (workspace) workspace.scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast(`Loaded "${clean}" into ${target === 'ebay' ? 'eBay' : 'Etsy'} Studio`);
  }

  function bindEvents() {
    // Mode switcher tabs
    document.querySelectorAll('.ekr-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Platform toggle
    document.querySelectorAll('.ekr-plat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.platform = btn.dataset.platform;
        document.querySelectorAll('.ekr-plat-btn').forEach(b => b.classList.toggle('active', b === btn));
      });
    });

    // Depth toggle
    document.querySelectorAll('.ekr-depth-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.depth = btn.dataset.depth;
        document.querySelectorAll('.ekr-depth-btn').forEach(b => b.classList.toggle('active', b === btn));
      });
    });

    // Search submit
    const searchForm = $('ekrSearchForm');
    if (searchForm) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        runKeywordResearch();
      });
    }

    // Quick seed chips
    document.querySelectorAll('[data-quick-seed]').forEach(btn => {
      btn.addEventListener('click', () => runKeywordResearch(btn.dataset.quickSeed));
    });

    // Table filter controls
    const filterInp = $('ekrFilterInput');
    if (filterInp) {
      filterInp.addEventListener('input', () => {
        state.filterText = filterInp.value;
        renderResultsTable();
      });
    }
    const lowCompBtn = $('btnFilterLowComp');
    if (lowCompBtn) {
      lowCompBtn.addEventListener('click', () => {
        state.lowCompOnly = !state.lowCompOnly;
        lowCompBtn.classList.toggle('active', state.lowCompOnly);
        renderResultsTable();
      });
    }
    const starBtn = $('btnFilterStarred');
    if (starBtn) {
      starBtn.addEventListener('click', () => {
        state.starredOnly = !state.starredOnly;
        starBtn.classList.toggle('active', state.starredOnly);
        renderResultsTable();
      });
    }

    // Scoring weights drawer toggle
    const weightsToggle = $('btnToggleWeights');
    const weightsPanel = $('ekrWeightsPanel');
    if (weightsToggle && weightsPanel) {
      weightsToggle.addEventListener('click', () => {
        const open = weightsPanel.classList.toggle('open');
        weightsToggle.classList.toggle('active', open);
      });
    }
    [['wDemand', 'demand'], ['wComp', 'competition'], ['wPrice', 'price'], ['wFresh', 'freshness']].forEach(([id, key]) => {
      const inp = $(id);
      if (inp) {
        inp.addEventListener('input', () => {
          state.weights[key] = parseInt(inp.value, 10) || 0;
          applyWeightsChange();
        });
      }
    });
    const resetWeightsBtn = $('btnResetWeights');
    if (resetWeightsBtn) {
      resetWeightsBtn.addEventListener('click', () => {
        state.weights = { ...DEFAULT_WEIGHTS };
        applyWeightsChange();
        showToast('Weights reset to 40 / 30 / 20 / 10');
      });
    }

    // Sortable headers
    document.querySelectorAll('th[data-sort]').forEach(th => {
      th.addEventListener('click', () => {
        const k = th.dataset.sort;
        if (state.sortKey === k) {
          state.sortDir = state.sortDir === 'desc' ? 'asc' : 'desc';
        } else {
          state.sortKey = k;
          state.sortDir = (k === 'keyword' || k === 'rank') ? 'asc' : 'desc';
        }
        renderSortHeaders();
        renderResultsTable();
      });
    });

    // CSV export
    const exportCsvBtn = $('btnExportCsv');
    if (exportCsvBtn) exportCsvBtn.addEventListener('click', () => exportResearchCsv(false));
    const exportStarredBtn = $('btnExportStarred');
    if (exportStarredBtn) exportStarredBtn.addEventListener('click', () => exportResearchCsv(true));

    // Clear history
    const clearHistBtn = $('btnClearHistory');
    if (clearHistBtn) {
      clearHistBtn.addEventListener('click', () => {
        state.history = [];
        saveJson(STORAGE_HISTORY, []);
        renderHistory();
      });
    }

    // Delegated clicks inside workspace (jumps, stars, history, copy)
    const root = document.querySelector('.ekr-shell');
    if (root) {
      root.addEventListener('click', (e) => {
        const jumpEbay = e.target.closest('[data-jump-ebay]');
        if (jumpEbay) { jumpToStudio(jumpEbay.dataset.jumpEbay, 'ebay'); return; }

        const jumpEtsy = e.target.closest('[data-jump-etsy]');
        if (jumpEtsy) { jumpToStudio(jumpEtsy.dataset.jumpEtsy, 'etsy'); return; }

        const starEl = e.target.closest('[data-star]');
        if (starEl) {
          const kw = starEl.dataset.star;
          if (state.stars.has(kw)) state.stars.delete(kw);
          else state.stars.add(kw);
          saveJson(STORAGE_STARS, Array.from(state.stars));
          renderShortlistCount();
          renderResultsTable();
          renderScatterPlot();
          return;
        }

        const hist = e.target.closest('[data-h-seed]');
        if (hist) {
          runKeywordResearch(hist.dataset.hSeed, hist.dataset.hPlat);
          return;
        }

        const copyTitleBtn = e.target.closest('[data-copy-title]');
        if (copyTitleBtn) {
          copyText(copyTitleBtn.dataset.copyTitle, 'eBay title copied!').then(ok => {
            if (!ok) return;
            const span = copyTitleBtn.querySelector('span');
            copyTitleBtn.classList.add('copied');
            if (span) span.textContent = 'Copied';
            setTimeout(() => {
              copyTitleBtn.classList.remove('copied');
              if (span) span.textContent = 'Copy';
            }, 1400);
          });
          return;
        }

        const specBtn = e.target.closest('[data-copy-spec]');
        if (specBtn) { copyText(specBtn.dataset.copySpec, 'Item specific copied!'); return; }

        const copyTagBtn = e.target.closest('[data-copy-tag]');
        if (copyTagBtn) { copyText(copyTagBtn.dataset.copyTag, `Tag "${copyTagBtn.dataset.copyTag}" copied!`); return; }

        const editTagBtn = e.target.closest('[data-edit-tag]');
        if (editTagBtn) {
          state.etsyEditingIdx = parseInt(editTagBtn.dataset.editTag, 10);
          renderEtsyStudio();
          const inp = document.querySelector(`[data-tag-input="${state.etsyEditingIdx}"]`);
          if (inp) { inp.focus(); inp.select(); }
          return;
        }

        const saveTagBtn = e.target.closest('[data-tag-save]');
        if (saveTagBtn) {
          commitTagEdit(parseInt(saveTagBtn.dataset.tagSave, 10));
          return;
        }

        const swapBtn = e.target.closest('[data-swap-idx]');
        if (swapBtn) {
          const rIdx = parseInt(swapBtn.dataset.swapIdx, 10);
          const incoming = state.etsyReserveTags[rIdx];
          if (!incoming) return;
          const slotIdx = state.etsyEditingIdx >= 0 ? state.etsyEditingIdx : state.etsyTags.length - 1;
          const outgoing = state.etsyTags[slotIdx];
          state.etsyTags[slotIdx] = incoming;
          state.etsyReserveTags.splice(rIdx, 1, outgoing);
          state.etsyEditingIdx = -1;
          renderEtsyStudio();
          showToast(`Swapped "${incoming}" into Slot #${slotIdx + 1}`);
        }
      });

      root.addEventListener('keydown', (e) => {
        const inp = e.target.closest('[data-tag-input]');
        if (inp) {
          if (e.key === 'Enter') {
            e.preventDefault();
            commitTagEdit(parseInt(inp.dataset.tagInput, 10));
          } else if (e.key === 'Escape') {
            state.etsyEditingIdx = -1;
            renderEtsyStudio();
          }
        }
      });
    }

    // eBay Studio form + actions
    const ebayForm = $('ebayStudioForm');
    if (ebayForm) {
      ebayForm.addEventListener('submit', (e) => {
        e.preventDefault();
        runEbayStudio();
        showToast('Generated 20 Cassini-ranked eBay titles');
      });
    }
    const ebayFilter = $('ebayFilterInput');
    if (ebayFilter) {
      ebayFilter.addEventListener('input', () => {
        state.ebayFilterText = ebayFilter.value;
        renderEbayStudio();
      });
    }
    document.querySelectorAll('[data-ebay-preset]').forEach(b => {
      b.addEventListener('click', () => applyPreset(b.dataset.ebayPreset, 'ebay'));
    });
    const btnCopyAllEbay = $('btnCopyAllEbay');
    if (btnCopyAllEbay) {
      btnCopyAllEbay.addEventListener('click', () => {
        if (!state.ebayVariations.length) return;
        const text = state.ebayVariations.map(v => `${v.index}. ${v.title} (${v.char_count} chars)`).join('\n');
        copyText(text, `Copied all ${state.ebayVariations.length} eBay titles`);
      });
    }
    const btnDlEbayTxt = $('btnDownloadEbayTxt');
    if (btnDlEbayTxt) {
      btnDlEbayTxt.addEventListener('click', () => {
        if (!state.ebayVariations.length) return;
        const lines = [
          `eBay 75-80 Character Titles — ${state.ebayItemSpecifics['Product Name'] || 'Listing'}`,
          '='.repeat(64),
          '',
          ...state.ebayVariations.map(v => `Option ${v.index} (${v.label}) [${v.char_count}/80 chars]\n${v.title}\n`)
        ];
        downloadFile(lines.join('\n'), `ebay_titles_${slugify(state.ebayItemSpecifics['Product Name'])}.txt`, 'text/plain;charset=utf-8;');
        showToast('Downloaded eBay titles (.txt)');
      });
    }
    const btnDlEbayCsv = $('btnDownloadEbayCsv');
    if (btnDlEbayCsv) {
      btnDlEbayCsv.addEventListener('click', () => {
        if (!state.ebayVariations.length) return;
        const rows = [['Option', 'Formula', 'Category Tag', 'Title', 'Char Count', 'Status'].map(csvCell).join(',')];
        state.ebayVariations.forEach(v => {
          rows.push([v.index, v.label, v.tag, v.title, v.char_count, v.status].map(csvCell).join(','));
        });
        downloadFile(rows.join('\n'), `ebay_titles_${slugify(state.ebayItemSpecifics['Product Name'])}.csv`, 'text/csv;charset=utf-8;');
        showToast('Downloaded eBay titles (.csv)');
      });
    }

    // Etsy Studio form + actions
    const etsyForm = $('etsyStudioForm');
    if (etsyForm) {
      etsyForm.addEventListener('submit', (e) => {
        e.preventDefault();
        runEtsyStudio();
        showToast('Generated Etsy 140-char title & 13 tags');
      });
    }
    document.querySelectorAll('[data-etsy-preset]').forEach(b => {
      b.addEventListener('click', () => applyPreset(b.dataset.etsyPreset, 'etsy'));
    });
    const btnCopyEtsyTitle = $('btnCopyEtsyTitle');
    if (btnCopyEtsyTitle) {
      btnCopyEtsyTitle.addEventListener('click', () => copyText(state.etsyTitle, 'Etsy 140-char title copied!'));
    }
    const btnCopyAllEtsyTags = $('btnCopyAllEtsyTags');
    if (btnCopyAllEtsyTags) {
      btnCopyAllEtsyTags.addEventListener('click', () => copyText(state.etsyTags.join(', '), 'Copied all 13 Etsy tags (comma-separated)'));
    }
    const btnDlEtsyTxt = $('btnDownloadEtsyTxt');
    if (btnDlEtsyTxt) {
      btnDlEtsyTxt.addEventListener('click', () => {
        if (!state.etsyTitle) return;
        const content = [
          'ETSY 140-CHAR LISTING TITLE',
          `Length: ${state.etsyTitle.length} / 140 chars`,
          state.etsyTitle,
          '',
          'ETSY 13 LISTING TAGS (MAX 20 CHARS EACH)',
          ...state.etsyTags.map((t, i) => `${i + 1}. ${t} (${t.length}/20)`),
          '',
          'COMMA-SEPARATED PASTE STRING',
          state.etsyTags.join(', ')
        ].join('\n');
        downloadFile(content, `etsy_listing_${slugify(($('etsyProductName') || {}).value)}.txt`, 'text/plain;charset=utf-8;');
        showToast('Downloaded Etsy title & 13 tags (.txt)');
      });
    }
  }

  function commitTagEdit(idx) {
    const inp = document.querySelector(`[data-tag-input="${idx}"]`);
    if (!inp) return;
    const cleaned = cleanTag(inp.value);
    if (!cleaned) {
      showToast('Tag cannot be empty', 'warn');
      return;
    }
    if (cleaned.length > 20) {
      showToast(`Tag is ${cleaned.length} chars — Etsy strictly caps at 20`, 'warn');
      return;
    }
    const formatted = toTitleCase(cleaned);
    const dupIdx = state.etsyTags.findIndex((t, i) => i !== idx && t.toLowerCase() === formatted.toLowerCase());
    if (dupIdx !== -1) {
      showToast(`Duplicate of Slot #${dupIdx + 1}`, 'warn');
      return;
    }
    state.etsyTags[idx] = formatted;
    state.etsyEditingIdx = -1;
    renderEtsyStudio();
    showToast(`Updated Slot #${idx + 1}`);
  }

  /* ═══════════════════════════════════════════════════
     BOOT
     ═══════════════════════════════════════════════════ */
  function init() {
    syncWeightUI();
    renderHistory();
    renderShortlistCount();
    renderSortHeaders();
    applyPreset('leather', 'both');
    bindEvents();

    // Seed initial preview with deterministic fast offline dataset? Better: leave live-ready OR auto-run query param ?q=
    const params = new URLSearchParams(window.location.search);
    const qSeed = params.get('q');
    const qTab = params.get('tab');
    if (qTab && ['research', 'ebay', 'etsy'].includes(qTab)) {
      switchTab(qTab);
    }
    if (qSeed) {
      runKeywordResearch(qSeed, params.get('platform') || 'both');
    } else {
      // Populate initial instant showcase using smart deterministic model (0 blocking network delay on first paint)
      const initialSeed = 'leather wallet';
      if ($('ekrSeedInput')) $('ekrSeedInput').value = initialSeed;
      const entries = generateSmartFallbacks(initialSeed).slice(0, 20).map((kw, i) => ({
        keyword: kw,
        live: false,
        rankSum: i,
        rankCount: 1,
        channels: new Set(['model'])
      }));
      state.results = scoreAndRank(entries.map(e => analyzeMarketEntry(e, 'both')), state.weights);
      state.lastSeed = initialSeed;
      state.lastSources = ['Sample Snapshot — Click Analyze for Live Feeds'];
      renderResearchSummary();
      renderResultsTable();
      updateTabCounters();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
