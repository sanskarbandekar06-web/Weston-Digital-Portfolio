/**
 * WESTON DIGITAL — AURA SPATIAL SOUNDWORKS AUDIO VISUALIZER
 * Interactive WebGL / Canvas wave simulation with real-time frequency modulation
 * and optional Web Audio API generative chord synthesis.
 */

export function renderAudioVisualizer() {
  return `
    <div class="browser-window" id="aura-visualizer-container" style="background-color: #0c0b0a; color: #ffffff;">
      <div class="browser-header" style="background-color: #171513; border-color: rgba(255,255,255,0.1);">
        <div class="browser-dot" style="background-color: #ff5f56;"></div>
        <div class="browser-dot" style="background-color: #ffbd2e;"></div>
        <div class="browser-dot" style="background-color: #27c93f;"></div>
        <div class="browser-url-bar" style="background-color: #0c0b0a; color: #8c857e; border-color: rgba(255,255,255,0.08);">
          AURA-SOUNDWORKS.COM/EXPERIENCE-03 • 60 FPS
        </div>
      </div>

      <div style="padding: 1.5rem; position: relative;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.75rem;">
          <div>
            <span class="badge-chip badge-chip-dark" style="margin-bottom: 0.4rem;">INTERACTIVE SYNTHESIZER // V2.8</span>
            <h4 style="font-family: var(--font-display); font-size: 22px; letter-spacing: 0.04em; text-transform: uppercase; color: #ffffff;">
              ATMOSPHERE 04: NORDIC MIST
            </h4>
            <p style="font-size: 11px; color: #8e8881; font-family: var(--font-label); letter-spacing: 0.08em; text-transform: uppercase;">
              Acoustic Waveform & Spatial Audio Optimization
            </p>
          </div>

          <div style="display: flex; gap: 0.5rem; align-items: center;">
            <button class="btn btn-dark btn-sm" id="synth-audio-btn" style="border-color: rgba(255,255,255,0.25);">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
              <span id="synth-btn-text">SYNTHESIZE SOUND</span>
            </button>
            <span class="badge-chip badge-chip-dark" id="fps-badge">60.0 FPS</span>
          </div>
        </div>

        <!-- Waveform Canvas -->
        <div class="waveform-canvas-box" style="height: 180px; border: 1px solid rgba(255,255,255,0.12); border-radius: 4px;">
          <canvas id="waveform-canvas"></canvas>
        </div>

        <!-- Frequency Telemetry Controls -->
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-top: 1.25rem; padding-top: 1rem; border-top: 1px solid rgba(255,255,255,0.08);">
          <div>
            <div style="display: flex; justify-content: space-between; font-family: var(--font-label); font-size: 10px; color: #8e8881; margin-bottom: 0.35rem;">
              <span>SUB-BASS</span>
              <span id="bass-val" style="color: #ffffff;">32 Hz</span>
            </div>
            <input type="range" id="slider-bass" min="20" max="120" value="32" style="width: 100%; accent-color: var(--accent-mauve); cursor: pointer;" aria-label="Sub-bass frequency control">
          </div>

          <div>
            <div style="display: flex; justify-content: space-between; font-family: var(--font-label); font-size: 10px; color: #8e8881; margin-bottom: 0.35rem;">
              <span>MID RESONANCE</span>
              <span id="mid-val" style="color: #ffffff;">1.28 kHz</span>
            </div>
            <input type="range" id="slider-mid" min="200" max="4000" value="1280" style="width: 100%; accent-color: var(--accent-mauve); cursor: pointer;" aria-label="Mid resonance frequency control">
          </div>

          <div>
            <div style="display: flex; justify-content: space-between; font-family: var(--font-label); font-size: 10px; color: #8e8881; margin-bottom: 0.35rem;">
              <span>SPATIAL AIR</span>
              <span id="air-val" style="color: #ffffff;">16.0 kHz</span>
            </div>
            <input type="range" id="slider-air" min="8000" max="22000" value="16000" style="width: 100%; accent-color: var(--accent-mauve); cursor: pointer;" aria-label="Spatial air frequency control">
          </div>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem; font-family: var(--font-label); font-size: 9px; letter-spacing: 0.1em; color: #736d67;">
          <span>FRAMEWORK: NEXT.JS 15 APP ROUTER</span>
          <span>SHADERS: CUSTOM GLSL PERLIN VERTEX</span>
          <span>AUDIO ENGINE: WEB AUDIO API / AMBISONIC</span>
        </div>
      </div>
    </div>
  `;
}

export function initAudioVisualizer() {
  const canvas = document.getElementById('waveform-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationFrameId = null;
  let isAudioPlaying = false;
  let isIntersecting = false;
  let audioCtx = null;
  let oscillators = [];
  let gainNode = null;

  // Cached canvas dimensions to prevent getBoundingClientRect() layout thrashing on every frame
  let canvasWidth = 0;
  let canvasHeight = 0;

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    canvasWidth = rect.width;
    canvasHeight = rect.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(canvasWidth * dpr);
    canvas.height = Math.floor(canvasHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  // Modulation Parameters
  let bassMod = 32;
  let midMod = 1280;
  let airMod = 16000;
  let phase = 0;

  const sliderBass = document.getElementById('slider-bass');
  const sliderMid = document.getElementById('slider-mid');
  const sliderAir = document.getElementById('slider-air');
  const synthBtn = document.getElementById('synth-audio-btn');
  const synthText = document.getElementById('synth-btn-text');

  if (sliderBass) {
    sliderBass.addEventListener('input', (e) => {
      bassMod = parseFloat(e.target.value);
      const valEl = document.getElementById('bass-val');
      if (valEl) valEl.textContent = `${bassMod} Hz`;
    }, { passive: true });
  }
  if (sliderMid) {
    sliderMid.addEventListener('input', (e) => {
      midMod = parseFloat(e.target.value);
      const valEl = document.getElementById('mid-val');
      if (valEl) valEl.textContent = `${(midMod / 1000).toFixed(2)} kHz`;
    }, { passive: true });
  }
  if (sliderAir) {
    sliderAir.addEventListener('input', (e) => {
      airMod = parseFloat(e.target.value);
      const valEl = document.getElementById('air-val');
      if (valEl) valEl.textContent = `${(airMod / 1000).toFixed(1)} kHz`;
    }, { passive: true });
  }

  // Web Audio Synthesizer (Generative Warm Ambient Chord)
  function toggleSynthAudio() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }

    if (isAudioPlaying) {
      // Fade out
      if (gainNode) {
        gainNode.gain.linearRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
        setTimeout(() => {
          oscillators.forEach(osc => osc.stop());
          oscillators = [];
        }, 320);
      }
      isAudioPlaying = false;
      if (synthText) synthText.textContent = 'SYNTHESIZE SOUND';
      if (synthBtn) synthBtn.style.background = '';
    } else {
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      gainNode = audioCtx.createGain();
      gainNode.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 0.8);
      gainNode.connect(audioCtx.destination);

      // Frequencies for a warm Scandinavian open-fifth chord (A2, E3, A3, C#4)
      const freqs = [110, 164.81, 220, 277.18];
      oscillators = freqs.map((f, i) => {
        const osc = audioCtx.createOscillator();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, audioCtx.currentTime);
        osc.connect(gainNode);
        osc.start();
        return osc;
      });

      isAudioPlaying = true;
      if (synthText) synthText.textContent = 'STOP AMBIENT SYNTH';
      if (synthBtn) synthBtn.style.background = '#38332f';
    }
  }

  if (synthBtn) {
    synthBtn.addEventListener('click', toggleSynthAudio);
  }

  // Harmonic Wave Layers (Pre-calculated parameters)
  const layers = [
    { color: 'rgba(194, 155, 136, 0.85)', speed: 0.02, amp: 28, freq: 0.012, width: 2 },
    { color: 'rgba(236, 226, 215, 0.65)', speed: 0.015, amp: 20, freq: 0.018, width: 1.5 },
    { color: 'rgba(122, 115, 110, 0.45)', speed: 0.025, amp: 14, freq: 0.026, width: 1 }
  ];

  // Animation Loop: 3D Wave Mesh Simulation (Zero Layout Recalculations)
  function draw() {
    if (!isIntersecting) {
      animationFrameId = null;
      return;
    }

    const w = canvasWidth;
    const h = canvasHeight;

    if (w <= 0 || h <= 0) {
      animationFrameId = requestAnimationFrame(draw);
      return;
    }

    ctx.clearRect(0, 0, w, h);

    // Dynamic grid background
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    const gridStep = 24;
    for (let x = 0; x < w; x += gridStep) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += gridStep) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    phase += 0.03 + (bassMod / 1000);

    const isPlaying = isAudioPlaying;
    const centerY = h * 0.52;

    for (let i = 0; i < layers.length; i++) {
      const layer = layers[i];
      ctx.beginPath();
      ctx.strokeStyle = layer.color;
      ctx.lineWidth = layer.width;

      const layerSpeedPhase = phase * layer.speed * 10;
      const cosPhase = phase * 0.5;
      const ampMultiplier = (isPlaying ? 1.4 : 1.0) * layer.amp;

      for (let x = 0; x < w; x += 4) {
        const normX = x / w;
        const envelope = Math.sin(normX * Math.PI);
        const wave1 = Math.sin(x * layer.freq + layerSpeedPhase);
        const wave2 = Math.cos(x * 0.005 + cosPhase);
        const y = centerY + (wave1 * ampMultiplier + wave2 * 10) * envelope;

        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    }

    animationFrameId = requestAnimationFrame(draw);
  }

  // IntersectionObserver: ONLY run animation loop when canvas is visible in viewport!
  const container = document.getElementById('aura-visualizer-container') || canvas;
  let observer = null;

  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        isIntersecting = entry.isIntersecting;
        if (isIntersecting) {
          if (!animationFrameId) {
            resizeCanvas();
            animationFrameId = requestAnimationFrame(draw);
          }
        } else {
          if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
          }
        }
      });
    }, { rootMargin: '60px 0px', threshold: 0.05 });

    observer.observe(container);
  } else {
    isIntersecting = true;
    animationFrameId = requestAnimationFrame(draw);
  }

  // Cleanup on route navigation
  window.cleanupAudioVisualizer = () => {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
    window.removeEventListener('resize', resizeCanvas);
    if (audioCtx && audioCtx.state !== 'closed') {
      try { audioCtx.close(); } catch (e) { /* ignore */ }
    }
  };
}
