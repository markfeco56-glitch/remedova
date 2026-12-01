/**
 * Pure HTML5 Canvas Motion-Graphics Video Player Engine (Zero External Libraries)
 * Renders multi-scene corporate introduction videos with Ken Burns photo motion,
 * ECG telemetry waveform, bilingual typography, and full playback controls.
 */
(function () {
  "use strict";

  const imageCache = new Map();

  function loadImage(src) {
    if (!src) return null;
    if (imageCache.has(src)) return imageCache.get(src);
    const img = new Image();
    img.src = src;
    imageCache.set(src, img);
    return img;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mins = String(Math.floor(s / 60)).padStart(2, "0");
    const secs = String(s % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  }

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function easeInOut(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function wrapLines(ctx, text, maxWidth) {
    if (!text) return [];
    const words = text.split(/\s+/);
    const lines = [];
    let current = "";

    words.forEach((word) => {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    });
    if (current) lines.push(current);
    return lines;
  }

  function drawCoverImage(ctx, img, w, h, progress, panDir) {
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const zoom = 1.02 + 0.08 * easeInOut(progress);
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = w / h;

    let drawW;
    let drawH;
    if (imgRatio > canvasRatio) {
      drawH = h * zoom;
      drawW = drawH * imgRatio;
    } else {
      drawW = w * zoom;
      drawH = drawW / imgRatio;
    }

    const extraX = Math.max(0, drawW - w);
    const offsetX = panDir >= 0 ? -extraX * progress * 0.5 : -extraX * (1 - progress * 0.5);
    const offsetY = -(drawH - h) * 0.45;

    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  }

  function drawEcgWave(ctx, w, yBase, t) {
    ctx.save();
    ctx.beginPath();
    const step = 4;
    const cycle = 160;
    const shift = (t * 95) % cycle;

    for (let x = 0; x <= w; x += step) {
      const phase = ((x + shift) % cycle) / cycle;
      let yOffset = 0;
      if (phase > 0.42 && phase < 0.46) {
        yOffset = -6;
      } else if (phase >= 0.46 && phase < 0.49) {
        yOffset = 10;
      } else if (phase >= 0.49 && phase < 0.53) {
        yOffset = -24;
      } else if (phase >= 0.53 && phase < 0.57) {
        yOffset = 13;
      } else if (phase >= 0.62 && phase < 0.69) {
        yOffset = -5;
      }
      if (x === 0) {
        ctx.moveTo(x, yBase + yOffset);
      } else {
        ctx.lineTo(x, yBase + yOffset);
      }
    }

    ctx.strokeStyle = "rgba(56, 189, 248, 0.72)";
    ctx.lineWidth = 2.2;
    ctx.stroke();
    ctx.restore();
  }

  function drawBrandWatermark(ctx, w, isRtl) {
    ctx.save();
    const badgeX = isRtl ? w - 42 : 42;
    const align = isRtl ? "right" : "left";

    // Shield emblem
    ctx.fillStyle = "rgba(0, 119, 182, 0.9)";
    ctx.beginPath();
    ctx.arc(badgeX, 42, 18, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(badgeX, 34);
    ctx.lineTo(badgeX, 50);
    ctx.moveTo(badgeX - 8, 42);
    ctx.lineTo(badgeX + 8, 42);
    ctx.stroke();

    ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
    ctx.font = '700 18px "Segoe UI", Tahoma, Arial, sans-serif';
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillText(
      isRtl ? "ريميدوفا للخدمات الطبية" : "REMEDOVA Medical Services",
      isRtl ? badgeX - 28 : badgeX + 28,
      42
    );
    ctx.restore();
  }

  function renderFrame(ctx, video, currentTime, lang) {
    const w = ctx.canvas.width;
    const h = ctx.canvas.height;
    const isRtl = lang === "ar";
    const scenes = video.scenes || [];
    const total = video.durationSec || 20;

    // Preload all scene images
    scenes.forEach((sc) => loadImage(sc.image));

    const sceneLen = scenes.length > 0 ? total / scenes.length : total;
    const sceneIndex = scenes.length > 0 ? Math.min(scenes.length - 1, Math.floor(currentTime / sceneLen)) : 0;
    const sceneTime = currentTime - sceneIndex * sceneLen;
    const sceneProgress = clamp(sceneTime / sceneLen, 0, 1);

    // Base deep navy backdrop
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, "#06162B");
    bgGrad.addColorStop(0.55, "#0A2240");
    bgGrad.addColorStop(1, "#004B75");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    const activeScene = scenes[sceneIndex];
    if (activeScene) {
      const img = loadImage(activeScene.image);
      ctx.save();
      ctx.globalAlpha = 0.72;
      drawCoverImage(ctx, img, w, h, sceneProgress, sceneIndex % 2 === 0 ? 1 : -1);
      ctx.restore();
    }

    // Corporate Navy gradient scrim for crystal-clear typography
    const overlay = ctx.createLinearGradient(0, 0, 0, h);
    overlay.addColorStop(0, "rgba(6, 22, 43, 0.72)");
    overlay.addColorStop(0.45, "rgba(10, 34, 64, 0.45)");
    overlay.addColorStop(1, "rgba(6, 22, 43, 0.94)");
    ctx.fillStyle = overlay;
    ctx.fillRect(0, 0, w, h);

    // Subtle animated ECG pulse line
    drawEcgWave(ctx, w, h - 148, currentTime);

    // Top brand watermark & scene indicator pills
    drawBrandWatermark(ctx, w, isRtl);

    if (scenes.length > 1) {
      const pillW = 28;
      const gap = 8;
      const startX = isRtl ? 42 : w - 42 - scenes.length * (pillW + gap) + gap;
      scenes.forEach((_, idx) => {
        ctx.fillStyle = idx === sceneIndex ? "#38BDF8" : "rgba(255, 255, 255, 0.28)";
        ctx.beginPath();
        ctx.roundRect(startX + idx * (pillW + gap), 38, pillW, 6, 3);
        ctx.fill();
      });
    }

    // Scene fade-in / fade-out opacity
    let textAlpha = 1;
    if (sceneTime < 0.45) textAlpha = sceneTime / 0.45;
    else if (sceneLen - sceneTime < 0.35) textAlpha = Math.max(0, (sceneLen - sceneTime) / 0.35);

    if (activeScene) {
      ctx.save();
      ctx.globalAlpha = clamp(textAlpha, 0, 1);
      ctx.direction = isRtl ? "rtl" : "ltr";
      ctx.textAlign = isRtl ? "right" : "left";
      const textX = isRtl ? w - 48 : 48;
      const slideShift = (1 - clamp(sceneTime / 0.5, 0, 1)) * 18;

      // Scene badge pill
      const badgeText = activeScene.kicker[lang] || activeScene.kicker.ar;
      ctx.font = '700 17px "Segoe UI", Tahoma, Arial, sans-serif';
      const badgeWidth = ctx.measureText(badgeText).width + 32;
      const pillX = isRtl ? textX - badgeWidth : textX;
      ctx.fillStyle = "rgba(0, 119, 182, 0.88)";
      ctx.beginPath();
      ctx.roundRect(pillX, h - 224 + slideShift, badgeWidth, 34, 17);
      ctx.fill();

      ctx.fillStyle = "#E0F2FE";
      ctx.textBaseline = "middle";
      ctx.fillText(badgeText, isRtl ? textX - 16 : textX + 16, h - 207 + slideShift);

      // Headline
      ctx.fillStyle = "#FFFFFF";
      ctx.font = '800 32px "Segoe UI", Tahoma, Arial, sans-serif';
      ctx.textBaseline = "alphabetic";
      const heading = activeScene.headline[lang] || activeScene.headline.ar;
      ctx.fillText(heading, textX, h - 142 + slideShift);

      // Supporting caption lines
      ctx.fillStyle = "#CBD5E1";
      ctx.font = '500 20px "Segoe UI", Tahoma, Arial, sans-serif';
      const subText = activeScene.caption[lang] || activeScene.caption.ar;
      const lines = wrapLines(ctx, subText, w - 96);
      lines.slice(0, 2).forEach((line, idx) => {
        ctx.fillText(line, textX, h - 104 + idx * 28 + slideShift);
      });

      ctx.restore();
    }
  }

  /**
   * Creates an interactive corporate motion-graphics video player inside a container.
   */
  window.createCompanyIntroPlayer = function (video, getLang) {
    const stage = document.createElement("div");
    stage.className = "intro-player";

    const canvas = document.createElement("canvas");
    canvas.width = 960;
    canvas.height = 540;
    canvas.className = "intro-player__canvas";
    const ctx = canvas.getContext("2d");

    // Center Play Overlay
    const centerPlayBtn = document.createElement("button");
    centerPlayBtn.type = "button";
    centerPlayBtn.className = "intro-player__center-play";
    centerPlayBtn.setAttribute("aria-label", "Play Company Introduction Video");
    centerPlayBtn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>';

    // Bottom Control Bar
    const controls = document.createElement("div");
    controls.className = "intro-player__controls";

    const playPauseBtn = document.createElement("button");
    playPauseBtn.type = "button";
    playPauseBtn.className = "intro-player__btn";
    playPauseBtn.setAttribute("aria-label", "Play or Pause");

    const restartBtn = document.createElement("button");
    restartBtn.type = "button";
    restartBtn.className = "intro-player__btn";
    restartBtn.setAttribute("aria-label", "Restart");
    restartBtn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>';

    const scrubber = document.createElement("input");
    scrubber.type = "range";
    scrubber.min = "0";
    scrubber.max = String(video.durationSec || 20);
    scrubber.step = "0.05";
    scrubber.value = "0";
    scrubber.className = "intro-player__scrubber";
    scrubber.setAttribute("aria-label", "Video Progress");

    const timeDisplay = document.createElement("span");
    timeDisplay.className = "intro-player__time";

    const fullscreenBtn = document.createElement("button");
    fullscreenBtn.type = "button";
    fullscreenBtn.className = "intro-player__btn";
    fullscreenBtn.setAttribute("aria-label", "Fullscreen");
    fullscreenBtn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>';

    controls.append(playPauseBtn, restartBtn, scrubber, timeDisplay, fullscreenBtn);
    stage.append(canvas, centerPlayBtn, controls);

    let isPlaying = false;
    let currentTime = 0;
    let lastTimestamp = null;
    let rafId = null;
    const totalDuration = video.durationSec || 20;

    function syncControlState() {
      playPauseBtn.innerHTML = isPlaying
        ? '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
      centerPlayBtn.classList.toggle("is-hidden", isPlaying);
      scrubber.value = String(currentTime);
      timeDisplay.textContent = `${formatTime(currentTime)} / ${formatTime(totalDuration)}`;
    }

    function drawCurrent() {
      renderFrame(ctx, video, currentTime, getLang());
      syncControlState();
    }

    function tick(timestamp) {
      if (!isPlaying) return;
      if (lastTimestamp === null) lastTimestamp = timestamp;
      const dt = (timestamp - lastTimestamp) / 1000;
      lastTimestamp = timestamp;

      currentTime += dt;
      if (currentTime >= totalDuration) {
        currentTime = totalDuration;
        isPlaying = false;
        drawCurrent();
        return;
      }

      drawCurrent();
      rafId = requestAnimationFrame(tick);
    }

    function togglePlay() {
      if (!isPlaying) {
        if (currentTime >= totalDuration - 0.1) {
          currentTime = 0;
        }
        isPlaying = true;
        lastTimestamp = null;
        syncControlState();
        rafId = requestAnimationFrame(tick);
      } else {
        isPlaying = false;
        if (rafId) cancelAnimationFrame(rafId);
        drawCurrent();
      }
    }

    centerPlayBtn.addEventListener("click", togglePlay);
    playPauseBtn.addEventListener("click", togglePlay);
    canvas.addEventListener("click", togglePlay);

    restartBtn.addEventListener("click", () => {
      currentTime = 0;
      lastTimestamp = null;
      if (!isPlaying) {
        togglePlay();
      } else {
        drawCurrent();
      }
    });

    scrubber.addEventListener("input", () => {
      currentTime = parseFloat(scrubber.value) || 0;
      drawCurrent();
    });

    fullscreenBtn.addEventListener("click", () => {
      if (document.fullscreenElement === stage) {
        document.exitFullscreen();
      } else if (stage.requestFullscreen) {
        stage.requestFullscreen();
      }
    });

    // Redraw frame once scene images finish loading
    (video.scenes || []).forEach((sc) => {
      const img = loadImage(sc.image);
      if (img && !img.complete) {
        img.addEventListener("load", drawCurrent, { once: true });
      }
    });

    drawCurrent();
    return stage;
  };
})();
