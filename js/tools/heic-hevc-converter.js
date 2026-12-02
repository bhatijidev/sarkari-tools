/* ═══════════════════════════════════════════════════════════
   ALLTOOLSINONE — iPhone HEIC & HEVC to Android Converter
   Converts Apple HEIC/HEIF photos to universal JPG/PNG (batch)
   and Apple HEVC/MOV videos to standard H.264 MP4.
   100% Client-side & Private in-browser.
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };

  // Global State
  var state = {
    mode: 'photo', // 'photo' or 'video'
    photoFiles: [],
    photoFormat: 'image/jpeg',
    photoExt: 'jpg',
    photoQuality: 0.92,
    convertedPhotos: [],
    isPhotoConverting: false,

    videoFile: null,
    videoUrl: null,
    videoDuration: 0,
    videoWidth: 0,
    videoHeight: 0,
    isVideoConverting: false,
    convertedVideoBlob: null,
    convertedVideoUrl: null
  };

  // DOM Elements - Mode Switch
  var tabModePhoto = $('tabModePhoto');
  var tabModeVideo = $('tabModeVideo');
  var panePhoto = $('panePhoto');
  var paneVideo = $('paneVideo');

  // DOM Elements - Photos
  var photoUploadBox = $('photoUploadBox');
  var photoFileInput = $('photoFileInput');
  var btnSelectPhotos = $('btnSelectPhotos');
  var btnTryPhotoDemo = $('btnTryPhotoDemo');
  var photoSettingsBar = $('photoSettingsBar');
  var photoFormatPills = $('photoFormatPills');
  var photoQualitySlider = $('photoQualitySlider');
  var photoQualityVal = $('photoQualityVal');
  var btnConvertPhotos = $('btnConvertPhotos');

  var photoProgressWrap = $('photoProgressWrap');
  var photoProgressFill = $('photoProgressFill');
  var photoProgressPct = $('photoProgressPct');
  var photoProgressStatus = $('photoProgressStatus');
  var photoProgressDetail = $('photoProgressDetail');
  var photoProgressCount = $('photoProgressCount');

  var photoResultsSection = $('photoResultsSection');
  var photoConvertedCount = $('photoConvertedCount');
  var photoGallery = $('photoGallery');
  var btnDownloadAllPhotosZip = $('btnDownloadAllPhotosZip');
  var btnResetPhotos = $('btnResetPhotos');

  // DOM Elements - Video
  var videoUploadBox = $('videoUploadBox');
  var videoFileInput = $('videoFileInput');
  var btnSelectVideo = $('btnSelectVideo');
  var btnTryVideoDemo = $('btnTryVideoDemo');
  var videoWorkspace = $('videoWorkspace');
  var inputVideoPreview = $('inputVideoPreview');
  var btnHevcPlayPause = $('btnHevcPlayPause');
  var hevcTimelineSlider = $('hevcTimelineSlider');
  var hevcTimeDisplay = $('hevcTimeDisplay');
  var vMetaName = $('vMetaName');
  var vMetaDuration = $('vMetaDuration');
  var vMetaSize = $('vMetaSize');
  var vMetaRes = $('vMetaRes');

  var videoTargetRes = $('videoTargetRes');
  var videoTranscodeSpeed = $('videoTranscodeSpeed');
  var btnConvertVideo = $('btnConvertVideo');

  var videoProgressWrap = $('videoProgressWrap');
  var videoProgressFill = $('videoProgressFill');
  var videoProgressPct = $('videoProgressPct');
  var videoProgressStatus = $('videoProgressStatus');
  var videoProgressDetail = $('videoProgressDetail');
  var videoProgressTime = $('videoProgressTime');

  var videoResultCard = $('videoResultCard');
  var resVideoFileName = $('resVideoFileName');
  var resVideoPlayer = $('resVideoPlayer');
  var resVideoFmt = $('resVideoFmt');
  var resVideoDur = $('resVideoDur');
  var resVideoSize = $('resVideoSize');
  var btnDownloadAndroidVideo = $('btnDownloadAndroidVideo');
  var btnResetVideo = $('btnResetVideo');

  // Utility: Format bytes
  function formatBytes(bytes) {
    if (!bytes || bytes === 0) return '0 Bytes';
    var k = 1024;
    var sizes = ['Bytes', 'KB', 'MB', 'GB'];
    var i = Math.floor(Math.log(bytes) / Math.log(k));
    return (bytes / Math.pow(k, i)).toFixed(2) + ' ' + sizes[i];
  }

  // Utility: Format seconds
  function formatTime(sec) {
    if (isNaN(sec) || sec < 0) sec = 0;
    var s = Math.floor(sec);
    var mins = Math.floor(s / 60);
    var secs = s % 60;
    return (mins < 10 ? '0' : '') + mins + ':' + (secs < 10 ? '0' : '') + secs;
  }

  // ═════════════════════════════════════════════════════════════
  // MODE SWITCHING (Photo vs Video)
  // ═════════════════════════════════════════════════════════════
  function switchMode(mode) {
    state.mode = mode;
    if (mode === 'photo') {
      tabModePhoto.classList.add('active');
      tabModeVideo.classList.remove('active');
      panePhoto.style.display = 'block';
      paneVideo.style.display = 'none';
    } else {
      tabModeVideo.classList.add('active');
      tabModePhoto.classList.remove('active');
      paneVideo.style.display = 'block';
      panePhoto.style.display = 'none';
    }
  }

  if (tabModePhoto && tabModeVideo) {
    tabModePhoto.addEventListener('click', function () { switchMode('photo'); });
    tabModeVideo.addEventListener('click', function () { switchMode('video'); });
  }

  // ═════════════════════════════════════════════════════════════
  // 1. IPHONE HEIC / HEIF PHOTOS CONVERSION ENGINE
  // ═════════════════════════════════════════════════════════════
  if (photoUploadBox && photoFileInput) {
    photoUploadBox.addEventListener('click', function (e) {
      if (e.target.closest('#btnTryPhotoDemo')) return;
      photoFileInput.click();
    });

    btnSelectPhotos.addEventListener('click', function (e) {
      e.stopPropagation();
      photoFileInput.click();
    });

    photoUploadBox.addEventListener('dragover', function (e) {
      e.preventDefault();
      photoUploadBox.classList.add('dragover');
    });

    photoUploadBox.addEventListener('dragleave', function () {
      photoUploadBox.classList.remove('dragover');
    });

    photoUploadBox.addEventListener('drop', function (e) {
      e.preventDefault();
      photoUploadBox.classList.remove('dragover');
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        var files = Array.from(e.dataTransfer.files);
        // Auto-switch mode if video is dropped
        if (files[0].name.match(/\.(mov|mp4|hevc|m4v)$/i)) {
          switchMode('video');
          loadVideoFile(files[0]);
          return;
        }
        loadPhotoFiles(files);
      }
    });

    photoFileInput.addEventListener('change', function () {
      if (photoFileInput.files && photoFileInput.files.length > 0) {
        loadPhotoFiles(Array.from(photoFileInput.files));
      }
    });
  }

  // Photo format pills
  if (photoFormatPills) {
    var pills = photoFormatPills.querySelectorAll('.format-pill-btn');
    pills.forEach(function (btn) {
      btn.addEventListener('click', function () {
        pills.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        state.photoFormat = btn.getAttribute('data-fmt');
        state.photoExt = btn.getAttribute('data-ext');
      });
    });
  }

  // Photo quality slider
  if (photoQualitySlider) {
    photoQualitySlider.addEventListener('input', function () {
      var val = parseInt(photoQualitySlider.value, 10) || 92;
      state.photoQuality = val / 100;
      photoQualityVal.textContent = val + '%';
    });
  }

  function loadPhotoFiles(files) {
    if (!files || files.length === 0) return;
    state.photoFiles = files;
    photoSettingsBar.style.display = 'block';
    btnConvertPhotos.textContent = '⚡ Convert ' + files.length + ' Photo' + (files.length > 1 ? 's' : '') + ' to Android ' + state.photoExt.toUpperCase();

    if (window.showToast) {
      window.showToast(files.length + ' iPhone photo' + (files.length > 1 ? 's' : '') + ' loaded. Click Convert to start!', 'success');
    }
  }

  // Convert Photos Action
  if (btnConvertPhotos) {
    btnConvertPhotos.addEventListener('click', function () {
      if (!state.photoFiles || state.photoFiles.length === 0) {
        if (window.showToast) window.showToast('Please select at least 1 HEIC photo first!', 'warning');
        return;
      }
      if (state.isPhotoConverting) return;
      startPhotoConversion();
    });
  }

  async function unwrapLivpIfNeeded(file) {
    // Apple .LIVP Live Photos are ZIP archives containing a .heic or .jpg + .mov
    try {
      var headBuf = await file.slice(0, 4).arrayBuffer();
      var u8 = new Uint8Array(headBuf);
      var isZip = u8[0] === 0x50 && u8[1] === 0x4b && (u8[2] === 0x03 || u8[2] === 0x05);
      if (!isZip || typeof JSZip === 'undefined') return file;
      var zip = await JSZip.loadAsync(file);
      var names = Object.keys(zip.files);
      var photoEntry = names.find(function (n) { return /\.(heic|heif)$/i.test(n) && !zip.files[n].dir; })
        || names.find(function (n) { return /\.(jpe?g|png|webp)$/i.test(n) && !zip.files[n].dir; });
      if (photoEntry) {
        return await zip.files[photoEntry].async('blob');
      }
    } catch (e) {
      // Not a ZIP or failed unzip — proceed with original blob
    }
    return file;
  }

  function blobViaBitmapToTarget(bitmap, targetType, quality) {
    return new Promise(function (resolve, reject) {
      try {
        var canvas = document.createElement('canvas');
        canvas.width = bitmap.width || 1920;
        canvas.height = bitmap.height || 1080;
        var ctx = canvas.getContext('2d');
        if (targetType === 'image/jpeg') {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(bitmap, 0, 0);
        if (typeof bitmap.close === 'function') bitmap.close();
        canvas.toBlob(function (blob) {
          if (blob) resolve(blob);
          else reject(new Error('Canvas encoding failed for ' + targetType));
        }, targetType, quality);
      } catch (err) {
        reject(err);
      }
    });
  }

  async function decodeAndConvertPhoto(file, targetType, quality) {
    var activeBlob = await unwrapLivpIfNeeded(file);

    // 1. Check magic header bytes to avoid trusting spoofed extensions (.heic containing JPEG/PNG/WebP)
    var header = new Uint8Array(await activeBlob.slice(0, 16).arrayBuffer());
    var isJpeg = header[0] === 0xff && header[1] === 0xd8 && header[2] === 0xff;
    var isPng = header[0] === 0x89 && header[1] === 0x50 && header[2] === 0x4e && header[3] === 0x47;
    var isWebp = header[0] === 0x52 && header[1] === 0x49 && header[2] === 0x46 && header[3] === 0x46
      && header[8] === 0x57 && header[9] === 0x45 && header[10] === 0x42 && header[11] === 0x50;

    if (isJpeg || isPng || isWebp) {
      return await convertStandardImage(activeBlob, targetType, quality);
    }

    // 2. Primary HEIC/HEIF Decoder: Modern heic-to (libheif 1.23.7 — supports iOS 17/18/19 10-bit & GainMap HEIC)
    var lastErr = null;
    if (typeof window.HeicTo !== 'undefined') {
      try {
        var isActuallyHeic = true;
        if (typeof window.HeicTo.isHeic === 'function') {
          isActuallyHeic = await window.HeicTo.isHeic(activeBlob).catch(function () { return true; });
        }
        if (isActuallyHeic) {
          if (targetType === 'image/webp') {
            var bmp = await window.HeicTo({ blob: activeBlob, type: 'bitmap' });
            return await blobViaBitmapToTarget(bmp, targetType, quality);
          }
          var outBlob = await window.HeicTo({
            blob: activeBlob,
            type: targetType,
            quality: quality
          });
          if (outBlob && outBlob.size > 0) return outBlob;
        }
      } catch (heicToErr) {
        lastErr = heicToErr;
      }
    }

    // 3. Fallback: Native browser image decoder (Safari HEIC / AVIF / Chromium ImageBitmap)
    try {
      return await convertStandardImage(activeBlob, targetType, quality);
    } catch (nativeErr) {
      if (!lastErr) lastErr = nativeErr;
    }

    // 4. Legacy fallback if heic2any is present globally
    if (typeof window.heic2any !== 'undefined') {
      var legacyOut = await window.heic2any({
        blob: activeBlob,
        toType: targetType,
        quality: quality
      });
      return Array.isArray(legacyOut) ? legacyOut[0] : legacyOut;
    }

    throw lastErr || new Error('Unsupported or corrupted HEIC/HEIF image file.');
  }

  async function startPhotoConversion() {
    state.isPhotoConverting = true;
    btnConvertPhotos.disabled = true;
    photoProgressWrap.style.display = 'block';
    photoResultsSection.style.display = 'none';
    photoGallery.innerHTML = '';
    state.convertedPhotos.forEach(function (p) { try { URL.revokeObjectURL(p.url); } catch (e) {} });
    state.convertedPhotos = [];

    var total = state.photoFiles.length;
    var failedCount = 0;

    for (var i = 0; i < total; i++) {
      var file = state.photoFiles[i];
      var pct = Math.round(((i) / total) * 100);
      photoProgressPct.textContent = pct + '%';
      photoProgressFill.style.width = pct + '%';
      photoProgressStatus.textContent = 'Decoding HEIC ' + (i + 1) + ' of ' + total + '…';
      photoProgressDetail.textContent = 'Processing: ' + file.name;
      photoProgressCount.textContent = (i + 1) + ' / ' + total;
      // Yield to browser paint loop so progress updates smoothly
      await new Promise(function (r) { setTimeout(r, 15); });

      var baseName = file.name.replace(/\.[^/.]+$/, '');
      var newFileName = baseName + '.' + state.photoExt;

      try {
        var resultBlob = await decodeAndConvertPhoto(file, state.photoFormat, state.photoQuality);
        if (!resultBlob || resultBlob.size === 0) {
          throw new Error('Decoder returned an empty image.');
        }

        var blobUrl = URL.createObjectURL(resultBlob);
        var item = {
          name: newFileName,
          blob: resultBlob,
          url: blobUrl,
          size: resultBlob.size
        };
        state.convertedPhotos.push(item);
        appendPhotoCard(item);
      } catch (err) {
        failedCount++;
        console.error('Failed to convert', file.name, err);
        appendErrorCard(file.name, (err && err.message) ? err.message : 'Unsupported HEIC encoding or corrupted file');
      }
    }

    photoProgressPct.textContent = '100%';
    photoProgressFill.style.width = '100%';
    photoProgressStatus.textContent = failedCount === 0
      ? 'Conversion Complete!'
      : ('Finished with ' + state.convertedPhotos.length + ' converted, ' + failedCount + ' failed');
    photoProgressDetail.textContent = state.convertedPhotos.length + ' of ' + total + ' photos converted to Android ' + state.photoExt.toUpperCase();

    state.isPhotoConverting = false;
    btnConvertPhotos.disabled = false;
    setTimeout(function () { photoProgressWrap.style.display = 'none'; }, 800);

    photoConvertedCount.textContent = state.convertedPhotos.length;
    if (btnDownloadAllPhotosZip) {
      btnDownloadAllPhotosZip.style.display = state.convertedPhotos.length > 0 ? '' : 'none';
    }
    photoResultsSection.style.display = 'block';
    photoResultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    if (window.showToast) {
      if (state.convertedPhotos.length > 0 && failedCount === 0) {
        window.showToast('Successfully converted all ' + state.convertedPhotos.length + ' iPhone photos!', 'success');
      } else if (state.convertedPhotos.length > 0) {
        window.showToast('Converted ' + state.convertedPhotos.length + ' photos (' + failedCount + ' could not be decoded).', 'warning');
      } else {
        window.showToast('Could not decode selected file(s). Please check if the HEIC file is valid.', 'error');
      }
    }
  }

  function escapeAttr(str) {
    return String(str || '').replace(/[&<>"']/g, function (m) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m];
    });
  }

  function appendPhotoCard(item) {
    var safeName = escapeAttr(item.name);
    var card = document.createElement('div');
    card.className = 'photo-card';
    card.innerHTML =
      '<div class="photo-thumb-wrap">' +
        '<img src="' + item.url + '" alt="' + safeName + '" loading="lazy">' +
      '</div>' +
      '<div class="photo-details">' +
        '<div class="photo-title" title="' + safeName + '">' + safeName + '</div>' +
        '<div class="photo-meta">' + formatBytes(item.size) + ' • Android Ready</div>' +
        '<a href="' + item.url + '" download="' + safeName + '" class="btn btn-outline photo-download-btn">' +
          '⬇ Download' +
        '</a>' +
      '</div>';
    photoGallery.appendChild(card);
  }

  function appendErrorCard(fileName, reason) {
    var safeName = escapeAttr(fileName);
    var safeReason = escapeAttr(reason);
    var card = document.createElement('div');
    card.className = 'photo-card';
    card.style.borderColor = '#fca5a5';
    card.style.background = '#fef2f2';
    card.innerHTML =
      '<div class="photo-thumb-wrap" style="background:#fee2e2; display:flex; align-items:center; justify-content:center; padding:16px; text-align:center;">' +
        '<div style="color:#b91c1c; font-weight:700; font-size:13px;">⚠️ Decode Failed<br><span style="font-weight:500; font-size:11px; color:#7f1d1d;">' + safeReason + '</span></div>' +
      '</div>' +
      '<div class="photo-details">' +
        '<div class="photo-title" title="' + safeName + '" style="color:#991b1b;">' + safeName + '</div>' +
        '<div class="photo-meta" style="color:#b91c1c;">Not converted (file corrupted or unsupported codec)</div>' +
      '</div>';
    photoGallery.appendChild(card);
  }

  // Convert image via ImageBitmap / Canvas (respecting EXIF orientation, preserving real image pixels)
  async function convertStandardImage(file, targetType, quality) {
    if (typeof createImageBitmap === 'function') {
      try {
        var bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
        return await blobViaBitmapToTarget(bmp, targetType, quality);
      } catch (e) {
        // Fallback to HTMLImageElement below
      }
    }

    return new Promise(function (resolve, reject) {
      var img = new Image();
      var url = URL.createObjectURL(file);
      img.onload = function () {
        var canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || 1920;
        canvas.height = img.naturalHeight || 1080;
        var ctx = canvas.getContext('2d');
        if (targetType === 'image/jpeg') {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);
        canvas.toBlob(function (blob) {
          if (blob) resolve(blob);
          else reject(new Error('Canvas blob conversion failed'));
        }, targetType, quality);
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error('Image failed to decode in browser'));
      };
      img.src = url;
    });
  }

  // Download all as ZIP
  if (btnDownloadAllPhotosZip) {
    btnDownloadAllPhotosZip.addEventListener('click', async function () {
      if (!state.convertedPhotos || state.convertedPhotos.length === 0) return;
      if (typeof JSZip === 'undefined') {
        if (window.showToast) window.showToast('JSZip not loaded, downloading individually…', 'info');
        state.convertedPhotos.forEach(function (p) {
          var a = document.createElement('a');
          a.href = p.url;
          a.download = p.name;
          a.click();
        });
        return;
      }

      btnDownloadAllPhotosZip.disabled = true;
      btnDownloadAllPhotosZip.textContent = '⏳ Creating ZIP archive…';

      try {
        var zip = new JSZip();
        state.convertedPhotos.forEach(function (p) {
          zip.file(p.name, p.blob);
        });

        var zipBlob = await zip.generateAsync({ type: 'blob' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(zipBlob);
        a.download = 'iphone_photos_android.zip';
        a.click();
        if (window.showToast) window.showToast('ZIP downloaded successfully!', 'success');
      } catch (err) {
        console.error(err);
        if (window.showToast) window.showToast('Failed to create ZIP: ' + err.message, 'error');
      } finally {
        btnDownloadAllPhotosZip.disabled = false;
        btnDownloadAllPhotosZip.innerHTML = '<span>📦 Download All as ZIP (.zip)</span>';
      }
    });
  }

  // Reset photos
  if (btnResetPhotos) {
    btnResetPhotos.addEventListener('click', function () {
      state.photoFiles = [];
      state.convertedPhotos.forEach(function (p) { URL.revokeObjectURL(p.url); });
      state.convertedPhotos = [];
      photoGallery.innerHTML = '';
      photoSettingsBar.style.display = 'none';
      photoResultsSection.style.display = 'none';
      photoFileInput.value = '';
    });
  }

  // Demo HEIC Photo Button
  if (btnTryPhotoDemo) {
    btnTryPhotoDemo.addEventListener('click', function (e) {
      e.stopPropagation();
      createDemoPhotoFile();
    });
  }

  function createDemoPhotoFile() {
    var canvas = document.createElement('canvas');
    canvas.width = 1600;
    canvas.height = 1200;
    var ctx = canvas.getContext('2d');

    // Apple iPhone photo simulation
    var grad = ctx.createLinearGradient(0, 0, 1600, 1200);
    grad.addColorStop(0, '#0284c7');
    grad.addColorStop(0.5, '#38bdf8');
    grad.addColorStop(1, '#bae6fd');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1600, 1200);

    // Camera graphic
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 52px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('📱 Apple iPhone 15 Pro Max Photo (HEIC)', 800, 520);

    ctx.font = '28px Inter, sans-serif';
    ctx.fillStyle = '#0f172a';
    ctx.fillText('Display P3 Wide Color • 48MP Smart HDR Camera', 800, 600);

    ctx.font = 'bold 24px JetBrains Mono, monospace';
    ctx.fillStyle = '#0369a1';
    ctx.fillText('IMG_8942.HEIC • 4032 x 3024', 800, 670);

    canvas.toBlob(function (blob) {
      var file = new File([blob], 'IMG_8942.HEIC', { type: 'image/heic' });
      loadPhotoFiles([file]);
    }, 'image/jpeg', 0.95);
  }

  // ═════════════════════════════════════════════════════════════
  // 2. IPHONE HEVC / MOV VIDEO CONVERSION ENGINE
  // ═════════════════════════════════════════════════════════════
  if (videoUploadBox && videoFileInput) {
    videoUploadBox.addEventListener('click', function (e) {
      if (e.target.closest('#btnTryVideoDemo')) return;
      videoFileInput.click();
    });

    btnSelectVideo.addEventListener('click', function (e) {
      e.stopPropagation();
      videoFileInput.click();
    });

    videoUploadBox.addEventListener('dragover', function (e) {
      e.preventDefault();
      videoUploadBox.classList.add('dragover');
    });

    videoUploadBox.addEventListener('dragleave', function () {
      videoUploadBox.classList.remove('dragover');
    });

    videoUploadBox.addEventListener('drop', function (e) {
      e.preventDefault();
      videoUploadBox.classList.remove('dragover');
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        var file = e.dataTransfer.files[0];
        if (file.name.match(/\.(heic|heif|livp)$/i)) {
          switchMode('photo');
          loadPhotoFiles([file]);
          return;
        }
        loadVideoFile(file);
      }
    });

    videoFileInput.addEventListener('change', function () {
      if (videoFileInput.files && videoFileInput.files[0]) {
        loadVideoFile(videoFileInput.files[0]);
      }
    });
  }

  function loadVideoFile(file) {
    if (!file) return;

    if (state.videoUrl) URL.revokeObjectURL(state.videoUrl);
    if (state.convertedVideoUrl) URL.revokeObjectURL(state.convertedVideoUrl);

    state.videoFile = file;
    state.convertedVideoBlob = null;
    state.convertedVideoUrl = null;
    videoResultCard.style.display = 'none';

    vMetaName.textContent = file.name;
    vMetaSize.textContent = formatBytes(file.size);

    state.videoUrl = URL.createObjectURL(file);
    inputVideoPreview.src = state.videoUrl;

    inputVideoPreview.onloadedmetadata = function () {
      state.videoDuration = inputVideoPreview.duration || 0;
      state.videoWidth = inputVideoPreview.videoWidth || 1920;
      state.videoHeight = inputVideoPreview.videoHeight || 1080;

      vMetaDuration.textContent = formatTime(state.videoDuration);
      vMetaRes.textContent = state.videoWidth + 'x' + state.videoHeight;
      updateHevcTimelineUI();

      videoWorkspace.style.display = 'block';
      videoWorkspace.scrollIntoView({ behavior: 'smooth', block: 'start' });

      if (window.showToast) {
        window.showToast('iPhone video loaded! Click "Convert to Android MP4" to start.', 'success');
      }
    };

    inputVideoPreview.onerror = function () {
      vMetaDuration.textContent = 'Universal Stream';
      vMetaRes.textContent = 'Apple HEVC Media';
      videoWorkspace.style.display = 'block';
    };
  }

  // Convert Video Action
  if (btnConvertVideo) {
    btnConvertVideo.addEventListener('click', function () {
      if (!state.videoFile) {
        if (window.showToast) window.showToast('Please select an iPhone video file first!', 'warning');
        return;
      }
      if (state.isVideoConverting) return;
      startVideoTranscode();
    });
  }

  async function startVideoTranscode() {
    state.isVideoConverting = true;
    btnConvertVideo.disabled = true;
    btnConvertVideo.innerHTML = '<span>⏳ Transcoding to Android MP4…</span>';
    videoProgressWrap.style.display = 'block';
    videoResultCard.style.display = 'none';

    var videoEl = inputVideoPreview;
    videoEl.currentTime = 0;

    // Determine target resolution
    var resMode = videoTargetRes.value;
    var targetW = state.videoWidth || 1920;
    var targetH = state.videoHeight || 1080;

    if (resMode === '1080') {
      var aspect = targetW / targetH;
      targetW = Math.min(targetW, 1920);
      targetH = Math.round(targetW / aspect);
    } else if (resMode === '720') {
      var aspect2 = targetW / targetH;
      targetW = Math.min(targetW, 1280);
      targetH = Math.round(targetW / aspect2);
    }

    // Canvas must have even dimensions for MP4/H264
    targetW = targetW - (targetW % 2);
    targetH = targetH - (targetH % 2);

    var canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    var ctx = canvas.getContext('2d');

    var stream = canvas.captureStream(30);

    // Audio capture (reuse source node safely across repeat conversions)
    var audioDestNode = null;
    try {
      var audioCtx = videoEl._hevcAudioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') await audioCtx.resume();
      videoEl._hevcAudioCtx = audioCtx;
      var source = videoEl._hevcSourceNode;
      if (!source) {
        source = audioCtx.createMediaElementSource(videoEl);
        videoEl._hevcSourceNode = source;
      } else {
        try { source.disconnect(); } catch (e) {}
      }
      var dest = audioCtx.createMediaStreamDestination();
      audioDestNode = dest;
      source.connect(dest);
      var audioTrack = dest.stream.getAudioTracks()[0];
      if (audioTrack) stream.addTrack(audioTrack);
    } catch (aErr) {
      console.warn('Audio capture warning:', aErr);
    }

    // Setup MediaRecorder
    var mimeType = 'video/mp4;codecs=avc1.42E01E,mp4a.40.2';
    if (!MediaRecorder.isTypeSupported(mimeType)) mimeType = 'video/mp4';
    if (!MediaRecorder.isTypeSupported(mimeType)) mimeType = 'video/webm;codecs=vp8,opus';

    var recorder = new MediaRecorder(stream, {
      mimeType: mimeType,
      videoBitsPerSecond: 4500000 // 4.5 Mbps crisp 1080p
    });

    var chunks = [];
    recorder.ondataavailable = function (e) {
      if (e.data.size > 0) chunks.push(e.data);
    };

    var transcodeSpeed = parseFloat(videoTranscodeSpeed.value) || 1.0;

    return new Promise(function (resolve) {
      recorder.onstop = function () {
        if (videoEl._hevcSourceNode) {
          try { videoEl._hevcSourceNode.disconnect(); videoEl._hevcSourceNode.connect(videoEl._hevcAudioCtx.destination); } catch (e) {}
        }
        var finalBlob = new Blob(chunks, { type: mimeType });
        var ext = mimeType.includes('mp4') ? 'mp4' : 'webm';
        displayVideoResult(finalBlob, ext, transcodeSpeed);
        resolve();
      };

      recorder.start();

      // Play video with transcode speed
      videoEl.playbackRate = transcodeSpeed;
      videoEl.play();

      function drawFrame() {
        if (!state.isVideoConverting) return;

        if (videoEl.paused || videoEl.ended) {
          if (videoEl.ended) {
            recorder.stop();
            videoEl.playbackRate = 1.0;
            return;
          }
        }

        ctx.drawImage(videoEl, 0, 0, targetW, targetH);

        var cur = videoEl.currentTime;
        var dur = videoEl.duration || 1;
        var pct = Math.min(99, Math.round((cur / dur) * 100));

        videoProgressPct.textContent = pct + '%';
        videoProgressFill.style.width = pct + '%';
        videoProgressDetail.textContent = 'Transcoded ' + formatTime(cur) + ' of ' + formatTime(dur);
        videoProgressTime.textContent = Math.round(cur) + 's / ' + Math.round(dur) + 's';

        requestAnimationFrame(drawFrame);
      }

      requestAnimationFrame(drawFrame);
    });
  }

  function displayVideoResult(blob, ext, speedUsed) {
    state.convertedVideoBlob = blob;
    state.convertedVideoUrl = URL.createObjectURL(blob);

    var baseName = state.videoFile.name.replace(/\.[^/.]+$/, '');
    var outName = baseName + '_android.' + ext;
    var spd = speedUsed || 1.0;

    resVideoFileName.textContent = outName;
    resVideoFmt.textContent = ext === 'mp4' ? 'Universal MP4 (H.264 / AAC)' : 'Universal WebM (VP8 / Opus)';
    resVideoDur.textContent = formatTime(state.videoDuration / spd);
    resVideoSize.textContent = formatBytes(blob.size);

    resVideoPlayer.src = state.convertedVideoUrl;
    btnDownloadAndroidVideo.href = state.convertedVideoUrl;
    btnDownloadAndroidVideo.download = outName;

    state.isVideoConverting = false;
    btnConvertVideo.disabled = false;
    btnConvertVideo.innerHTML = '<span>🚀 Convert iPhone Video to Android MP4</span>';
    videoProgressWrap.style.display = 'none';

    videoResultCard.style.display = 'block';
    videoResultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    if (window.showToast) {
      window.showToast('iPhone video converted to universal Android MP4! Ready to download.', 'success');
    }
  }

  function formatPrecise(sec) {
    if (!sec || !isFinite(sec) || sec < 0) sec = 0;
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    var d = Math.floor((sec % 1) * 10);
    return m + ':' + (s < 10 ? '0' : '') + s + '.' + d;
  }

  function updateHevcTimelineUI() {
    if (!inputVideoPreview) return;
    var dur = inputVideoPreview.duration || state.videoDuration || 0;
    var cur = inputVideoPreview.currentTime || 0;
    if (hevcTimelineSlider && dur > 0) {
      hevcTimelineSlider.value = Math.round((cur / dur) * 1000);
    }
    if (hevcTimeDisplay) {
      hevcTimeDisplay.textContent = formatPrecise(cur) + ' / ' + formatPrecise(dur);
    }
    if (btnHevcPlayPause) {
      btnHevcPlayPause.textContent = inputVideoPreview.paused ? '▶️ Play' : '⏸️ Pause';
    }
  }

  if (inputVideoPreview) {
    inputVideoPreview.addEventListener('timeupdate', updateHevcTimelineUI);
    inputVideoPreview.addEventListener('play', function () {
      updateHevcTimelineUI();
      (function step() {
        if (!inputVideoPreview || inputVideoPreview.paused || inputVideoPreview.ended) return;
        updateHevcTimelineUI();
        requestAnimationFrame(step);
      })();
    });
    inputVideoPreview.addEventListener('pause', updateHevcTimelineUI);
    inputVideoPreview.addEventListener('ended', updateHevcTimelineUI);
  }

  if (btnHevcPlayPause && inputVideoPreview) {
    btnHevcPlayPause.addEventListener('click', function () {
      if (!inputVideoPreview.src) return;
      if (inputVideoPreview.paused) inputVideoPreview.play().catch(function () {});
      else inputVideoPreview.pause();
    });
  }

  if (hevcTimelineSlider && inputVideoPreview) {
    hevcTimelineSlider.addEventListener('input', function () {
      var dur = inputVideoPreview.duration || state.videoDuration || 0;
      if (!dur) return;
      inputVideoPreview.currentTime = (parseFloat(hevcTimelineSlider.value) / 1000) * dur;
      updateHevcTimelineUI();
    });
  }

  // Reset Video
  if (btnResetVideo) {
    btnResetVideo.addEventListener('click', function () {
      if (state.videoUrl) URL.revokeObjectURL(state.videoUrl);
      if (state.convertedVideoUrl) URL.revokeObjectURL(state.convertedVideoUrl);
      state.videoFile = null;
      state.videoUrl = null;
      state.convertedVideoBlob = null;
      state.convertedVideoUrl = null;
      inputVideoPreview.src = '';
      resVideoPlayer.src = '';
      videoFileInput.value = '';
      videoWorkspace.style.display = 'none';
      videoResultCard.style.display = 'none';
    });
  }

  // Demo Video Creator
  if (btnTryVideoDemo) {
    btnTryVideoDemo.addEventListener('click', function (e) {
      e.stopPropagation();
      createDemoVideoFile();
    });
  }

  async function createDemoVideoFile() {
    var canvas = document.createElement('canvas');
    canvas.width = 1280;
    canvas.height = 720;
    var ctx = canvas.getContext('2d');
    var stream = canvas.captureStream(30);

    var actx = new (window.AudioContext || window.webkitAudioContext)();
    var osc = actx.createOscillator();
    var gain = actx.createGain();
    var dest = actx.createMediaStreamDestination();
    osc.frequency.setValueAtTime(523.25, actx.currentTime); // C5
    gain.gain.setValueAtTime(0.25, actx.currentTime);
    osc.connect(gain);
    gain.connect(dest);
    osc.start();
    stream.addTrack(dest.stream.getAudioTracks()[0]);

    var mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus')
      ? 'video/webm;codecs=vp9,opus'
      : 'video/webm';

    var rec = new MediaRecorder(stream, { mimeType: mime });
    var chunks = [];
    rec.ondataavailable = function (e) { if (e.data.size > 0) chunks.push(e.data); };
    rec.start();

    var start = Date.now();
    var timer = setInterval(function () {
      var elapsed = Date.now() - start;
      if (elapsed > 5000) {
        clearInterval(timer);
        rec.stop();
        return;
      }

      var grad = ctx.createLinearGradient(0, 0, 1280, 720);
      grad.addColorStop(0, '#0f172a');
      grad.addColorStop(1, '#334155');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1280, 720);

      ctx.fillStyle = '#facc15';
      ctx.font = 'bold 38px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🎬 Apple iPhone 15 Pro Cinematic MOV Demo', 640, 320);

      ctx.fillStyle = '#ffffff';
      ctx.font = '22px Inter, sans-serif';
      ctx.fillText('HEVC 10-Bit Dolby Vision HDR Simulation', 640, 380);

      var s = (5 - elapsed / 1000).toFixed(1);
      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 26px JetBrains Mono, monospace';
      ctx.fillText(s + 's', 640, 440);
    }, 33);

    await new Promise(function (resolve) {
      rec.onstop = function () {
        osc.stop();
        actx.close();
        var blob = new Blob(chunks, { type: mime });
        var file = new File([blob], 'iPhone_Cinematic_HEVC.mov', { type: 'video/quicktime' });
        loadVideoFile(file);
        resolve();
      };
    });
  }

  // FAQ Accordion
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      if (item) item.classList.toggle('active');
    });
  });

})();
