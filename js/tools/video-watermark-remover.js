/**
 * AllToolsInOne — GPU AI Video Watermark Remover
 * Real-time WebGL 2.0 multi-pass ping-pong shader inpainting engine:
 *   Pass 1: Multi-ray distance-weighted directional initialization (eliminates dark centers)
 *   Pass 2: Structure/isophote-directed anisotropic diffusion (ping-pong FBOs, 8–28 passes)
 *   Pass 3: High-frequency surrounding micro-texture synthesis + feather + temporal stabilization
 *   Bonus Modes: Temporal Clean-Plate Background reconstruction & 0-Blur Lossless Edge Crop
 */
(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);

  // DOM References
  const vwrGpuDot = $('vwrGpuDot');
  const vwrGpuName = $('vwrGpuName');
  const vwrStatEngine = $('vwrStatEngine');
  const vwrStatPerf = $('vwrStatPerf');
  const vwrStatRes = $('vwrStatRes');

  const vwrUploadWorkspace = $('vwrUploadWorkspace');
  const vwrDropZone = $('vwrDropZone');
  const vwrFileInput = $('vwrFileInput');
  const btnSelectVideo = $('btnSelectVideo');
  const btnTryDemoVideo = $('btnTryDemoVideo');

  const vwrWorkspace = $('vwrWorkspace');
  const renderCanvas = $('vwrRenderCanvas');
  const overlayCanvas = $('vwrOverlayCanvas');
  const overlayCtx = overlayCanvas.getContext('2d');

  const btnToolBox = $('btnToolBox');
  const btnToolBrush = $('btnToolBrush');
  const btnToolEraser = $('btnToolEraser');
  const btnUndoBrush = $('btnUndoBrush');
  const btnChangeVideo = $('btnChangeVideo');
  const vwrBrushBar = $('vwrBrushBar');
  const vwrBrushSize = $('vwrBrushSize');
  const valBrushSize = $('valBrushSize');
  const btnClearBrushMask = $('btnClearBrushMask');

  const vwrSplitSlider = $('vwrSplitSlider');
  const btnToggleSplit50 = $('btnToggleSplit50');
  const btnPlayPause = $('btnPlayPause');
  const vwrTimelineSlider = $('vwrTimelineSlider');
  const vwrTimeDisplay = $('vwrTimeDisplay');
  const btnMuteToggle = $('btnMuteToggle');

  const vwrEngineGrid = $('vwrEngineGrid');
  const vwrZoneCount = $('vwrZoneCount');
  const btnAddZone = $('btnAddZone');
  const btnClearZones = $('btnClearZones');
  const vwrZoneList = $('vwrZoneList');

  const vwrInpaintTuning = $('vwrInpaintTuning');
  const vwrPrecision = $('vwrPrecision');
  const valPrecision = $('valPrecision');
  const vwrTextureSlider = $('vwrTextureSlider');
  const valTexture = $('valTexture');
  const vwrFeatherSlider = $('vwrFeatherSlider');
  const valFeather = $('valFeather');
  const vwrStabilizeSlider = $('vwrStabilizeSlider');
  const valStabilize = $('valStabilize');

  const vwrCropControls = $('vwrCropControls');
  const cropTop = $('cropTop');
  const cropBottom = $('cropBottom');
  const cropLeft = $('cropLeft');
  const cropRight = $('cropRight');

  const vwrQualitySelect = $('vwrQualitySelect');
  const vwrKeepAudio = $('vwrKeepAudio');
  const btnExportCleanVideo = $('btnExportCleanVideo');
  const btnSnapshotPng = $('btnSnapshotPng');
  const vwrProgressCard = $('vwrProgressCard');
  const vwrProgressTitle = $('vwrProgressTitle');
  const vwrProgressPct = $('vwrProgressPct');
  const vwrProgressFill = $('vwrProgressFill');
  const vwrProgressSub = $('vwrProgressSub');
  const btnCancelExport = $('btnCancelExport');
  const vwrResultCard = $('vwrResultCard');
  const vwrResultMeta = $('vwrResultMeta');
  const vwrResultPreview = $('vwrResultPreview');
  const btnDownloadResult = $('btnDownloadResult');

  // Hidden Video Element & Offscreen Mask Canvas
  const videoEl = document.createElement('video');
  videoEl.playsInline = true;
  videoEl.preload = 'auto';
  videoEl.crossOrigin = 'anonymous';
  videoEl.muted = false;

  const boxMaskCanvas = document.createElement('canvas');
  const boxMaskCtx = boxMaskCanvas.getContext('2d');
  const brushMaskCanvas = document.createElement('canvas');
  const brushMaskCtx = brushMaskCanvas.getContext('2d');
  const combinedMaskCanvas = document.createElement('canvas');
  const combinedMaskCtx = combinedMaskCanvas.getContext('2d');

  // Application State
  const state = {
    file: null,
    videoUrl: null,
    resultUrl: null,
    width: 1280,
    height: 720,
    duration: 0,
    engine: 'gpu_inpaint',     // 'gpu_inpaint' | 'temporal' | 'silk_blur' | 'crop'
    pointerTool: 'box',        // 'box' | 'brush' | 'eraser'
    brushRadiusPx: 26,
    passes: 16,
    textureStrength: 0.65,
    featherPx: 6,
    stabilize: 0.30,
    splitPct: 1.0,             // 1.0 = full cleaned, 0.0 = original, 0.5 = 50/50 split
    crop: { top: 0, bottom: 0.12, left: 0, right: 0 },
    zones: [],                 // { id, x, y, w, h, start, end } normalized [0..1]
    nextZoneId: 1,
    selectedZoneId: null,
    brushHistory: [],          // ImageData snapshots for undo
    hasBrushPaint: false,
    maskDirty: true,
    cleanPlateReady: false,
    prevFrameReady: false,
    isPlaying: false,
    isExporting: false,
    cancelRequested: false,
    drag: null,
    rafId: null,
    lastMaskTimeBucket: -1,
    lastGpuMs: 0,
    audioCtx: null
  };

  // GPU WebGL2 Objects
  let gl = null;
  let glAvailable = false;
  let fallbackCtx2d = null;
  const gpu = {
    quadVao: null,
    texVideo: null,
    texMask: null,
    texCleanPlate: [null, null],
    cleanIdx: 0,
    texPrevOut: [null, null],
    prevIdx: 0,
    fbo: [null, null],
    fboTex: [null, null],
    fboClean: [null, null],
    fboPrev: [null, null],
    progInit: null,
    progDiffuse: null,
    progCleanPlate: null,
    progFinish: null,
    progPassthrough: null,
    texWidth: 0,
    texHeight: 0
  };

  /* ─────────────────────────────────────────────────────────────
     1. HARDWARE GPU DETECTION & WEBGL 2.0 SHADER INITIALIZATION
     ───────────────────────────────────────────────────────────── */
  const VERT_SRC = `#version 300 es
    layout(location = 0) in vec2 a_pos;
    out vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  // Pass 1: Radial 16-Ray Boundary Locator (up to 150px) + Opposing-Edge Coherency Initialization
  const INIT_FRAG_SRC = `#version 300 es
    precision highp float;
    in vec2 v_uv;
    uniform sampler2D u_video;
    uniform sampler2D u_mask;
    uniform sampler2D u_cleanPlate;
    uniform vec2 u_texel;
    uniform int u_useCleanPlate;
    out vec4 outColor;

    void main() {
      vec3 orig = texture(u_video, v_uv).rgb;
      float m = texture(u_mask, v_uv).r;
      if (m < 0.02) {
        outColor = vec4(orig, 1.0);
        return;
      }

      if (u_useCleanPlate == 1) {
        vec4 cp = texture(u_cleanPlate, v_uv);
        if (cp.a > 0.5) {
          outColor = vec4(cp.rgb, 1.0);
          return;
        }
      }

      // 16 radial rays across 10 adaptive steps up to 150px for large logos & banners
      const float STEPS[10] = float[10](2.0, 5.0, 9.0, 15.0, 24.0, 36.0, 52.0, 74.0, 106.0, 150.0);
      vec3 rayCol[16];
      float rayW[16];

      for (int d = 0; d < 16; d++) {
        float ang = float(d) * 0.3926990817;
        vec2 dir = vec2(cos(ang), sin(ang));
        rayCol[d] = orig;
        rayW[d] = 0.0;
        for (int s = 0; s < 10; s++) {
          vec2 suv = clamp(v_uv + dir * STEPS[s] * u_texel, vec2(0.001), vec2(0.999));
          if (texture(u_mask, suv).r < 0.04) {
            float dist = STEPS[s];
            rayCol[d] = texture(u_video, suv).rgb;
            rayW[d] = 1.0 / (dist * dist + 4.0);
            break;
          }
        }
      }

      vec3 accum = vec3(0.0);
      float wSum = 0.0;
      for (int d = 0; d < 8; d++) {
        vec3 c1 = rayCol[d];
        vec3 c2 = rayCol[d + 8];
        float w1 = rayW[d];
        float w2 = rayW[d + 8];
        // Pair coherence: opposing boundaries that agree in color strongly anchor continuous edges
        float agreement = (w1 > 0.0 && w2 > 0.0) ? (1.0 + 1.8 * exp(-length(c1 - c2) * 5.0)) : 1.0;
        accum += c1 * (w1 * agreement) + c2 * (w2 * agreement);
        wSum += (w1 + w2) * agreement;
      }

      if (wSum > 0.0001) {
        outColor = vec4(accum / wSum, 1.0);
      } else {
        outColor = vec4(orig, 1.0);
      }
    }
  `;

  // Pass 2: Structure/Isophote-Directed Ping-Pong Diffusion Shader
  const DIFFUSE_FRAG_SRC = `#version 300 es
    precision highp float;
    in vec2 v_uv;
    uniform sampler2D u_prev;
    uniform sampler2D u_video;
    uniform sampler2D u_mask;
    uniform vec2 u_texel;
    uniform float u_step;
    uniform int u_silkMode;
    out vec4 outColor;

    float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

    void main() {
      float m = texture(u_mask, v_uv).r;
      vec3 orig = texture(u_video, v_uv).rgb;
      if (m < 0.02) {
        outColor = vec4(orig, 1.0);
        return;
      }

      vec3 cL = texture(u_prev, v_uv + vec2(-u_step, 0.0) * u_texel).rgb;
      vec3 cR = texture(u_prev, v_uv + vec2( u_step, 0.0) * u_texel).rgb;
      vec3 cD = texture(u_prev, v_uv + vec2(0.0, -u_step) * u_texel).rgb;
      vec3 cU = texture(u_prev, v_uv + vec2(0.0,  u_step) * u_texel).rgb;
      vec3 cDL = texture(u_prev, v_uv + vec2(-u_step, -u_step) * u_texel).rgb;
      vec3 cDR = texture(u_prev, v_uv + vec2( u_step, -u_step) * u_texel).rgb;
      vec3 cUL = texture(u_prev, v_uv + vec2(-u_step,  u_step) * u_texel).rgb;
      vec3 cUR = texture(u_prev, v_uv + vec2( u_step,  u_step) * u_texel).rgb;

      if (u_silkMode == 1) {
        vec3 avg = (cL + cR + cD + cU) * 0.18 + (cDL + cDR + cUL + cUR) * 0.07;
        outColor = vec4(avg, 1.0);
        return;
      }

      // Compute local structure gradient -> tangent isophote direction (preserves sharp edges!)
      float gx = luma(cR) - luma(cL);
      float gy = luma(cU) - luma(cD);
      float gLen = length(vec2(gx, gy));
      vec2 tangent = (gLen > 0.002) ? normalize(vec2(-gy, gx)) : vec2(1.0, 0.0);

      vec2 dirs[8];
      dirs[0] = vec2(-1.0,  0.0); dirs[1] = vec2( 1.0,  0.0);
      dirs[2] = vec2( 0.0, -1.0); dirs[3] = vec2( 0.0,  1.0);
      dirs[4] = normalize(vec2(-1.0, -1.0)); dirs[5] = normalize(vec2( 1.0, -1.0));
      dirs[6] = normalize(vec2(-1.0,  1.0)); dirs[7] = normalize(vec2( 1.0,  1.0));

      vec3 cols[8];
      cols[0] = cL; cols[1] = cR; cols[2] = cD; cols[3] = cU;
      cols[4] = cDL; cols[5] = cDR; cols[6] = cUL; cols[7] = cUR;

      vec3 acc = vec3(0.0);
      float wTot = 0.0;
      for (int i = 0; i < 8; i++) {
        float align = abs(dot(dirs[i], tangent));
        float cardinalBoost = (i < 4) ? 1.0 : 0.72;
        float w = cardinalBoost * (0.30 + 1.45 * align * align);
        acc += cols[i] * w;
        wTot += w;
      }

      vec3 diffused = acc / max(wTot, 0.001);
      // Mix tiny stability from center outside tight boundary
      outColor = vec4(diffused, 1.0);
    }
  `;

  // Clean-Plate Accumulator: records valid unmasked pixels for temporal background recovery
  const CLEAN_PLATE_SRC = `#version 300 es
    precision highp float;
    in vec2 v_uv;
    uniform sampler2D u_video;
    uniform sampler2D u_mask;
    uniform sampler2D u_prevClean;
    uniform int u_hasPrev;
    out vec4 outColor;

    void main() {
      vec3 cur = texture(u_video, v_uv).rgb;
      float m = texture(u_mask, v_uv).r;
      vec4 prev = (u_hasPrev == 1) ? texture(u_prevClean, v_uv) : vec4(0.0);

      if (m < 0.05) {
        if (prev.a > 0.5) {
          outColor = vec4(mix(prev.rgb, cur, 0.25), 1.0);
        } else {
          outColor = vec4(cur, 1.0);
        }
      } else {
        outColor = prev;
      }
    }
  `;

  // Final Pass: Micro-Texture Residual Transfer + Soft Edge Feather + Temporal Stabilization + Split View
  const FINISH_FRAG_SRC = `#version 300 es
    precision highp float;
    in vec2 v_uv;
    uniform sampler2D u_inpaint;
    uniform sampler2D u_video;
    uniform sampler2D u_mask;
    uniform sampler2D u_prevOut;
    uniform sampler2D u_cleanPlate;
    uniform vec2 u_texel;
    uniform float u_texStrength;
    uniform float u_feather;
    uniform float u_stabilize;
    uniform float u_splitX;
    uniform int u_hasPrevOut;
    uniform int u_useCleanPlate;
    out vec4 outColor;

    vec3 sampleHighPass(sampler2D img, vec2 uv) {
      vec3 c = texture(img, uv).rgb;
      vec3 avg = (
        texture(img, uv + vec2(-2.0,  0.0) * u_texel).rgb +
        texture(img, uv + vec2( 2.0,  0.0) * u_texel).rgb +
        texture(img, uv + vec2( 0.0, -2.0) * u_texel).rgb +
        texture(img, uv + vec2( 0.0,  2.0) * u_texel).rgb
      ) * 0.25;
      return c - avg;
    }

    void main() {
      vec3 orig = texture(u_video, v_uv).rgb;
      float mCenter = texture(u_mask, v_uv).r;

      // Soft feathered edge alpha across border
      float f = max(1.0, u_feather);
      float mBlur = (
        mCenter * 2.0 +
        texture(u_mask, v_uv + vec2(-f,  0.0) * u_texel).r +
        texture(u_mask, v_uv + vec2( f,  0.0) * u_texel).r +
        texture(u_mask, v_uv + vec2( 0.0, -f) * u_texel).r +
        texture(u_mask, v_uv + vec2( 0.0,  f) * u_texel).r
      ) / 6.0;
      float alpha = clamp(smoothstep(0.02, 0.72, max(mCenter, mBlur)), 0.0, 1.0);

      vec3 repaired = texture(u_inpaint, v_uv).rgb;

      // Sample natural background grain/texture outside mask to avoid smooth plastic spot
      if (alpha > 0.05 && u_texStrength > 0.01) {
        vec3 texSum = vec3(0.0);
        float tCount = 0.0;
        for (int i = 0; i < 8; i++) {
          float ang = float(i) * 0.7853981634;
          vec2 dir = vec2(cos(ang), sin(ang));
          // Step outside watermark region cleanly
          for (int k = 1; k <= 5; k++) {
            float rad = float(k) * 16.0;
            vec2 suv = clamp(v_uv + dir * rad * u_texel, vec2(0.005), vec2(0.995));
            if (texture(u_mask, suv).r < 0.03) {
              vec2 jUv = clamp(suv + fract(v_uv * 7.0) * u_texel * 6.0, vec2(0.005), vec2(0.995));
              if (texture(u_mask, jUv).r < 0.03) {
                texSum += sampleHighPass(u_video, jUv);
                tCount += 1.0;
              }
              break;
            }
          }
        }
        if (tCount > 0.0) {
          repaired = clamp(repaired + (texSum / tCount) * u_texStrength * 0.85, 0.0, 1.0);
        }
      }

      // Blend Clean Plate strongly if active
      if (u_useCleanPlate == 1 && alpha > 0.02) {
        vec4 cp = texture(u_cleanPlate, v_uv);
        if (cp.a > 0.5) {
          repaired = mix(repaired, cp.rgb, 0.88);
        }
      }

      // Temporal anti-flicker stabilization inside masked pixels
      if (u_hasPrevOut == 1 && u_stabilize > 0.01 && alpha > 0.05) {
        vec3 prevRgb = texture(u_prevOut, v_uv).rgb;
        float diff = length(repaired - prevRgb);
        // Only stabilize subtle jitter, not sudden scene cuts
        if (diff < 0.18) {
          repaired = mix(repaired, prevRgb, u_stabilize);
        }
      }

      vec3 finalCol = mix(orig, repaired, alpha);

      // Interactive Before/After vertical split wipe (Right of u_splitX shows original)
      if (u_splitX < 0.999) {
        if (v_uv.x > u_splitX) {
          finalCol = orig;
        }
        if (abs(v_uv.x - u_splitX) < u_texel.x * 2.0) {
          finalCol = vec3(1.0, 0.85, 0.25);
        }
      }

      outColor = vec4(finalCol, 1.0);
    }
  `;

  // Simple Crop / Screen Composite + Split-Bar Blit Shader
  const PASS_FRAG_SRC = `#version 300 es
    precision highp float;
    in vec2 v_uv;
    uniform sampler2D u_tex;
    uniform sampler2D u_origTex;
    uniform vec4 u_cropRect; // x0, y0, x1, y1
    uniform float u_splitX;
    uniform float u_texelX;
    out vec4 outColor;
    void main() {
      vec2 uv = mix(u_cropRect.xy, u_cropRect.zw, v_uv);
      vec3 col = texture(u_tex, clamp(uv, 0.0, 1.0)).rgb;
      if (u_splitX < 0.999) {
        if (v_uv.x > u_splitX) {
          col = texture(u_origTex, v_uv).rgb;
        }
        if (abs(v_uv.x - u_splitX) < u_texelX * 2.0) {
          col = vec3(1.0, 0.85, 0.25);
        }
      }
      outColor = vec4(col, 1.0);
    }
  `;

  function compileShader(glCtx, type, src) {
    const s = glCtx.createShader(type);
    glCtx.shaderSource(s, src);
    glCtx.compileShader(s);
    if (!glCtx.getShaderParameter(s, glCtx.COMPILE_STATUS)) {
      const msg = glCtx.getShaderInfoLog(s);
      glCtx.deleteShader(s);
      throw new Error('Shader compile failed: ' + msg);
    }
    return s;
  }

  function createProgram(glCtx, vertSrc, fragSrc) {
    const vs = compileShader(glCtx, glCtx.VERTEX_SHADER, vertSrc);
    const fs = compileShader(glCtx, glCtx.FRAGMENT_SHADER, fragSrc);
    const p = glCtx.createProgram();
    glCtx.attachShader(p, vs);
    glCtx.attachShader(p, fs);
    glCtx.linkProgram(p);
    glCtx.deleteShader(vs);
    glCtx.deleteShader(fs);
    if (!glCtx.getProgramParameter(p, glCtx.LINK_STATUS)) {
      throw new Error('Program link failed: ' + glCtx.getProgramInfoLog(p));
    }
    return p;
  }

  function createTexture(glCtx, w, h) {
    const t = glCtx.createTexture();
    glCtx.bindTexture(glCtx.TEXTURE_2D, t);
    glCtx.texParameteri(glCtx.TEXTURE_2D, glCtx.TEXTURE_WRAP_S, glCtx.CLAMP_TO_EDGE);
    glCtx.texParameteri(glCtx.TEXTURE_2D, glCtx.TEXTURE_WRAP_T, glCtx.CLAMP_TO_EDGE);
    glCtx.texParameteri(glCtx.TEXTURE_2D, glCtx.TEXTURE_MIN_FILTER, glCtx.LINEAR);
    glCtx.texParameteri(glCtx.TEXTURE_2D, glCtx.TEXTURE_MAG_FILTER, glCtx.LINEAR);
    glCtx.texImage2D(glCtx.TEXTURE_2D, 0, glCtx.RGBA, w, h, 0, glCtx.RGBA, glCtx.UNSIGNED_BYTE, null);
    return t;
  }

  function createFbo(glCtx, tex) {
    const f = glCtx.createFramebuffer();
    glCtx.bindFramebuffer(glCtx.FRAMEBUFFER, f);
    glCtx.framebufferTexture2D(glCtx.FRAMEBUFFER, glCtx.COLOR_ATTACHMENT0, glCtx.TEXTURE_2D, tex, 0);
    glCtx.bindFramebuffer(glCtx.FRAMEBUFFER, null);
    return f;
  }

  function detectAndInitGpu() {
    let rendererLabel = 'Software Canvas Fallback';
    try {
      gl = renderCanvas.getContext('webgl2', {
        alpha: false,
        antialias: false,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance'
      });
      if (gl) {
        const dbg = gl.getExtension('WEBGL_debug_renderer_info');
        if (dbg) {
          const raw = gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '';
          rendererLabel = raw.replace(/^ANGLE\s*\(([^)]+)\).*$/, '$1').slice(0, 64) || 'Hardware WebGL2 GPU';
        } else {
          rendererLabel = 'Hardware WebGL 2.0 GPU';
        }

        // Build Quad VAO
        gpu.quadVao = gl.createVertexArray();
        gl.bindVertexArray(gpu.quadVao);
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

        gpu.progInit = createProgram(gl, VERT_SRC, INIT_FRAG_SRC);
        gpu.progDiffuse = createProgram(gl, VERT_SRC, DIFFUSE_FRAG_SRC);
        gpu.progCleanPlate = createProgram(gl, VERT_SRC, CLEAN_PLATE_SRC);
        gpu.progFinish = createProgram(gl, VERT_SRC, FINISH_FRAG_SRC);
        gpu.progPassthrough = createProgram(gl, VERT_SRC, PASS_FRAG_SRC);

        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        gl.bindVertexArray(null);

        gpu.texVideo = createTexture(gl, 2, 2);
        gpu.texMask = createTexture(gl, 2, 2);
        glAvailable = true;
      }
    } catch (err) {
      console.warn('WebGL2 initialization fallback:', err);
      glAvailable = false;
    }

    if (!glAvailable) {
      fallbackCtx2d = renderCanvas.getContext('2d');
      vwrGpuDot.style.background = '#f59e0b';
      vwrGpuName.textContent = '2D Canvas Accelerated Mode (WebGL2 unavailable)';
      vwrStatEngine.textContent = '2D Fallback';
    } else {
      const hasWebGpu = 'gpu' in navigator;
      vwrGpuName.textContent = `GPU Active: ${rendererLabel}`;
      vwrStatEngine.textContent = hasWebGpu ? 'WebGL2 + GPU Shaders Ready' : 'WebGL2 Hardware Shaders';
    }
  }

  function ensureGpuSize(w, h) {
    if (!glAvailable) return;
    if (gpu.texWidth === w && gpu.texHeight === h && gpu.fbo[0]) return;
    gpu.texWidth = w;
    gpu.texHeight = h;

    [gpu.fbo[0], gpu.fbo[1], gpu.fboClean[0], gpu.fboClean[1], gpu.fboPrev[0], gpu.fboPrev[1]].forEach((f) => { if (f) gl.deleteFramebuffer(f); });
    [gpu.fboTex[0], gpu.fboTex[1], gpu.texCleanPlate[0], gpu.texCleanPlate[1], gpu.texPrevOut[0], gpu.texPrevOut[1]].forEach((t) => { if (t) gl.deleteTexture(t); });

    gpu.fboTex[0] = createTexture(gl, w, h);
    gpu.fboTex[1] = createTexture(gl, w, h);
    gpu.texCleanPlate[0] = createTexture(gl, w, h);
    gpu.texCleanPlate[1] = createTexture(gl, w, h);
    gpu.texPrevOut[0] = createTexture(gl, w, h);
    gpu.texPrevOut[1] = createTexture(gl, w, h);

    gpu.fbo[0] = createFbo(gl, gpu.fboTex[0]);
    gpu.fbo[1] = createFbo(gl, gpu.fboTex[1]);
    gpu.fboClean[0] = createFbo(gl, gpu.texCleanPlate[0]);
    gpu.fboClean[1] = createFbo(gl, gpu.texCleanPlate[1]);
    gpu.fboPrev[0] = createFbo(gl, gpu.texPrevOut[0]);
    gpu.fboPrev[1] = createFbo(gl, gpu.texPrevOut[1]);
    gpu.cleanIdx = 0;
    gpu.prevIdx = 0;

    state.cleanPlateReady = false;
    state.prevFrameReady = false;
    state.maskDirty = true;
  }

  /* ─────────────────────────────────────────────────────────────
     2. MASK MANAGEMENT (TIMED ZONES + FREEHAND BRUSH + CROP)
     ───────────────────────────────────────────────────────────── */
  function resizeMaskCanvases(w, h) {
    // Use crisp capped mask resolution for instant brush drawing & upload
    const scale = Math.min(1, 960 / Math.max(w, h));
    const mw = Math.max(64, Math.round(w * scale));
    const mh = Math.max(64, Math.round(h * scale));

    [boxMaskCanvas, brushMaskCanvas, combinedMaskCanvas].forEach((c) => {
      c.width = mw;
      c.height = mh;
    });
    state.brushHistory = [];
    state.hasBrushPaint = false;
    state.maskDirty = true;
  }

  function rebuildActiveMask(currentSec) {
    const mw = combinedMaskCanvas.width;
    const mh = combinedMaskCanvas.height;
    combinedMaskCtx.fillStyle = '#000000';
    combinedMaskCtx.fillRect(0, 0, mw, mh);

    // Draw all boxes active at current timestamp
    combinedMaskCtx.fillStyle = '#ffffff';
    const marginPx = 2.5;
    state.zones.forEach((z) => {
      if (currentSec + 0.02 >= z.start && currentSec - 0.02 <= z.end) {
        const x = Math.max(0, z.x * mw - marginPx);
        const y = Math.max(0, z.y * mh - marginPx);
        const w = Math.min(mw - x, z.w * mw + marginPx * 2);
        const h = Math.min(mh - y, z.h * mh + marginPx * 2);
        combinedMaskCtx.fillRect(x, y, w, h);
      }
    });

    // Composite freehand brush mask cleanly
    if (state.hasBrushPaint) {
      combinedMaskCtx.globalCompositeOperation = 'lighter';
      combinedMaskCtx.drawImage(brushMaskCanvas, 0, 0);
      combinedMaskCtx.globalCompositeOperation = 'source-over';
    }

    if (glAvailable) {
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.bindTexture(gl.TEXTURE_2D, gpu.texMask);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, combinedMaskCanvas);
    }
    state.maskDirty = false;
  }

  function getOutputDimensions() {
    if (state.engine === 'crop') {
      const wFactor = Math.max(0.15, 1 - state.crop.left - state.crop.right);
      const hFactor = Math.max(0.15, 1 - state.crop.top - state.crop.bottom);
      return {
        w: Math.max(64, Math.round((state.width * wFactor) / 2) * 2),
        h: Math.max(64, Math.round((state.height * hFactor) / 2) * 2)
      };
    }
    return { w: state.width, h: state.height };
  }

  function syncCanvasDimensions() {
    const dims = getOutputDimensions();
    if (renderCanvas.width !== dims.w || renderCanvas.height !== dims.h) {
      renderCanvas.width = dims.w;
      renderCanvas.height = dims.h;
      overlayCanvas.width = dims.w;
      overlayCanvas.height = dims.h;
    }
    vwrStatRes.textContent = `${dims.w} × ${dims.h}`;
  }

  /* ─────────────────────────────────────────────────────────────
     3. GPU FRAME RENDERER (RUNS REAL-TIME AT 30–60 FPS)
     ───────────────────────────────────────────────────────────── */
  function renderGpuFrame(forceSplitOverride) {
    if (!state.file || videoEl.readyState < 2) return;
    const t0 = performance.now();
    syncCanvasDimensions();

    const curSec = videoEl.currentTime || 0;
    const bucket = Math.round(curSec * 25);
    if (state.maskDirty || bucket !== state.lastMaskTimeBucket) {
      state.lastMaskTimeBucket = bucket;
      rebuildActiveMask(curSec);
    }

    if (!glAvailable) {
      // 2D Fallback
      fallbackCtx2d.clearRect(0, 0, renderCanvas.width, renderCanvas.height);
      if (state.engine === 'crop') {
        const sx = state.crop.left * state.width;
        const sy = state.crop.top * state.height;
        const sw = Math.max(32, state.width * (1 - state.crop.left - state.crop.right));
        const sh = Math.max(32, state.height * (1 - state.crop.top - state.crop.bottom));
        fallbackCtx2d.drawImage(videoEl, sx, sy, sw, sh, 0, 0, renderCanvas.width, renderCanvas.height);
      } else {
        fallbackCtx2d.drawImage(videoEl, 0, 0, renderCanvas.width, renderCanvas.height);
        fallbackCtx2d.save();
        fallbackCtx2d.filter = 'blur(12px)';
        state.zones.forEach((z) => {
          if (curSec >= z.start && curSec <= z.end) {
            const rx = z.x * renderCanvas.width;
            const ry = z.y * renderCanvas.height;
            const rw = z.w * renderCanvas.width;
            const rh = z.h * renderCanvas.height;
            fallbackCtx2d.drawImage(videoEl, rx, ry, rw, rh, rx, ry, rw, rh);
          }
        });
        fallbackCtx2d.restore();
      }
      drawInteractiveOverlay();
      return;
    }

    const w = state.width;
    const h = state.height;
    ensureGpuSize(w, h);

    // Upload current decoded video frame directly to GPU texture
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.bindTexture(gl.TEXTURE_2D, gpu.texVideo);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, videoEl);

    gl.bindVertexArray(gpu.quadVao);

    if (state.engine === 'crop') {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, renderCanvas.width, renderCanvas.height);
      gl.useProgram(gpu.progPassthrough);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, gpu.texVideo);
      gl.uniform1i(gl.getUniformLocation(gpu.progPassthrough, 'u_tex'), 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, gpu.texVideo);
      gl.uniform1i(gl.getUniformLocation(gpu.progPassthrough, 'u_origTex'), 1);
      gl.uniform1f(gl.getUniformLocation(gpu.progPassthrough, 'u_splitX'), 1.0);
      gl.uniform1f(gl.getUniformLocation(gpu.progPassthrough, 'u_texelX'), 1.0 / renderCanvas.width);
      gl.uniform4f(
        gl.getUniformLocation(gpu.progPassthrough, 'u_cropRect'),
        state.crop.left,
        state.crop.bottom,
        1.0 - state.crop.right,
        1.0 - state.crop.top
      );
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.bindVertexArray(null);
      drawInteractiveOverlay();
      return;
    }

    gl.viewport(0, 0, w, h);

    // Optional Clean-Plate Ping-Pong Update into FBO
    const useCleanPlate = state.engine === 'temporal' ? 1 : 0;
    if (useCleanPlate) {
      const nextClean = 1 - gpu.cleanIdx;
      gl.bindFramebuffer(gl.FRAMEBUFFER, gpu.fboClean[nextClean]);
      gl.useProgram(gpu.progCleanPlate);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, gpu.texVideo);
      gl.uniform1i(gl.getUniformLocation(gpu.progCleanPlate, 'u_video'), 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, gpu.texMask);
      gl.uniform1i(gl.getUniformLocation(gpu.progCleanPlate, 'u_mask'), 1);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, gpu.texCleanPlate[gpu.cleanIdx]);
      gl.uniform1i(gl.getUniformLocation(gpu.progCleanPlate, 'u_prevClean'), 2);
      gl.uniform1i(gl.getUniformLocation(gpu.progCleanPlate, 'u_hasPrev'), state.cleanPlateReady ? 1 : 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gpu.cleanIdx = nextClean;
      state.cleanPlateReady = true;
    }

    const activeCleanTex = gpu.texCleanPlate[gpu.cleanIdx];

    // Pass 1: Radial Multi-Scale Initialization -> FBO[0]
    gl.bindFramebuffer(gl.FRAMEBUFFER, gpu.fbo[0]);
    gl.useProgram(gpu.progInit);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, gpu.texVideo);
    gl.uniform1i(gl.getUniformLocation(gpu.progInit, 'u_video'), 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, gpu.texMask);
    gl.uniform1i(gl.getUniformLocation(gpu.progInit, 'u_mask'), 1);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, activeCleanTex);
    gl.uniform1i(gl.getUniformLocation(gpu.progInit, 'u_cleanPlate'), 2);
    gl.uniform2f(gl.getUniformLocation(gpu.progInit, 'u_texel'), 1.0 / w, 1.0 / h);
    gl.uniform1i(gl.getUniformLocation(gpu.progInit, 'u_useCleanPlate'), useCleanPlate && state.cleanPlateReady ? 1 : 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    // Pass 2: Multi-Pass Edge-Directed Diffusion Ping-Pong (FBO[0] <-> FBO[1])
    gl.useProgram(gpu.progDiffuse);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, gpu.texVideo);
    gl.uniform1i(gl.getUniformLocation(gpu.progDiffuse, 'u_video'), 1);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, gpu.texMask);
    gl.uniform1i(gl.getUniformLocation(gpu.progDiffuse, 'u_mask'), 2);
    gl.uniform2f(gl.getUniformLocation(gpu.progDiffuse, 'u_texel'), 1.0 / w, 1.0 / h);
    gl.uniform1i(gl.getUniformLocation(gpu.progDiffuse, 'u_silkMode'), state.engine === 'silk_blur' ? 1 : 0);

    const totalPasses = state.engine === 'silk_blur' ? 8 : state.passes;
    let srcIdx = 0;
    for (let i = 0; i < totalPasses; i++) {
      const dstIdx = 1 - srcIdx;
      // Coarse-to-fine step size: wider steps early, 1px crisp refinement later
      const progress = i / Math.max(1, totalPasses - 1);
      const step = progress < 0.35 ? 3.0 : (progress < 0.7 ? 2.0 : 1.0);

      gl.bindFramebuffer(gl.FRAMEBUFFER, gpu.fbo[dstIdx]);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, gpu.fboTex[srcIdx]);
      gl.uniform1i(gl.getUniformLocation(gpu.progDiffuse, 'u_prev'), 0);
      gl.uniform1f(gl.getUniformLocation(gpu.progDiffuse, 'u_step'), step);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      srcIdx = dstIdx;
    }

    // Pass 3a: Micro-texture synthesis + genuine cross-frame temporal anti-flicker -> fboPrev[nextPrev]
    const nextPrev = 1 - gpu.prevIdx;
    gl.bindFramebuffer(gl.FRAMEBUFFER, gpu.fboPrev[nextPrev]);
    gl.useProgram(gpu.progFinish);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, gpu.fboTex[srcIdx]);
    gl.uniform1i(gl.getUniformLocation(gpu.progFinish, 'u_inpaint'), 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, gpu.texVideo);
    gl.uniform1i(gl.getUniformLocation(gpu.progFinish, 'u_video'), 1);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, gpu.texMask);
    gl.uniform1i(gl.getUniformLocation(gpu.progFinish, 'u_mask'), 2);
    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_2D, gpu.texPrevOut[gpu.prevIdx]);
    gl.uniform1i(gl.getUniformLocation(gpu.progFinish, 'u_prevOut'), 3);
    gl.activeTexture(gl.TEXTURE4);
    gl.bindTexture(gl.TEXTURE_2D, activeCleanTex);
    gl.uniform1i(gl.getUniformLocation(gpu.progFinish, 'u_cleanPlate'), 4);

    gl.uniform2f(gl.getUniformLocation(gpu.progFinish, 'u_texel'), 1.0 / w, 1.0 / h);
    gl.uniform1f(gl.getUniformLocation(gpu.progFinish, 'u_texStrength'), state.engine === 'silk_blur' ? 0.15 : state.textureStrength);
    gl.uniform1f(gl.getUniformLocation(gpu.progFinish, 'u_feather'), state.featherPx);
    gl.uniform1f(gl.getUniformLocation(gpu.progFinish, 'u_stabilize'), state.stabilize);
    gl.uniform1f(gl.getUniformLocation(gpu.progFinish, 'u_splitX'), 1.0);
    gl.uniform1i(gl.getUniformLocation(gpu.progFinish, 'u_hasPrevOut'), state.prevFrameReady ? 1 : 0);
    gl.uniform1i(gl.getUniformLocation(gpu.progFinish, 'u_useCleanPlate'), useCleanPlate && state.cleanPlateReady ? 1 : 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gpu.prevIdx = nextPrev;

    // Pass 3b: Blit stabilized clean output to Screen with optional Before/After Wipe Bar
    const splitVal = typeof forceSplitOverride === 'number' ? forceSplitOverride : state.splitPct;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, w, h);
    gl.useProgram(gpu.progPassthrough);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, gpu.texPrevOut[gpu.prevIdx]);
    gl.uniform1i(gl.getUniformLocation(gpu.progPassthrough, 'u_tex'), 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, gpu.texVideo);
    gl.uniform1i(gl.getUniformLocation(gpu.progPassthrough, 'u_origTex'), 1);
    gl.uniform4f(gl.getUniformLocation(gpu.progPassthrough, 'u_cropRect'), 0.0, 0.0, 1.0, 1.0);
    gl.uniform1f(gl.getUniformLocation(gpu.progPassthrough, 'u_splitX'), splitVal);
    gl.uniform1f(gl.getUniformLocation(gpu.progPassthrough, 'u_texelX'), 1.0 / w);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    state.prevFrameReady = true;
    gl.bindVertexArray(null);

    const ms = performance.now() - t0;
    state.lastGpuMs = state.lastGpuMs ? state.lastGpuMs * 0.8 + ms * 0.2 : ms;
    vwrStatPerf.textContent = `GPU Pass: ${state.lastGpuMs.toFixed(1)} ms`;

    drawInteractiveOverlay();
  }

  /* ─────────────────────────────────────────────────────────────
     4. INTERACTIVE OVERLAY CANVAS (BOX HANDLES + BRUSH VISUAL)
     ───────────────────────────────────────────────────────────── */
  function drawInteractiveOverlay() {
    const w = overlayCanvas.width;
    const h = overlayCanvas.height;
    overlayCtx.clearRect(0, 0, w, h);

    if (state.isExporting) return;

    if (state.engine === 'crop') {
      // Subtle crop guide text
      overlayCtx.fillStyle = 'rgba(249, 115, 22, 0.9)';
      overlayCtx.font = 'bold 14px Inter, sans-serif';
      overlayCtx.fillText(`✂️ Live Cropped View (${w}×${h})`, 16, 26);
      return;
    }

    // Draw semi-transparent tint over brush paint so user sees painted region while editing
    if (state.hasBrushPaint && !state.isPlaying) {
      overlayCtx.save();
      overlayCtx.globalAlpha = 0.26;
      overlayCtx.drawImage(brushMaskCanvas, 0, 0, w, h);
      overlayCtx.restore();
    }

    const curSec = videoEl.currentTime || 0;

    // Draw watermark boxes
    state.zones.forEach((z, idx) => {
      const isActive = curSec + 0.02 >= z.start && curSec - 0.02 <= z.end;
      const isSel = z.id === state.selectedZoneId;
      const x = z.x * w;
      const y = z.y * h;
      const bw = z.w * w;
      const bh = z.h * h;

      overlayCtx.save();
      overlayCtx.strokeStyle = isSel ? '#f97316' : (isActive ? '#38bdf8' : 'rgba(148,163,184,0.55)');
      overlayCtx.lineWidth = isSel ? 2.5 : 1.75;
      if (!isActive) overlayCtx.setLineDash([6, 4]);
      overlayCtx.strokeRect(x, y, bw, bh);

      // Badge label
      const label = `Zone ${idx + 1} (${z.start.toFixed(1)}s–${z.end.toFixed(1)}s)`;
      overlayCtx.fillStyle = isSel ? '#f97316' : (isActive ? '#0284c7' : '#475569');
      const pillW = overlayCtx.measureText(label).width + 12;
      const pillY = Math.max(0, y - 20);
      overlayCtx.fillRect(x, pillY, pillW, 18);
      overlayCtx.fillStyle = '#ffffff';
      overlayCtx.font = 'bold 11px Inter, sans-serif';
      overlayCtx.fillText(label, x + 6, pillY + 13);

      // Resize corner handles on selected box
      if (isSel) {
        const hs = 9;
        overlayCtx.fillStyle = '#ffffff';
        overlayCtx.strokeStyle = '#f97316';
        overlayCtx.lineWidth = 2;
        [[x, y], [x + bw, y], [x, y + bh], [x + bw, y + bh]].forEach(([cx, cy]) => {
          overlayCtx.fillRect(cx - hs / 2, cy - hs / 2, hs, hs);
          overlayCtx.strokeRect(cx - hs / 2, cy - hs / 2, hs, hs);
        });
      }
      overlayCtx.restore();
    });

    // Draw Before/After split badge labels if < 99%
    if (state.splitPct < 0.99) {
      const sx = state.splitPct * w;
      overlayCtx.save();
      overlayCtx.fillStyle = 'rgba(15, 23, 42, 0.8)';
      overlayCtx.font = 'bold 12px Inter, sans-serif';
      if (sx > 90) {
        overlayCtx.fillRect(10, 10, 86, 22);
        overlayCtx.fillStyle = '#4ade80';
        overlayCtx.fillText('✨ CLEANED', 18, 25);
      }
      if (w - sx > 96) {
        overlayCtx.fillStyle = 'rgba(15, 23, 42, 0.8)';
        overlayCtx.fillRect(w - 102, 10, 92, 22);
        overlayCtx.fillStyle = '#f87171';
        overlayCtx.fillText('ORIG / MASK', w - 94, 25);
      }
      overlayCtx.restore();
    }
  }

  function formatTime(t) {
    if (!isFinite(t) || t < 0) t = 0;
    const mins = Math.floor(t / 60);
    const secs = (t % 60).toFixed(1).padStart(4, '0');
    return `${mins}:${secs}`;
  }

  function updateTransportUi() {
    const dur = state.duration || 0.001;
    const cur = videoEl.currentTime || 0;
    vwrTimelineSlider.value = Math.min(1000, Math.round((cur / dur) * 1000));
    vwrTimeDisplay.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
  }

  function renderLoop() {
    if (state.isPlaying && !videoEl.paused && !videoEl.ended) {
      updateTransportUi();
      renderGpuFrame();
      state.rafId = requestAnimationFrame(renderLoop);
    } else {
      state.isPlaying = false;
      btnPlayPause.textContent = '▶ Play';
      state.rafId = null;
    }
  }

  /* ─────────────────────────────────────────────────────────────
     5. ZONE LIST UI & POINTER INTERACTIONS (DRAW / MOVE / BRUSH)
     ───────────────────────────────────────────────────────────── */
  function renderZonesUi() {
    vwrZoneCount.textContent = state.zones.length;
    vwrZoneList.innerHTML = '';

    if (state.zones.length === 0) {
      vwrZoneList.innerHTML = '<div style="font-size:12px; color:var(--gray-500); padding:10px; text-align:center; border:1px dashed var(--border-color); border-radius:8px;">Drag on the video preview or click <strong>+ Add Box</strong> / corner preset above to target a watermark.</div>';
      return;
    }

    state.zones.forEach((z, idx) => {
      const div = document.createElement('div');
      div.className = 'vwr-zone-item' + (z.id === state.selectedZoneId ? ' selected' : '');
      div.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <strong style="font-size:12px; color:var(--navy);">Zone #${idx + 1} <span style="font-weight:500; color:var(--gray-500);">(${Math.round(z.w * 100)}% × ${Math.round(z.h * 100)}%)</span></strong>
          <div style="display:flex; gap:4px;">
            <button type="button" class="btn btn-sm btn-outline btn-jump-zone" style="padding:2px 7px; font-size:11px;" title="Jump video to zone start">👁️</button>
            <button type="button" class="btn btn-sm btn-outline btn-del-zone" style="padding:2px 7px; font-size:11px; color:#dc2626;">✕</button>
          </div>
        </div>
        <div class="vwr-zone-times">
          <div>
            <label style="font-size:10px; color:var(--gray-500); font-weight:600; display:block;">Start (sec)</label>
            <div class="vwr-zone-time-row">
              <input type="number" class="form-input inp-z-start" min="0" max="${state.duration.toFixed(1)}" step="0.1" value="${z.start.toFixed(1)}">
              <button type="button" class="btn btn-sm btn-outline btn-set-start" style="padding:2px 6px; font-size:10px;" title="Set to current video time">Now</button>
            </div>
          </div>
          <div>
            <label style="font-size:10px; color:var(--gray-500); font-weight:600; display:block;">End (sec)</label>
            <div class="vwr-zone-time-row">
              <input type="number" class="form-input inp-z-end" min="0" max="${state.duration.toFixed(1)}" step="0.1" value="${z.end.toFixed(1)}">
              <button type="button" class="btn btn-sm btn-outline btn-set-end" style="padding:2px 6px; font-size:10px;" title="Set to end of video">End</button>
            </div>
          </div>
        </div>
      `;

      div.addEventListener('click', (e) => {
        if (e.target.closest('button') || e.target.closest('input')) return;
        state.selectedZoneId = z.id;
        renderZonesUi();
        drawInteractiveOverlay();
      });

      div.querySelector('.btn-jump-zone').addEventListener('click', () => {
        state.selectedZoneId = z.id;
        videoEl.currentTime = Math.min(state.duration, z.start + 0.05);
        renderZonesUi();
      });

      div.querySelector('.btn-del-zone').addEventListener('click', () => {
        state.zones = state.zones.filter(item => item.id !== z.id);
        if (state.selectedZoneId === z.id) {
          state.selectedZoneId = state.zones[0] ? state.zones[0].id : null;
        }
        state.maskDirty = true;
        renderZonesUi();
        renderGpuFrame();
      });

      const inpS = div.querySelector('.inp-z-start');
      const inpE = div.querySelector('.inp-z-end');
      inpS.addEventListener('change', () => {
        z.start = Math.max(0, Math.min(z.end, parseFloat(inpS.value) || 0));
        state.maskDirty = true;
        renderGpuFrame();
      });
      inpE.addEventListener('change', () => {
        z.end = Math.min(state.duration || 9999, Math.max(z.start, parseFloat(inpE.value) || state.duration));
        state.maskDirty = true;
        renderGpuFrame();
      });

      div.querySelector('.btn-set-start').addEventListener('click', () => {
        z.start = Math.min(z.end, parseFloat((videoEl.currentTime || 0).toFixed(1)));
        inpS.value = z.start.toFixed(1);
        state.maskDirty = true;
        renderGpuFrame();
      });

      div.querySelector('.btn-set-end').addEventListener('click', () => {
        z.end = parseFloat((state.duration || 5).toFixed(1));
        inpE.value = z.end.toFixed(1);
        state.maskDirty = true;
        renderGpuFrame();
      });

      vwrZoneList.appendChild(div);
    });
  }

  function addZone(x, y, w, h, start = 0, end = state.duration || 10) {
    const zone = {
      id: state.nextZoneId++,
      x: Math.max(0, Math.min(0.95, x)),
      y: Math.max(0, Math.min(0.95, y)),
      w: Math.max(0.03, Math.min(0.8, w)),
      h: Math.max(0.03, Math.min(0.8, h)),
      start: Math.max(0, start),
      end: Math.max(0.1, end)
    };
    state.zones.push(zone);
    state.selectedZoneId = zone.id;
    state.maskDirty = true;
    renderZonesUi();
    renderGpuFrame();
    return zone;
  }

  function getNormPointer(ev) {
    const r = overlayCanvas.getBoundingClientRect();
    return {
      nx: Math.max(0, Math.min(1, (ev.clientX - r.left) / Math.max(1, r.width))),
      ny: Math.max(0, Math.min(1, (ev.clientY - r.top) / Math.max(1, r.height)))
    };
  }

  function hitTestCorner(nx, ny, z) {
    const tolX = 14 / Math.max(1, overlayCanvas.clientWidth);
    const tolY = 14 / Math.max(1, overlayCanvas.clientHeight);
    const corners = [
      { key: 'tl', cx: z.x, cy: z.y },
      { key: 'tr', cx: z.x + z.w, cy: z.y },
      { key: 'bl', cx: z.x, cy: z.y + z.h },
      { key: 'br', cx: z.x + z.w, cy: z.y + z.h }
    ];
    for (const c of corners) {
      if (Math.abs(nx - c.cx) <= tolX && Math.abs(ny - c.cy) <= tolY) return c.key;
    }
    return null;
  }

  function paintBrushAt(nx, ny, isErase) {
    const mw = brushMaskCanvas.width;
    const mh = brushMaskCanvas.height;
    const rad = Math.max(3, (state.brushRadiusPx / Math.max(1, overlayCanvas.clientWidth)) * mw);

    brushMaskCtx.save();
    if (isErase) {
      brushMaskCtx.globalCompositeOperation = 'destination-out';
      brushMaskCtx.fillStyle = 'rgba(0,0,0,1)';
    } else {
      brushMaskCtx.globalCompositeOperation = 'source-over';
      brushMaskCtx.fillStyle = '#ffffff';
    }
    brushMaskCtx.beginPath();
    brushMaskCtx.arc(nx * mw, ny * mh, rad, 0, Math.PI * 2);
    brushMaskCtx.fill();
    brushMaskCtx.restore();

    state.hasBrushPaint = true;
    state.maskDirty = true;
    renderGpuFrame();
  }

  overlayCanvas.addEventListener('pointerdown', (ev) => {
    if (!state.file || state.engine === 'crop' || state.isExporting) return;
    overlayCanvas.setPointerCapture(ev.pointerId);
    const { nx, ny } = getNormPointer(ev);

    if (state.pointerTool === 'brush' || state.pointerTool === 'eraser') {
      // Push undo snapshot
      if (state.brushHistory.length > 20) state.brushHistory.shift();
      state.brushHistory.push(brushMaskCtx.getImageData(0, 0, brushMaskCanvas.width, brushMaskCanvas.height));
      state.drag = { type: 'paint', erase: state.pointerTool === 'eraser' };
      paintBrushAt(nx, ny, state.drag.erase);
      return;
    }

    // Box Mode: Check corners of selected box first, then body of any active box
    const sel = state.zones.find(z => z.id === state.selectedZoneId);
    if (sel) {
      const corner = hitTestCorner(nx, ny, sel);
      if (corner) {
        state.drag = { type: 'resize', zone: sel, corner, orig: { ...sel } };
        return;
      }
    }

    for (let i = state.zones.length - 1; i >= 0; i--) {
      const z = state.zones[i];
      if (nx >= z.x && nx <= z.x + z.w && ny >= z.y && ny <= z.y + z.h) {
        state.selectedZoneId = z.id;
        state.drag = { type: 'move', zone: z, startNx: nx, startNy: ny, origX: z.x, origY: z.y };
        renderZonesUi();
        drawInteractiveOverlay();
        return;
      }
    }

    // Create a new box on empty space drag
    const newZ = addZone(nx, ny, 0.03, 0.03, 0, state.duration || 10);
    state.drag = { type: 'draw', zone: newZ, anchorX: nx, anchorY: ny };
  });

  overlayCanvas.addEventListener('pointermove', (ev) => {
    if (!state.drag) return;
    const { nx, ny } = getNormPointer(ev);

    if (state.drag.type === 'paint') {
      paintBrushAt(nx, ny, state.drag.erase);
      return;
    }

    const z = state.drag.zone;
    if (state.drag.type === 'move') {
      z.x = Math.max(0, Math.min(1 - z.w, state.drag.origX + (nx - state.drag.startNx)));
      z.y = Math.max(0, Math.min(1 - z.h, state.drag.origY + (ny - state.drag.startNy)));
    } else if (state.drag.type === 'draw') {
      const x0 = Math.min(state.drag.anchorX, nx);
      const y0 = Math.min(state.drag.anchorY, ny);
      z.x = x0;
      z.y = y0;
      z.w = Math.max(0.03, Math.abs(nx - state.drag.anchorX));
      z.h = Math.max(0.03, Math.abs(ny - state.drag.anchorY));
    } else if (state.drag.type === 'resize') {
      const o = state.drag.orig;
      if (state.drag.corner.includes('r')) z.w = Math.max(0.03, Math.min(1 - o.x, nx - o.x));
      if (state.drag.corner.includes('b')) z.h = Math.max(0.03, Math.min(1 - o.y, ny - o.y));
      if (state.drag.corner.includes('l')) {
        const right = o.x + o.w;
        z.x = Math.max(0, Math.min(right - 0.03, nx));
        z.w = right - z.x;
      }
      if (state.drag.corner.includes('t')) {
        const bot = o.y + o.h;
        z.y = Math.max(0, Math.min(bot - 0.03, ny));
        z.h = bot - z.y;
      }
    }

    state.maskDirty = true;
    renderGpuFrame();
  });

  overlayCanvas.addEventListener('pointerup', () => {
    if (state.drag && (state.drag.type === 'draw' || state.drag.type === 'resize')) {
      renderZonesUi();
    }
    state.drag = null;
  });

  /* ─────────────────────────────────────────────────────────────
     6. VIDEO LOADING, DEMO GENERATOR & HIGH-QUALITY AUDIO EXPORT
     ───────────────────────────────────────────────────────────── */
  function loadVideoFile(file, initialZones) {
    if (!file) return;
    if (state.videoUrl) URL.revokeObjectURL(state.videoUrl);
    if (state.resultUrl) URL.revokeObjectURL(state.resultUrl);

    state.file = file;
    state.videoUrl = URL.createObjectURL(file);
    vwrResultCard.style.display = 'none';
    vwrProgressCard.style.display = 'none';

    videoEl.pause();
    videoEl.src = state.videoUrl;
    videoEl.onloadedmetadata = () => {
      state.width = Math.min(1920, videoEl.videoWidth || 1280);
      state.height = Math.min(1920, videoEl.videoHeight || 720);
      state.duration = videoEl.duration || 5;
      state.zones = [];
      state.selectedZoneId = null;

      resizeMaskCanvases(state.width, state.height);
      syncCanvasDimensions();

      vwrUploadWorkspace.style.display = 'none';
      vwrWorkspace.style.display = 'block';

      if (initialZones && initialZones.length) {
        initialZones.forEach(z => addZone(z.x, z.y, z.w, z.h, z.start, z.end));
      } else {
        // Default bottom-right sample box ready to adjust
        addZone(0.73, 0.82, 0.24, 0.12, 0, state.duration);
      }

      videoEl.currentTime = Math.min(0.2, state.duration * 0.1);
    };

    videoEl.onseeked = () => {
      updateTransportUi();
      renderGpuFrame();
    };
  }

  async function generateDemoWatermarkVideo() {
    btnTryDemoVideo.disabled = true;
    btnTryDemoVideo.textContent = '⏳ Creating GPU Demo Clip...';
    try {
      const c = document.createElement('canvas');
      c.width = 960;
      c.height = 540;
      const cx = c.getContext('2d');

      const actx = new (window.AudioContext || window.webkitAudioContext)();
      const dest = actx.createMediaStreamDestination();
      const osc = actx.createOscillator();
      const g = actx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, actx.currentTime);
      g.gain.setValueAtTime(0.05, actx.currentTime);
      osc.connect(g);
      g.connect(dest);
      osc.start();

      const stream = new MediaStream([
        c.captureStream(30).getVideoTracks()[0],
        dest.stream.getAudioTracks()[0]
      ]);

      let mime = 'video/webm;codecs=vp8,opus';
      if (!MediaRecorder.isTypeSupported(mime)) mime = 'video/webm';
      const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 5000000 });
      const chunks = [];
      rec.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };

      const start = performance.now();
      const totalMs = 3600;
      rec.start();

      const drawTick = setInterval(() => {
        const elapsed = performance.now() - start;
        const p = Math.min(1, elapsed / totalMs);

        // Clean textured scenic background (sky gradient + horizon + hills + moving sun)
        const sky = cx.createLinearGradient(0, 0, 0, 320);
        sky.addColorStop(0, '#0c4a6e');
        sky.addColorStop(0.55, '#0284c7');
        sky.addColorStop(1, '#38bdf8');
        cx.fillStyle = sky;
        cx.fillRect(0, 0, 960, 540);

        // Moving clouds
        cx.fillStyle = 'rgba(255,255,255,0.22)';
        const cloudX = (p * 420) % 1080 - 120;
        cx.beginPath();
        cx.arc(cloudX, 110, 46, 0, Math.PI * 2);
        cx.arc(cloudX + 44, 102, 54, 0, Math.PI * 2);
        cx.arc(cloudX + 92, 114, 42, 0, Math.PI * 2);
        cx.fill();

        // Ocean horizon band + green hills
        const sea = cx.createLinearGradient(0, 310, 0, 540);
        sea.addColorStop(0, '#0f766e');
        sea.addColorStop(1, '#064e3b');
        cx.fillStyle = sea;
        cx.fillRect(0, 310, 960, 230);

        // Subtle crisp surface lines to test edge-directed GPU reconstruction!
        cx.strokeStyle = 'rgba(255,255,255,0.16)';
        cx.lineWidth = 2;
        for (let y = 335; y < 520; y += 32) {
          cx.beginPath();
          cx.moveTo(0, y + Math.sin(p * 6 + y) * 3);
          cx.lineTo(960, y + Math.sin(p * 6 + y) * 3);
          cx.stroke();
        }

        // Static Bottom-Right Logo Watermark
        cx.fillStyle = 'rgba(255,255,255,0.88)';
        cx.font = 'bold 26px sans-serif';
        cx.fillText('© DEMO HD STUDIO', 670, 490);

        // Jumping TikTok/Reels Style Watermark (Top-Left 0–1.8s -> Bottom-Left 1.8–3.6s)
        cx.fillStyle = 'rgba(255,255,255,0.92)';
        cx.font = 'bold 24px sans-serif';
        if (p < 0.5) {
          cx.fillText('@SampleCreator', 38, 66);
        } else {
          cx.fillText('@SampleCreator', 38, 490);
        }

        if (p >= 1) {
          clearInterval(drawTick);
          rec.stop();
          osc.stop();
          actx.close();
        }
      }, 33);

      rec.onstop = () => {
        btnTryDemoVideo.disabled = false;
        btnTryDemoVideo.textContent = '⚡ Try Sample Video with Moving Watermarks';
        const blob = new Blob(chunks, { type: mime });
        const f = new File([blob], 'demo_watermarked_clip.webm', { type: mime });
        state.splitPct = 0.55;
        vwrSplitSlider.value = 55;
        loadVideoFile(f, [
          { x: 0.67, y: 0.83, w: 0.31, h: 0.12, start: 0, end: 4.5 },
          { x: 0.03, y: 0.06, w: 0.25, h: 0.10, start: 0, end: 1.8 },
          { x: 0.03, y: 0.83, w: 0.25, h: 0.12, start: 1.8, end: 4.5 }
        ]);
      };
    } catch (err) {
      console.error(err);
      btnTryDemoVideo.disabled = false;
      btnTryDemoVideo.textContent = '⚡ Try Sample Video with Moving Watermarks';
      if (window.showToast) window.showToast('Demo creation failed: ' + err.message, 'error');
    }
  }

  async function exportCleanVideo() {
    if (!state.file || state.isExporting) return;
    state.isExporting = true;
    state.cancelRequested = false;

    videoEl.pause();
    state.isPlaying = false;
    btnPlayPause.textContent = '▶ Play';

    btnExportCleanVideo.disabled = true;
    vwrProgressCard.style.display = 'block';
    vwrResultCard.style.display = 'none';
    vwrProgressPct.textContent = '0%';
    vwrProgressFill.style.width = '0%';
    vwrProgressTitle.textContent = '⚡ GPU Rendering Clean Frames...';

    // Setup optional Audio Routing (preserves HTMLMediaElement audio cleanly across multiple exports!)
    let dest = null;
    let exportTracks = [];
    const canvasStream = renderCanvas.captureStream(30);
    exportTracks.push(...canvasStream.getVideoTracks());

    if (vwrKeepAudio.checked) {
      try {
        if (!state.audioCtx) state.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (state.audioCtx.state === 'suspended') await state.audioCtx.resume();
        if (!videoEl._mediaSourceNode) {
          videoEl._mediaSourceNode = state.audioCtx.createMediaElementSource(videoEl);
        } else {
          try { videoEl._mediaSourceNode.disconnect(); } catch (e) {}
        }
        dest = state.audioCtx.createMediaStreamDestination();
        videoEl._mediaSourceNode.connect(dest);
        videoEl._mediaSourceNode.connect(state.audioCtx.destination);
        exportTracks.push(...dest.stream.getAudioTracks());
      } catch (audioErr) {
        console.warn('Audio capture skipped:', audioErr);
      }
    }

    const outStream = new MediaStream(exportTracks);
    let mime = 'video/mp4; codecs="avc1.42E01E, mp4a.40.2"';
    if (!MediaRecorder.isTypeSupported(mime)) {
      mime = 'video/mp4';
      if (!MediaRecorder.isTypeSupported(mime)) {
        mime = 'video/webm; codecs=vp9';
        if (!MediaRecorder.isTypeSupported(mime)) mime = 'video/webm';
      }
    }

    const bitrate = parseInt(vwrQualitySelect.value, 10) || 12000000;
    const recorder = new MediaRecorder(outStream, { mimeType: mime, videoBitsPerSecond: bitrate });
    const chunks = [];
    recorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };

    const prevMuted = videoEl.muted;
    const prevSplit = state.splitPct;
    videoEl.muted = false;
    videoEl.currentTime = 0;

    await new Promise((resolve) => {
      const doneSeek = () => { videoEl.removeEventListener('seeked', doneSeek); resolve(); };
      videoEl.addEventListener('seeked', doneSeek);
      setTimeout(resolve, 400);
    });

    const cleanupExport = (aborted) => {
      state.isExporting = false;
      btnExportCleanVideo.disabled = false;
      videoEl.onended = null;
      videoEl.pause();
      videoEl.muted = prevMuted;
      state.splitPct = prevSplit;
      if (aborted) {
        vwrProgressCard.style.display = 'none';
      }
    };

    recorder.onstop = () => {
      const aborted = state.cancelRequested;
      cleanupExport(aborted);
      if (aborted || chunks.length === 0) return;

      const ext = mime.includes('mp4') ? 'mp4' : 'webm';
      const blob = new Blob(chunks, { type: mime });
      if (state.resultUrl) URL.revokeObjectURL(state.resultUrl);
      state.resultUrl = URL.createObjectURL(blob);

      const base = (state.file.name || 'video').replace(/\.[^/.]+$/, '');
      const rawOut = `${base}_clean.${ext}`;
      const finalName = window.formatDownloadName ? window.formatDownloadName(rawOut) : rawOut;

      vwrProgressCard.style.display = 'none';
      vwrResultPreview.src = state.resultUrl;
      btnDownloadResult.href = state.resultUrl;
      btnDownloadResult.download = finalName;
      vwrResultMeta.textContent = `${renderCanvas.width}×${renderCanvas.height} • ${(blob.size / 1048576).toFixed(2)} MB • ${ext.toUpperCase()} (${state.lastGpuMs.toFixed(1)} ms/frame on GPU)`;
      vwrResultCard.style.display = 'block';
      renderGpuFrame();
      if (window.showToast) window.showToast('Clean watermark-free video ready!', 'success');
    };

    recorder.start(250);
    await videoEl.play().catch(() => {});

    const stepExportFrame = () => {
      if (!state.isExporting || state.cancelRequested) {
        if (recorder.state === 'recording') recorder.stop();
        return;
      }

      // Always render full 100% cleaned output during export (override preview split line)
      renderGpuFrame(1.0);
      updateTransportUi();

      const pct = Math.min(99, Math.round(((videoEl.currentTime || 0) / Math.max(0.1, state.duration)) * 100));
      vwrProgressPct.textContent = pct + '%';
      vwrProgressFill.style.width = pct + '%';
      vwrProgressSub.textContent = `GPU Shader Pass (${state.lastGpuMs.toFixed(1)}ms) • ${formatTime(videoEl.currentTime)} / ${formatTime(state.duration)}`;

      if (videoEl.ended || videoEl.currentTime >= state.duration - 0.04) {
        vwrProgressPct.textContent = '100%';
        vwrProgressFill.style.width = '100%';
        if (recorder.state === 'recording') recorder.stop();
      } else {
        requestAnimationFrame(stepExportFrame);
      }
    };

    requestAnimationFrame(stepExportFrame);
  }

  /* ─────────────────────────────────────────────────────────────
     7. EVENT WIRING
     ───────────────────────────────────────────────────────────── */
  function setPointerTool(tool) {
    state.pointerTool = tool;
    btnToolBox.className = 'btn btn-sm ' + (tool === 'box' ? 'btn-primary' : 'btn-outline');
    btnToolBrush.className = 'btn btn-sm ' + (tool === 'brush' ? 'btn-primary' : 'btn-outline');
    btnToolEraser.className = 'btn btn-sm ' + (tool === 'eraser' ? 'btn-primary' : 'btn-outline');
    vwrBrushBar.style.display = (tool === 'brush' || tool === 'eraser') ? 'flex' : 'none';
  }

  function wireEvents() {
    vwrDropZone.addEventListener('click', (e) => {
      if (!e.target.closest('#btnTryDemoVideo') && !e.target.closest('#btnSelectVideo')) {
        vwrFileInput.click();
      }
    });
    vwrDropZone.addEventListener('dragover', (e) => { e.preventDefault(); vwrDropZone.classList.add('dragover'); });
    vwrDropZone.addEventListener('dragleave', () => vwrDropZone.classList.remove('dragover'));
    vwrDropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      vwrDropZone.classList.remove('dragover');
      if (e.dataTransfer.files && e.dataTransfer.files[0]) loadVideoFile(e.dataTransfer.files[0]);
    });

    btnSelectVideo.addEventListener('click', (e) => { e.stopPropagation(); vwrFileInput.click(); });
    btnChangeVideo.addEventListener('click', () => vwrFileInput.click());
    vwrFileInput.addEventListener('change', () => {
      if (vwrFileInput.files && vwrFileInput.files[0]) loadVideoFile(vwrFileInput.files[0]);
      vwrFileInput.value = '';
    });

    btnTryDemoVideo.addEventListener('click', (e) => {
      e.stopPropagation();
      generateDemoWatermarkVideo();
    });

    btnToolBox.addEventListener('click', () => setPointerTool('box'));
    btnToolBrush.addEventListener('click', () => setPointerTool('brush'));
    btnToolEraser.addEventListener('click', () => setPointerTool('eraser'));

    vwrBrushSize.addEventListener('input', () => {
      state.brushRadiusPx = parseInt(vwrBrushSize.value, 10);
      valBrushSize.textContent = state.brushRadiusPx;
    });

    btnUndoBrush.addEventListener('click', () => {
      if (state.brushHistory.length === 0) return;
      const imgData = state.brushHistory.pop();
      brushMaskCtx.putImageData(imgData, 0, 0);
      state.hasBrushPaint = state.brushHistory.length > 0;
      state.maskDirty = true;
      renderGpuFrame();
    });

    btnClearBrushMask.addEventListener('click', () => {
      brushMaskCtx.clearRect(0, 0, brushMaskCanvas.width, brushMaskCanvas.height);
      state.brushHistory = [];
      state.hasBrushPaint = false;
      state.maskDirty = true;
      renderGpuFrame();
    });

    // Engine selector
    vwrEngineGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.vwr-engine-card');
      if (!card) return;
      document.querySelectorAll('.vwr-engine-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      state.engine = card.dataset.engine;
      const isCrop = state.engine === 'crop';
      vwrCropControls.style.display = isCrop ? 'block' : 'none';
      vwrInpaintTuning.style.display = isCrop ? 'none' : 'block';
      state.maskDirty = true;
      renderGpuFrame();
    });

    // Before/After split bar
    vwrSplitSlider.addEventListener('input', () => {
      state.splitPct = parseInt(vwrSplitSlider.value, 10) / 100;
      renderGpuFrame();
    });
    btnToggleSplit50.addEventListener('click', () => {
      const next = Math.abs(state.splitPct - 0.5) < 0.08 ? 100 : 50;
      vwrSplitSlider.value = next;
      state.splitPct = next / 100;
      renderGpuFrame();
    });

    // Play / Pause & Transport
    btnPlayPause.addEventListener('click', () => {
      if (!state.file) return;
      if (videoEl.paused || videoEl.ended) {
        if (videoEl.ended) videoEl.currentTime = 0;
        videoEl.play();
        state.isPlaying = true;
        btnPlayPause.textContent = '⏸ Pause';
        if (!state.rafId) state.rafId = requestAnimationFrame(renderLoop);
      } else {
        videoEl.pause();
        state.isPlaying = false;
        btnPlayPause.textContent = '▶ Play';
      }
    });

    vwrTimelineSlider.addEventListener('input', () => {
      if (!state.file) return;
      const target = (parseFloat(vwrTimelineSlider.value) / 1000) * (state.duration || 1);
      videoEl.currentTime = target;
    });

    btnMuteToggle.addEventListener('click', () => {
      videoEl.muted = !videoEl.muted;
      btnMuteToggle.textContent = videoEl.muted ? '🔇' : '🔊';
    });

    // Zone Buttons & Corner Presets
    btnAddZone.addEventListener('click', () => addZone(0.35, 0.4, 0.25, 0.14, 0, state.duration || 10));
    btnClearZones.addEventListener('click', () => {
      state.zones = [];
      state.selectedZoneId = null;
      state.maskDirty = true;
      renderZonesUi();
      renderGpuFrame();
    });

    document.querySelectorAll('.vwr-preset-btn').forEach((b) => {
      b.addEventListener('click', () => {
        const dur = state.duration || 10;
        const p = b.dataset.preset;
        if (p === 'br') addZone(0.70, 0.80, 0.26, 0.14, 0, dur);
        else if (p === 'tl') addZone(0.03, 0.04, 0.26, 0.12, 0, dur);
        else if (p === 'tr') addZone(0.70, 0.04, 0.26, 0.12, 0, dur);
        else if (p === 'bl') addZone(0.03, 0.80, 0.26, 0.14, 0, dur);
        else if (p === 'tiktok') {
          const mid = dur * 0.5;
          addZone(0.03, 0.05, 0.24, 0.11, 0, mid);
          addZone(0.70, 0.82, 0.26, 0.12, mid, dur);
        }
      });
    });

    // GPU Tuning Sliders
    vwrPrecision.addEventListener('change', () => {
      state.passes = parseInt(vwrPrecision.value, 10);
      valPrecision.textContent = vwrPrecision.options[vwrPrecision.selectedIndex].text.replace(/.*?\((.+)\)/, '$1');
      renderGpuFrame();
    });
    vwrTextureSlider.addEventListener('input', () => {
      state.textureStrength = parseInt(vwrTextureSlider.value, 10) / 100;
      valTexture.textContent = vwrTextureSlider.value + '%';
      renderGpuFrame();
    });
    vwrFeatherSlider.addEventListener('input', () => {
      state.featherPx = parseInt(vwrFeatherSlider.value, 10);
      valFeather.textContent = vwrFeatherSlider.value + ' px';
      renderGpuFrame();
    });
    vwrStabilizeSlider.addEventListener('input', () => {
      state.stabilize = parseInt(vwrStabilizeSlider.value, 10) / 100;
      valStabilize.textContent = vwrStabilizeSlider.value + '%';
      renderGpuFrame();
    });

    // Crop Sliders
    [
      [cropTop, 'top', 'valCropTop'],
      [cropBottom, 'bottom', 'valCropBottom'],
      [cropLeft, 'left', 'valCropLeft'],
      [cropRight, 'right', 'valCropRight']
    ].forEach(([el, key, lbl]) => {
      el.addEventListener('input', () => {
        state.crop[key] = parseInt(el.value, 10) / 100;
        $(lbl).textContent = el.value;
        renderGpuFrame();
      });
    });

    // Export & Snapshot
    btnExportCleanVideo.addEventListener('click', exportCleanVideo);
    btnCancelExport.addEventListener('click', () => {
      state.cancelRequested = true;
    });
    btnSnapshotPng.addEventListener('click', () => {
      if (!state.file) return;
      renderGpuFrame(1.0);
      renderCanvas.toBlob((blob) => {
        if (!blob) return;
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = window.formatDownloadName ? window.formatDownloadName('clean_frame.png') : 'clean_frame.png';
        a.click();
        URL.revokeObjectURL(a.href);
        renderGpuFrame();
      }, 'image/png');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    detectAndInitGpu();
    wireEvents();
  });
})();
