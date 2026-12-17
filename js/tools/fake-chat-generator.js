/* ═══════════════════════════════════════════════════
   AllToolsInOne — Fake Chat Generator (2x Canvas Engine)
   WhatsApp • iMessage • Instagram DM • Discord
   ═══════════════════════════════════════════════════ */

(function () {
  'use strict';

  const canvas = document.getElementById('chatPreviewCanvas');
  const ctx = canvas.getContext('2d');

  const platformTabs = document.getElementById('platformTabs');
  const chatContactName = document.getElementById('chatContactName');
  const chatContactStatus = document.getElementById('chatContactStatus');
  const chatTheme = document.getElementById('chatTheme');
  const chatClock = document.getElementById('chatClock');
  const chatBattery = document.getElementById('chatBattery');
  const chatAvatarInput = document.getElementById('chatAvatarInput');
  const chatShowStatusBar = document.getElementById('chatShowStatusBar');
  const chatVerifiedCheck = document.getElementById('chatVerifiedCheck');

  const newMsgSender = document.getElementById('newMsgSender');
  const newMsgTime = document.getElementById('newMsgTime');
  const newMsgReaction = document.getElementById('newMsgReaction');
  const newMsgText = document.getElementById('newMsgText');
  const newMsgRead = document.getElementById('newMsgRead');
  const btnAddChatMsg = document.getElementById('btnAddChatMsg');
  const btnLoadSampleChat = document.getElementById('btnLoadSampleChat');
  const messagesListContainer = document.getElementById('messagesListContainer');
  const msgCountLabel = document.getElementById('msgCountLabel');
  const btnDownloadChatPng = document.getElementById('btnDownloadChatPng');
  const btnCopyChatPng = document.getElementById('btnCopyChatPng');

  let platform = 'whatsapp';
  let avatarImg = null;

  const DEFAULT_MESSAGES = [
    { sender: 'them', text: 'Hey! Did you launch the new website tools today?', time: '10:41 AM', read: true, reaction: '' },
    { sender: 'me', text: 'Yes! Added PDF Compressor, Code to Image, Glassmorphism & Fake Chat right now 🚀', time: '10:42 AM', read: true, reaction: '🔥' },
    { sender: 'them', text: 'Whoa that exports without any watermark?! Let me test it.', time: '10:43 AM', read: true, reaction: '❤️' },
    { sender: 'me', text: '100% free & crisp 2x Retina PNG right in the browser.', time: '10:44 AM', read: true, reaction: '' }
  ];

  let messages = DEFAULT_MESSAGES.map(m => ({ ...m }));

  const PLATFORM_DEFAULTS = {
    whatsapp: { status: 'online', theme: 'light' },
    imessage: { status: 'iMessage', theme: 'light' },
    instagram: { status: 'Active now', theme: 'light' },
    discord: { status: '#general-chat', theme: 'dark' }
  };

  platformTabs.querySelectorAll('.plat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      platformTabs.querySelectorAll('.plat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      platform = btn.dataset.plat;
      const def = PLATFORM_DEFAULTS[platform];
      if (def) {
        chatContactStatus.value = def.status;
        chatTheme.value = def.theme;
      }
      renderAll();
    });
  });

  [chatContactName, chatContactStatus, chatTheme, chatClock, chatBattery, chatShowStatusBar, chatVerifiedCheck].forEach(el => {
    el.addEventListener('input', renderAll);
    el.addEventListener('change', renderAll);
  });

  chatAvatarInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const im = new Image();
      im.onload = () => { avatarImg = im; renderAll(); };
      im.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });

  btnAddChatMsg.addEventListener('click', () => {
    const text = (newMsgText.value || '').trim();
    if (!text) {
      if (window.showToast) window.showToast('Please enter message text first.', 'warning');
      return;
    }
    messages.push({
      sender: newMsgSender.value,
      text,
      time: newMsgTime.value.trim() || '10:45 AM',
      read: !!newMsgRead.checked,
      reaction: newMsgReaction.value
    });
    newMsgText.value = '';
    renderAll();
  });

  btnLoadSampleChat.addEventListener('click', () => {
    messages = DEFAULT_MESSAGES.map(m => ({ ...m }));
    renderAll();
  });

  function roundRectPath(c, x, y, w, h, r) {
    const rad = typeof r === 'number' ? [r, r, r, r] : r;
    c.beginPath();
    c.moveTo(x + rad[0], y);
    c.lineTo(x + w - rad[1], y);
    c.quadraticCurveTo(x + w, y, x + w, y + rad[1]);
    c.lineTo(x + w, y + h - rad[2]);
    c.quadraticCurveTo(x + w, y + h, x + w - rad[2], y + h);
    c.lineTo(x + rad[3], y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - rad[3]);
    c.lineTo(x, y + rad[0]);
    c.quadraticCurveTo(x, y, x + rad[0], y);
    c.closePath();
  }

  function wrapLines(c, text, maxWidth) {
    const paragraphs = String(text || '').split('\n');
    const lines = [];
    for (const para of paragraphs) {
      const words = para.split(' ');
      let curr = '';
      for (const word of words) {
        if (!word && curr === '') continue;
        const candidate = curr ? curr + ' ' + word : word;
        if (c.measureText(candidate).width <= maxWidth) {
          curr = candidate;
        } else {
          if (curr) lines.push(curr);
          if (c.measureText(word).width <= maxWidth) {
            curr = word;
          } else {
            // Hard break overly long tokens/URLs
            let chunk = '';
            for (const ch of word) {
              if (c.measureText(chunk + ch).width > maxWidth) {
                lines.push(chunk);
                chunk = ch;
              } else {
                chunk += ch;
              }
            }
            curr = chunk;
          }
        }
      }
      lines.push(curr);
    }
    return lines.length ? lines : [''];
  }

  function drawAvatar(x, y, radius, name, bgColor) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    if (avatarImg) {
      const size = Math.min(avatarImg.width, avatarImg.height);
      const sx = (avatarImg.width - size) / 2;
      const sy = (avatarImg.height - size) / 2;
      ctx.drawImage(avatarImg, sx, sy, size, size, x - radius, y - radius, radius * 2, radius * 2);
    } else {
      ctx.fillStyle = bgColor || '#6366f1';
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      ctx.fillStyle = '#ffffff';
      ctx.font = `700 ${Math.round(radius * 0.9)}px Inter, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const initial = (name || 'U').trim().charAt(0).toUpperCase();
      ctx.fillText(initial, x, y + 1);
    }
    ctx.restore();
  }

  function drawVerifiedBadge(x, y, color) {
    ctx.save();
    ctx.fillStyle = color || '#3b82f6';
    ctx.beginPath();
    ctx.arc(x, y, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 5, y);
    ctx.lineTo(x - 1, y + 4);
    ctx.lineTo(x + 6, y - 4);
    ctx.stroke();
    ctx.restore();
  }

  function drawCanvasChat() {
    const W = 780; // Logical 2x width (390pt * 2)
    const isDark = chatTheme.value === 'dark' || platform === 'discord';
    const showStatus = !!chatShowStatusBar.checked;
    const contactName = chatContactName.value.trim() || 'User';
    const contactStatus = chatContactStatus.value.trim() || 'online';
    const clockStr = chatClock.value.trim() || '10:45';
    const battVal = Math.max(5, Math.min(100, parseInt(chatBattery.value, 10) || 88));

    ctx.font = '400 28px Inter, system-ui, sans-serif';

    const statusBarH = showStatus ? 70 : 0;
    const headerH = platform === 'imessage' ? 148 : 118;
    const footerH = 112;
    const bodyTopPad = 28;
    const bodyBotPad = 28;
    const maxBubbleTextW = platform === 'discord' ? 560 : 470;
    const lineH = 38;

    // Pre-measure total height dynamically so thread never clips
    const measured = messages.map((m) => {
      ctx.font = platform === 'discord'
        ? '400 27px Inter, system-ui, sans-serif'
        : '400 28px Inter, system-ui, sans-serif';
      const lines = wrapLines(ctx, m.text, maxBubbleTextW);
      if (platform === 'discord') {
        const h = 44 + lines.length * lineH + (m.reaction ? 36 : 0) + 22;
        return { lines, h };
      }
      let maxLineW = 0;
      for (const ln of lines) {
        const w = ctx.measureText(ln).width;
        if (w > maxLineW) maxLineW = w;
      }
      const metaW = platform === 'whatsapp' ? 128 : 0;
      const bubbleW = Math.min(540, Math.max(150, Math.ceil(maxLineW) + 46 + (lines.length === 1 ? metaW : 0)));
      const bubbleH = lines.length * lineH + (platform === 'whatsapp' ? 40 : 28);
      const extraReact = m.reaction ? 26 : 0;
      const extraStatus = platform === 'imessage' && m.sender === 'me' ? 24 : 0;
      return { lines, bubbleW, bubbleH, rowH: bubbleH + extraReact + extraStatus + 18 };
    });

    const contentH = measured.reduce((acc, it) => acc + (it.rowH || it.h), 0);
    const totalH = Math.max(960, statusBarH + headerH + bodyTopPad + contentH + bodyBotPad + footerH);
    canvas.width = W;
    canvas.height = totalH;

    // Palette per platform
    let bgColor = '#efeae2';
    let headerBg = '#075e54';
    let headerFg = '#ffffff';
    let footerBg = '#f0f2f5';
    if (platform === 'whatsapp') {
      bgColor = isDark ? '#0b141a' : '#efeae2';
      headerBg = isDark ? '#202c33' : '#008069';
      footerBg = isDark ? '#202c33' : '#f0f2f5';
    } else if (platform === 'imessage') {
      bgColor = isDark ? '#000000' : '#ffffff';
      headerBg = isDark ? '#1c1c1e' : '#f5f5f7';
      headerFg = isDark ? '#ffffff' : '#111827';
      footerBg = isDark ? '#000000' : '#ffffff';
    } else if (platform === 'instagram') {
      bgColor = isDark ? '#000000' : '#ffffff';
      headerBg = isDark ? '#121212' : '#ffffff';
      headerFg = isDark ? '#ffffff' : '#111827';
      footerBg = isDark ? '#000000' : '#ffffff';
    } else if (platform === 'discord') {
      bgColor = '#313338';
      headerBg = '#2b2d31';
      headerFg = '#f2f3f5';
      footerBg = '#313338';
    }

    // 1. Wallpaper background
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, W, totalH);

    // Subtle WhatsApp geometric wallpaper texture
    if (platform === 'whatsapp') {
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.025)' : 'rgba(120,100,80,0.05)';
      ctx.lineWidth = 2;
      for (let gx = 40; gx < W; gx += 120) {
        for (let gy = statusBarH + headerH + 40; gy < totalH - footerH; gy += 120) {
          ctx.beginPath();
          ctx.arc(gx, gy, 18, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    // 2. Top Header & Status Bar
    ctx.fillStyle = headerBg;
    ctx.fillRect(0, 0, W, statusBarH + headerH);

    const statusBarFg = platform === 'whatsapp' ? '#ffffff' : headerFg;
    if (showStatus) {
      ctx.fillStyle = statusBarFg;
      ctx.font = '700 26px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(clockStr, 36, 36);

      // Signal bars + WiFi + Battery
      const bx = W - 104;
      const by = 24;
      ctx.fillRect(bx - 64, by + 14, 7, 10);
      ctx.fillRect(bx - 52, by + 9, 7, 15);
      ctx.fillRect(bx - 40, by + 4, 7, 20);
      ctx.fillRect(bx - 28, by, 7, 24);
      ctx.strokeStyle = statusBarFg;
      ctx.lineWidth = 2.5;
      roundRectPath(ctx, bx, by + 2, 48, 22, 5);
      ctx.stroke();
      ctx.fillRect(bx + 50, by + 8, 4, 10);
      ctx.fillStyle = battVal <= 20 ? '#ef4444' : statusBarFg;
      ctx.fillRect(bx + 4, by + 6, Math.round((40 * battVal) / 100), 14);
    }

    // Header Content per Platform
    const hy = statusBarH;
    if (platform === 'imessage') {
      ctx.fillStyle = '#007aff';
      ctx.font = '600 34px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('‹', 28, hy + 72);
      drawAvatar(W / 2, hy + 52, 34, contactName, '#64748b');
      ctx.fillStyle = headerFg;
      ctx.font = '700 25px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(contactName + (chatVerifiedCheck.checked ? ' ✓' : ''), W / 2, hy + 114);
      ctx.fillStyle = 'rgba(0,0,0,0.08)';
      ctx.fillRect(0, hy + headerH - 1, W, 1);
    } else if (platform === 'discord') {
      ctx.fillStyle = headerFg;
      ctx.font = '700 30px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('☰   #  ' + contactName.toLowerCase().replace(/\s+/g, '-'), 32, hy + headerH / 2);
      ctx.fillStyle = '#1e1f22';
      ctx.fillRect(0, hy + headerH - 2, W, 2);
    } else {
      ctx.fillStyle = headerFg;
      ctx.font = '600 36px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('←', 28, hy + headerH / 2);
      drawAvatar(108, hy + headerH / 2, 34, contactName, platform === 'whatsapp' ? '#128c7e' : '#e1306c');

      ctx.fillStyle = headerFg;
      ctx.font = '700 29px Inter, sans-serif';
      ctx.fillText(contactName, 160, hy + headerH / 2 - 14);
      if (chatVerifiedCheck.checked) {
        const nw = ctx.measureText(contactName).width;
        drawVerifiedBadge(160 + nw + 18, hy + headerH / 2 - 14, platform === 'whatsapp' ? '#38bdf8' : '#3b82f6');
      }
      ctx.font = '400 22px Inter, sans-serif';
      ctx.fillStyle = platform === 'whatsapp' ? 'rgba(255,255,255,0.82)' : '#737373';
      ctx.fillText(contactStatus, 160, hy + headerH / 2 + 18);

      // Video / Call icons on right
      ctx.fillStyle = headerFg;
      ctx.font = '500 28px Inter, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(platform === 'whatsapp' ? '📹    📞    ⋮' : '📞    📹', W - 28, hy + headerH / 2);
      if (platform === 'instagram') {
        ctx.fillStyle = isDark ? '#262626' : '#e5e7eb';
        ctx.fillRect(0, hy + headerH - 1.5, W, 1.5);
      }
    }

    // 3. Draw Message Bubbles
    let curY = statusBarH + headerH + bodyTopPad;
    messages.forEach((m, idx) => {
      const info = measured[idx];
      if (platform === 'discord') {
        const isMe = m.sender === 'me';
        const author = isMe ? 'You' : contactName;
        const avatarCol = isMe ? '#5865f2' : '#ed4245';
        drawAvatar(56, curY + 32, 32, author, avatarCol);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.font = '700 26px Inter, sans-serif';
        ctx.fillStyle = isMe ? '#949cf7' : '#f29f8a';
        ctx.fillText(author, 108, curY + 22);
        const aw = ctx.measureText(author).width;
        ctx.fillStyle = '#949ba4';
        ctx.font = '400 20px Inter, sans-serif';
        ctx.fillText('Today at ' + m.time, 108 + aw + 14, curY + 22);

        ctx.fillStyle = '#dbdee1';
        ctx.font = '400 27px Inter, system-ui, sans-serif';
        info.lines.forEach((ln, li) => {
          ctx.fillText(ln, 108, curY + 60 + li * lineH);
        });
        if (m.reaction) {
          const ry = curY + 62 + info.lines.length * lineH;
          ctx.fillStyle = '#2b2d31';
          roundRectPath(ctx, 108, ry - 16, 72, 32, 10);
          ctx.fill();
          ctx.strokeStyle = '#5865f2';
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.font = '600 20px Inter, sans-serif';
          ctx.fillText(m.reaction + ' 1', 122, ry + 1);
        }
        curY += info.h;
        return;
      }

      const isMe = m.sender === 'me';
      const bw = info.bubbleW;
      const bh = info.bubbleH;
      const bx = isMe ? W - 26 - bw : (platform === 'instagram' ? 88 : 26);

      if (!isMe && platform === 'instagram') {
        drawAvatar(48, curY + bh - 22, 22, contactName, '#e1306c');
      }

      // Bubble fill & colors
      if (platform === 'whatsapp') {
        ctx.fillStyle = isMe
          ? (isDark ? '#005c4b' : '#d9fdd3')
          : (isDark ? '#202c33' : '#ffffff');
      } else if (platform === 'imessage') {
        ctx.fillStyle = isMe
          ? '#007aff'
          : (isDark ? '#262629' : '#e9e9eb');
      } else {
        if (isMe) {
          const grad = ctx.createLinearGradient(bx, curY, bx + bw, curY + bh);
          grad.addColorStop(0, '#6366f1');
          grad.addColorStop(1, '#a855f7');
          ctx.fillStyle = grad;
        } else {
          ctx.fillStyle = isDark ? '#262626' : '#efefef';
        }
      }

      roundRectPath(ctx, bx, curY, bw, bh, platform === 'whatsapp' ? 18 : 28);
      ctx.fill();

      // Text inside bubble
      let textColor = isDark ? '#f8fafc' : '#111827';
      if (platform === 'imessage' && isMe) textColor = '#ffffff';
      if (platform === 'instagram' && isMe) textColor = '#ffffff';
      ctx.fillStyle = textColor;
      ctx.font = '400 28px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      info.lines.forEach((ln, li) => {
        ctx.fillText(ln, bx + 22, curY + 14 + li * lineH);
      });

      // WhatsApp Timestamp + Blue Ticks
      if (platform === 'whatsapp') {
        ctx.font = '500 19px Inter, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillStyle = isDark ? 'rgba(255,255,255,0.6)' : '#667781';
        const tickStr = isMe ? (m.read ? '  ✓✓' : '  ✓✓') : '';
        const tx = bx + bw - 18;
        const ty = curY + bh - 26;
        if (isMe) {
          ctx.fillStyle = m.read ? '#34b7f1' : '#8696a0';
          ctx.fillText('✓✓', tx, ty);
          ctx.fillStyle = isDark ? 'rgba(255,255,255,0.6)' : '#667781';
          ctx.fillText(m.time, tx - 30, ty);
        } else {
          ctx.fillText(m.time, tx, ty);
        }
        ctx.textAlign = 'left';
      }

      // iMessage Read/Delivered Label below last/sender bubble
      if (platform === 'imessage' && isMe) {
        ctx.font = '600 19px Inter, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillStyle = '#8e8e93';
        ctx.fillText(m.read ? `Read ${m.time}` : 'Delivered', W - 30, curY + bh + 6);
        ctx.textAlign = 'left';
      }

      // Emoji Reaction Pill
      if (m.reaction) {
        const pillX = isMe ? bx + 12 : bx + bw - 54;
        const pillY = curY + bh - 12;
        ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
        roundRectPath(ctx, pillX, pillY, 44, 34, 17);
        ctx.fill();
        ctx.strokeStyle = isDark ? '#334155' : '#e2e8f0';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.font = '22px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(m.reaction, pillX + 22, pillY + 17);
      }

      curY += info.rowH;
    });

    // 4. Bottom Input Bar
    const fy = totalH - footerH;
    ctx.fillStyle = footerBg;
    ctx.fillRect(0, fy, W, footerH);
    const pillBg = platform === 'discord'
      ? '#383a40'
      : (isDark ? '#2a3942' : (platform === 'whatsapp' ? '#ffffff' : '#f2f2f7'));
    ctx.fillStyle = pillBg;
    roundRectPath(ctx, 24, fy + 22, W - 128, 64, 32);
    ctx.fill();
    ctx.fillStyle = '#8e8e93';
    ctx.font = '400 25px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(platform === 'discord' ? `Message #${contactName.toLowerCase()}` : 'Message…', 54, fy + 54);

    // Send / Mic Circle
    ctx.fillStyle = platform === 'whatsapp' ? '#00a884' : (platform === 'discord' ? '#5865f2' : '#007aff');
    ctx.beginPath();
    ctx.arc(W - 58, fy + 54, 31, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 26px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(platform === 'whatsapp' ? '➤' : '↑', W - 58, fy + 55);
  }

  function renderMessagesList() {
    msgCountLabel.textContent = String(messages.length);
    messagesListContainer.innerHTML = messages.map((m, idx) => `
      <div class="msg-row-item">
        <span class="msg-badge-who" style="background:${m.sender === 'me' ? '#dcfce7' : '#e0e7ff'}; color:${m.sender === 'me' ? '#166534' : '#3730a3'};">
          ${m.sender === 'me' ? 'Me' : 'Them'}
        </span>
        <span style="flex:1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${escapeAttr(m.text)}">${escapeAttr(m.text)}</span>
        <span style="font-size:11px; color:var(--gray-500);">${escapeAttr(m.time)}</span>
        <button type="button" class="btn btn-outline btn-sm" data-action="swap" data-idx="${idx}" title="Swap Left/Right" style="padding:2px 6px; font-size:11px;">⇄</button>
        <button type="button" class="btn btn-outline btn-sm" data-action="del" data-idx="${idx}" title="Remove" style="padding:2px 6px; font-size:11px; color:#dc2626;">✕</button>
      </div>
    `).join('');
  }

  messagesListContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const idx = parseInt(btn.dataset.idx, 10);
    if (btn.dataset.action === 'del') {
      messages.splice(idx, 1);
      renderAll();
    } else if (btn.dataset.action === 'swap') {
      messages[idx].sender = messages[idx].sender === 'me' ? 'them' : 'me';
      renderAll();
    }
  });

  function escapeAttr(str) {
    return String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function renderAll() {
    renderMessagesList();
    drawCanvasChat();
  }

  btnDownloadChatPng.addEventListener('click', () => {
    canvas.toBlob((blob) => {
      if (!blob) return;
      if (window.downloadFile) window.downloadFile(blob, `${platform}_chat_mockup.png`);
      else {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${platform}_chat_mockup ( alltoolsinone ).png`;
        a.click();
      }
      if (window.showToast) window.showToast('2x HD Chat PNG downloaded!', 'success');
    }, 'image/png');
  });

  btnCopyChatPng.addEventListener('click', () => {
    canvas.toBlob(async (blob) => {
      if (!blob || !navigator.clipboard || !window.ClipboardItem) {
        if (window.showToast) window.showToast('Clipboard image copy unavailable — use Download PNG.', 'warning');
        return;
      }
      try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        if (window.showToast) window.showToast('Copied PNG to clipboard!', 'success');
      } catch (e) {
        if (window.showToast) window.showToast('Clipboard permission denied — click Download PNG.', 'warning');
      }
    }, 'image/png');
  });

  renderAll();
})();
