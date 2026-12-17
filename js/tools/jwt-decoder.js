/* ═══════════════════════════════════════════════════
   AllToolsInOne — JWT Decoder, Expiry Inspector & WebCrypto Signer
   ═══════════════════════════════════════════════════ */

(function () {
  'use strict';

  const jwtRawInput = document.getElementById('jwtRawInput');
  const jwtPartSummary = document.getElementById('jwtPartSummary');
  const jwtAlgSelect = document.getElementById('jwtAlgSelect');
  const jwtSecretInput = document.getElementById('jwtSecretInput');
  const btnResignJwt = document.getElementById('btnResignJwt');
  const btnSampleJwt = document.getElementById('btnSampleJwt');
  const btnCopyJwt = document.getElementById('btnCopyJwt');
  const jwtSigStatus = document.getElementById('jwtSigStatus');
  const jwtHeaderOut = document.getElementById('jwtHeaderOut');
  const jwtPayloadOut = document.getElementById('jwtPayloadOut');
  const jwtExpiryBadge = document.getElementById('jwtExpiryBadge');
  const jwtTimestampsBox = document.getElementById('jwtTimestampsBox');

  function bytesToB64Url(uint8) {
    let bin = '';
    for (let i = 0; i < uint8.length; i++) bin += String.fromCharCode(uint8[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function strToB64Url(str) {
    return bytesToB64Url(new TextEncoder().encode(str));
  }

  function b64UrlToStr(b64u) {
    let b64 = b64u.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function algToHash(alg) {
    if (alg === 'HS384') return 'SHA-384';
    if (alg === 'HS512') return 'SHA-512';
    return 'SHA-256';
  }

  async function hmacSign(signingInput, secret, alg) {
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw',
      enc.encode(secret),
      { name: 'HMAC', hash: { name: algToHash(alg) } },
      false,
      ['sign']
    );
    const sig = await crypto.subtle.sign('HMAC', key, enc.encode(signingInput));
    return bytesToB64Url(new Uint8Array(sig));
  }

  async function loadSampleJwt() {
    const nowSec = Math.floor(Date.now() / 1000);
    const header = { alg: 'HS256', typ: 'JWT' };
    const payload = {
      sub: 'usr_948271',
      name: 'Aarav Sharma',
      role: 'admin',
      iat: nowSec,
      exp: nowSec + 86400
    };
    const hB64 = strToB64Url(JSON.stringify(header));
    const pB64 = strToB64Url(JSON.stringify(payload));
    const sig = await hmacSign(`${hB64}.${pB64}`, jwtSecretInput.value || 'alltoolsinone-demo-secret-key', 'HS256');
    jwtRawInput.value = `${hB64}.${pB64}.${sig}`;
    decodeAndVerify();
  }

  async function decodeAndVerify() {
    const raw = (jwtRawInput.value || '').trim();
    const parts = raw.split('.');
    if (parts.length !== 3 || !parts[0] || !parts[1]) {
      jwtPartSummary.textContent = 'Expecting 3 Base64Url segments separated by dots (header.payload.signature).';
      jwtSigStatus.style.cssText = 'background:#fef2f2; color:#b91c1c; border:1px solid #fecaca;';
      jwtSigStatus.textContent = '❌ Invalid JWT Format';
      jwtTimestampsBox.innerHTML = '';
      return;
    }

    jwtPartSummary.textContent = `Header: ${parts[0].length} chars • Payload: ${parts[1].length} chars • Signature: ${parts[2].length} chars`;

    let headerObj = null;
    let payloadObj = null;
    try {
      headerObj = JSON.parse(b64UrlToStr(parts[0]));
      jwtHeaderOut.value = JSON.stringify(headerObj, null, 2);
      if (headerObj.alg && ['HS256', 'HS384', 'HS512'].includes(headerObj.alg)) {
        jwtAlgSelect.value = headerObj.alg;
      }
    } catch (e) {
      jwtHeaderOut.value = '// Invalid Base64Url / JSON in header';
    }

    try {
      payloadObj = JSON.parse(b64UrlToStr(parts[1]));
      jwtPayloadOut.value = JSON.stringify(payloadObj, null, 2);
    } catch (e) {
      jwtPayloadOut.value = '// Invalid Base64Url / JSON in payload';
    }

    // Human-readable claims & expiry status
    const nowSec = Math.floor(Date.now() / 1000);
    const pills = [];
    if (payloadObj && typeof payloadObj === 'object') {
      ['iat', 'nbf', 'exp'].forEach(key => {
        if (typeof payloadObj[key] === 'number') {
          const dt = new Date(payloadObj[key] * 1000).toLocaleString();
          pills.push(`<span class="claim-pill"><strong>${key}:</strong> ${dt}</span>`);
        }
      });
      if (typeof payloadObj.exp === 'number') {
        const diff = payloadObj.exp - nowSec;
        if (diff > 0) {
          const hrs = Math.floor(diff / 3600);
          const mins = Math.floor((diff % 3600) / 60);
          jwtExpiryBadge.textContent = `Valid (${hrs}h ${mins}m left)`;
          jwtExpiryBadge.style.cssText = 'background:#dcfce7; color:#15803d;';
        } else {
          jwtExpiryBadge.textContent = 'Expired';
          jwtExpiryBadge.style.cssText = 'background:#fee2e2; color:#b91c1c;';
        }
      } else {
        jwtExpiryBadge.textContent = 'No Expiry (exp)';
        jwtExpiryBadge.style.cssText = 'background:#e0e7ff; color:#3730a3;';
      }
    }
    jwtTimestampsBox.innerHTML = pills.join('');

    // Verify HMAC Signature if HS256/384/512
    const alg = (headerObj && headerObj.alg) || jwtAlgSelect.value;
    if (!['HS256', 'HS384', 'HS512'].includes(alg)) {
      jwtSigStatus.style.cssText = 'background:#fffbeb; color:#92400e; border:1px solid #fde68a;';
      jwtSigStatus.textContent = `ℹ️ Algorithm ${alg} decoded (symmetric HMAC verification applies to HS256/384/512)`;
      return;
    }

    try {
      const secret = jwtSecretInput.value || '';
      const expected = await hmacSign(`${parts[0]}.${parts[1]}`, secret, alg);
      if (expected === parts[2]) {
        jwtSigStatus.style.cssText = 'background:#dcfce7; color:#166534; border:1px solid #bbf7d0;';
        jwtSigStatus.textContent = `✅ Signature Verified (${alg} Secret Matched)`;
      } else {
        jwtSigStatus.style.cssText = 'background:#fef2f2; color:#b91c1c; border:1px solid #fecaca;';
        jwtSigStatus.textContent = `❌ Invalid Signature (Secret does not match ${alg} token)`;
      }
    } catch (err) {
      jwtSigStatus.textContent = '⚠️ Signature check unavailable';
    }
  }

  btnResignJwt.addEventListener('click', async () => {
    try {
      const hObj = JSON.parse(jwtHeaderOut.value);
      const pObj = JSON.parse(jwtPayloadOut.value);
      const alg = jwtAlgSelect.value || 'HS256';
      hObj.alg = alg;
      hObj.typ = hObj.typ || 'JWT';
      jwtHeaderOut.value = JSON.stringify(hObj, null, 2);

      const hB64 = strToB64Url(JSON.stringify(hObj));
      const pB64 = strToB64Url(JSON.stringify(pObj));
      const sig = await hmacSign(`${hB64}.${pB64}`, jwtSecretInput.value || '', alg);
      jwtRawInput.value = `${hB64}.${pB64}.${sig}`;
      await decodeAndVerify();
      if (window.showToast) window.showToast(`Signed fresh ${alg} JWT!`, 'success');
    } catch (e) {
      if (window.showToast) window.showToast('Header or Payload must be valid JSON.', 'error');
    }
  });

  jwtRawInput.addEventListener('input', decodeAndVerify);
  jwtSecretInput.addEventListener('input', decodeAndVerify);
  jwtAlgSelect.addEventListener('change', decodeAndVerify);
  btnSampleJwt.addEventListener('click', loadSampleJwt);
  btnCopyJwt.addEventListener('click', () => {
    navigator.clipboard?.writeText(jwtRawInput.value.trim()).then(() => {
      if (window.showToast) window.showToast('JWT copied to clipboard!', 'success');
    });
  });

  loadSampleJwt();
})();
