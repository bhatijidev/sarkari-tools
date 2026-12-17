/* ═══════════════════════════════════════════════════
   AllToolsInOne — CSS Glassmorphism Generator
   ═══════════════════════════════════════════════════ */

(function () {
  'use strict';

  const glassStage = document.getElementById('glassStage');
  const glassDemoCard = document.getElementById('glassDemoCard');
  const glassCssOut = document.getElementById('glassCssOut');

  const glassBgScene = document.getElementById('glassBgScene');
  const glassCardStyle = document.getElementById('glassCardStyle');
  const glassBlur = document.getElementById('glassBlur');
  const glassAlpha = document.getElementById('glassAlpha');
  const glassSat = document.getElementById('glassSat');
  const glassRadius = document.getElementById('glassRadius');
  const glassBorderAlpha = document.getElementById('glassBorderAlpha');
  const glassColor = document.getElementById('glassColor');
  const glassShadowCheck = document.getElementById('glassShadowCheck');

  const valBlur = document.getElementById('valGlassBlur');
  const valAlpha = document.getElementById('valGlassAlpha');
  const valSat = document.getElementById('valGlassSat');
  const valRad = document.getElementById('valGlassRad');
  const valBorder = document.getElementById('valGlassBorder');

  const btnCopyCss = document.getElementById('btnCopyGlassCss');
  const btnCopyTw = document.getElementById('btnCopyGlassTw');

  const PRESETS = {
    apple_light: { blur: 18, alpha: 22, sat: 180, radius: 20, border: 35, color: '#ffffff', shadow: true },
    obsidian: { blur: 20, alpha: 52, sat: 150, radius: 18, border: 18, color: '#0f172a', shadow: true },
    neon_hud: { blur: 12, alpha: 16, sat: 210, radius: 12, border: 45, color: '#38bdf8', shadow: true },
    subtle_frost: { blur: 8, alpha: 12, sat: 120, radius: 24, border: 22, color: '#ffffff', shadow: false }
  };

  const SCENES = {
    aurora: 'linear-gradient(135deg, #4f46e5, #ec4899, #f59e0b)',
    cyber: 'radial-gradient(circle at top right, #06b6d4, #0f172a 55%, #3b0764)',
    ocean: 'linear-gradient(135deg, #0284c7, #2563eb, #1e1b4b)',
    pastel: 'linear-gradient(135deg, #ff9a9e, #fecfef, #a18cd1)'
  };

  document.getElementById('glassPresetsBar').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-preset]');
    if (!btn) return;
    const p = PRESETS[btn.dataset.preset];
    if (!p) return;
    glassBlur.value = p.blur;
    glassAlpha.value = p.alpha;
    glassSat.value = p.sat;
    glassRadius.value = p.radius;
    glassBorderAlpha.value = p.border;
    glassColor.value = p.color;
    glassShadowCheck.checked = p.shadow;
    update();
  });

  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    const n = parseInt(clean, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  let latestTailwind = '';

  function renderCardContent() {
    const mode = glassCardStyle.value;
    const isDarkTint = glassColor.value === '#0f172a';
    const textCol = (glassBgScene.value === 'pastel' && !isDarkTint) ? '#0f172a' : '#ffffff';
    glassDemoCard.style.color = textCol;

    if (mode === 'credit') {
      glassDemoCard.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px;">
          <span style="font-weight:700; letter-spacing:1px; font-size:13px;">ALLTOOLS CARD</span>
          <span style="font-size:20px;">💳</span>
        </div>
        <div style="font-family:'JetBrains Mono', monospace; font-size:18px; letter-spacing:2px; margin-bottom:18px;">4921 •••• •••• 8402</div>
        <div style="display:flex; justify-content:space-between; font-size:12px; opacity:0.88;">
          <div><div style="font-size:10px; opacity:0.7;">HOLDER</div><strong>ALEX MORGAN</strong></div>
          <div><div style="font-size:10px; opacity:0.7;">EXPIRES</div><strong>12/29</strong></div>
        </div>
      `;
    } else if (mode === 'stats') {
      glassDemoCard.innerHTML = `
        <div style="font-size:12px; text-transform:uppercase; letter-spacing:0.6px; opacity:0.8;">Monthly Revenue</div>
        <div style="font-size:32px; font-weight:800; margin:6px 0;">$48,920</div>
        <div style="font-size:12.5px; opacity:0.9;">▲ +24.8% vs previous 30 days</div>
      `;
    } else {
      glassDemoCard.innerHTML = `
        <div style="display:flex; align-items:center; gap:14px; margin-bottom:14px;">
          <div style="width:48px; height:48px; border-radius:12px; background:rgba(255,255,255,0.28); display:flex; align-items:center; justify-content:center; font-size:22px;">🎵</div>
          <div>
            <div style="font-weight:700; font-size:15px;">Midnight Lo-Fi</div>
            <div style="font-size:12px; opacity:0.8;">Glass Audio Studio</div>
          </div>
        </div>
        <div style="height:5px; border-radius:99px; background:rgba(255,255,255,0.25); overflow:hidden;">
          <div style="width:65%; height:100%; background:#ffffff;"></div>
        </div>
      `;
    }
  }

  function update() {
    const blur = parseInt(glassBlur.value, 10);
    const alpha = (parseInt(glassAlpha.value, 10) / 100).toFixed(2);
    const sat = parseInt(glassSat.value, 10);
    const rad = parseInt(glassRadius.value, 10);
    const borderA = (parseInt(glassBorderAlpha.value, 10) / 100).toFixed(2);
    const [r, g, b] = hexToRgb(glassColor.value);
    const hasShadow = glassShadowCheck.checked;

    valBlur.textContent = blur + 'px';
    valAlpha.textContent = alpha;
    valSat.textContent = sat + '%';
    valRad.textContent = rad + 'px';
    valBorder.textContent = borderA;

    glassStage.style.background = SCENES[glassBgScene.value] || SCENES.aurora;
    renderCardContent();

    const bgRgba = `rgba(${r}, ${g}, ${b}, ${alpha})`;
    const borderRgba = `1px solid rgba(255, 255, 255, ${borderA})`;
    const filterRule = `blur(${blur}px) saturate(${sat}%)`;
    const shadowRule = hasShadow ? '0 8px 32px rgba(15, 23, 42, 0.25)' : 'none';

    glassDemoCard.style.background = bgRgba;
    glassDemoCard.style.backdropFilter = filterRule;
    glassDemoCard.style.webkitBackdropFilter = filterRule;
    glassDemoCard.style.borderRadius = rad + 'px';
    glassDemoCard.style.border = borderRgba;
    glassDemoCard.style.boxShadow = shadowRule;

    const cssLines = [
      '.glass-card {',
      `  background: ${bgRgba};`,
      `  backdrop-filter: ${filterRule};`,
      `  -webkit-backdrop-filter: ${filterRule};`,
      `  border-radius: ${rad}px;`,
      `  border: ${borderRgba};`,
      ...(hasShadow ? [`  box-shadow: ${shadowRule};`] : []),
      '}'
    ];
    glassCssOut.textContent = cssLines.join('\n');

    latestTailwind = `backdrop-blur-[${blur}px] backdrop-saturate-[${sat}%] bg-[rgba(${r},${g},${b},${alpha})] rounded-[${rad}px] border border-white/[${borderA}]${hasShadow ? ' shadow-xl' : ''}`;
  }

  [glassBgScene, glassCardStyle, glassBlur, glassAlpha, glassSat, glassRadius, glassBorderAlpha, glassColor, glassShadowCheck].forEach(el => {
    el.addEventListener('input', update);
    el.addEventListener('change', update);
  });

  btnCopyCss.addEventListener('click', () => {
    navigator.clipboard?.writeText(glassCssOut.textContent).then(() => {
      if (window.showToast) window.showToast('Glassmorphism CSS copied!', 'success');
    });
  });

  btnCopyTw.addEventListener('click', () => {
    navigator.clipboard?.writeText(latestTailwind).then(() => {
      if (window.showToast) window.showToast('Tailwind classes copied!', 'success');
    });
  });

  update();
})();
