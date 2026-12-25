/**
 * AllToolsInOne — Marketplace Listing SEO, 13-Tag & Variant SKU Matrix Builder
 * Supports Etsy, Amazon, Flipkart, Meesho, and eBay (100% client-side)
 */
(function () {
  'use strict';

  const CHANNELS = {
    etsy: {
      name: 'Etsy',
      maxTitle: 140,
      mobileCut: 65,
      sample: {
        title: 'Pear Cut Blue Sapphire Engagement Ring 14k White Gold Minimalist Teardrop Promise Ring for Her',
        bullets: [
          'Handcrafted lab-grown pear sapphire set in solid 14k white gold band',
          'Ethically sourced side moissanite accents for everyday brilliance',
          'Includes Velvet Gift Box & Ring Sizing Guide (US Sizes 4-10)',
          'Complimentary gift note & tracked insulated jewelry box dispatch'
        ],
        tags: 'sapphire ring, pear cut ring, teardrop engagement, white gold ring, bridal promise ring, September birthstone, dainty gold ring, anniversary gift, minimalist jewelry, bespoke wedding, halo solitaire, blue gemstone, gift for fiancée',
        brand: 'SOLARIS',
        style: 'PEAR88',
        colors: 'WhiteGold, YellowGold, RoseGold',
        sizes: '5, 6, 7, 8',
        price: 345
      }
    },
    amazon: {
      name: 'Amazon',
      maxTitle: 200,
      mobileCut: 78,
      sample: {
        title: 'Ergonomic Cervical Memory Foam Neck Pillow for Sleeping Contour Orthopedic Support with Washable Bamboo Cover White Standard',
        bullets: [
          'ORTHOPEDIC CONTOUR SUPPORT: Dual-height curve aligns cervical spine for side and back sleepers',
          'HIGH-DENSITY SLOW REBOUND FOAM: Zero-sag core retains loft across multi-year daily use',
          'BREATHABLE BAMBOO COVER: Zippered outer pillowcase removes quickly for cold machine wash',
          'STANDARD FIT DIMENSION: 60x38x12cm size slips easily inside standard queen pillow protectors'
        ],
        tags: 'cervical pillow, neck pain relief, side sleeper cushion, orthopedic headrest, shoulder posture support, travel bed foam, stiff neck remedy, breathable knit cover, firm ergonomic cushion, sleep apnea friendly, spinal alignment pillow, adult bed cushion, cooling fabric layer',
        brand: 'VELORA',
        style: 'ORTHO21',
        colors: 'PureWhite, CoolGrey',
        sizes: 'Standard, King',
        price: 1499
      }
    },
    flipkart: {
      name: 'Flipkart',
      maxTitle: 150,
      mobileCut: 66,
      sample: {
        title: 'AuraPulse ANC Wireless Earbuds 48H Playtime Quad Mic ENC Low Latency Bluetooth 5.3 True Wireless Headset Matte Black',
        bullets: [
          '48 Hours Total Backup with Type-C Fast Charge (10 mins = 120 mins audio)',
          '32dB Active Noise Cancellation plus Quad Mic Environmental Call Clarity',
          '45ms Low Latency Gaming Sync & IPX5 Sweat Splash Resistance',
          '1 Year Domestic Replacement Support across India Service Network'
        ],
        tags: 'tws earbuds bluetooth 5.3, anc wireless earphones, gaming headset low latency, gym running earbuds, calling earbuds with mic, long battery neckband alternative, matte black earpods, android iphone tws',
        brand: 'AURAPULSE',
        style: 'TWS53',
        colors: 'MatteBlack, PearlWhite, NavyBlue',
        sizes: 'Standard',
        price: 1199
      }
    },
    meesho: {
      name: 'Meesho',
      maxTitle: 150,
      mobileCut: 62,
      sample: {
        title: 'Women Pure Cotton Floral Printed Anarkali Kurti Pant with Chiffon Dupatta Three Piece Festive Ethnic Set',
        bullets: [
          '100% Breathable Cambric Cotton Kurta & Comfort Elasticated Straight Pant',
          'Soft Printed 2.1m Dupatta Ideal for Office, Daily Wear & Festive Puja',
          'Fine Interlock Stitching with Colourfast Dye That Resists Shrinking',
          'True Indian Bust Sizing from M (38) up to XXL (44)'
        ],
        tags: 'cotton kurti pant dupatta set, women ethnic wear festive, printed anarkali kurta, office wear kurtis, daily use suit set, summer ethnic dress, floral suit ladies, stitched salwar kameez',
        brand: 'KAVYA',
        style: 'KURTI3PC',
        colors: 'Teal, Mustard, Maroon',
        sizes: 'M, L, XL, XXL',
        price: 499
      }
    },
    ebay: {
      name: 'eBay',
      maxTitle: 80,
      mobileCut: 65,
      sample: {
        title: 'Canon FD 50mm f/1.4 SSC Manual Focus Prime Lens Clean Optics Japan Tested',
        bullets: [
          'Genuine Japan-made SSC Multi-Coated optical glass elements tested clear',
          'Snappy oil-free aperture blades across f/1.4 through f/16 detents',
          'Smooth damped manual focus helicoid with original front and rear lens caps',
          'Fits vintage Canon FD SLRs or mirrorless Sony/Fuji cameras via adapter'
        ],
        tags: 'canon fd 50mm 1.4, vintage prime lens, manual focus camera lens, japan mirrorless cine lens, tested film camera optics, bokeh portrait lens',
        brand: 'OPTIC',
        style: 'CANON50',
        colors: 'BlackChrome',
        sizes: 'Single',
        price: 129
      }
    }
  };

  const PROHIBITED_TERMS = [
    { re: /\bfree shipping\b|\bfree delivery\b/i, msg: 'Avoid promotional shipping claims like "free shipping" inside titles/tags.' },
    { re: /#1|\bbest seller\b|\bbest quality\b|\btop rated\b|\b100% genuine\b|\bno\.?\s*1\b/i, msg: 'Avoid unverified superlatives ("#1", "best seller", "best quality") that fail catalog QC.' },
    { re: /\bcheap\b|\bcheapest\b|\breplica\b|\bfirst copy\b|\bduplicate\b/i, msg: 'Remove risk terms ("cheap", "replica", "first copy") to prevent marketplace policy flags.' },
    { re: /\bcure\b|\bguaranteed relief\b|\bmiracle\b/i, msg: 'Avoid unapproved medical outcome claims ("cure", "miracle", "guaranteed relief").' },
    { re: /\bwhatsapp\b|\bcall\s*us\b|\binstagram\.com\b|\bhttp/i, msg: 'Do not place external URLs or off-platform contact details inside listings.' },
    { re: /[!@$^*]{2,}/, msg: 'Remove repeated punctuation or promotional symbols (!!, **, $$) from titles.' }
  ];

  const STOP_WORDS = new Set(['for', 'and', 'with', 'the', 'of', 'in', 'to', 'by', 'on', 'a', 'an', 'or', 'set']);

  let activeChannel = 'etsy';
  let currentSkus = [];

  const $ = (id) => document.getElementById(id);

  function loadChannelSample(chKey) {
    const ch = CHANNELS[chKey] || CHANNELS.etsy;
    const s = ch.sample;
    $('mlsTitleInput').value = s.title;
    $('mlsBulletsInput').value = s.bullets.join('\n');
    $('mlsRawTagsInput').value = s.tags;
    $('skuBrand').value = s.brand;
    $('skuStyle').value = s.style;
    $('skuColors').value = s.colors;
    $('skuSizes').value = s.sizes;
    $('skuPrice').value = s.price;
    renderAll();
  }

  function utf8ByteLength(str) {
    return new TextEncoder().encode(str || '').length;
  }

  function renderTagsAndBackend(title, bullets, rawTags) {
    const tokens = (rawTags || '')
      .split(/[\n,]+/)
      .map(t => t.trim())
      .filter(Boolean);

    const uniqueTags = [];
    const seenTags = new Set();
    tokens.forEach(t => {
      const low = t.toLowerCase();
      if (!seenTags.has(low)) {
        seenTags.add(low);
        uniqueTags.push(t);
      }
    });

    const overCapCount = uniqueTags.slice(0, 13).filter(t => t.length > 20).length;
    $('mlsTagSummary').textContent = `${uniqueTags.length} / 13 tags${overCapCount ? ` (${overCapCount} > 20ch)` : ''}`;
    $('mlsTagSummary').style.color = (uniqueTags.length > 13 || overCapCount > 0) ? '#dc2626' : '#16a34a';

    const chipsEl = $('mlsTagChips');
    if (!uniqueTags.length) {
      chipsEl.innerHTML = '<span style="font-size:12px;color:var(--gray-500);">Add comma-separated tags above to validate Etsy 20-character caps.</span>';
    } else {
      chipsEl.innerHTML = uniqueTags.slice(0, 16).map((t, idx) => {
        const isOverLen = t.length > 20;
        const isOverSlot = idx >= 13;
        return `<span class="mls-chip ${(isOverLen || isOverSlot) ? 'over' : ''}">
          <span>${escapeHtml(t)}</span>
          <small style="opacity:0.8;">(${t.length}/20${isOverSlot ? ' · #14+' : ''})</small>
        </span>`;
      }).join('');
    }

    // Amazon 249-Byte Backend Search Term Deduplicator
    const titleWords = new Set(
      (title || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean)
    );
    const poolWords = (uniqueTags.join(' ') + ' ' + (bullets || ''))
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length >= 2 && !STOP_WORDS.has(w) && !titleWords.has(w));

    const kept = [];
    const seenW = new Set();
    let byteStr = '';
    for (const w of poolWords) {
      if (seenW.has(w)) continue;
      const candidate = byteStr ? `${byteStr} ${w}` : w;
      if (utf8ByteLength(candidate) <= 249) {
        seenW.add(w);
        kept.push(w);
        byteStr = candidate;
      }
    }

    $('mlsBackendOut').textContent = byteStr || 'Add tags/keywords above to synthesize clean backend search bytes.';
    const bytes = utf8ByteLength(byteStr);
    $('mlsBytesCount').textContent = `${bytes} / 249 bytes`;
    $('mlsBytesCount').style.color = bytes > 249 ? '#dc2626' : '#16a34a';

    return { uniqueTags, overCapCount, byteStr };
  }

  function renderLinter(title, bullets, tagData) {
    const ch = CHANNELS[activeChannel] || CHANNELS.etsy;
    const issues = [];
    let score = 100;

    if (!title.trim()) {
      issues.push({ cls: 'fail', text: 'Title is empty — enter descriptive Product + Material + Benefit terms.' });
      score -= 40;
    } else if (title.length > ch.maxTitle) {
      issues.push({ cls: 'fail', text: `Title (${title.length} chars) exceeds ${ch.name}'s ${ch.maxTitle}-character maximum.` });
      score -= 22;
    } else {
      issues.push({ cls: 'pass', text: `Title length (${title.length}/${ch.maxTitle}) fits ${ch.name} guidelines.` });
    }

    // Check if ALL CAPS spam exists
    if (title.length > 8 && title === title.toUpperCase()) {
      issues.push({ cls: 'warn', text: 'Title uses ALL CAPS — switch to Title Case for cleaner marketplace approval & trust.' });
      score -= 12;
    }

    // Keyword repetition check
    const words = title.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(w => w.length > 3);
    const freq = {};
    words.forEach(w => { freq[w] = (freq[w] || 0) + 1; });
    const stuffed = Object.entries(freq).filter(([, c]) => c >= 3).map(([w]) => w);
    if (stuffed.length) {
      issues.push({ cls: 'warn', text: `Keyword repetition in title (${stuffed.join(', ')}) — swap duplicate words for buyer synonyms.` });
      score -= 10;
    } else if (words.length >= 4) {
      issues.push({ cls: 'pass', text: 'Zero keyword stuffing detected in product title.' });
    }

    // Prohibited phrases check across title + bullets + tags
    const fullText = `${title}\n${bullets}\n${tagData.uniqueTags.join(' ')}`;
    PROHIBITED_TERMS.forEach(rule => {
      if (rule.re.test(fullText)) {
        issues.push({ cls: 'fail', text: rule.msg });
        score -= 15;
      }
    });

    if (activeChannel === 'etsy') {
      if (tagData.uniqueTags.length < 13) {
        issues.push({ cls: 'warn', text: `You used ${tagData.uniqueTags.length}/13 Etsy tag slots — fill all 13 slots for full buyer discovery.` });
        score -= 8;
      } else {
        issues.push({ cls: 'pass', text: 'All 13 Etsy tag slots filled!' });
      }
      if (tagData.overCapCount > 0) {
        issues.push({ cls: 'fail', text: `${tagData.overCapCount} Etsy tag(s) exceed 20 characters and would be rejected.` });
        score -= 15;
      }
    }

    score = Math.max(10, Math.min(100, score));
    const badge = $('mlsScoreBadge');
    badge.textContent = `Score: ${score}/100`;
    badge.style.color = score >= 85 ? '#16a34a' : (score >= 65 ? '#d97706' : '#dc2626');

    $('mlsLintList').innerHTML = issues.map(it => `
      <div class="mls-lint-item ${it.cls}">
        ${it.cls === 'pass' ? '✅' : (it.cls === 'warn' ? '⚠️' : '❌')} ${escapeHtml(it.text)}
      </div>
    `).join('');
  }

  function sanitizeToken(raw, maxLen) {
    return (raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, maxLen) || 'VAR';
  }

  function renderSkuMatrix() {
    const brand = sanitizeToken($('skuBrand').value, 8);
    const style = sanitizeToken($('skuStyle').value, 10);
    const colors = ($('skuColors').value || '').split(',').map(s => s.trim()).filter(Boolean);
    const sizes = ($('skuSizes').value || '').split(',').map(s => s.trim()).filter(Boolean);
    const price = parseFloat($('skuPrice').value) || 0;
    const stock = parseInt($('skuStock').value, 10) || 0;

    const colorList = colors.length ? colors : ['Default'];
    const sizeList = sizes.length ? sizes : ['Free'];

    currentSkus = [];
    colorList.forEach(c => {
      sizeList.forEach(sz => {
        const sku = `${brand}-${style}-${sanitizeToken(c, 4)}-${sanitizeToken(sz, 4)}`;
        currentSkus.push({ sku, color: c, size: sz, price, stock });
      });
    });

    $('mlsSkuCountBadge').textContent = `${currentSkus.length} SKUs`;
    $('mlsSkuTableBody').innerHTML = currentSkus.map(r => `
      <tr>
        <td><code>${escapeHtml(r.sku)}</code></td>
        <td>${escapeHtml(r.color)}</td>
        <td>${escapeHtml(r.size)}</td>
        <td>${r.price}</td>
        <td>${r.stock}</td>
      </tr>
    `).join('');
  }

  function renderAll() {
    const ch = CHANNELS[activeChannel] || CHANNELS.etsy;
    const title = $('mlsTitleInput').value || '';
    const bullets = $('mlsBulletsInput').value || '';
    const rawTags = $('mlsRawTagsInput').value || '';

    const ratio = Math.min(100, (title.length / ch.maxTitle) * 100);
    $('mlsTitleCount').textContent = `${title.length} / ${ch.maxTitle} chars`;
    $('mlsTitleCount').style.color = title.length > ch.maxTitle ? '#dc2626' : '#16a34a';
    const meter = $('mlsTitleMeter');
    meter.style.width = ratio.toFixed(1) + '%';
    meter.style.background = title.length > ch.maxTitle ? '#ef4444' : (ratio > 82 ? '#f59e0b' : '#10b981');

    if (!title.trim()) {
      $('mlsMobileSnippet').textContent = 'Start typing your listing title above…';
    } else if (title.length <= ch.mobileCut) {
      $('mlsMobileSnippet').textContent = title;
    } else {
      $('mlsMobileSnippet').innerHTML = `${escapeHtml(title.slice(0, ch.mobileCut))}<span style="opacity:0.42;">${escapeHtml(title.slice(ch.mobileCut))}</span> <small style="color:#d97706;">(truncated on phone around ch ${ch.mobileCut})</small>`;
    }

    const bulletLines = bullets.split('\n').map(l => l.trim()).filter(Boolean);
    $('mlsBulletCount').textContent = `${bulletLines.length} lines`;

    const tagData = renderTagsAndBackend(title, bullets, rawTags);
    renderLinter(title, bullets, tagData);
    renderSkuMatrix();
  }

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    if (window.showToast) window.showToast(`${label} copied!`, 'success');
  }

  function init() {
    if (!$('mlsChannelTabs')) return;

    document.querySelectorAll('.mls-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeChannel = btn.dataset.channel;
        document.querySelectorAll('.mls-tab').forEach(t => t.classList.toggle('active', t === btn));
        loadChannelSample(activeChannel);
      });
    });

    $('btnLoadSampleSeo').addEventListener('click', () => loadChannelSample(activeChannel));

    ['mlsTitleInput', 'mlsBulletsInput', 'mlsRawTagsInput', 'skuBrand', 'skuStyle', 'skuColors', 'skuSizes', 'skuPrice', 'skuStock'].forEach(id => {
      const el = $(id);
      if (el) el.addEventListener('input', renderAll);
    });

    $('btnCopyBackend').addEventListener('click', () => {
      copyText($('mlsBackendOut').textContent, 'Amazon backend bytes');
    });

    $('btnCopyFullListing').addEventListener('click', () => {
      const out = [
        `[${CHANNELS[activeChannel].name} Listing Draft]`,
        `Title: ${$('mlsTitleInput').value}`,
        '',
        'Highlights / Bullets:',
        $('mlsBulletsInput').value,
        '',
        `Tags: ${$('mlsRawTagsInput').value}`,
        `Backend Deduplicated: ${$('mlsBackendOut').textContent}`
      ].join('\n');
      copyText(out, 'Full listing package');
    });

    $('btnCopySkus').addEventListener('click', () => {
      const txt = currentSkus.map(s => `${s.sku}\t${s.color}\t${s.size}\t${s.price}\t${s.stock}`).join('\n');
      copyText(txt, `${currentSkus.length} SKUs`);
    });

    $('btnDownloadSkuCsv').addEventListener('click', () => {
      const rows = ['SKU,Color,Size,Price,Stock', ...currentSkus.map(s => `"${s.sku}","${s.color}","${s.size}",${s.price},${s.stock}`)];
      const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `variant-skus-${activeChannel}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    });

    loadChannelSample('etsy');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
