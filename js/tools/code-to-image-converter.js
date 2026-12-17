/* ═══════════════════════════════════════════════════
   AllToolsInOne — Code to Image Converter
   2x Retina Canvas + Vector SVG Syntax Card Renderer
   ═══════════════════════════════════════════════════ */

(function () {
  'use strict';

  const canvas = document.getElementById('codePreviewCanvas');
  const ctx = canvas.getContext('2d');

  const codeLang = document.getElementById('codeLang');
  const codeTheme = document.getElementById('codeTheme');
  const codeTitle = document.getElementById('codeTitle');
  const codeHandle = document.getElementById('codeHandle');
  const codeSource = document.getElementById('codeSource');
  const codePadding = document.getElementById('codePadding');
  const codeFontSize = document.getElementById('codeFontSize');
  const valPadDisplay = document.getElementById('valPadDisplay');
  const valFontDisplay = document.getElementById('valFontDisplay');
  const codeLineNums = document.getElementById('codeLineNums');
  const codeMacControls = document.getElementById('codeMacControls');
  const codeDropShadow = document.getElementById('codeDropShadow');
  const bgSwatchesWrap = document.getElementById('codeBgSwatches');

  const btnExportCodePng = document.getElementById('btnExportCodePng');
  const btnExportCodeSvg = document.getElementById('btnExportCodeSvg');
  const btnCopyCodePng = document.getElementById('btnCopyCodePng');

  const THEMES = {
    tokyo: { bg: '#1a1b26', text: '#c0caf5', muted: '#565f89', kw: '#bb9af7', str: '#9ece6a', num: '#ff9e64', fn: '#7aa2f7', cmt: '#565f89', op: '#89ddff', titleText: '#a9b1d6', isLight: false },
    dracula: { bg: '#282a36', text: '#f8f8f2', muted: '#6272a4', kw: '#ff79c6', str: '#f1fa8c', num: '#bd93f9', fn: '#50fa7b', cmt: '#6272a4', op: '#8be9fd', titleText: '#cbd5e1', isLight: false },
    onedark: { bg: '#21252b', text: '#abb2bf', muted: '#5c6370', kw: '#c678dd', str: '#98c379', num: '#d19a66', fn: '#61afef', cmt: '#5c6370', op: '#56b6c2', titleText: '#9da5b4', isLight: false },
    monokai: { bg: '#272822', text: '#f8f8f2', muted: '#75715e', kw: '#f92672', str: '#e6db74', num: '#ae81ff', fn: '#a6e22e', cmt: '#75715e', op: '#66d9ef', titleText: '#a6a69a', isLight: false },
    nord: { bg: '#2e3440', text: '#d8dee9', muted: '#616e88', kw: '#81a1c1', str: '#a3be8c', num: '#b48ead', fn: '#88c0d0', cmt: '#616e88', op: '#8fbcbb', titleText: '#e5e9f0', isLight: false },
    github_light: { bg: '#ffffff', text: '#24292f', muted: '#8c959f', kw: '#cf222e', str: '#0a3069', num: '#0550ae', fn: '#8250df', cmt: '#6e7781', op: '#0550ae', titleText: '#57606a', isLight: true }
  };

  const BACKDROPS = [
    { id: 'sunset', c1: '#ff758c', c2: '#ff7eb3', c3: '#8e2de2' },
    { id: 'ocean', c1: '#38bdf8', c2: '#6366f1', c3: '#4f46e5' },
    { id: 'emerald', c1: '#10b981', c2: '#059669', c3: '#0f766e' },
    { id: 'amber', c1: '#f97316', c2: '#ec4899', c3: '#8b5cf6' },
    { id: 'midnight', c1: '#1e293b', c2: '#334155', c3: '#0f172a' },
    { id: 'transparent', c1: 'transparent', c2: 'transparent', c3: 'transparent' }
  ];

  let activeBg = BACKDROPS[1];

  const DEFAULT_SAMPLES = {
    js: `function createApiLimiter(maxReq = 60, windowMs = 60000) {
  const hits = new Map();
  return (ip) => {
    const now = Date.now();
    const logs = (hits.get(ip) || []).filter(t => now - t < windowMs);
    if (logs.length >= maxReq) return false;
    logs.push(now);
    hits.set(ip, logs);
    return true;
  };
}`,
    py: `def fast_fibonacci(n: int, memo: dict = None) -> int:
    # Memoized O(n) Fibonacci sequence solver
    if memo is None:
        memo = {0: 0, 1: 1}
    if n not in memo:
        memo[n] = fast_fibonacci(n - 1, memo) + fast_fibonacci(n - 2, memo)
    return memo[n]`,
    html: `<section class="glass-card" aria-label="Feature Preview">
  <span class="badge">2026 Release</span>
  <h2>Zero Server Uploads</h2>
  <p>Everything executes smoothly inside the browser.</p>
</section>`,
    css: `.glass-card {
  background: rgba(255, 255, 255, 0.16);
  backdrop-filter: blur(18px) saturate(160%);
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 16px;
}`,
    json: `{
  "service": "AllToolsInOne",
  "version": "2.6.0",
  "privacy": "client-side",
  "features": ["PDF", "Code-to-Image", "JWT", "CSS Studio"]
}`,
    sql: `SELECT user_id, COUNT(*) AS orders, SUM(amount) AS revenue
FROM transactions
WHERE status = 'COMPLETED' AND created_at >= '2026-01-01'
GROUP BY user_id
ORDER BY revenue DESC LIMIT 10;`,
    bash: `#!/usr/bin/env bash
set -euo pipefail
echo "Deploying AllToolsInOne production build..."
npm run verify && git push origin main`
  };

  codeSource.value = DEFAULT_SAMPLES.js;

  // Render background swatches
  BACKDROPS.forEach((b, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bg-swatch' + (i === 1 ? ' active' : '');
    btn.title = b.id;
    btn.style.background = b.id === 'transparent'
      ? 'repeating-conic-gradient(#cbd5e1 0% 25%, #fff 0% 50%) 50% / 10px 10px'
      : `linear-gradient(135deg, ${b.c1}, ${b.c2}, ${b.c3})`;
    btn.addEventListener('click', () => {
      bgSwatchesWrap.querySelectorAll('.bg-swatch').forEach(el => el.classList.remove('active'));
      btn.classList.add('active');
      activeBg = b;
      render();
    });
    bgSwatchesWrap.appendChild(btn);
  });

  codeLang.addEventListener('change', () => {
    const current = codeSource.value.trim();
    const isOneOfDefaults = Object.values(DEFAULT_SAMPLES).some(s => s.trim() === current);
    if (!current || isOneOfDefaults) {
      codeSource.value = DEFAULT_SAMPLES[codeLang.value] || DEFAULT_SAMPLES.js;
      const extMap = { js: 'limiter.ts', py: 'fib.py', html: 'card.html', css: 'glass.css', json: 'config.json', sql: 'query.sql', bash: 'deploy.sh' };
      codeTitle.value = extMap[codeLang.value] || 'snippet.txt';
    }
    render();
  });

  [codeTheme, codeTitle, codeHandle, codeSource, codePadding, codeFontSize, codeLineNums, codeMacControls, codeDropShadow].forEach(el => {
    el.addEventListener('input', () => {
      valPadDisplay.textContent = codePadding.value + 'px';
      valFontDisplay.textContent = codeFontSize.value + 'px';
      render();
    });
    el.addEventListener('change', render);
  });

  function tokenizeLine(line, lang, theme) {
    const keywords = {
      js: new Set(['function', 'const', 'let', 'var', 'return', 'if', 'else', 'for', 'while', 'import', 'from', 'export', 'default', 'async', 'await', 'new', 'class', 'extends', 'try', 'catch', 'true', 'false', 'null', 'undefined', 'throw']),
      py: new Set(['def', 'class', 'return', 'if', 'elif', 'else', 'for', 'while', 'import', 'from', 'as', 'in', 'not', 'and', 'or', 'is', 'None', 'True', 'False', 'with', 'try', 'except', 'lambda', 'async', 'await']),
      sql: new Set(['SELECT', 'FROM', 'WHERE', 'AND', 'OR', 'AS', 'GROUP', 'BY', 'ORDER', 'DESC', 'ASC', 'LIMIT', 'JOIN', 'LEFT', 'INNER', 'ON', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'COUNT', 'SUM', 'AVG']),
      bash: new Set(['echo', 'set', 'if', 'then', 'fi', 'for', 'do', 'done', 'export', 'local', 'return', 'git', 'npm', 'cd', 'mkdir']),
      css: new Set(['@media', '@keyframes', 'from', 'to', 'rgba', 'rgb', 'linear-gradient', 'blur', 'saturate', 'px', 'rem', 'em'])
    };

    const tokens = [];
    let i = 0;
    const len = line.length;
    while (i < len) {
      // Single-line comments
      if ((lang === 'js' || lang === 'css') && line.slice(i, i + 2) === '//') {
        tokens.push({ text: line.slice(i), color: theme.cmt });
        break;
      }
      if ((lang === 'py' || lang === 'bash') && line[i] === '#') {
        tokens.push({ text: line.slice(i), color: theme.cmt });
        break;
      }
      if (lang === 'sql' && line.slice(i, i + 2) === '--') {
        tokens.push({ text: line.slice(i), color: theme.cmt });
        break;
      }

      // Strings
      if (line[i] === '"' || line[i] === "'" || line[i] === '`') {
        const q = line[i];
        let j = i + 1;
        while (j < len && line[j] !== q) {
          if (line[j] === '\\') j++;
          j++;
        }
        j = Math.min(len, j + 1);
        tokens.push({ text: line.slice(i, j), color: theme.str });
        i = j;
        continue;
      }

      // HTML tags
      if (lang === 'html' && (line[i] === '<' || line[i] === '>')) {
        let j = i + 1;
        if (line[i] === '<') {
          if (line[j] === '/') j++;
          while (j < len && /[a-zA-Z0-9-]/.test(line[j])) j++;
          tokens.push({ text: line.slice(i, j), color: theme.kw });
          i = j;
          continue;
        }
        tokens.push({ text: '>', color: theme.kw });
        i++;
        continue;
      }

      // Numbers
      if (/[0-9]/.test(line[i]) && (i === 0 || !/[a-zA-Z_$]/.test(line[i - 1]))) {
        let j = i;
        while (j < len && /[0-9.xXa-fA-F]/.test(line[j])) j++;
        tokens.push({ text: line.slice(i, j), color: theme.num });
        i = j;
        continue;
      }

      // Identifiers / Keywords / Function calls
      if (/[a-zA-Z_@$#-]/.test(line[i])) {
        let j = i + 1;
        while (j < len && /[a-zA-Z0-9_$-]/.test(line[j])) j++;
        const word = line.slice(i, j);
        const kwSet = keywords[lang] || keywords.js;
        const wordUpper = word.toUpperCase();
        if (kwSet.has(word) || (lang === 'sql' && kwSet.has(wordUpper))) {
          tokens.push({ text: word, color: theme.kw });
        } else if (line[j] === '(') {
          tokens.push({ text: word, color: theme.fn });
        } else if (lang === 'json' && line[j] === '"') {
          tokens.push({ text: word, color: theme.fn });
        } else if (lang === 'css' && line[j] === ':') {
          tokens.push({ text: word, color: theme.op });
        } else {
          tokens.push({ text: word, color: theme.text });
        }
        i = j;
        continue;
      }

      // Operators / punctuation
      if (/[=+\-*/<>!&|?:{}()[\];,.]/.test(line[i])) {
        tokens.push({ text: line[i], color: theme.op });
        i++;
        continue;
      }

      // Whitespace or misc
      let j = i + 1;
      while (j < len && line[j] === ' ') j++;
      tokens.push({ text: line.slice(i, j), color: theme.text });
      i = j;
    }
    return tokens;
  }

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y);
    c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r);
    c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }

  function computeLayout() {
    const theme = THEMES[codeTheme.value] || THEMES.tokyo;
    const scale = 2; // 2x Retina clarity
    const pad = parseInt(codePadding.value, 10) || 56;
    const fontSize = parseInt(codeFontSize.value, 10) || 15;
    const lineH = Math.round(fontSize * 1.62);
    const lines = (codeSource.value || '').split('\n');
    const showLineNums = !!codeLineNums.checked;
    const showControls = !!codeMacControls.checked;
    const lang = codeLang.value;

    const fontSpec = `${fontSize * scale}px "JetBrains Mono", Consolas, monospace`;
    ctx.font = fontSpec;
    const charW = ctx.measureText('M').width / scale;
    const numDigits = String(lines.length).length;
    const gutterW = showLineNums ? Math.max(30, numDigits * charW + 22) : 0;

    let maxCols = 32;
    lines.forEach(ln => { if (ln.length > maxCols) maxCols = ln.length; });
    const innerPadX = 26;
    const innerPadY = 22;
    const headerH = showControls || (codeTitle.value || '').trim() ? 46 : 16;
    const handleText = (codeHandle.value || '').trim();
    const footerH = handleText ? 26 : 0;

    const winW = Math.min(1100, Math.max(460, Math.round(innerPadX * 2 + gutterW + maxCols * charW + 18)));
    const winH = Math.round(headerH + innerPadY * 2 + lines.length * lineH);
    const totalW = winW + pad * 2;
    const totalH = winH + pad * 2 + (handleText ? 12 : 0);

    return {
      theme, scale, pad, fontSize, lineH, lines, showLineNums, showControls, lang,
      charW, gutterW, innerPadX, innerPadY, headerH, footerH, handleText, winW, winH, totalW, totalH
    };
  }

  function render() {
    const L = computeLayout();
    const S = L.scale;
    canvas.width = L.totalW * S;
    canvas.height = L.totalH * S;
    canvas.style.width = L.totalW + 'px';

    ctx.save();
    ctx.scale(S, S);
    ctx.clearRect(0, 0, L.totalW, L.totalH);

    // 1. Gradient backdrop
    if (activeBg.id !== 'transparent') {
      const grad = ctx.createLinearGradient(0, 0, L.totalW, L.totalH);
      grad.addColorStop(0, activeBg.c1);
      grad.addColorStop(0.55, activeBg.c2);
      grad.addColorStop(1, activeBg.c3);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, L.totalW, L.totalH);
    }

    // 2. Code Window Frame
    const wx = L.pad;
    const wy = L.pad;
    ctx.save();
    if (codeDropShadow.checked) {
      ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
      ctx.shadowBlur = 38;
      ctx.shadowOffsetY = 18;
    }
    ctx.fillStyle = L.theme.bg;
    roundRect(ctx, wx, wy, L.winW, L.winH, 14);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = L.theme.isLight ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1;
    roundRect(ctx, wx, wy, L.winW, L.winH, 14);
    ctx.stroke();

    // 3. macOS traffic lights + tab title
    if (L.showControls) {
      const cy = wy + 24;
      [['#ff5f56', wx + 22], ['#ffbd2e', wx + 42], ['#27c93f', wx + 62]].forEach(([col, cx]) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(cx, cy, 6, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    const title = (codeTitle.value || '').trim();
    if (title) {
      ctx.fillStyle = L.theme.titleText;
      ctx.font = '500 13px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(title, wx + L.winW / 2, wy + 24);
    }

    // 4. Lines & Highlighted Tokens
    ctx.font = `${L.fontSize}px "JetBrains Mono", Consolas, monospace`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    L.lines.forEach((line, idx) => {
      const ly = wy + L.headerH + L.innerPadY + idx * L.lineH;
      if (L.showLineNums) {
        ctx.fillStyle = L.theme.muted;
        ctx.textAlign = 'right';
        ctx.fillText(String(idx + 1), wx + L.innerPadX + L.gutterW - 16, ly);
        ctx.textAlign = 'left';
      }
      const tokens = tokenizeLine(line, L.lang, L.theme);
      let tx = wx + L.innerPadX + L.gutterW;
      for (const tk of tokens) {
        ctx.fillStyle = tk.color;
        ctx.fillText(tk.text, tx, ly);
        tx += ctx.measureText(tk.text).width;
      }
    });

    // 5. Optional Handle Badge
    if (L.handleText) {
      ctx.fillStyle = activeBg.id === 'transparent' ? '#64748b' : 'rgba(255,255,255,0.88)';
      ctx.font = '600 13px Inter, sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      ctx.fillText(L.handleText, L.totalW - L.pad, L.totalH - Math.max(8, L.pad * 0.35));
    }

    ctx.restore();
  }

  function escapeXml(str) {
    return String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function buildSvgString() {
    const L = computeLayout();
    const wx = L.pad, wy = L.pad;
    const bgRect = activeBg.id === 'transparent'
      ? ''
      : `<rect width="${L.totalW}" height="${L.totalH}" fill="url(#cardBg)" />`;
    const dots = L.showControls
      ? `<circle cx="${wx + 22}" cy="${wy + 24}" r="6" fill="#ff5f56"/><circle cx="${wx + 42}" cy="${wy + 24}" r="6" fill="#ffbd2e"/><circle cx="${wx + 62}" cy="${wy + 24}" r="6" fill="#27c93f"/>`
      : '';
    const titleEl = (codeTitle.value || '').trim()
      ? `<text x="${wx + L.winW / 2}" y="${wy + 28}" fill="${L.theme.titleText}" font-family="Inter, sans-serif" font-size="13" font-weight="500" text-anchor="middle">${escapeXml(codeTitle.value.trim())}</text>`
      : '';

    let textRows = '';
    L.lines.forEach((line, idx) => {
      const ly = wy + L.headerH + L.innerPadY + idx * L.lineH + L.fontSize;
      if (L.showLineNums) {
        textRows += `<text x="${wx + L.innerPadX + L.gutterW - 16}" y="${ly}" fill="${L.theme.muted}" text-anchor="end">${idx + 1}</text>`;
      }
      const tokens = tokenizeLine(line, L.lang, L.theme);
      let tspans = '';
      tokens.forEach(tk => {
        tspans += `<tspan fill="${tk.color}" xml:space="preserve">${escapeXml(tk.text)}</tspan>`;
      });
      textRows += `<text x="${wx + L.innerPadX + L.gutterW}" y="${ly}" xml:space="preserve">${tspans}</text>`;
    });

    const handleEl = L.handleText
      ? `<text x="${L.totalW - L.pad}" y="${L.totalH - Math.max(8, L.pad * 0.35)}" fill="#ffffff" font-family="Inter, sans-serif" font-size="13" font-weight="600" text-anchor="end">${escapeXml(L.handleText)}</text>`
      : '';

    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${L.totalW}" height="${L.totalH}" viewBox="0 0 ${L.totalW} ${L.totalH}">
  <defs>
    <linearGradient id="cardBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${activeBg.c1}"/><stop offset="55%" stop-color="${activeBg.c2}"/><stop offset="100%" stop-color="${activeBg.c3}"/>
    </linearGradient>
    <filter id="winShadow" x="-15%" y="-15%" width="130%" height="140%">
      <feDropShadow dx="0" dy="16" stdDeviation="16" flood-color="#000000" flood-opacity="0.4"/>
    </filter>
  </defs>
  ${bgRect}
  <rect x="${wx}" y="${wy}" width="${L.winW}" height="${L.winH}" rx="14" fill="${L.theme.bg}" ${codeDropShadow.checked ? 'filter="url(#winShadow)"' : ''}/>
  ${dots}${titleEl}
  <g font-family="JetBrains Mono, Consolas, monospace" font-size="${L.fontSize}">${textRows}</g>
  ${handleEl}
</svg>`;
  }

  btnExportCodePng.addEventListener('click', () => {
    canvas.toBlob((blob) => {
      if (!blob) return;
      const base = (codeTitle.value || 'snippet').replace(/\.[^/.]+$/, '');
      if (window.downloadFile) window.downloadFile(blob, `${base}_code.png`);
      else {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${base}_code ( alltoolsinone ).png`;
        a.click();
      }
      if (window.showToast) window.showToast('2x Retina Code PNG exported!', 'success');
    }, 'image/png');
  });

  btnExportCodeSvg.addEventListener('click', () => {
    const svg = buildSvgString();
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const base = (codeTitle.value || 'snippet').replace(/\.[^/.]+$/, '');
    if (window.downloadFile) window.downloadFile(blob, `${base}_code.svg`);
    else {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${base}_code ( alltoolsinone ).svg`;
      a.click();
    }
    if (window.showToast) window.showToast('Vector SVG downloaded!', 'success');
  });

  btnCopyCodePng.addEventListener('click', () => {
    canvas.toBlob(async (blob) => {
      if (!blob || !navigator.clipboard || !window.ClipboardItem) {
        if (window.showToast) window.showToast('Clipboard copy unavailable — use Download 2x PNG.', 'warning');
        return;
      }
      try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        if (window.showToast) window.showToast('Code image copied to clipboard!', 'success');
      } catch (e) {
        if (window.showToast) window.showToast('Clipboard permission denied — click Download PNG.', 'warning');
      }
    }, 'image/png');
  });

  render();
})();
