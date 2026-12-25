/**
 * AllToolsInOne — Christmas Memory Match, Interactive Tree Decorator & Snowball Target Pop
 */
(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);

  /* ═════════ TAB NAVIGATION ═════════ */
  function initTabs() {
    document.querySelectorAll('.cta-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const key = tab.dataset.tab;
        document.querySelectorAll('.cta-tab').forEach(t => t.classList.toggle('active', t === tab));
        document.querySelectorAll('.cta-panel').forEach(p => p.classList.toggle('active', p.id === `panel-${key}`));
        if (key === 'tree') renderTreeCanvas();
      });
    });
  }

  /* ═════════ GAME 1: FESTIVE MEMORY MATCH ═════════ */
  const MEM_SYMBOLS = ['🎅', '🦌', '⛄', '🎄', '🎁', '🔔', '🍪', '❄️', '🧦', '🌟', '🕯️', '🧣'];
  let memState = {
    gridSize: '4x4',
    cards: [],
    flipped: [],
    matched: 0,
    moves: 0,
    seconds: 0,
    locked: false,
    timerId: null
  };

  function memBestKey(sz) { return `alltoolsinone_xmas_mem_${sz}`; }

  function formatSec(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function updateMemHud() {
    const totalPairs = memState.cards.length / 2;
    $('memMoves').textContent = String(memState.moves);
    $('memMatches').textContent = `${memState.matched}/${totalPairs}`;
    $('memTime').textContent = formatSec(memState.seconds);
    try {
      const b = parseInt(localStorage.getItem(memBestKey(memState.gridSize)), 10);
      $('memBest').textContent = b ? formatSec(b) : '—';
    } catch (e) {}
  }

  function dealMemoryGame() {
    if (memState.timerId) clearInterval(memState.timerId);
    const sz = $('memDifficulty').value || '4x4';
    memState.gridSize = sz;
    const pairCount = sz === '4x3' ? 6 : (sz === '6x4' ? 12 : 8);
    const pool = MEM_SYMBOLS.slice(0, pairCount);
    const deck = pool.concat(pool).map((sym, idx) => ({ id: idx, sym, matched: false }));
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = deck[i]; deck[i] = deck[j]; deck[j] = tmp;
    }

    memState.cards = deck;
    memState.flipped = [];
    memState.matched = 0;
    memState.moves = 0;
    memState.seconds = 0;
    memState.locked = false;
    memState.timerId = null;

    $('memStatusBanner').style.display = 'none';
    const gridEl = $('memGrid');
    gridEl.className = `mem-grid size-${sz}`;
    gridEl.innerHTML = deck.map((c, idx) => `
      <button type="button" class="mem-card" data-cidx="${idx}" aria-label="Memory Tile ${idx + 1}">
        <div class="mem-card-inner">
          <div class="mem-face mem-front">🎁</div>
          <div class="mem-face mem-back">${c.sym}</div>
        </div>
      </button>
    `).join('');

    gridEl.querySelectorAll('.mem-card').forEach(btn => {
      btn.addEventListener('click', () => handleFlip(parseInt(btn.dataset.cidx, 10)));
    });
    updateMemHud();
  }

  function handleFlip(idx) {
    if (memState.locked) return;
    const card = memState.cards[idx];
    if (!card || card.matched || memState.flipped.includes(idx)) return;

    if (!memState.timerId) {
      memState.timerId = setInterval(() => {
        memState.seconds++;
        $('memTime').textContent = formatSec(memState.seconds);
      }, 1000);
    }

    memState.flipped.push(idx);
    const cardEl = $('memGrid').querySelector(`.mem-card[data-cidx="${idx}"]`);
    if (cardEl) cardEl.classList.add('flipped');

    if (memState.flipped.length === 2) {
      memState.moves++;
      const [i1, i2] = memState.flipped;
      const c1 = memState.cards[i1];
      const c2 = memState.cards[i2];
      if (c1.sym === c2.sym) {
        c1.matched = true;
        c2.matched = true;
        memState.matched++;
        [$('memGrid').querySelector(`.mem-card[data-cidx="${i1}"]`), $('memGrid').querySelector(`.mem-card[data-cidx="${i2}"]`)]
          .forEach(el => { if (el) el.classList.add('matched'); });
        memState.flipped = [];
        updateMemHud();

        if (memState.matched === memState.cards.length / 2) {
          clearInterval(memState.timerId);
          memState.timerId = null;
          try {
            const k = memBestKey(memState.gridSize);
            const prevBest = parseInt(localStorage.getItem(k), 10);
            if (!prevBest || memState.seconds < prevBest) localStorage.setItem(k, String(memState.seconds));
          } catch (e) {}
          updateMemHud();
          const b = $('memStatusBanner');
          b.style.display = 'block';
          b.textContent = `🎉 You matched all ${memState.matched} holiday pairs in ${memState.moves} moves & ${formatSec(memState.seconds)}!`;
        }
      } else {
        memState.locked = true;
        updateMemHud();
        setTimeout(() => {
          [i1, i2].forEach(i => {
            const el = $('memGrid').querySelector(`.mem-card[data-cidx="${i}"]`);
            if (el) el.classList.remove('flipped');
          });
          memState.flipped = [];
          memState.locked = false;
        }, 650);
      }
    }
  }

  /* ═════════ GAME 2: INTERACTIVE TREE & GREETING CARD STUDIO ═════════ */
  let treeSelectedOrn = '🔴';
  let placedOrnaments = [];
  let treePhase = 0;

  function autoDecorateTree() {
    placedOrnaments = [
      { x: 450, y: 122, icon: '⭐' },
      { x: 420, y: 205, icon: '🔴' }, { x: 482, y: 215, icon: '🟡' },
      { x: 388, y: 278, icon: '🔵' }, { x: 450, y: 268, icon: '🔔' }, { x: 515, y: 286, icon: '🍭' },
      { x: 356, y: 358, icon: '🔴' }, { x: 425, y: 348, icon: '🟡' }, { x: 486, y: 362, icon: '❄️' }, { x: 545, y: 368, icon: '🎀' },
      { x: 325, y: 440, icon: '🔵' }, { x: 392, y: 432, icon: '🍭' }, { x: 465, y: 445, icon: '🔴' }, { x: 530, y: 434, icon: '🟡' }, { x: 582, y: 448, icon: '🔔' }
    ];
    renderTreeCanvas();
  }

  function renderTreeCanvas() {
    const canvas = $('treeCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const skyMode = $('treeSkySelect').value || 'aurora';

    // Sky Backdrop
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    if (skyMode === 'aurora') {
      grad.addColorStop(0, '#04121f'); grad.addColorStop(0.55, '#0b3b3c'); grad.addColorStop(1, '#102a43');
    } else if (skyMode === 'cozy') {
      grad.addColorStop(0, '#271212'); grad.addColorStop(0.6, '#4c1d1d'); grad.addColorStop(1, '#1e293b');
    } else {
      grad.addColorStop(0, '#071326'); grad.addColorStop(0.65, '#172554'); grad.addColorStop(1, '#1e3a8a');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Stars
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    for (let i = 0; i < 36; i++) {
      const sx = ((i * 197) % (W - 40)) + 20;
      const sy = ((i * 113) % 310) + 18;
      ctx.beginPath();
      ctx.arc(sx, sy, (i % 3) + 0.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Snowy Ground Hill
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.ellipse(W / 2, H + 40, W * 0.65, 165, 0, Math.PI, Math.PI * 2);
    ctx.fill();

    // Tree Trunk
    ctx.fillStyle = '#78350f';
    ctx.fillRect(422, 468, 56, 72);

    // 4 Evergreen Pine Tiers
    const tiers = [
      { topY: 120, botY: 235, halfW: 96, color: '#166534' },
      { topY: 195, botY: 325, halfW: 145, color: '#15803d' },
      { topY: 275, botY: 410, halfW: 190, color: '#166534' },
      { topY: 350, botY: 486, halfW: 232, color: '#14532d' }
    ];
    tiers.forEach(t => {
      ctx.fillStyle = t.color;
      ctx.beginPath();
      ctx.moveTo(450, t.topY);
      ctx.lineTo(450 - t.halfW, t.botY);
      ctx.quadraticCurveTo(450, t.botY + 18, 450 + t.halfW, t.botY);
      ctx.closePath();
      ctx.fill();
    });

    // Optional Twinkling Garland Lights
    if ($('treeLightsToggle').checked) {
      const bulbColors = ['#ef4444', '#fbbf24', '#38bdf8', '#4ade80'];
      const points = [
        [410, 220], [450, 232], [492, 222],
        [360, 310], [420, 326], [485, 322], [540, 308],
        [318, 400], [385, 415], [452, 418], [520, 412], [578, 398],
        [295, 472], [372, 484], [450, 488], [532, 482], [600, 470]
      ];
      points.forEach((pt, idx) => {
        const col = bulbColors[(idx + treePhase) % bulbColors.length];
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], 5.5, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Optional Snowman + Gifts under Tree
    if ($('treeSnowmanToggle').checked) {
      ctx.font = '74px "Apple Color Emoji","Segoe UI Emoji",sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('⛄', 178, 474);
      ctx.font = '46px "Apple Color Emoji","Segoe UI Emoji",sans-serif';
      ctx.fillText('🎁', 345, 520);
      ctx.fillText('🎁', 555, 522);
    }

    // Placed Ornaments
    placedOrnaments.forEach(o => {
      ctx.font = o.icon === '⭐' ? '44px "Apple Color Emoji","Segoe UI Emoji",sans-serif' : '28px "Apple Color Emoji","Segoe UI Emoji",sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(o.icon, o.x, o.y);
    });

    // Greeting Caption at Top
    const msg = ($('treeGreetingInput').value || '').trim();
    if (msg) {
      ctx.font = '700 28px Poppins, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fef08a';
      ctx.fillText(msg, W / 2, 54);
    }
  }

  /* ═════════ GAME 3: 30s SNOWBALL TARGET POP ═════════ */
  let popScore = 0;
  let popTime = 30;
  let popBestKey = 'alltoolsinone_xmas_snowpop_best';
  let popActiveIdx = -1;
  let popActiveItem = null;
  let popLoopId = null;
  let popCountdownId = null;

  const POP_ITEMS = [
    { icon: '⛄', pts: 10, label: '+10 Snowman' },
    { icon: '🎁', pts: 20, label: '+20 Gift' },
    { icon: '🌟', pts: 35, label: '+35 Star' },
    { icon: '🪨', pts: -15, label: '-15 Coal!' }
  ];

  function renderPopBoard() {
    const grid = $('snowPopGrid');
    if (!grid) return;
    grid.innerHTML = Array.from({ length: 9 }, (_, i) => {
      const show = i === popActiveIdx && popActiveItem;
      return `
        <button type="button" class="snow-hole" data-pidx="${i}">
          <span>${show ? popActiveItem.icon : '❄️'}</span>
          <span class="snow-hole-pts">${show ? popActiveItem.label : 'Snowbank'}</span>
        </button>
      `;
    }).join('');
    grid.querySelectorAll('.snow-hole').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!popCountdownId) return;
        const idx = parseInt(btn.dataset.pidx, 10);
        if (idx === popActiveIdx && popActiveItem) {
          popScore = Math.max(0, popScore + popActiveItem.pts);
          $('popScore').textContent = String(popScore);
          popActiveIdx = -1;
          popActiveItem = null;
          renderPopBoard();
        }
      });
    });
  }

  function startPopGame() {
    if (popLoopId) clearInterval(popLoopId);
    if (popCountdownId) clearInterval(popCountdownId);
    popScore = 0;
    popTime = 30;
    $('popScore').textContent = '0';
    $('popTimer').textContent = '30s';

    const spawn = () => {
      popActiveIdx = Math.floor(Math.random() * 9);
      const r = Math.random();
      popActiveItem = r < 0.16 ? POP_ITEMS[2] : (r < 0.44 ? POP_ITEMS[1] : (r < 0.65 ? POP_ITEMS[3] : POP_ITEMS[0]));
      renderPopBoard();
    };

    spawn();
    popLoopId = setInterval(spawn, 760);
    popCountdownId = setInterval(() => {
      popTime--;
      $('popTimer').textContent = `${popTime}s`;
      if (popTime <= 0) {
        clearInterval(popLoopId);
        clearInterval(popCountdownId);
        popLoopId = null;
        popCountdownId = null;
        popActiveIdx = -1;
        renderPopBoard();
        try {
          const prev = parseInt(localStorage.getItem(popBestKey), 10) || 0;
          if (popScore > prev) localStorage.setItem(popBestKey, String(popScore));
          $('popBest').textContent = String(Math.max(popScore, prev));
        } catch (e) {}
        if (window.showToast) window.showToast(`⛄ Snowball Pop finished! Final Score: ${popScore}`, 'success');
      }
    }, 1000);
  }

  function init() {
    if (!$('ctaTabs')) return;
    initTabs();

    // Memory Match
    $('memDifficulty').addEventListener('change', dealMemoryGame);
    $('btnResetMemory').addEventListener('click', dealMemoryGame);
    dealMemoryGame();

    // Tree Decorator
    document.querySelectorAll('#treeOrnamentPicker .orn-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        treeSelectedOrn = btn.dataset.orn;
        document.querySelectorAll('#treeOrnamentPicker .orn-btn').forEach(b => b.classList.toggle('active', b === btn));
      });
    });

    $('treeCanvas').addEventListener('click', (e) => {
      const canvas = $('treeCanvas');
      const rect = canvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
      const y = ((e.clientY - rect.top) / rect.height) * canvas.height;
      placedOrnaments.push({ x, y, icon: treeSelectedOrn });
      renderTreeCanvas();
    });

    ['treeSkySelect', 'treeLightsToggle', 'treeSnowmanToggle', 'treeGreetingInput'].forEach(id => {
      const el = $(id);
      if (el) {
        el.addEventListener('input', renderTreeCanvas);
        el.addEventListener('change', renderTreeCanvas);
      }
    });

    $('btnAutoDecorate').addEventListener('click', autoDecorateTree);
    $('btnUndoOrn').addEventListener('click', () => { placedOrnaments.pop(); renderTreeCanvas(); });
    $('btnResetTree').addEventListener('click', () => { placedOrnaments = []; renderTreeCanvas(); });
    $('btnDownloadTreeCard').addEventListener('click', () => {
      renderTreeCanvas();
      $('treeCanvas').toBlob((blob) => {
        if (!blob) return;
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'alltoolsinone-christmas-tree-card.png';
        document.body.appendChild(a);
        a.click();
        a.remove();
      }, 'image/png');
    });
    autoDecorateTree();
    setInterval(() => {
      if ($('panel-tree').classList.contains('active')) {
        treePhase = (treePhase + 1) % 4;
        renderTreeCanvas();
      }
    }, 900);

    // Snowball Pop
    try {
      $('popBest').textContent = String(parseInt(localStorage.getItem(popBestKey), 10) || 0);
    } catch (e) {}
    $('btnStartPop').addEventListener('click', startPopGame);
    renderPopBoard();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
