/* ═══════════════════════════════════════════════════
   AllToolsInOne — Live Regex Tester & Replace Studio
   ═══════════════════════════════════════════════════ */

(function () {
  'use strict';

  const rxPattern = document.getElementById('rxPattern');
  const rxFlagsWrap = document.getElementById('rxFlags');
  const rxPresetSelect = document.getElementById('rxPresetSelect');
  const rxStatusLine = document.getElementById('rxStatusLine');
  const rxTokensBar = document.getElementById('rxTokensBar');
  const rxTestStr = document.getElementById('rxTestStr');
  const rxHighlightOut = document.getElementById('rxHighlightOut');
  const rxMatchCountBadge = document.getElementById('rxMatchCountBadge');
  const rxMatchesList = document.getElementById('rxMatchesList');
  const rxReplacePattern = document.getElementById('rxReplacePattern');
  const rxReplaceOut = document.getElementById('rxReplaceOut');
  const btnCopyRegex = document.getElementById('btnCopyRegex');
  const btnCopyReplaced = document.getElementById('btnCopyReplaced');

  const PRESETS = {
    email: {
      pat: '([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})',
      flags: 'gm',
      sample: 'Contact support@alltoolsinone.com or billing.team@company.co.in for invoice #8492.\nInvalid sample: user@@bad',
      rep: '$1 [at] $2'
    },
    url: {
      pat: 'https?:\\/\\/(?:www\\.)?([a-zA-Z0-9-]+\\.[a-zA-Z]{2,}(?:\\/[^\\s]*)?)',
      flags: 'gi',
      sample: 'Visit https://alltoolsinone.com/tools/pdf-compressor.html and http://example.org/docs today.',
      rep: '[$1]'
    },
    pan: {
      pat: '\\b([A-Z]{5}[0-9]{4}[A-Z])\\b',
      flags: 'g',
      sample: 'Verified PAN IDs: ABCDE1234F, BNZAA2318J (Invalid: 12345ABCD1)',
      rep: 'PAN:$1'
    },
    aadhaar: {
      pat: '\\b([2-9][0-9]{3}\\s?[0-9]{4}\\s?[0-9]{4})\\b',
      flags: 'g',
      sample: 'Demo Aadhaar formats: 2456 7890 1234 and 398123456789 (note: cannot start with 0/1: 0123 4567 8901)',
      rep: 'XXXX-XXXX'
    },
    gstin: {
      pat: '\\b([0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z])\\b',
      flags: 'g',
      sample: 'Seller GSTIN: 07AABCU9603R1ZM | Buyer GSTIN: 27AADCB2230M1Z2',
      rep: 'GST:$1'
    },
    ipv4: {
      pat: '\\b((?:25[0-5]|2[0-4]\\d|1?\\d?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)\\b',
      flags: 'g',
      sample: 'Server logs: 192.168.1.1 allowed, 10.0.0.45 pinged, 999.999.1.1 rejected.',
      rep: '[IP_REDACTED]'
    },
    date: {
      pat: '\\b(\\d{4})-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])\\b',
      flags: 'g',
      sample: 'Release Dates: 2026-12-17 and 2027-01-05 (bad: 2026-15-99)',
      rep: '$3/$2/$1'
    },
    strong_pw: {
      pat: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&#]).{8,}$',
      flags: 'gm',
      sample: 'weakpass\nStrong#2026!\nOnlyLower123\nUltraSafe@99',
      rep: 'VALID_PASS'
    }
  };

  rxTestStr.value = PRESETS.email.sample;

  function getActiveFlags() {
    let f = '';
    rxFlagsWrap.querySelectorAll('.flag-btn.active').forEach(b => { f += b.dataset.flag; });
    return f;
  }

  function setFlags(flagStr) {
    rxFlagsWrap.querySelectorAll('.flag-btn').forEach(b => {
      b.classList.toggle('active', flagStr.includes(b.dataset.flag));
    });
  }

  rxFlagsWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.flag-btn');
    if (!btn) return;
    btn.classList.toggle('active');
    evaluate();
  });

  rxPresetSelect.addEventListener('change', () => {
    const p = PRESETS[rxPresetSelect.value];
    if (!p) return;
    rxPattern.value = p.pat;
    setFlags(p.flags);
    rxTestStr.value = p.sample;
    rxReplacePattern.value = p.rep;
    evaluate();
  });

  rxTokensBar.addEventListener('click', (e) => {
    const chip = e.target.closest('.token-chip');
    if (!chip) return;
    const tok = chip.dataset.tok || '';
    const start = rxPattern.selectionStart ?? rxPattern.value.length;
    const end = rxPattern.selectionEnd ?? start;
    rxPattern.value = rxPattern.value.slice(0, start) + tok + rxPattern.value.slice(end);
    rxPattern.focus();
    evaluate();
  });

  function escHtml(s) {
    return String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function evaluate() {
    const pat = rxPattern.value;
    const flags = getActiveFlags();
    const text = rxTestStr.value || '';

    if (!pat) {
      rxStatusLine.style.color = '#64748b';
      rxStatusLine.textContent = 'Enter a regex pattern above to match';
      rxHighlightOut.textContent = text;
      rxMatchesList.textContent = 'No pattern.';
      rxMatchCountBadge.textContent = '0';
      rxReplaceOut.textContent = text;
      return;
    }

    let rx;
    try {
      rx = new RegExp(pat, flags);
    } catch (err) {
      rxStatusLine.style.color = '#dc2626';
      rxStatusLine.textContent = '⚠️ Syntax Error: ' + err.message;
      rxHighlightOut.textContent = text;
      rxMatchesList.innerHTML = `<span style="color:#dc2626;">${escHtml(err.message)}</span>`;
      rxMatchCountBadge.textContent = '0';
      rxReplaceOut.textContent = text;
      return;
    }

    const matches = [];
    const maxCap = 500;
    if (flags.includes('g')) {
      let m;
      while ((m = rx.exec(text)) !== null && matches.length < maxCap) {
        matches.push({ index: m.index, text: m[0], groups: m.slice(1) });
        if (m[0].length === 0) rx.lastIndex++;
      }
    } else {
      const m = rx.exec(text);
      if (m) matches.push({ index: m.index, text: m[0], groups: m.slice(1) });
    }

    rxStatusLine.style.color = matches.length > 0 ? '#059669' : '#d97706';
    rxStatusLine.textContent = matches.length > 0
      ? `✅ ${matches.length} match${matches.length === 1 ? '' : 'es'} found`
      : 'No matches found for current pattern';
    rxMatchCountBadge.textContent = String(matches.length);

    // Highlight matches cleanly without breaking HTML
    let cursor = 0;
    let htmlParts = '';
    matches.forEach((m, idx) => {
      if (m.index > cursor) htmlParts += escHtml(text.slice(cursor, m.index));
      const cls = idx % 2 === 0 ? 'rx-match-a' : 'rx-match-b';
      const inner = m.text.length > 0 ? escHtml(m.text) : '∅';
      htmlParts += `<mark class="${cls}">${inner}</mark>`;
      cursor = m.index + m.text.length;
    });
    if (cursor < text.length) htmlParts += escHtml(text.slice(cursor));
    rxHighlightOut.innerHTML = htmlParts || '<span style="color:var(--gray-400);">(empty string)</span>';

    // Match details table
    if (matches.length === 0) {
      rxMatchesList.innerHTML = '<div style="color:var(--gray-500); padding:6px;">No matches yet.</div>';
    } else {
      rxMatchesList.innerHTML = matches.map((m, idx) => {
        const grpStr = m.groups.length
          ? m.groups.map((g, gi) => `<span style="color:#4f46e5;">$${gi + 1}="${escHtml(g ?? '')}"</span>`).join(' ')
          : '<span style="color:var(--gray-400);">none</span>';
        return `<div style="padding:5px 4px; border-bottom:1px solid var(--gray-200);">
          <strong>#${idx + 1}</strong> [@${m.index}]: <mark class="${idx % 2 === 0 ? 'rx-match-a' : 'rx-match-b'}">${escHtml(m.text)}</mark>
          <div style="font-size:11px; margin-top:2px;">Groups: ${grpStr}</div>
        </div>`;
      }).join('');
    }

    // Live Search & Replace
    try {
      const rxRep = new RegExp(pat, flags);
      rxReplaceOut.textContent = text.replace(rxRep, rxReplacePattern.value || '');
    } catch (e) {
      rxReplaceOut.textContent = text;
    }
  }

  [rxPattern, rxTestStr, rxReplacePattern].forEach(el => {
    el.addEventListener('input', evaluate);
  });

  btnCopyRegex.addEventListener('click', () => {
    const literal = `/${rxPattern.value}/${getActiveFlags()}`;
    navigator.clipboard?.writeText(literal).then(() => {
      if (window.showToast) window.showToast(`Copied ${literal}!`, 'success');
    });
  });

  btnCopyReplaced.addEventListener('click', () => {
    navigator.clipboard?.writeText(rxReplaceOut.textContent).then(() => {
      if (window.showToast) window.showToast('Replaced output copied!', 'success');
    });
  });

  evaluate();
})();
