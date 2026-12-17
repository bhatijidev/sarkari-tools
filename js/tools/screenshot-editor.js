/* ═══════════════════════════════════════════════════
   AllToolsInOne — Screenshot Beautifier & Mockup Studio
   Pure Canvas Compositor + Blur Redact / Arrow / Box
   ═══════════════════════════════════════════════════ */

(function () {
  'use strict';

  const dropZone = document.getElementById('shotDropZone');
  const fileInput = document.getElementById('shotFileInput');
  const btnSelectShot = document.getElementById('btnSelectShot');
  const btnDemoShot = document.getElementById('btnDemoShot');
  const btnChangeShot = document.getElementById('btnChangeShot');
  const workspace = document.getElementById('shotWorkspace');

  const canvas = document.getElementById('shotCanvas');
  const ctx = canvas.getContext('2d');

  const frameStyle = document.getElementById('shotFrameStyle');
  const aspectRatio = document.getElementById('shotAspectRatio');
  const browserUrlWrap = document.getElementById('browserUrlWrap');
  const browserUrlInput = document.getElementById('shotBrowserUrl');
  const bgList = document.getElementById('shotBgList');

  const padSlider = document.getElementById('shotPadding');
  const radSlider = document.getElementById('shotRadius');
  const shdSlider = document.getElementById('shotShadow');
  const insSlider = document.getElementById('shotInset');
  const valShotPad = document.getElementById('valShotPad');
  const valShotRad = document.getElementById('valShotRad');
  const valShotShadow = document.getElementById('valShotShadow');
  const valShotInset = document.getElementById('valShotInset');

  const annotBar = document.getElementById('shotAnnotBar');
  const btnUndoAnnot = document.getElementById('btnUndoAnnot');
  const btnClearAnnot = document.getElementById('btnClearAnnot');
  const btnDownloadShotPng = document.getElementById('btnDownloadShotPng');
  const btnCopyShotPng = document.getElementById('btnCopyShotPng');

  const GRADIENTS = [
    { id: 'aurora', stops: ['#6366f1', '#ec4899', '#f59e0b'] },
    { id: 'ocean', stops: ['#0ea5e9', '#3b82f6', '#4f46e5'] },
    { id: 'mint', stops: ['#10b981', '#06b6d4', '#3b82f6'] },
    { id: 'peach', stops: ['#ff9a9e', '#fecfef', '#fad0c4'] },
    { id: 'slate', stops: ['#334155', '#1e293b', '#0f172a'] },
    { id: 'clean_light', stops: ['#f8fafc', '#e2e8f0', '#cbd5e1'] }
  ];

  let activeGrad = GRADIENTS[0];
  let sourceImg = null;
  let activeTool = 'none';
  let annotations = []; // { type: 'blur'|'box'|'arrow', x1, y1, x2, y2 } normalized to image coords (0..1)
  let dragStart = null;
  let lastLayout = null; // Stores rendered image box inside canvas for pointer mapping

  GRADIENTS.forEach((g, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'bg-dot' + (idx === 0 ? ' active' : '');
    dot.title = g.id;
    dot.style.background = `linear-gradient(135deg, ${g.stops.join(', ')})`;
    dot.addEventListener('click', () => {
      bgList.querySelectorAll('.bg-dot').forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
      activeGrad = g;
      render();
    });
    bgList.appendChild(dot);
  });

  // Upload, drop & clipboard Ctrl+V paste
  dropZone.addEventListener('click', (e) => {
    if (e.target.closest('#btnDemoShot')) return;
    fileInput.click();
  });
  btnSelectShot.addEventListener('click', (e) => { e.stopPropagation(); fileInput.click(); });
  btnChangeShot.addEventListener('click', () => fileInput.click());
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
    for (const item of items) {
      if (item.type.startsWith('image/')) {
        loadFile(item.getAsFile());
        break;
      }
    }
  });

  function loadFile(file) {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const im = new Image();
      im.onload = () => {
        sourceImg = im;
        annotations = [];
        dropZone.style.display = 'none';
        workspace.style.display = 'block';
        render();
      };
      im.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  btnDemoShot.addEventListener('click', (e) => {
    e.stopPropagation();
    const c = document.createElement('canvas');
    c.width = 960;
    c.height = 580;
    const g = c.getContext('2d');
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = '#0f172a';
    g.fillRect(0, 0, 200, c.height);
    g.fillStyle = '#38bdf8';
    g.font = 'bold 20px sans-serif';
    g.fillText('AllToolsInOne', 24, 48);
    g.fillStyle = '#94a3b8';
    g.font = '15px sans-serif';
    ['Dashboard', 'Analytics', 'PDF Suite', 'API Keys', 'Settings'].forEach((item, i) => {
      g.fillText(item, 24, 108 + i * 40);
    });
    g.fillStyle = '#0f172a';
    g.font = 'bold 28px sans-serif';
    g.fillText('Monthly Growth Overview', 236, 56);
    const cards = [
      { title: 'Active Users', val: '148,920', col: '#eef2ff', acc: '#4f46e5' },
      { title: 'Conversions', val: '+38.4%', col: '#ecfdf5', acc: '#059669' },
      { title: 'Latency', val: '14 ms', col: '#fff7ed', acc: '#ea580c' }
    ];
    cards.forEach((cd, idx) => {
      const cx = 236 + idx * 232;
      g.fillStyle = cd.col;
      g.fillRect(cx, 88, 212, 118);
      g.fillStyle = '#475569';
      g.font = '600 14px sans-serif';
      g.fillText(cd.title, cx + 18, 122);
      g.fillStyle = cd.acc;
      g.font = 'bold 30px sans-serif';
      g.fillText(cd.val, cx + 18, 168);
    });
    g.fillStyle = '#f8fafc';
    g.fillRect(236, 232, 680, 300);
    g.strokeStyle = '#6366f1';
    g.lineWidth = 4;
    g.beginPath();
    [480, 440, 455, 390, 370, 310, 290, 265].forEach((py, ix) => {
      const px = 266 + ix * 90;
      if (ix === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    });
    g.stroke();

    const im = new Image();
    im.onload = () => {
      sourceImg = im;
      annotations = [];
      dropZone.style.display = 'none';
      workspace.style.display = 'block';
      render();
    };
    im.src = c.toDataURL('image/png');
  });

  // UI Listeners
  [frameStyle, aspectRatio, browserUrlInput, padSlider, radSlider, shdSlider, insSlider].forEach(el => {
    el.addEventListener('input', () => {
      browserUrlWrap.style.display = frameStyle.value === 'browser' ? 'block' : 'none';
      valShotPad.textContent = padSlider.value + 'px';
      valShotRad.textContent = radSlider.value + 'px';
      valShotShadow.textContent = shdSlider.value + '%';
      valShotInset.textContent = insSlider.value + 'px';
      render();
    });
    el.addEventListener('change', render);
  });

  annotBar.querySelectorAll('.annot-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      annotBar.querySelectorAll('.annot-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeTool = btn.dataset.tool;
    });
  });

  btnUndoAnnot.addEventListener('click', () => {
    if (annotations.length > 0) {
      annotations.pop();
      render();
    }
  });

  btnClearAnnot.addEventListener('click', () => {
    annotations = [];
    render();
  });

  function roundRect(c, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rad, y);
    c.lineTo(x + w - rad, y);
    c.quadraticCurveTo(x + w, y, x + w, y + rad);
    c.lineTo(x + w, y + h - rad);
    c.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    c.lineTo(x + rad, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - rad);
    c.lineTo(x, y + rad);
    c.quadraticCurveTo(x, y, x + rad, y);
    c.closePath();
  }

  function applyAnnotationsOnTarget(targetCtx, imgX, imgY, imgW, imgH, list) {
    list.forEach(a => {
      const x1 = imgX + a.x1 * imgW;
      const y1 = imgY + a.y1 * imgH;
      const x2 = imgX + a.x2 * imgW;
      const y2 = imgY + a.y2 * imgH;
      const rx = Math.min(x1, x2);
      const ry = Math.min(y1, y2);
      const rw = Math.abs(x2 - x1);
      const rh = Math.abs(y2 - y1);

      if (a.type === 'blur' && rw > 4 && rh > 4) {
        // Pixelate block blur inside chosen rectangle cleanly (consistent cross-browser!)
        const sampleCanvas = document.createElement('canvas');
        const bs = Math.max(2, Math.round(Math.min(rw, rh) / 6));
        const sw = Math.max(1, Math.round(rw / 12));
        const sh = Math.max(1, Math.round(rh / 12));
        sampleCanvas.width = sw;
        sampleCanvas.height = sh;
        const sctx = sampleCanvas.getContext('2d');
        sctx.drawImage(targetCtx.canvas, rx, ry, rw, rh, 0, 0, sw, sh);
        targetCtx.save();
        targetCtx.imageSmoothingEnabled = false;
        targetCtx.drawImage(sampleCanvas, 0, 0, sw, sh, rx, ry, rw, rh);
        targetCtx.imageSmoothingEnabled = true;
        targetCtx.restore();
      } else if (a.type === 'box' && rw > 3 && rh > 3) {
        targetCtx.save();
        targetCtx.strokeStyle = '#ef4444';
        targetCtx.lineWidth = Math.max(3, Math.round(imgW * 0.005));
        roundRect(targetCtx, rx, ry, rw, rh, 6);
        targetCtx.stroke();
        targetCtx.restore();
      } else if (a.type === 'arrow') {
        const lw = Math.max(4, Math.round(imgW * 0.006));
        const headLen = lw * 3.5;
        const ang = Math.atan2(y2 - y1, x2 - x1);
        targetCtx.save();
        targetCtx.strokeStyle = '#ef4444';
        targetCtx.fillStyle = '#ef4444';
        targetCtx.lineWidth = lw;
        targetCtx.lineCap = 'round';
        targetCtx.beginPath();
        targetCtx.moveTo(x1, y1);
        targetCtx.lineTo(x2, y2);
        targetCtx.stroke();
        targetCtx.beginPath();
        targetCtx.moveTo(x2, y2);
        targetCtx.lineTo(x2 - headLen * Math.cos(ang - Math.PI / 6), y2 - headLen * Math.sin(ang - Math.PI / 6));
        targetCtx.lineTo(x2 - headLen * Math.cos(ang + Math.PI / 6), y2 - headLen * Math.sin(ang + Math.PI / 6));
        targetCtx.closePath();
        targetCtx.fill();
        targetCtx.restore();
      }
    });
  }

  function render(previewAnnot) {
    if (!sourceImg) return;

    // Fit base working resolution neatly up to 1600px wide for crisp performance
    const scaleDown = sourceImg.naturalWidth > 1400 ? 1400 / sourceImg.naturalWidth : 1;
    const imgW = Math.round(sourceImg.naturalWidth * scaleDown);
    const imgH = Math.round(sourceImg.naturalHeight * scaleDown);

    const pad = parseInt(padSlider.value, 10) || 56;
    const rad = parseInt(radSlider.value, 10) || 16;
    const shadowPct = (parseInt(shdSlider.value, 10) || 0) / 100;
    const insetPad = parseInt(insSlider.value, 10) || 0;
    const style = frameStyle.value;
    const chromeH = (style === 'mac_dark' || style === 'mac_light') ? 38 : (style === 'browser' ? 46 : 0);

    const winW = imgW + insetPad * 2;
    const winH = imgH + chromeH + insetPad * 2;

    let canvasW = winW + pad * 2;
    let canvasH = winH + pad * 2;

    const ar = aspectRatio.value;
    if (ar !== 'auto') {
      const parts = ar.split(':').map(Number);
      const targetRatio = parts[0] / parts[1];
      if (canvasW / canvasH > targetRatio) {
        canvasH = Math.round(canvasW / targetRatio);
      } else {
        canvasW = Math.round(canvasH * targetRatio);
      }
    }

    canvas.width = canvasW;
    canvas.height = canvasH;

    // 1. Gradient backdrop
    const bgGrad = ctx.createLinearGradient(0, 0, canvasW, canvasH);
    bgGrad.addColorStop(0, activeGrad.stops[0]);
    bgGrad.addColorStop(0.5, activeGrad.stops[1]);
    bgGrad.addColorStop(1, activeGrad.stops[2]);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, canvasW, canvasH);

    // Center window card inside canvas
    const winX = Math.round((canvasW - winW) / 2);
    const winY = Math.round((canvasH - winH) / 2);

    // 2. Drop Shadow
    ctx.save();
    if (shadowPct > 0.01) {
      ctx.shadowColor = `rgba(15, 23, 42, ${0.52 * shadowPct})`;
      ctx.shadowBlur = Math.round(64 * shadowPct);
      ctx.shadowOffsetY = Math.round(28 * shadowPct);
    }
    ctx.fillStyle = style === 'mac_dark' ? '#1e293b' : '#ffffff';
    roundRect(ctx, winX, winY, winW, winH, style === 'none' ? 0 : rad);
    ctx.fill();
    ctx.restore();

    // 3. Window Chrome + Inner Image
    ctx.save();
    roundRect(ctx, winX, winY, winW, winH, style === 'none' ? 0 : rad);
    ctx.clip();

    if (style === 'mac_dark' || style === 'mac_light' || style === 'browser') {
      const isDarkChrome = style === 'mac_dark';
      ctx.fillStyle = isDarkChrome ? '#1e293b' : '#f1f5f9';
      ctx.fillRect(winX, winY, winW, chromeH);

      const dotY = winY + chromeH / 2;
      [['#ff5f56', winX + 20], ['#ffbd2e', winX + 40], ['#27c93f', winX + 60]].forEach(([col, cx]) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(cx, dotY, 6, 0, Math.PI * 2);
        ctx.fill();
      });

      if (style === 'browser') {
        const barW = Math.min(460, winW - 140);
        const barX = winX + Math.round((winW - barW) / 2);
        ctx.fillStyle = '#ffffff';
        roundRect(ctx, barX, winY + 9, barW, 28, 7);
        ctx.fill();
        ctx.fillStyle = '#475569';
        ctx.font = '500 12.5px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(browserUrlInput.value || 'https://alltoolsinone.com', winX + winW / 2, winY + 23);
      }
    }

    if (insetPad > 0) {
      ctx.fillStyle = style === 'mac_dark' ? 'rgba(30,41,59,0.92)' : 'rgba(255,255,255,0.72)';
      ctx.fillRect(winX, winY + chromeH, winW, winH - chromeH);
    }

    const imgX = winX + insetPad;
    const imgY = winY + chromeH + insetPad;
    ctx.drawImage(sourceImg, imgX, imgY, imgW, imgH);

    // 4. Annotations + Privacy Blurs
    const allAnnots = previewAnnot ? annotations.concat([previewAnnot]) : annotations;
    applyAnnotationsOnTarget(ctx, imgX, imgY, imgW, imgH, allAnnots);

    ctx.restore();

    // Subtle crisp glass rim
    if (style !== 'none') {
      ctx.strokeStyle = style === 'mac_dark' ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.55)';
      ctx.lineWidth = 1.5;
      roundRect(ctx, winX, winY, winW, winH, rad);
      ctx.stroke();
    }

    lastLayout = { imgX, imgY, imgW, imgH };
  }

  function pointerToNorm(ev) {
    if (!lastLayout) return null;
    const rect = canvas.getBoundingClientRect();
    const cx = ((ev.clientX - rect.left) / rect.width) * canvas.width;
    const cy = ((ev.clientY - rect.top) / rect.height) * canvas.height;
    return {
      x: Math.max(0, Math.min(1, (cx - lastLayout.imgX) / lastLayout.imgW)),
      y: Math.max(0, Math.min(1, (cy - lastLayout.imgY) / lastLayout.imgH))
    };
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (activeTool === 'none' || !lastLayout) return;
    canvas.setPointerCapture(e.pointerId);
    dragStart = pointerToNorm(e);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!dragStart || activeTool === 'none') return;
    const cur = pointerToNorm(e);
    render({ type: activeTool, x1: dragStart.x, y1: dragStart.y, x2: cur.x, y2: cur.y });
  });

  canvas.addEventListener('pointerup', (e) => {
    if (!dragStart || activeTool === 'none') return;
    const cur = pointerToNorm(e);
    const dx = Math.abs(cur.x - dragStart.x);
    const dy = Math.abs(cur.y - dragStart.y);
    if (dx > 0.01 || dy > 0.01) {
      annotations.push({ type: activeTool, x1: dragStart.x, y1: dragStart.y, x2: cur.x, y2: cur.y });
    }
    dragStart = null;
    render();
  });

  btnDownloadShotPng.addEventListener('click', () => {
    canvas.toBlob((blob) => {
      if (!blob) return;
      if (window.downloadFile) window.downloadFile(blob, 'beautified_screenshot.png');
      else {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'beautified_screenshot ( alltoolsinone ).png';
        a.click();
      }
      if (window.showToast) window.showToast('HD Screenshot PNG downloaded!', 'success');
    }, 'image/png');
  });

  btnCopyShotPng.addEventListener('click', () => {
    canvas.toBlob(async (blob) => {
      if (!blob || !navigator.clipboard || !window.ClipboardItem) {
        if (window.showToast) window.showToast('Clipboard copy unavailable — use Download HD PNG.', 'warning');
        return;
      }
      try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        if (window.showToast) window.showToast('Screenshot copied to clipboard!', 'success');
      } catch (e) {
        if (window.showToast) window.showToast('Clipboard blocked — click Download PNG.', 'warning');
      }
    }, 'image/png');
  });
})();
