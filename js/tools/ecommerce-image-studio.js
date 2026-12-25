/**
 * AllToolsInOne — Marketplace Product Image Studio
 * Client-side Canvas + JSZip batch processor for Amazon, Flipkart, Meesho, Etsy & eBay
 */
(function () {
  'use strict';

  const PRESETS = {
    amazon_main: { w: 2000, h: 2000, bg: '#ffffff', pad: 10, maxKb: 0, fmt: 'image/jpeg', info: 'Amazon 2000×2000 — Pure #FFFFFF main image zoom spec' },
    flipkart_portrait: { w: 1200, h: 1600, bg: '#f8fafc', pad: 8, maxKb: 0, fmt: 'image/jpeg', info: 'Flipkart 1200×1600 (3:4 Portrait) — Apparel & Lifestyle standard' },
    meesho_square: { w: 1000, h: 1000, bg: '#ffffff', pad: 8, maxKb: 220, fmt: 'image/jpeg', info: 'Meesho 1000×1000 — Fast lightweight catalog under 220 KB' },
    etsy_primary: { w: 2700, h: 2025, bg: '#faf6f0', pad: 6, maxKb: 0, fmt: 'image/jpeg', info: 'Etsy 2700×2025 (4:3 Landscape) — Crisp sRGB listing framing' },
    ebay_zoom: { w: 1600, h: 1600, bg: '#ffffff', pad: 9, maxKb: 0, fmt: 'image/jpeg', info: 'eBay 1600×1600 (1:1) — High-resolution gallery zoom ready' },
    custom: { w: 1500, h: 1500, bg: '#ffffff', pad: 8, maxKb: 0, fmt: 'image/jpeg', info: 'Custom Marketplace Canvas — Adjustable pixels & format' }
  };

  const $ = (id) => document.getElementById(id);
  let items = []; // [{ name, img }]
  let activeIdx = 0;
  let activeBg = '#ffffff';
  let activePresetKey = 'amazon_main';
  let lastBlob = null;

  function createSampleProductImage() {
    // Draw a crisp studio wristwatch / sapphire pendant studio photo onto an offscreen canvas
    const c = document.createElement('canvas');
    c.width = 900;
    c.height = 1100;
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 900, 1100);
    grad.addColorStop(0, '#fcfcfc');
    grad.addColorStop(1, '#efefef');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 1100);

    // Subtle ground shadow
    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
    ctx.beginPath();
    ctx.ellipse(450, 880, 190, 32, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Watch strap top & bottom
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.roundRect(360, 140, 180, 260, 18);
    ctx.roundRect(360, 620, 180, 250, 18);
    ctx.fill();

    // Stitch detail on leather strap
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    ctx.strokeRect(374, 154, 152, 230);
    ctx.strokeRect(374, 636, 152, 220);
    ctx.setLineDash([]);

    // Gold/Rose Case Bezel
    const bezelGrad = ctx.createLinearGradient(250, 310, 650, 710);
    bezelGrad.addColorStop(0, '#fde68a');
    bezelGrad.addColorStop(0.5, '#d97706');
    bezelGrad.addColorStop(1, '#92400e');
    ctx.fillStyle = bezelGrad;
    ctx.beginPath();
    ctx.arc(450, 510, 210, 0, Math.PI * 2);
    ctx.fill();

    // Navy sunburst dial
    const dialGrad = ctx.createRadialGradient(420, 480, 20, 450, 510, 185);
    dialGrad.addColorStop(0, '#1d4ed8');
    dialGrad.addColorStop(1, '#0f172a');
    ctx.fillStyle = dialGrad;
    ctx.beginPath();
    ctx.arc(450, 510, 182, 0, Math.PI * 2);
    ctx.fill();

    // Hour markers
    ctx.save();
    ctx.translate(450, 510);
    for (let i = 0; i < 12; i++) {
      ctx.rotate(Math.PI / 6);
      ctx.fillStyle = i % 3 === 0 ? '#fde68a' : '#e2e8f0';
      ctx.fillRect(-4, -166, 8, i % 3 === 0 ? 24 : 14);
    }
    // Hands (10:10 iconic catalog pose)
    ctx.rotate(Math.PI * 1.65);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-5, -108, 10, 114);
    ctx.restore();

    ctx.save();
    ctx.translate(450, 510);
    ctx.rotate(Math.PI * 0.34);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-4, -142, 8, 148);
    ctx.restore();

    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(450, 510, 12, 0, Math.PI * 2);
    ctx.fill();

    // Label subtle crystal highlight
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.beginPath();
    ctx.arc(405, 450, 115, 0, Math.PI * 2);
    ctx.fill();

    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.src = c.toDataURL('image/png');
    });
  }

  function renderToCanvas(sourceImg, targetCanvas, opts) {
    const W = Math.max(100, Math.min(4500, parseInt(opts.width, 10) || 2000));
    const H = Math.max(100, Math.min(4500, parseInt(opts.height, 10) || 2000));
    targetCanvas.width = W;
    targetCanvas.height = H;
    const ctx = targetCanvas.getContext('2d', { willReadFrequently: true });

    // Background fill
    ctx.fillStyle = opts.bg || '#ffffff';
    ctx.fillRect(0, 0, W, H);

    // Filter pipeline
    const bri = 100 + (parseInt(opts.brightness, 10) || 0);
    const con = 100 + (parseInt(opts.contrast, 10) || 0);
    ctx.save();
    ctx.filter = `brightness(${bri}%) contrast(${con}%)`;

    const padPxX = (W * (opts.paddingPct / 100));
    const padPxY = (H * (opts.paddingPct / 100));
    const availW = Math.max(20, W - padPxX * 2);
    const availH = Math.max(20, H - padPxY * 2);

    const iw = sourceImg.naturalWidth || sourceImg.width || 800;
    const ih = sourceImg.naturalHeight || sourceImg.height || 800;

    if (opts.fitMode === 'cover') {
      const scale = Math.max(W / iw, H / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (W - dw) / 2;
      const dy = (H - dh) / 2;
      ctx.drawImage(sourceImg, dx, dy, dw, dh);
    } else {
      const scale = Math.min(availW / iw, availH / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (W - dw) / 2;
      const dy = (H - dh) / 2;
      ctx.drawImage(sourceImg, dx, dy, dw, dh);
    }
    ctx.restore();

    // Soft Shadow / White Backdrop Boost on light backgrounds
    const boost = parseInt(opts.whiteBoost, 10) || 0;
    if (boost > 0 && opts.bg.toLowerCase() === '#ffffff') {
      const threshold = 255 - boost * 1.4;
      const imgData = ctx.getImageData(0, 0, W, H);
      const d = imgData.data;
      for (let i = 0; i < d.length; i += 4) {
        const minC = Math.min(d[i], d[i + 1], d[i + 2]);
        const maxC = Math.max(d[i], d[i + 1], d[i + 2]);
        // Only whiten neutral off-white shadow pixels without touching colored objects
        if (minC >= threshold && (maxC - minC) < 16) {
          d[i] = 255;
          d[i + 1] = 255;
          d[i + 2] = 255;
        }
      }
      ctx.putImageData(imgData, 0, 0);
    }

    // Optional clean bottom-right Shop Stamp
    const wm = (opts.watermark || '').trim();
    if (wm) {
      ctx.save();
      const fontSize = Math.max(18, Math.round(W * 0.022));
      ctx.font = `700 ${fontSize}px Inter, system-ui, sans-serif`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      ctx.fillStyle = opts.bg.toLowerCase() === '#111827' ? 'rgba(255,255,255,0.65)' : 'rgba(15,23,42,0.52)';
      ctx.fillText(wm, W - Math.round(W * 0.03), H - Math.round(H * 0.028));
      ctx.restore();
    }
  }

  function canvasToBlobWithTarget(canvas, mime, initialQ, maxKb) {
    return new Promise((resolve) => {
      if (mime === 'image/png' || !maxKb || maxKb <= 0) {
        canvas.toBlob((blob) => resolve(blob), mime, initialQ);
        return;
      }
      let q = initialQ;
      const maxBytes = maxKb * 1024;
      function attempt() {
        canvas.toBlob((blob) => {
          if (!blob || blob.size <= maxBytes || q <= 0.42) {
            resolve(blob);
          } else {
            q = Math.max(0.4, q - 0.07);
            attempt();
          }
        }, mime, q);
      }
      attempt();
    });
  }

  function getOpts() {
    return {
      width: parseInt($('eisWidth').value, 10) || 2000,
      height: parseInt($('eisHeight').value, 10) || 2000,
      fitMode: $('eisFitMode').value || 'contain',
      format: $('eisFormat').value || 'image/jpeg',
      bg: activeBg || '#ffffff',
      paddingPct: parseFloat($('eisPadding').value) || 0,
      whiteBoost: parseInt($('eisWhiteBoost').value, 10) || 0,
      brightness: parseInt($('eisBrightness').value, 10) || 0,
      contrast: parseInt($('eisContrast').value, 10) || 0,
      quality: (parseFloat($('eisQuality').value) || 92) / 100,
      maxKb: parseInt($('eisMaxKb').value, 10) || 0,
      watermark: $('eisWatermark').value || ''
    };
  }

  function updateLabels() {
    $('lblPadding').textContent = $('eisPadding').value + '%';
    $('lblWhiteBoost').textContent = $('eisWhiteBoost').value + '%';
    const bVal = parseInt($('eisBrightness').value, 10);
    $('lblBrightness').textContent = (bVal >= 0 ? '+' : '') + bVal;
    const cVal = parseInt($('eisContrast').value, 10);
    $('lblContrast').textContent = (cVal >= 0 ? '+' : '') + cVal;
    $('lblQuality').textContent = $('eisQuality').value + '%';
    $('eisCountBadge').textContent = String(items.length || 1);
  }

  function renderQueueStrip() {
    const strip = $('eisQueueStrip');
    if (items.length <= 1) {
      strip.innerHTML = '';
      return;
    }
    strip.innerHTML = items.map((item, idx) => `
      <button type="button" class="eis-queue-pill ${idx === activeIdx ? 'active' : ''}" data-qidx="${idx}">
        📷 ${item.name.slice(0, 22)}${item.name.length > 22 ? '…' : ''}
      </button>
    `).join('');
    strip.querySelectorAll('.eis-queue-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        activeIdx = parseInt(btn.dataset.qidx, 10) || 0;
        renderQueueStrip();
        refreshPreview();
      });
    });
  }

  async function refreshPreview() {
    updateLabels();
    if (!items.length) return;
    const item = items[activeIdx] || items[0];
    const opts = getOpts();
    const canvas = $('eisCanvas');
    renderToCanvas(item.img, canvas, opts);
    $('eisOutDims').textContent = `${canvas.width} × ${canvas.height} px`;

    const blob = await canvasToBlobWithTarget(canvas, opts.format, opts.quality, opts.maxKb);
    lastBlob = blob;
    if (blob) {
      const kb = (blob.size / 1024).toFixed(1);
      $('eisOutSize').textContent = kb + ' KB';
    }
  }

  function applyPreset(key) {
    const p = PRESETS[key];
    if (!p) return;
    activePresetKey = key;
    $('eisWidth').value = p.w;
    $('eisHeight').value = p.h;
    $('eisPadding').value = p.pad;
    $('eisMaxKb').value = p.maxKb;
    $('eisFormat').value = p.fmt;
    $('eisPresetInfo').textContent = p.info;
    setBgColor(p.bg);
    document.querySelectorAll('.eis-preset-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.preset === key);
    });
    refreshPreview();
  }

  function setBgColor(hex) {
    activeBg = hex;
    $('eisCustomColor').value = hex;
    document.querySelectorAll('.eis-swatch').forEach(s => {
      s.classList.toggle('active', (s.dataset.color || '').toLowerCase() === hex.toLowerCase());
    });
  }

  function loadFiles(fileList) {
    const files = Array.from(fileList || []).filter(f => f.type.startsWith('image/'));
    if (!files.length) return;
    Promise.all(files.map(file => new Promise((resolve) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => resolve({ name: file.name.replace(/\.[^.]+$/, ''), img });
      img.onerror = () => resolve(null);
      img.src = url;
    }))).then((loaded) => {
      const valid = loaded.filter(Boolean);
      if (!valid.length) return;
      items = valid;
      activeIdx = 0;
      renderQueueStrip();
      refreshPreview();
      if (window.showToast) window.showToast(`Loaded ${valid.length} product image(s).`, 'success');
    });
  }

  function extForMime(mime) {
    if (mime === 'image/png') return 'png';
    if (mime === 'image/webp') return 'webp';
    return 'jpg';
  }

  function triggerBlobDownload(blob, filename) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function downloadSingle() {
    if (!items.length) return;
    const item = items[activeIdx] || items[0];
    const opts = getOpts();
    const canvas = $('eisCanvas');
    renderToCanvas(item.img, canvas, opts);
    const blob = await canvasToBlobWithTarget(canvas, opts.format, opts.quality, opts.maxKb);
    if (!blob) return;
    const ext = extForMime(opts.format);
    triggerBlobDownload(blob, `${item.name}-${activePresetKey}-${canvas.width}x${canvas.height}.${ext}`);
  }

  async function downloadBatchZip() {
    if (!items.length) return;
    if (typeof window.JSZip === 'undefined') {
      if (window.showToast) window.showToast('Batch ZIP helper still loading — downloading current photo instead.', 'warning');
      await downloadSingle();
      return;
    }
    const zip = new window.JSZip();
    const opts = getOpts();
    const ext = extForMime(opts.format);
    const offscreen = document.createElement('canvas');

    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      renderToCanvas(it.img, offscreen, opts);
      const blob = await canvasToBlobWithTarget(offscreen, opts.format, opts.quality, opts.maxKb);
      if (blob) {
        zip.file(`${String(i + 1).padStart(2, '0')}-${it.name}-${activePresetKey}-${opts.width}x${opts.height}.${ext}`, blob);
      }
    }

    const zipBlob = await zip.generateAsync({ type: 'blob' });
    triggerBlobDownload(zipBlob, `marketplace-catalog-${activePresetKey}-${items.length}pcs.zip`);
    if (window.showToast) window.showToast(`Packaged ${items.length} catalog image(s) into ZIP!`, 'success');
  }

  async function init() {
    if (!$('eisCanvas')) return;

    const sampleImg = await createSampleProductImage();
    items = [{ name: 'sample-luxury-watch', img: sampleImg }];
    activeIdx = 0;
    renderQueueStrip();
    await refreshPreview();

    document.querySelectorAll('.eis-preset-btn').forEach(btn => {
      btn.addEventListener('click', () => applyPreset(btn.dataset.preset));
    });

    document.querySelectorAll('.eis-swatch').forEach(sw => {
      sw.addEventListener('click', () => {
        setBgColor(sw.dataset.color);
        refreshPreview();
      });
    });

    $('eisCustomColor').addEventListener('input', (e) => {
      setBgColor(e.target.value);
      refreshPreview();
    });

    ['eisWidth', 'eisHeight', 'eisFitMode', 'eisFormat', 'eisPadding', 'eisWhiteBoost', 'eisBrightness', 'eisContrast', 'eisQuality', 'eisMaxKb', 'eisWatermark'].forEach(id => {
      const el = $(id);
      if (!el) return;
      el.addEventListener('input', refreshPreview);
      el.addEventListener('change', refreshPreview);
    });

    $('btnPickImages').addEventListener('click', () => $('eisFileInput').click());
    $('eisFileInput').addEventListener('change', (e) => loadFiles(e.target.files));

    $('btnLoadSampleImg').addEventListener('click', async () => {
      const s = await createSampleProductImage();
      items = [{ name: 'sample-luxury-watch', img: s }];
      activeIdx = 0;
      renderQueueStrip();
      await refreshPreview();
    });

    const dz = $('eisDropzone');
    dz.addEventListener('dragover', (e) => { e.preventDefault(); dz.classList.add('dragover'); });
    dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
    dz.addEventListener('drop', (e) => {
      e.preventDefault();
      dz.classList.remove('dragover');
      if (e.dataTransfer?.files?.length) loadFiles(e.dataTransfer.files);
    });

    $('btnDownloadOne').addEventListener('click', downloadSingle);
    $('btnDownloadZip').addEventListener('click', downloadBatchZip);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
