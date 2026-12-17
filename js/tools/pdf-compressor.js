/* ═══════════════════════════════════════════════════
   AllToolsInOne — PDF Compressor & Target KB Optimizer
   100% Client-Side: PDF.js page rasterizer + pdf-lib builder
   ═══════════════════════════════════════════════════ */

(function () {
  'use strict';

  if (window.pdfjsLib) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }

  const dropZone = document.getElementById('pdfDropZone');
  const fileInput = document.getElementById('pdfFileInput');
  const btnSelectPdf = document.getElementById('btnSelectPdf');
  const btnTrySamplePdf = document.getElementById('btnTrySamplePdf');
  const btnResetPdf = document.getElementById('btnResetPdf');

  const workspace = document.getElementById('pdfWorkspace');
  const metaPdfName = document.getElementById('metaPdfName');
  const metaPdfPages = document.getElementById('metaPdfPages');
  const metaPdfOrigSize = document.getElementById('metaPdfOrigSize');

  const compressModeSelect = document.getElementById('compressModeSelect');
  const targetSizeOptions = document.getElementById('targetSizeOptions');
  const presetLevelOptions = document.getElementById('presetLevelOptions');
  const losslessOptions = document.getElementById('losslessOptions');
  const targetKbPills = document.getElementById('targetKbPills');
  const customTargetKb = document.getElementById('customTargetKb');
  const presetStrengthSelect = document.getElementById('presetStrengthSelect');
  const grayscalePdfCheck = document.getElementById('grayscalePdfCheck');
  const btnCompressPdf = document.getElementById('btnCompressPdf');

  const progressWrap = document.getElementById('pdfProgressWrap');
  const progressText = document.getElementById('pdfProgressText');
  const progressPct = document.getElementById('pdfProgressPct');
  const progressFill = document.getElementById('pdfProgressFill');

  const pdfResultArea = document.getElementById('pdfResultArea');
  const resOrigSize = document.getElementById('resOrigSize');
  const resNewSize = document.getElementById('resNewSize');
  const resSavedPct = document.getElementById('resSavedPct');
  const resTargetNote = document.getElementById('resTargetNote');
  const btnDownloadCompressedPdf = document.getElementById('btnDownloadCompressedPdf');
  const pagesPreviewGrid = document.getElementById('pdfPagesPreviewGrid');

  const state = {
    fileName: 'document.pdf',
    originalBytes: null,
    pageCount: 0,
    compressedBytes: null
  };

  function formatBytes(bytes) {
    if (!bytes || bytes === 0) return '0 Bytes';
    const k = 1024;
    if (bytes < k) return bytes + ' B';
    if (bytes < k * k) return (bytes / k).toFixed(1) + ' KB';
    return (bytes / (k * k)).toFixed(2) + ' MB';
  }

  function setProgress(pct, label) {
    const cleanPct = Math.max(0, Math.min(100, Math.round(pct)));
    progressWrap.style.display = 'block';
    progressFill.style.width = cleanPct + '%';
    progressPct.textContent = cleanPct + '%';
    progressText.textContent = label || 'Compressing…';
  }

  function toggleModePanels() {
    const mode = compressModeSelect.value;
    targetSizeOptions.style.display = mode === 'target' ? 'block' : 'none';
    presetLevelOptions.style.display = mode === 'preset' ? 'block' : 'none';
    losslessOptions.style.display = mode === 'lossless' ? 'block' : 'none';
  }

  compressModeSelect.addEventListener('change', toggleModePanels);

  targetKbPills.querySelectorAll('.kb-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      targetKbPills.querySelectorAll('.kb-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      customTargetKb.value = btn.dataset.kb;
    });
  });

  customTargetKb.addEventListener('input', () => {
    const v = String(customTargetKb.value || '');
    targetKbPills.querySelectorAll('.kb-pill').forEach(b => {
      b.classList.toggle('active', b.dataset.kb === v);
    });
  });

  // Upload handlers
  dropZone.addEventListener('click', (e) => {
    if (e.target.closest('#btnTrySamplePdf')) return;
    fileInput.click();
  });
  btnSelectPdf.addEventListener('click', (e) => { e.stopPropagation(); fileInput.click(); });
  dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('dragover'); });
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    if (e.dataTransfer.files && e.dataTransfer.files[0]) loadPdfFile(e.dataTransfer.files[0]);
  });
  fileInput.addEventListener('change', () => {
    if (fileInput.files && fileInput.files[0]) loadPdfFile(fileInput.files[0]);
  });

  btnResetPdf.addEventListener('click', () => {
    state.originalBytes = null;
    state.compressedBytes = null;
    state.pageCount = 0;
    fileInput.value = '';
    workspace.style.display = 'none';
    dropZone.style.display = 'block';
    pdfResultArea.style.display = 'none';
    pagesPreviewGrid.innerHTML = '';
  });

  async function loadPdfFile(file) {
    if (!file || (!file.type.includes('pdf') && !/\.pdf$/i.test(file.name))) {
      if (window.showToast) window.showToast('Please upload a valid PDF file.', 'error');
      return;
    }
    const buf = new Uint8Array(await file.arrayBuffer());
    await initLoadedPdf(file.name, buf);
  }

  async function initLoadedPdf(name, uint8Bytes) {
    if (!window.pdfjsLib || !window.PDFLib) {
      if (window.showToast) window.showToast('PDF engine still loading, please retry in a moment.', 'warning');
      return;
    }
    state.fileName = name;
    state.originalBytes = uint8Bytes;
    state.compressedBytes = null;

    dropZone.style.display = 'none';
    workspace.style.display = 'block';
    pdfResultArea.style.display = 'none';
    pagesPreviewGrid.innerHTML = '';
    metaPdfName.textContent = name;
    metaPdfOrigSize.textContent = formatBytes(uint8Bytes.byteLength);

    try {
      const pdfDoc = await window.pdfjsLib.getDocument({ data: uint8Bytes.slice() }).promise;
      state.pageCount = pdfDoc.numPages;
      metaPdfPages.textContent = pdfDoc.numPages + (pdfDoc.numPages === 1 ? ' Page' : ' Pages');

      // Render quick preview thumbnails (first 12 pages)
      const maxPrev = Math.min(pdfDoc.numPages, 12);
      for (let i = 1; i <= maxPrev; i++) {
        const page = await pdfDoc.getPage(i);
        const vp = page.getViewport({ scale: 0.4 });
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(vp.width));
        canvas.height = Math.max(1, Math.round(vp.height));
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport: vp }).promise;

        const card = document.createElement('div');
        card.className = 'page-thumb-card';
        card.innerHTML = `<img src="${canvas.toDataURL('image/jpeg', 0.72)}" alt="Page ${i}"><div class="page-thumb-label">Page ${i}</div>`;
        pagesPreviewGrid.appendChild(card);
      }
      if (pdfDoc.numPages > maxPrev) {
        const more = document.createElement('div');
        more.style.cssText = 'grid-column:1/-1; text-align:center; font-size:12px; color:var(--gray-500); padding:6px;';
        more.textContent = `+ ${pdfDoc.numPages - maxPrev} more pages ready to compress`;
        pagesPreviewGrid.appendChild(more);
      }
    } catch (err) {
      console.error(err);
      if (window.showToast) window.showToast('Could not read PDF (check if password-protected).', 'error');
    }
  }

  // Generate genuine multi-page raster-heavy sample PDF (~350KB) for 1-click testing
  btnTrySamplePdf.addEventListener('click', async (e) => {
    e.stopPropagation();
    if (!window.PDFLib) return;
    const pdfDoc = await window.PDFLib.PDFDocument.create();
    for (let p = 1; p <= 2; p++) {
      const c = document.createElement('canvas');
      c.width = 1240;
      c.height = 1754;
      const ctx = c.getContext('2d');
      const grad = ctx.createLinearGradient(0, 0, c.width, c.height);
      grad.addColorStop(0, p === 1 ? '#f8fafc' : '#fff7ed');
      grad.addColorStop(1, p === 1 ? '#e0f2fe' : '#fce7f3');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, c.width, c.height);

      // Draw fine texture & photo-like panel so raster size is realistic (~300KB uncompressed)
      for (let k = 0; k < 2800; k++) {
        ctx.fillStyle = `rgba(${(k * 17) % 180}, ${(k * 31) % 180}, ${(k * 53) % 210}, 0.08)`;
        ctx.fillRect((k * 43) % 1160 + 40, (k * 97) % 1500 + 180, 18, 18);
      }
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 54px sans-serif';
      ctx.fillText(`Official Application Form — Page ${p}`, 80, 120);
      ctx.fillStyle = '#334155';
      ctx.font = '28px sans-serif';
      ctx.fillText('AllToolsInOne Sample PDF Benchmark Document (1240 × 1754 px)', 80, 180);

      const jpgDataUrl = c.toDataURL('image/jpeg', 0.96);
      const jpgBytes = Uint8Array.from(atob(jpgDataUrl.split(',')[1]), ch => ch.charCodeAt(0));
      const embedded = await pdfDoc.embedJpg(jpgBytes);
      const page = pdfDoc.addPage([595, 842]);
      page.drawImage(embedded, { x: 0, y: 0, width: 595, height: 842 });
    }
    const bytes = await pdfDoc.save();
    await initLoadedPdf('Sample_Form_Scan.pdf', new Uint8Array(bytes));
    if (window.showToast) window.showToast('Sample 2-page scanned PDF loaded!', 'success');
  });

  async function renderPagesAtScale(pdfJsDoc, scale, grayscale) {
    const canvases = [];
    for (let i = 1; i <= pdfJsDoc.numPages; i++) {
      const page = await pdfJsDoc.getPage(i);
      const origVp = page.getViewport({ scale: 1.0 });
      const vp = page.getViewport({ scale });
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(120, Math.round(vp.width));
      canvas.height = Math.max(120, Math.round(vp.height));
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: ctx, viewport: vp }).promise;

      if (grayscale) {
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const d = imgData.data;
        for (let p = 0; p < d.length; p += 4) {
          const lum = (0.299 * d[p] + 0.587 * d[p + 1] + 0.114 * d[p + 2]) | 0;
          d[p] = d[p + 1] = d[p + 2] = lum;
        }
        ctx.putImageData(imgData, 0, 0);
      }
      canvases.push({ canvas, ptW: origVp.width, ptH: origVp.height });
    }
    return canvases;
  }

  async function buildPdfFromCanvases(pageCanvases, jpegQuality) {
    const doc = await window.PDFLib.PDFDocument.create();
    for (let i = 0; i < pageCanvases.length; i++) {
      const { canvas, ptW, ptH } = pageCanvases[i];
      const dataUrl = canvas.toDataURL('image/jpeg', jpegQuality);
      const binStr = atob(dataUrl.split(',')[1]);
      const jpgBytes = new Uint8Array(binStr.length);
      for (let j = 0; j < binStr.length; j++) jpgBytes[j] = binStr.charCodeAt(j);
      const img = await doc.embedJpg(jpgBytes);
      const page = doc.addPage([ptW, ptH]);
      page.drawImage(img, { x: 0, y: 0, width: ptW, height: ptH });
    }
    return await doc.save({ useObjectStreams: true });
  }

  btnCompressPdf.addEventListener('click', async () => {
    if (!state.originalBytes) return;
    btnCompressPdf.disabled = true;
    pdfResultArea.style.display = 'none';

    const mode = compressModeSelect.value;
    const grayscale = !!grayscalePdfCheck.checked;

    try {
      setProgress(10, 'Analyzing PDF pages…');

      if (mode === 'lossless') {
        setProgress(45, 'Stripping redundant metadata & packing streams…');
        const srcDoc = await window.PDFLib.PDFDocument.load(state.originalBytes, { ignoreEncryption: true });
        srcDoc.setTitle('');
        srcDoc.setAuthor('');
        srcDoc.setSubject('');
        srcDoc.setCreator('');
        srcDoc.setProducer('AllToolsInOne PDF Optimizer');
        const outBytes = await srcDoc.save({ useObjectStreams: true });
        state.compressedBytes = outBytes.byteLength <= state.originalBytes.byteLength
          ? new Uint8Array(outBytes)
          : state.originalBytes;
        showResult('Lossless optimization kept selectable vector text.');
      } else {
        const pdfJsDoc = await window.pdfjsLib.getDocument({ data: state.originalBytes.slice() }).promise;

        if (mode === 'preset') {
          const strength = presetStrengthSelect.value;
          const cfg = strength === 'low'
            ? { scale: 1.75, q: 0.82 }
            : strength === 'extreme'
              ? { scale: 1.0, q: 0.38 }
              : { scale: 1.35, q: 0.62 };

          setProgress(40, 'Rendering pages at optimal DPI…');
          const canvases = await renderPagesAtScale(pdfJsDoc, cfg.scale, grayscale);
          setProgress(80, 'Encoding compressed PDF…');
          state.compressedBytes = new Uint8Array(await buildPdfFromCanvases(canvases, cfg.q));
          showResult(`Compressed cleanly using ${strength} quality preset.`);
        } else {
          // Target KB binary search across DPI scales
          const targetKb = Math.max(15, parseFloat(customTargetKb.value) || 100);
          const targetBytes = targetKb * 1024;
          const scales = [1.5, 1.15, 0.85, 0.62, 0.45];
          let bestFit = null;
          let smallestSeen = null;

          for (let sIdx = 0; sIdx < scales.length; sIdx++) {
            const sc = scales[sIdx];
            setProgress(15 + sIdx * 16, `Testing ${Math.round(sc * 72)} DPI resolution…`);
            const canvases = await renderPagesAtScale(pdfJsDoc, sc, grayscale);

            // Check upper & lower bounds first at this scale
            const lowTest = await buildPdfFromCanvases(canvases, 0.22);
            if (!smallestSeen || lowTest.byteLength < smallestSeen.byteLength) {
              smallestSeen = new Uint8Array(lowTest);
            }
            if (lowTest.byteLength > targetBytes && sIdx < scales.length - 1) {
              continue; // Still too large even at low JPEG quality — step down DPI scale
            }

            // Binary search JPEG quality between 0.22 and 0.90
            let lo = 0.22, hi = 0.90;
            for (let step = 0; step < 5; step++) {
              const mid = (lo + hi) * 0.5;
              const trial = await buildPdfFromCanvases(canvases, mid);
              if (trial.byteLength <= targetBytes) {
                bestFit = new Uint8Array(trial);
                lo = mid;
              } else {
                hi = mid;
              }
            }
            if (bestFit) break;
          }

          state.compressedBytes = bestFit || smallestSeen;
          const reached = state.compressedBytes.byteLength <= targetBytes;
          showResult(
            reached
              ? `✅ Successfully compressed below your ${targetKb} KB target!`
              : `Closest possible size achieved (${formatBytes(state.compressedBytes.byteLength)}) while keeping pages readable.`
          );
        }
      }
      setProgress(100, 'Compression Complete!');
      setTimeout(() => { progressWrap.style.display = 'none'; }, 700);
    } catch (err) {
      console.error(err);
      progressWrap.style.display = 'none';
      if (window.showToast) window.showToast('Compression failed: ' + (err.message || err), 'error');
    } finally {
      btnCompressPdf.disabled = false;
    }
  });

  function showResult(noteText) {
    const orig = state.originalBytes.byteLength;
    const comp = state.compressedBytes.byteLength;
    const saved = Math.max(0, ((orig - comp) / orig) * 100);

    resOrigSize.textContent = formatBytes(orig);
    resNewSize.textContent = formatBytes(comp);
    resSavedPct.textContent = saved.toFixed(1) + '%';
    resTargetNote.textContent = noteText;
    pdfResultArea.style.display = 'block';
    if (window.showToast) window.showToast(`Compressed to ${formatBytes(comp)} (${saved.toFixed(1)}% smaller)!`, 'success');
  }

  btnDownloadCompressedPdf.addEventListener('click', () => {
    if (!state.compressedBytes) return;
    const blob = new Blob([state.compressedBytes], { type: 'application/pdf' });
    const base = state.fileName.replace(/\.pdf$/i, '');
    if (window.downloadFile) {
      window.downloadFile(blob, `${base}_compressed.pdf`);
    } else {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${base}_compressed ( alltoolsinone ).pdf`;
      a.click();
    }
  });
})();
