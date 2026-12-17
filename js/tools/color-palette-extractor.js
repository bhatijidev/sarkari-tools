/* ═══════════════════════════════════════════════════
   AllToolsInOne — Image Color Picker & Palette Extractor
   K-Means Quantization + Zoom Loupe + WCAG Contrast
   ═══════════════════════════════════════════════════ */

(function () {
  'use strict';

  const dropZone = document.getElementById('palDropZone');
  const fileInput = document.getElementById('palFileInput');
  const btnSelectPalImg = document.getElementById('btnSelectPalImg');
  const btnDemoPalImg = document.getElementById('btnDemoPalImg');
  const btnReplacePalImg = document.getElementById('btnReplacePalImg');
  const workspace = document.getElementById('palWorkspace');

  const pickerCanvas = document.getElementById('pickerCanvas');
  const pCtx = pickerCanvas.getContext('2d', { willReadFrequently: true });
  const loupeCanvas = document.getElementById('loupeZoomCanvas');
  const lCtx = loupeCanvas.getContext('2d');

  const activeColorChip = document.getElementById('activeColorChip');
  const activeHexText = document.getElementById('activeHexText');
  const activeRgbText = document.getElementById('activeRgbText');
  const btnCopyActiveHex = document.getElementById('btnCopyActiveHex');
  const avgColorHex = document.getElementById('avgColorHex');

  const palCountSelect = document.getElementById('palCountSelect');
  const paletteSwatchesGrid = document.getElementById('paletteSwatchesGrid');
  const shadeStripContainer = document.getElementById('shadeStripContainer');
  const wcagContrastBox = document.getElementById('wcagContrastBox');

  const btnCopyCssVars = document.getElementById('btnCopyCssVars');
  const btnCopyTailwind = document.getElementById('btnCopyTailwind');
  const btnDownloadPalPng = document.getElementById('btnDownloadPalPng');

  let currentImg = null;
  let paletteColors = [];
  let activeRgb = [79, 70, 229];

  dropZone.addEventListener('click', (e) => {
    if (e.target.closest('#btnDemoPalImg')) return;
    fileInput.click();
  });
  btnSelectPalImg.addEventListener('click', (e) => { e.stopPropagation(); fileInput.click(); });
  btnReplacePalImg.addEventListener('click', () => fileInput.click());
  dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('dragover'); });
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    if (e.dataTransfer.files && e.dataTransfer.files[0]) loadFile(e.dataTransfer.files[0]);
  });
  fileInput.addEventListener('change', () => {
    if (fileInput.files && fileInput.files[0]) loadFile(fileInput.files[0]);
  });
  document.addEventListener('paste', (e) => {
    const items = e.clipboardData && e.clipboardData.items;
    if (!items) return;
    for (const it of items) {
      if (it.type.startsWith('image/')) { loadFile(it.getAsFile()); break; }
    }
  });

  function loadFile(file) {
    if (!file || !file.type.startsWith('image/')) return;
    const r = new FileReader();
    r.onload = (ev) => {
      const im = new Image();
      im.onload = () => initImage(im);
      im.src = ev.target.result;
    };
    r.readAsDataURL(file);
  }

  btnDemoPalImg.addEventListener('click', (e) => {
    e.stopPropagation();
    const c = document.createElement('canvas');
    c.width = 720; c.height = 500;
    const g = c.getContext('2d');
    const sky = g.createLinearGradient(0, 0, 0, 320);
    sky.addColorStop(0, '#1e1b4b');
    sky.addColorStop(0.5, '#7c3aed');
    sky.addColorStop(1, '#fb7185');
    g.fillStyle = sky;
    g.fillRect(0, 0, 720, 500);
    // Warm sun
    g.fillStyle = '#fbbf24';
    g.beginPath(); g.arc(540, 140, 58, 0, Math.PI * 2); g.fill();
    // Teal sea & emerald hills
    g.fillStyle = '#0f766e';
    g.beginPath(); g.moveTo(0, 320); g.quadraticCurveTo(220, 230, 440, 310); g.quadraticCurveTo(600, 355, 720, 275); g.lineTo(720, 500); g.lineTo(0, 500); g.closePath(); g.fill();
    g.fillStyle = '#f97316';
    g.fillRect(70, 370, 180, 75);
    g.fillStyle = '#38bdf8';
    g.fillRect(290, 385, 220, 60);

    const im = new Image();
    im.onload = () => initImage(im);
    im.src = c.toDataURL('image/png');
  });

  function initImage(im) {
    currentImg = im;
    dropZone.style.display = 'none';
    workspace.style.display = 'block';

    const maxW = 760;
    const sc = im.naturalWidth > maxW ? maxW / im.naturalWidth : 1;
    pickerCanvas.width = Math.max(1, Math.round(im.naturalWidth * sc));
    pickerCanvas.height = Math.max(1, Math.round(im.naturalHeight * sc));
    pCtx.drawImage(im, 0, 0, pickerCanvas.width, pickerCanvas.height);

    extractPalette();
  }

  function rgbToHex(r, g, b) {
    return '#' + [r, g, b].map(x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('').toUpperCase();
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
  }

  function relLuminance(r, g, b) {
    const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  }

  function contrastRatio(rgb1, rgb2) {
    const l1 = relLuminance(rgb1[0], rgb1[1], rgb1[2]);
    const l2 = relLuminance(rgb2[0], rgb2[1], rgb2[2]);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function extractPalette() {
    if (!currentImg) return;
    const k = parseInt(palCountSelect.value, 10) || 6;

    // Sample up to ~2500 pixels on a tiny 64x64 buffer for sub-10ms K-Means convergence
    const sCanvas = document.createElement('canvas');
    sCanvas.width = 64; sCanvas.height = 64;
    const sCtx = sCanvas.getContext('2d');
    sCtx.drawImage(currentImg, 0, 0, 64, 64);
    const data = sCtx.getImageData(0, 0, 64, 64).data;

    const samples = [];
    let sumR = 0, sumG = 0, sumB = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 128) continue;
      const p = [data[i], data[i + 1], data[i + 2]];
      samples.push(p);
      sumR += p[0]; sumG += p[1]; sumB += p[2];
    }
    if (samples.length === 0) return;

    const avg = [Math.round(sumR / samples.length), Math.round(sumG / samples.length), Math.round(sumB / samples.length)];
    avgColorHex.textContent = rgbToHex(avg[0], avg[1], avg[2]);
    avgColorHex.style.color = avgColorHex.textContent;

    // Furthest-point seed initialization (K-Means++) so distinct vibrant accents always surface
    const centroids = [samples[Math.floor(samples.length / 2)].slice()];
    while (centroids.length < k) {
      let bestDist = -1, bestPt = samples[0];
      for (let i = 0; i < samples.length; i += 2) {
        const pt = samples[i];
        let minD = Infinity;
        for (const c of centroids) {
          const d = (pt[0] - c[0]) ** 2 + (pt[1] - c[1]) ** 2 + (pt[2] - c[2]) ** 2;
          if (d < minD) minD = d;
        }
        if (minD > bestDist) { bestDist = minD; bestPt = pt; }
      }
      centroids.push(bestPt.slice());
    }

    const counts = new Array(k).fill(0);
    for (let iter = 0; iter < 8; iter++) {
      const sums = Array.from({ length: k }, () => [0, 0, 0]);
      counts.fill(0);
      for (const pt of samples) {
        let best = 0, bestD = Infinity;
        for (let ci = 0; ci < k; ci++) {
          const c = centroids[ci];
          const d = (pt[0] - c[0]) ** 2 + (pt[1] - c[1]) ** 2 + (pt[2] - c[2]) ** 2;
          if (d < bestD) { bestD = d; best = ci; }
        }
        sums[best][0] += pt[0]; sums[best][1] += pt[1]; sums[best][2] += pt[2];
        counts[best]++;
      }
      for (let ci = 0; ci < k; ci++) {
        if (counts[ci] > 0) {
          centroids[ci] = [Math.round(sums[ci][0] / counts[ci]), Math.round(sums[ci][1] / counts[ci]), Math.round(sums[ci][2] / counts[ci])];
        }
      }
    }

    paletteColors = centroids
      .map((rgb, i) => ({ rgb, hex: rgbToHex(rgb[0], rgb[1], rgb[2]), pct: Math.round((counts[i] / samples.length) * 100) }))
      .sort((a, b) => b.pct - a.pct);

    renderSwatches();
    if (paletteColors[0]) selectActiveColor(paletteColors[0].rgb);
  }

  function renderSwatches() {
    paletteSwatchesGrid.innerHTML = paletteColors.map((c, idx) => `
      <div class="swatch-tile" data-idx="${idx}" title="Click to inspect & copy ${c.hex}">
        <div class="swatch-color-bar" style="background:${c.hex};"></div>
        <div class="swatch-meta">
          <span>${c.hex}</span>
          <span style="color:var(--gray-500); font-weight:500;">${c.pct}%</span>
        </div>
      </div>
    `).join('');
  }

  paletteSwatchesGrid.addEventListener('click', (e) => {
    const tile = e.target.closest('.swatch-tile');
    if (!tile) return;
    const item = paletteColors[parseInt(tile.dataset.idx, 10)];
    if (!item) return;
    selectActiveColor(item.rgb);
    copyText(item.hex, `Copied ${item.hex}!`);
  });

  function selectActiveColor(rgb) {
    activeRgb = rgb;
    const hex = rgbToHex(rgb[0], rgb[1], rgb[2]);
    const hsl = rgbToHsl(rgb[0], rgb[1], rgb[2]);
    activeColorChip.style.background = hex;
    activeHexText.textContent = hex;
    activeRgbText.textContent = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]}) • hsl(${hsl[0]}°, ${hsl[1]}%, ${hsl[2]}%)`;

    // Build 10-step tint/shade scale
    const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
    shadeStripContainer.innerHTML = steps.map((st, idx) => {
      let r, g, b;
      if (idx < 4) {
        const t = (4 - idx) * 0.21;
        r = rgb[0] + (255 - rgb[0]) * t;
        g = rgb[1] + (255 - rgb[1]) * t;
        b = rgb[2] + (255 - rgb[2]) * t;
      } else {
        const t = (idx - 4) * 0.16;
        r = rgb[0] * (1 - t);
        g = rgb[1] * (1 - t);
        b = rgb[2] * (1 - t);
      }
      const sHex = rgbToHex(r, g, b);
      const fg = relLuminance(r, g, b) > 0.35 ? '#0f172a' : '#ffffff';
      return `<div class="shade-cell" data-hex="${sHex}" style="background:${sHex}; color:${fg};" title="${st}: ${sHex}">${st}</div>`;
    }).join('');

    // WCAG contrast against white and near-black
    const crWhite = contrastRatio(rgb, [255, 255, 255]);
    const crDark = contrastRatio(rgb, [15, 23, 42]);
    wcagContrastBox.innerHTML = `
      <div style="font-weight:700; color:var(--navy); margin-bottom:6px;">WCAG Accessibility Contrast Check (${hex})</div>
      <div style="display:flex; gap:16px; flex-wrap:wrap;">
        <div>vs White Text: <strong>${crWhite.toFixed(2)}:1</strong> <span style="padding:2px 6px; border-radius:4px; font-weight:700; background:${crWhite >= 4.5 ? '#dcfce7' : '#fee2e2'}; color:${crWhite >= 4.5 ? '#166534' : '#991b1b'};">${crWhite >= 7 ? 'AAA Pass' : (crWhite >= 4.5 ? 'AA Pass' : 'Low Contrast')}</span></div>
        <div>vs Dark Slate: <strong>${crDark.toFixed(2)}:1</strong> <span style="padding:2px 6px; border-radius:4px; font-weight:700; background:${crDark >= 4.5 ? '#dcfce7' : '#fee2e2'}; color:${crDark >= 4.5 ? '#166534' : '#991b1b'};">${crDark >= 7 ? 'AAA Pass' : (crDark >= 4.5 ? 'AA Pass' : 'Low Contrast')}</span></div>
      </div>
    `;
  }

  shadeStripContainer.addEventListener('click', (e) => {
    const cell = e.target.closest('.shade-cell');
    if (cell && cell.dataset.hex) copyText(cell.dataset.hex, `Copied shade ${cell.dataset.hex}!`);
  });

  // Eyedropper & Zoom Loupe
  function inspectAtPointer(ev, pin) {
    const rect = pickerCanvas.getBoundingClientRect();
    const px = Math.max(0, Math.min(pickerCanvas.width - 1, Math.floor(((ev.clientX - rect.left) / rect.width) * pickerCanvas.width)));
    const py = Math.max(0, Math.min(pickerCanvas.height - 1, Math.floor(((ev.clientY - rect.top) / rect.height) * pickerCanvas.height)));
    const d = pCtx.getImageData(px, py, 1, 1).data;
    const rgb = [d[0], d[1], d[2]];
    selectActiveColor(rgb);

    // Draw 7x7 zoomed loupe
    lCtx.imageSmoothingEnabled = false;
    lCtx.clearRect(0, 0, 44, 44);
    lCtx.drawImage(pickerCanvas, Math.max(0, px - 3), Math.max(0, py - 3), 7, 7, 0, 0, 44, 44);
    lCtx.strokeStyle = '#ff9933';
    lCtx.lineWidth = 1.5;
    lCtx.strokeRect(19, 19, 6, 6);

    if (pin) copyText(rgbToHex(rgb[0], rgb[1], rgb[2]), `Picked pixel ${rgbToHex(rgb[0], rgb[1], rgb[2])}!`);
  }

  pickerCanvas.addEventListener('mousemove', (e) => inspectAtPointer(e, false));
  pickerCanvas.addEventListener('click', (e) => inspectAtPointer(e, true));

  palCountSelect.addEventListener('change', extractPalette);

  function copyText(txt, toastMsg) {
    navigator.clipboard?.writeText(txt).then(() => {
      if (window.showToast) window.showToast(toastMsg || 'Copied!', 'success');
    }).catch(() => {});
  }

  btnCopyActiveHex.addEventListener('click', () => copyText(activeHexText.textContent, `Copied ${activeHexText.textContent}!`));

  btnCopyCssVars.addEventListener('click', () => {
    const css = `:root {\n${paletteColors.map((c, i) => `  --palette-${i + 1}: ${c.hex};`).join('\n')}\n}`;
    copyText(css, 'CSS variables copied!');
  });

  btnCopyTailwind.addEventListener('click', () => {
    const json = JSON.stringify(paletteColors.map(c => c.hex), null, 2);
    copyText(json, 'JSON color array copied!');
  });

  btnDownloadPalPng.addEventListener('click', () => {
    if (!paletteColors.length) return;
    const c = document.createElement('canvas');
    c.width = 960; c.height = 380;
    const g = c.getContext('2d');
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, 960, 380);
    g.fillStyle = '#0f172a';
    g.font = 'bold 26px Inter, sans-serif';
    g.fillText('Extracted Color Palette', 36, 48);

    const bw = Math.floor((960 - 72 - (paletteColors.length - 1) * 14) / paletteColors.length);
    paletteColors.forEach((col, i) => {
      const bx = 36 + i * (bw + 14);
      g.fillStyle = col.hex;
      g.fillRect(bx, 80, bw, 220);
      g.fillStyle = '#0f172a';
      g.font = 'bold 16px monospace';
      g.fillText(col.hex, bx, 330);
    });
    g.fillStyle = '#64748b';
    g.font = '14px Inter, sans-serif';
    g.fillText('Generated with AllToolsInOne.com', 36, 362);

    c.toBlob((blob) => {
      if (!blob) return;
      if (window.downloadFile) window.downloadFile(blob, 'color_palette.png');
      if (window.showToast) window.showToast('Palette swatch card PNG downloaded!', 'success');
    }, 'image/png');
  });
})();
