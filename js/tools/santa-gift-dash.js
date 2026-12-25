/**
 * AllToolsInOne — Santa's Rooftop Gift Dash & Chimney Dropper Arcade
 * Dual-mode HTML5 Canvas game with Web Audio bell synth & mobile touch controls
 */
(function () {
  'use strict';

  const W = 900;
  const H = 540;
  const BEST_KEY_CATCH = 'alltoolsinone_sgd_best_catch';
  const BEST_KEY_CHIMNEY = 'alltoolsinone_sgd_best_chimney';

  const $ = (id) => document.getElementById(id);

  let canvas, ctx;
  let audioCtx = null;
  let soundEnabled = true;

  let mode = 'catch'; // 'catch' | 'chimney'
  let difficulty = 'normal';
  let state = 'idle'; // 'idle' | 'playing' | 'paused' | 'gameover'

  let score = 0;
  let streak = 0;
  let level = 1;
  let lives = 3;
  let boostTimer = 0;
  let shakeTimer = 0;
  let spawnAccum = 0;
  let houseAccum = 0;
  let lastTime = 0;
  let animFrameId = null;

  const keys = { left: false, right: false };
  const sleigh = { x: W / 2, y: H - 62, width: 108, speed: 520, tilt: 0 };

  let drops = [];
  let houses = [];
  let parcels = [];
  let bursts = [];
  let bgFlakes = [];
  let stars = [];

  function initBackdrop() {
    stars = Array.from({ length: 42 }, () => ({
      x: Math.random() * W,
      y: Math.random() * (H * 0.58),
      r: 0.8 + Math.random() * 1.8,
      tw: Math.random() * Math.PI * 2
    }));
    bgFlakes = Array.from({ length: 65 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 1.5 + Math.random() * 2.8,
      vy: 28 + Math.random() * 48,
      vx: -12 + Math.random() * 24
    }));
  }

  function playTone(freq, dur, type, vol) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type || 'triangle';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(vol || 0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + (dur || 0.16));
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + (dur || 0.16));
    } catch (e) {}
  }

  function sfxCatch() {
    playTone(784, 0.11, 'sine', 0.09);
    setTimeout(() => playTone(1046.5, 0.14, 'sine', 0.08), 55);
  }
  function sfxStar() {
    playTone(880, 0.09, 'triangle', 0.09);
    setTimeout(() => playTone(1174, 0.1, 'triangle', 0.09), 65);
    setTimeout(() => playTone(1567, 0.16, 'sine', 0.09), 130);
  }
  function sfxHit() {
    playTone(170, 0.22, 'sawtooth', 0.08);
  }
  function sfxDrop() {
    playTone(440, 0.09, 'sine', 0.06);
  }

  function diffMult() {
    if (difficulty === 'chill') return 0.78;
    if (difficulty === 'blitz') return 1.32;
    return 1.0;
  }

  function getBest() {
    try {
      const k = mode === 'catch' ? BEST_KEY_CATCH : BEST_KEY_CHIMNEY;
      return parseInt(localStorage.getItem(k), 10) || 0;
    } catch (e) { return 0; }
  }

  function saveBest(val) {
    try {
      const k = mode === 'catch' ? BEST_KEY_CATCH : BEST_KEY_CHIMNEY;
      const cur = parseInt(localStorage.getItem(k), 10) || 0;
      if (val > cur) localStorage.setItem(k, String(val));
    } catch (e) {}
  }

  function getMultiplier() {
    if (streak >= 20) return 4;
    if (streak >= 12) return 3;
    if (streak >= 5) return 2;
    return 1;
  }

  function updateHud() {
    if (score > getBest()) saveBest(score);
    $('sgdScore').textContent = String(score);
    $('sgdBest').textContent = String(Math.max(score, getBest()));
    $('sgdStreak').textContent = `${streak} (${getMultiplier()}x)`;
    $('sgdLevel').textContent = String(level);
    $('sgdLives').textContent = lives > 0 ? '❤️'.repeat(lives) : '💔 0';
  }

  function addBurst(x, y, text, color) {
    bursts.push({ x, y, text, color: color || '#fde047', life: 0.95 });
  }

  function resetGame(startNow) {
    score = 0;
    streak = 0;
    level = 1;
    lives = 3;
    boostTimer = 0;
    shakeTimer = 0;
    spawnAccum = 0;
    houseAccum = 0;
    drops = [];
    parcels = [];
    bursts = [];
    houses = [];

    if (mode === 'catch') {
      sleigh.x = W / 2;
      sleigh.y = H - 64;
      sleigh.width = 112;
      sleigh.tilt = 0;
    } else {
      sleigh.x = 135;
      sleigh.y = 105;
      sleigh.width = 116;
      sleigh.tilt = 0;
      // Seed initial houses along bottom
      for (let i = 0; i < 4; i++) {
        houses.push(makeHouse(320 + i * 240));
      }
    }

    updateHud();
    if (startNow) {
      state = 'playing';
      $('sgdOverlay').classList.add('hidden');
      $('btnPauseGame').textContent = '⏸ Pause';
    } else {
      state = 'idle';
      showOverlay(
        mode === 'catch' ? "Ready to Pilot Santa's Sleigh?" : 'Ready for Rooftop Chimney Dropper?',
        mode === 'catch'
          ? 'Catch falling presents (+10), Stars (+50), and Cookies (+25 Wide Sleigh) while dodging icicles & coal. Use Left/Right arrows, mouse, or tap controls.'
          : 'Pilot above snowy village houses and press Spacebar, Click, or Drop Gift to drop wrapped presents straight down warm glowing chimneys (+30 Bullseye!).',
        mode === 'catch' ? '🎄 Start Sleigh Run' : '🏠 Launch Sleigh Flight'
      );
    }
  }

  function showOverlay(title, msg, btnText) {
    $('sgdOverlayTitle').textContent = title;
    $('sgdOverlayMsg').textContent = msg;
    $('btnStartGame').textContent = btnText || '▶ Play Again';
    $('sgdOverlay').classList.remove('hidden');
  }

  function makeHouse(xPos) {
    const hw = 128 + Math.random() * 44;
    const hh = 110 + Math.random() * 68;
    const roofColors = ['#7f1d1d', '#14532d', '#1e3a8a', '#581c87'];
    const wallColors = ['#fef3c7', '#e2e8f0', '#fed7aa', '#cbd5e1'];
    const chimOffset = 22 + Math.random() * (hw - 64);
    return {
      x: xPos,
      w: hw,
      h: hh,
      roofColor: roofColors[Math.floor(Math.random() * roofColors.length)],
      wallColor: wallColors[Math.floor(Math.random() * wallColors.length)],
      chimX: chimOffset,
      chimW: 36,
      hit: false
    };
  }

  function spawnFallingItem() {
    const roll = Math.random();
    let kind = 'gift';
    if (roll < 0.09) kind = 'star';
    else if (roll < 0.16) kind = 'cookie';
    else if (roll < 0.21 && lives < 4) kind = 'stocking';
    else if (roll < 0.44) kind = 'icicle';
    else if (roll < 0.56) kind = 'coal';

    const speedBase = (165 + level * 22 + Math.random() * 85) * diffMult();
    drops.push({
      x: 42 + Math.random() * (W - 84),
      y: -30,
      vy: speedBase,
      kind,
      rot: Math.random() * Math.PI * 2,
      vrot: -2 + Math.random() * 4
    });
  }

  function launchChimneyGift() {
    if (state !== 'playing') return;
    if (mode === 'chimney') {
      if (parcels.length >= 4) return;
      parcels.push({
        x: sleigh.x,
        y: sleigh.y + 22,
        vx: 55,
        vy: 60,
        rot: 0
      });
      sfxDrop();
    } else if (boostTimer <= 0 && streak >= 3) {
      // Quick sleigh dash nudge in Catch mode
      addBurst(sleigh.x, sleigh.y - 26, '💨 DASH!', '#7dd3fc');
      sfxDrop();
    }
  }

  function update(dt) {
    // Snow always drifts gently even when idle
    bgFlakes.forEach(f => {
      f.y += f.vy * dt;
      f.x += f.vx * dt;
      if (f.y > H) { f.y = -6; f.x = Math.random() * W; }
      if (f.x < -10) f.x = W + 6;
      if (f.x > W + 10) f.x = -6;
    });

    if (state !== 'playing') return;

    if (boostTimer > 0) boostTimer = Math.max(0, boostTimer - dt);
    if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);

    level = 1 + Math.floor(score / 180);

    // Move Santa sleigh
    const moveDir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    if (mode === 'catch') {
      sleigh.x += moveDir * sleigh.speed * dt;
      sleigh.tilt = moveDir * 0.08;
      const halfW = (boostTimer > 0 ? sleigh.width * 1.45 : sleigh.width) / 2;
      sleigh.x = Math.max(halfW + 10, Math.min(W - halfW - 10, sleigh.x));

      const interval = Math.max(0.28, (0.95 - level * 0.05) / diffMult());
      spawnAccum += dt;
      if (spawnAccum >= interval) {
        spawnAccum = 0;
        spawnFallingItem();
      }

      const catchRadius = (boostTimer > 0 ? sleigh.width * 1.45 : sleigh.width) * 0.54;
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.y += d.vy * dt;
        d.rot += d.vrot * dt;

        // Collision with sleigh basket
        if (Math.abs(d.y - sleigh.y) < 34 && Math.abs(d.x - sleigh.x) < catchRadius) {
          if (d.kind === 'gift') {
            streak++;
            const pts = 10 * getMultiplier();
            score += pts;
            addBurst(d.x, sleigh.y - 26, `+${pts}`, '#4ade80');
            sfxCatch();
          } else if (d.kind === 'star') {
            streak += 2;
            const pts = 50 * getMultiplier();
            score += pts;
            addBurst(d.x, sleigh.y - 30, `+${pts} 🌟`, '#fde047');
            sfxStar();
          } else if (d.kind === 'cookie') {
            streak++;
            score += 25;
            boostTimer = 8;
            addBurst(d.x, sleigh.y - 32, '🍪 WIDE SLEIGH!', '#fbbf24');
            sfxStar();
          } else if (d.kind === 'stocking') {
            score += 15;
            lives = Math.min(4, lives + 1);
            addBurst(d.x, sleigh.y - 32, '+1 HEART ❤️', '#f87171');
            sfxStar();
          } else {
            lives--;
            streak = 0;
            shakeTimer = 0.3;
            addBurst(d.x, sleigh.y - 26, 'OUCH! -1 ❤️', '#ef4444');
            sfxHit();
            if (lives <= 0) {
              endGame();
            }
          }
          drops.splice(i, 1);
          updateHud();
          continue;
        }

        if (d.y > H + 30) {
          if (d.kind === 'gift' || d.kind === 'star') {
            streak = Math.max(0, streak - 1);
            updateHud();
          }
          drops.splice(i, 1);
        }
      }
    } else {
      // Chimney Dropper Mode
      sleigh.x += moveDir * 320 * dt;
      sleigh.x = Math.max(70, Math.min(W * 0.55, sleigh.x));
      sleigh.y = 100 + Math.sin(performance.now() * 0.004) * 8;

      const worldSpeed = (165 + level * 18) * diffMult();
      for (let i = houses.length - 1; i >= 0; i--) {
        houses[i].x -= worldSpeed * dt;
        if (houses[i].x + houses[i].w < -30) {
          if (!houses[i].hit) {
            streak = 0;
            updateHud();
          }
          houses.splice(i, 1);
        }
      }

      if (!houses.length || (houses[houses.length - 1].x + houses[houses.length - 1].w < W - 80)) {
        houses.push(makeHouse(W + 40 + Math.random() * 120));
      }

      for (let i = parcels.length - 1; i >= 0; i--) {
        const p = parcels[i];
        p.vy += 470 * dt;
        p.x += (p.vx - worldSpeed * 0.35) * dt;
        p.y += p.vy * dt;
        p.rot += 3 * dt;

        let consumed = false;
        for (const h of houses) {
          const chimLeft = h.x + h.chimX;
          const chimRight = chimLeft + h.chimW;
          const roofTop = H - h.h;
          const chimTop = roofTop - 34;

          if (!h.hit && p.x >= chimLeft - 8 && p.x <= chimRight + 8 && p.y >= chimTop && p.y <= roofTop + 10) {
            h.hit = true;
            streak++;
            const pts = 30 * getMultiplier();
            score += pts;
            addBurst(chimLeft + h.chimW / 2, chimTop - 10, `BULLSEYE +${pts}!`, '#fde047');
            sfxStar();
            consumed = true;
            break;
          } else if (!h.hit && p.x >= h.x && p.x <= h.x + h.w && p.y >= roofTop && p.y <= H) {
            h.hit = true;
            score += 10;
            addBurst(p.x, roofTop - 8, 'ROOFTOP +10', '#93c5fd');
            sfxCatch();
            consumed = true;
            break;
          }
        }

        if (!consumed && p.y > H + 20) {
          streak = 0;
          lives--;
          sfxHit();
          addBurst(p.x, H - 30, 'MISSED STREET -1 ❤️', '#f87171');
          consumed = true;
          if (lives <= 0) endGame();
        }
        if (consumed) {
          parcels.splice(i, 1);
          updateHud();
        }
      }
    }

    for (let i = bursts.length - 1; i >= 0; i--) {
      bursts[i].y -= 36 * dt;
      bursts[i].life -= dt;
      if (bursts[i].life <= 0) bursts.splice(i, 1);
    }
  }

  function endGame() {
    state = 'gameover';
    saveBest(score);
    updateHud();
    showOverlay(
      '🎄 Shift Complete at the North Pole!',
      `Final Score: ${score} pts | Best: ${getBest()} pts | Reached Wave ${level}. Ready for another snowy run?`,
      '🔄 Play Again'
    );
  }

  function drawSantaSleigh(cx, cy, width, tilt, wideAura) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt || 0);

    if (wideAura) {
      ctx.fillStyle = 'rgba(251, 191, 36, 0.24)';
      ctx.beginPath();
      ctx.ellipse(0, 4, width * 0.72, 28, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Golden runners
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-width * 0.45, 22);
    ctx.lineTo(width * 0.42, 22);
    ctx.quadraticCurveTo(width * 0.56, 20, width * 0.54, 8);
    ctx.stroke();

    // Red sleigh body
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.roundRect(-width * 0.42, -4, width * 0.84, 24, [6, 12, 10, 10]);
    ctx.fill();
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Santa Emoji / Vector Rider + Gift Sack
    ctx.font = '26px "Apple Color Emoji","Segoe UI Emoji",sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🎅', -12, -13);
    ctx.font = '22px "Apple Color Emoji","Segoe UI Emoji",sans-serif';
    ctx.fillText('🎁', 18, -11);

    ctx.restore();
  }

  function render() {
    ctx.save();
    if (shakeTimer > 0) {
      ctx.translate((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9);
    }

    // Night Sky Gradient
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#071326');
    sky.addColorStop(0.65, '#0f2942');
    sky.addColorStop(1, '#1e3a5f');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Full Glowing Moon
    ctx.fillStyle = 'rgba(254, 249, 195, 0.14)';
    ctx.beginPath();
    ctx.arc(W - 110, 86, 54, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef9c3';
    ctx.beginPath();
    ctx.arc(W - 110, 86, 33, 0, Math.PI * 2);
    ctx.fill();

    // Twinkling Stars
    const now = performance.now() * 0.003;
    stars.forEach(s => {
      const a = 0.4 + 0.5 * Math.sin(now + s.tw);
      ctx.fillStyle = `rgba(255,255,255,${a.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Distant Snowy Pine Ridge
    ctx.fillStyle = '#0f2738';
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 45) {
      const peak = H - 70 - Math.abs(Math.sin(x * 0.013)) * 55;
      ctx.lineTo(x, peak);
    }
    ctx.lineTo(W, H);
    ctx.fill();

    if (mode === 'catch') {
      // Snowy ground strip
      ctx.fillStyle = '#f1f5f9';
      ctx.fillRect(0, H - 30, W, 30);

      // Draw Falling Items
      drops.forEach(d => {
        ctx.save();
        ctx.translate(d.x, d.y);
        ctx.rotate(d.rot * 0.3);
        ctx.font = d.kind === 'star' ? '34px "Apple Color Emoji","Segoe UI Emoji",sans-serif' : '30px "Apple Color Emoji","Segoe UI Emoji",sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const sym = d.kind === 'gift' ? '🎁' : (d.kind === 'star' ? '🌟' : (d.kind === 'cookie' ? '🍪' : (d.kind === 'stocking' ? '🧦' : (d.kind === 'icicle' ? '🧊' : '🪨'))));
        ctx.fillText(sym, 0, 0);
        ctx.restore();
      });
    } else {
      // Village Houses & Chimneys
      houses.forEach(h => {
        const yTop = H - h.h;
        // Brick Chimney
        const cx = h.x + h.chimX;
        ctx.fillStyle = '#991b1b';
        ctx.fillRect(cx, yTop - 34, h.chimW, 38);
        ctx.fillStyle = h.hit ? '#22c55e' : '#fde047';
        ctx.fillRect(cx - 3, yTop - 38, h.chimW + 6, 7);

        // House Body
        ctx.fillStyle = h.wallColor;
        ctx.fillRect(h.x, yTop, h.w, h.h);

        // Pitched Snow Roof
        ctx.fillStyle = h.roofColor;
        ctx.beginPath();
        ctx.moveTo(h.x - 10, yTop + 4);
        ctx.lineTo(h.x + h.w / 2, yTop - 28);
        ctx.lineTo(h.x + h.w + 10, yTop + 4);
        ctx.closePath();
        ctx.fill();

        // Warm Glowing Windows
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(h.x + 18, yTop + 28, 26, 26);
        ctx.fillRect(h.x + h.w - 44, yTop + 28, 26, 26);
      });

      // Falling Parcels
      parcels.forEach(p => {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot * 0.25);
        ctx.font = '28px "Apple Color Emoji","Segoe UI Emoji",sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🎁', 0, 0);
        ctx.restore();
      });
    }

    drawSantaSleigh(sleigh.x, sleigh.y, boostTimer > 0 ? sleigh.width * 1.45 : sleigh.width, sleigh.tilt, boostTimer > 0);

    // Floating Snowflakes overlay
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    bgFlakes.forEach(f => {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Popups
    bursts.forEach(b => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, b.life);
      ctx.font = '800 17px Poppins, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = b.color;
      ctx.fillText(b.text, b.x, b.y);
      ctx.restore();
    });

    ctx.restore();
  }

  function loop(ts) {
    if (!lastTime) lastTime = ts;
    const dt = Math.min(0.05, (ts - lastTime) / 1000);
    lastTime = ts;
    update(dt);
    render();
    animFrameId = requestAnimationFrame(loop);
  }

  function init() {
    canvas = $('sgdCanvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    initBackdrop();
    resetGame(false);

    document.querySelectorAll('.sgd-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.mode;
        document.querySelectorAll('.sgd-mode-btn').forEach(b => b.classList.toggle('active', b === btn));
        resetGame(false);
      });
    });

    $('sgdDifficulty').addEventListener('change', (e) => {
      difficulty = e.target.value;
    });

    $('btnStartGame').addEventListener('click', () => {
      resetGame(true);
    });

    $('btnPauseGame').addEventListener('click', () => {
      if (state === 'playing') {
        state = 'paused';
        $('btnPauseGame').textContent = '▶ Resume';
        showOverlay('⏸ North Pole Pause', 'Hot cocoa break! Click Resume or press P to continue.', '▶ Resume');
      } else if (state === 'paused') {
        state = 'playing';
        $('btnPauseGame').textContent = '⏸ Pause';
        $('sgdOverlay').classList.add('hidden');
      }
    });

    $('btnToggleSound').addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      $('btnToggleSound').textContent = soundEnabled ? '🔊 Sound: On' : '🔇 Sound: Off';
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') { keys.left = true; }
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') { keys.right = true; }
      if ((e.key === ' ' || e.key === 'ArrowDown') && state === 'playing') {
        e.preventDefault();
        launchChimneyGift();
      }
      if (e.key.toLowerCase() === 'p' && (state === 'playing' || state === 'paused')) {
        $('btnPauseGame').click();
      }
    });
    window.addEventListener('keyup', (e) => {
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') { keys.left = false; }
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') { keys.right = false; }
    });

    // Pointer / Touch direct control
    const handlePointer = (clientX) => {
      if (state !== 'playing') return;
      const rect = canvas.getBoundingClientRect();
      const nx = ((clientX - rect.left) / rect.width) * W;
      if (mode === 'catch') {
        sleigh.x = Math.max(60, Math.min(W - 60, nx));
      }
    };
    canvas.addEventListener('mousemove', (e) => handlePointer(e.clientX));
    canvas.addEventListener('click', () => {
      if (state === 'playing' && mode === 'chimney') launchChimneyGift();
    });
    canvas.addEventListener('touchmove', (e) => {
      if (e.touches[0]) handlePointer(e.touches[0].clientX);
    }, { passive: true });
    canvas.addEventListener('touchstart', () => {
      if (state === 'playing' && mode === 'chimney') launchChimneyGift();
    }, { passive: true });

    // On-screen Touch Buttons
    const bindHold = (btnId, dirKey) => {
      const btn = $(btnId);
      if (!btn) return;
      btn.addEventListener('mousedown', () => { keys[dirKey] = true; });
      btn.addEventListener('mouseup', () => { keys[dirKey] = false; });
      btn.addEventListener('mouseleave', () => { keys[dirKey] = false; });
      btn.addEventListener('touchstart', (e) => { e.preventDefault(); keys[dirKey] = true; });
      btn.addEventListener('touchend', () => { keys[dirKey] = false; });
    };
    bindHold('btnTouchLeft', 'left');
    bindHold('btnTouchRight', 'right');
    $('btnTouchAction').addEventListener('click', launchChimneyGift);

    animFrameId = requestAnimationFrame(loop);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
