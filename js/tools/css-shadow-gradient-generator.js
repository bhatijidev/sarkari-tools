/* ═══════════════════════════════════════════════════
   AllToolsInOne — CSS Box Shadow & Gradient Generator
   Smooth Multi-Layer Shadow + Linear/Radial/Conic Studio
   ═══════════════════════════════════════════════════ */

(function () {
  'use strict';

  let mode = 'shadow';
  const cssModeTabs = document.getElementById('cssModeTabs');
  const paneShadow = document.getElementById('paneShadow');
  const paneGradient = document.getElementById('paneGradient');
  const shadowStage = document.getElementById('shadowStage');
  const shadowPreviewBox = document.getElementById('shadowPreviewBox');
  const gradientStage = document.getElementById('gradientStage');
  const cssOutputBlock = document.getElementById('cssOutputBlock');
  const btnCopyCssMain = document.getElementById('btnCopyCssMain');
  const btnDownloadGradPng = document.getElementById('btnDownloadGradPng');

  // Shadow controls
  const shLayers = document.getElementById('shLayers');
  const shX = document.getElementById('shX');
  const shY = document.getElementById('shY');
  const shBlur = document.getElementById('shBlur');
  const shAlpha = document.getElementById('shAlpha');
  const shColor = document.getElementById('shColor');
  const shInset = document.getElementById('shInset');
  const shDarkStage = document.getElementById('shDarkStage');

  // Gradient state
  const gradType = document.getElementById('gradType');
  const gradAngle = document.getElementById('gradAngle');
  const gradStopsContainer = document.getElementById('gradStopsContainer');
  const btnAddGradStop = document.getElementById('btnAddGradStop');

  let stops = [
    { color: '#6366f1', pos: 0 },
    { color: '#ec4899', pos: 52 },
    { color: '#f59e0b', pos: 100 }
  ];

  const SHADOW_PRESETS = {
    apple: { layers: 5, x: 0, y: 24, blur: 48, alpha: 16, color: '#0f172a', inset: false, dark: false },
    deep: { layers: 6, x: 0, y: 42, blur: 84, alpha: 24, color: '#020617', inset: false, dark: false },
    brutal: { layers: 1, x: 8, y: 8, blur: 0, alpha: 85, color: '#0f172a', inset: false, dark: false },
    glow: { layers: 4, x: 0, y: 10, blur: 42, alpha: 55, color: '#7c3aed', inset: false, dark: true }
  };

  const GRAD_PRESETS = {
    sunset: [{ color: '#ff512f', pos: 0 }, { color: '#dd2476', pos: 100 }],
    hyper: [{ color: '#6366f1', pos: 0 }, { color: '#ec4899', pos: 50 }, { color: '#f59e0b', pos: 100 }],
    emerald: [{ color: '#10b981', pos: 0 }, { color: '#06b6d4', pos: 55 }, { color: '#3b82f6', pos: 100 }],
    obsidian: [{ color: '#0f172a', pos: 0 }, { color: '#1e1b4b', pos: 50 }, { color: '#312e81', pos: 100 }]
  };

  cssModeTabs.querySelectorAll('.css-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      cssModeTabs.querySelectorAll('.css-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      mode = btn.dataset.tab;
      paneShadow.style.display = mode === 'shadow' ? 'block' : 'none';
      paneGradient.style.display = mode === 'gradient' ? 'block' : 'none';
      shadowStage.style.display = mode === 'shadow' ? 'flex' : 'none';
      gradientStage.style.display = mode === 'gradient' ? 'block' : 'none';
      btnDownloadGradPng.style.display = mode === 'gradient' ? 'block' : 'none';
      render();
    });
  });

  document.getElementById('shadowPresetBar').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-sp]');
    if (!btn) return;
    const p = SHADOW_PRESETS[btn.dataset.sp];
    if (!p) return;
    shLayers.value = p.layers; shX.value = p.x; shY.value = p.y;
    shBlur.value = p.blur; shAlpha.value = p.alpha; shColor.value = p.color;
    shInset.checked = p.inset; shDarkStage.checked = p.dark;
    render();
  });

  document.getElementById('gradPresetBar').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-gp]');
    if (!btn) return;
    const p = GRAD_PRESETS[btn.dataset.gp];
    if (!p) return;
    stops = p.map(s => ({ ...s }));
    renderStopInputs();
    render();
  });

  function hexToRgb(hex) {
    const c = hex.replace('#', '');
    const n = parseInt(c, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function renderStopInputs() {
    gradStopsContainer.innerHTML = stops.map((s, idx) => `
      <div class="stop-row" data-idx="${idx}">
        <input type="color" class="stop-col" value="${s.color}" style="width:38px; height:32px; border:none; background:transparent; cursor:pointer;">
        <input type="range" class="stop-pos" min="0" max="100" value="${s.pos}" style="width:100%; accent-color: var(--saffron);">
        <span style="font-family:monospace; font-size:12px; font-weight:600;">${s.pos}%</span>
        <button type="button" class="btn btn-outline btn-sm stop-del" style="padding:3px 7px; color:#dc2626;" ${stops.length <= 2 ? 'disabled' : ''}>✕</button>
      </div>
    `).join('');
    btnAddGradStop.disabled = stops.length >= 6;
  }

  gradStopsContainer.addEventListener('input', (e) => {
    const row = e.target.closest('.stop-row');
    if (!row) return;
    const idx = parseInt(row.dataset.idx, 10);
    if (e.target.classList.contains('stop-col')) stops[idx].color = e.target.value;
    if (e.target.classList.contains('stop-pos')) {
      stops[idx].pos = parseInt(e.target.value, 10);
      row.querySelector('span').textContent = stops[idx].pos + '%';
    }
    render();
  });

  gradStopsContainer.addEventListener('click', (e) => {
    const del = e.target.closest('.stop-del');
    if (!del || stops.length <= 2) return;
    const row = del.closest('.stop-row');
    stops.splice(parseInt(row.dataset.idx, 10), 1);
    renderStopInputs();
    render();
  });

  btnAddGradStop.addEventListener('click', () => {
    if (stops.length >= 6) return;
    stops.push({ color: '#38bdf8', pos: 80 });
    renderStopInputs();
    render();
  });

  function buildSmoothShadowCss() {
    const layers = parseInt(shLayers.value, 10) || 5;
    const maxX = parseInt(shX.value, 10) || 0;
    const maxY = parseInt(shY.value, 10) || 0;
    const maxBlur = parseInt(shBlur.value, 10) || 0;
    const maxAlpha = (parseInt(shAlpha.value, 10) || 16) / 100;
    const [r, g, b] = hexToRgb(shColor.value);
    const prefix = shInset.checked ? 'inset ' : '';

    const parts = [];
    for (let i = 1; i <= layers; i++) {
      const t = i / layers;
      const ratio = layers === 1 ? 1 : Math.pow(t, 1.85);
      const x = Math.round(maxX * ratio);
      const y = Math.round(maxY * ratio);
      const bl = Math.round(maxBlur * ratio);
      const al = (maxAlpha * (layers === 1 ? 1 : (0.35 + 0.65 * t) / (layers * 0.6))).toFixed(3);
      parts.push(`${prefix}${x}px ${y}px ${bl}px rgba(${r}, ${g}, ${b}, ${Math.min(0.95, parseFloat(al)).toFixed(3)})`);
    }
    return parts.join(',\n    ');
  }

  function getGradientAngle() {
    const parsed = parseInt(gradAngle.value, 10);
    return Number.isNaN(parsed) ? 135 : parsed;
  }

  function buildGradientCss() {
    const sorted = stops.slice().sort((a, b) => a.pos - b.pos);
    const stopsStr = sorted.map(s => `${s.color} ${s.pos}%`).join(', ');
    const deg = getGradientAngle();
    if (gradType.value === 'radial') return `radial-gradient(circle, ${stopsStr})`;
    if (gradType.value === 'conic') return `conic-gradient(from ${deg}deg, ${stopsStr})`;
    return `linear-gradient(${deg}deg, ${stopsStr})`;
  }

  function render() {
    document.getElementById('vShLayers').textContent = shLayers.value;
    document.getElementById('vShX').textContent = shX.value + 'px';
    document.getElementById('vShY').textContent = shY.value + 'px';
    document.getElementById('vShBlur').textContent = shBlur.value + 'px';
    document.getElementById('vShAlpha').textContent = (parseInt(shAlpha.value, 10) / 100).toFixed(2);
    document.getElementById('vGradAngle').textContent = gradAngle.value + '°';
    gradAngle.disabled = gradType.value === 'radial';

    if (mode === 'shadow') {
      const shVal = buildSmoothShadowCss();
      shadowStage.style.background = shDarkStage.checked ? '#0f172a' : '#f1f5f9';
      shadowPreviewBox.style.background = shDarkStage.checked ? '#1e293b' : '#ffffff';
      shadowPreviewBox.style.color = shDarkStage.checked ? '#f8fafc' : '#0f172a';
      shadowPreviewBox.style.boxShadow = shVal.replace(/\n\s+/g, ' ');
      cssOutputBlock.textContent = `.card-elevated {\n  box-shadow:\n    ${shVal};\n}`;
    } else {
      const sorted = stops.slice().sort((a, b) => a.pos - b.pos);
      const gVal = buildGradientCss();
      gradientStage.style.background = gVal;
      cssOutputBlock.textContent = `.gradient-surface {\n  background: ${sorted[0].color};\n  background: ${gVal};\n}`;
    }
  }

  [shLayers, shX, shY, shBlur, shAlpha, shColor, shInset, shDarkStage, gradType, gradAngle].forEach(el => {
    el.addEventListener('input', render);
    el.addEventListener('change', render);
  });

  function copyCssFallback(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    ta.remove();
    return ok;
  }

  function showCopyFeedback(ok) {
    if (ok) {
      const orig = btnCopyCssMain.textContent;
      btnCopyCssMain.textContent = '✅ Copied!';
      setTimeout(() => { btnCopyCssMain.textContent = orig; }, 1600);
      if (window.showToast) window.showToast('CSS code copied to clipboard!', 'success');
    } else if (window.showToast) {
      window.showToast('Unable to copy automatically. Select and copy manually.', 'error');
    }
  }

  btnCopyCssMain.addEventListener('click', () => {
    const text = cssOutputBlock.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showCopyFeedback(true),
        () => showCopyFeedback(copyCssFallback(text))
      );
    } else {
      showCopyFeedback(copyCssFallback(text));
    }
  });

  btnDownloadGradPng.addEventListener('click', () => {
    const c = document.createElement('canvas');
    c.width = 1920; c.height = 1080;
    const g = c.getContext('2d');
    const sorted = stops.slice().sort((a, b) => a.pos - b.pos);
    const deg = getGradientAngle();
    let fillGrad;
    if (gradType.value === 'radial') {
      fillGrad = g.createRadialGradient(960, 540, 0, 960, 540, Math.hypot(960, 540));
    } else if (gradType.value === 'conic') {
      if (typeof g.createConicGradient !== 'function') {
        if (window.showToast) window.showToast('Your browser does not support conic gradient PNG export.', 'error');
        return;
      }
      fillGrad = g.createConicGradient((deg - 90) * Math.PI / 180, 960, 540);
    } else {
      const rad = (deg - 90) * Math.PI / 180;
      const halfLen = Math.abs(960 * Math.cos(rad)) + Math.abs(540 * Math.sin(rad));
      const dx = Math.cos(rad) * halfLen;
      const dy = Math.sin(rad) * halfLen;
      fillGrad = g.createLinearGradient(960 - dx, 540 - dy, 960 + dx, 540 + dy);
    }
    sorted.forEach(s => fillGrad.addColorStop(Math.max(0, Math.min(1, s.pos / 100)), s.color));
    g.fillStyle = fillGrad;
    g.fillRect(0, 0, 1920, 1080);

    c.toBlob((blob) => {
      if (!blob) return;
      if (window.downloadFile) {
        window.downloadFile(blob, 'gradient_1080p.png');
      } else {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'gradient_1080p.png';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      }
      if (window.showToast) window.showToast('1920x1080 Gradient PNG downloaded!', 'success');
    }, 'image/png');
  });

  renderStopInputs();
  render();
})();
