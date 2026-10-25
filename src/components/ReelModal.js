/**
 * WESTON DIGITAL — REEL THEATER MODAL (9:16 VERTICAL CINEMA)
 * Plays the actual MP4 video with full sound in an expanded cinema frame,
 * while the background softly fades out with a dark dimmed veil.
 */

export function renderReelModal() {
  return `
    <div class="modal-overlay" id="reel-modal-overlay" aria-hidden="true" role="dialog" aria-label="Expanded Reel Cinema Player">
      <div class="reel-modal-sheet" id="reel-modal-sheet">
        <!-- Close Button -->
        <button class="modal-close-btn" id="reel-modal-close" aria-label="Close cinema player" title="Close video & return to page">
          ✕
        </button>

        <!-- Video Player Wrapper -->
        <div style="position: relative; width: 100%; height: 100%; background: #000000; overflow: hidden; display: flex; align-items: center; justify-content: center;">
          <!-- Actual HTML5 Video with Audio -->
          <video id="reel-modal-video" playsinline style="width: 100%; height: 100%; object-fit: contain; background: #000000;"></video>

          <!-- Top Gradient Bar -->
          <div style="position: absolute; top: 0; left: 0; right: 0; padding: 1.25rem 1.25rem 2rem; background: linear-gradient(180deg, rgba(0,0,0,0.85) 0%, transparent 100%); display: flex; justify-content: space-between; align-items: center; z-index: 10; pointer-events: none;">
            <div style="display: flex; align-items: center; gap: 0.5rem; pointer-events: auto;">
              <span class="badge-chip badge-chip-dark" id="reel-modal-badge" style="font-size: 10px; border-color: rgba(255,255,255,0.25);">
                ● 4K 9:16 CINEMA
              </span>
              <button class="btn btn-dark btn-sm" id="reel-sound-toggle" aria-label="Toggle sound" style="padding: 0.3rem 0.65rem; font-size: 10px; pointer-events: auto;">
                <span id="sound-icon">🔊</span>
                <span id="sound-label">AUDIO ON</span>
              </button>
            </div>
          </div>

          <!-- Bottom Meta Gradient Bar -->
          <div style="position: absolute; bottom: 0; left: 0; right: 0; padding: 2.5rem 1.25rem 1.25rem; background: linear-gradient(0deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.6) 60%, transparent 100%); z-index: 10;">
            <!-- Progress Track -->
            <div style="width: 100%; height: 4px; background: rgba(255,255,255,0.25); border-radius: 2px; margin-bottom: 0.85rem; overflow: hidden; cursor: pointer;" id="reel-progress-track">
              <div id="reel-progress-bar" style="width: 0%; height: 100%; background: #e8724a; transition: width 0.1s linear;"></div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem;">
              <div>
                <span class="label-sm" id="reel-modal-client" style="color: #e8724a; margin-bottom: 0.2rem; display: block; font-size: 10px;">CLIENT NAME</span>
                <h3 class="headline-md" id="reel-modal-title" style="color: #ffffff; margin-bottom: 0.35rem; font-size: 19px;">REEL TITLE</h3>
                <p class="body-sm" id="reel-modal-desc" style="color: rgba(255,255,255,0.75); font-size: 12px; line-height: 1.4; max-width: 340px; margin-bottom: 0.5rem;">Description</p>
              </div>

              <!-- Play/Pause Button -->
              <button id="reel-play-toggle-btn" class="btn btn-dark btn-sm" style="padding: 0.4rem 0.75rem; border-radius: var(--radius-pill); font-size: 11px; flex-shrink: 0;" aria-label="Pause or play video">
                <span id="play-btn-label">⏸ PAUSE</span>
              </button>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; font-family: var(--font-label); font-size: 9px; color: rgba(255,255,255,0.6); border-top: 1px solid rgba(255,255,255,0.15); padding-top: 0.5rem; margin-top: 0.4rem;">
              <span id="reel-modal-contrib">WESTON DIGITAL SQUAD</span>
              <span id="reel-modal-views">14.2M VIEWS</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initReelModal() {
  const overlay = document.getElementById('reel-modal-overlay');
  const closeBtn = document.getElementById('reel-modal-close');
  const video = document.getElementById('reel-modal-video');
  const badge = document.getElementById('reel-modal-badge');
  const clientEl = document.getElementById('reel-modal-client');
  const titleEl = document.getElementById('reel-modal-title');
  const descEl = document.getElementById('reel-modal-desc');
  const contribEl = document.getElementById('reel-modal-contrib');
  const viewsEl = document.getElementById('reel-modal-views');
  const soundBtn = document.getElementById('reel-sound-toggle');
  const soundIcon = document.getElementById('sound-icon');
  const soundLabel = document.getElementById('sound-label');
  const progressBar = document.getElementById('reel-progress-bar');
  const progressTrack = document.getElementById('reel-progress-track');
  const playToggleBtn = document.getElementById('reel-play-toggle-btn');
  const playBtnLabel = document.getElementById('play-btn-label');

  if (!overlay || !video) return;

  window.openReelModal = (reelData) => {
    if (!reelData || !reelData.videoSrc) return;

    badge.textContent = `${reelData.duration || '0:30'} • 4K 9:16 CINEMA`;
    clientEl.textContent = (reelData.client || 'WESTON DIGITAL').toUpperCase();
    titleEl.textContent = reelData.title || 'CINEMATIC REEL';
    descEl.textContent = reelData.description || 'Continuous dynamic storytelling crafted for retention.';
    contribEl.textContent = reelData.director ? `DIRECTION: ${reelData.director}` : 'WESTON DIGITAL COLLECTIVE';
    viewsEl.textContent = reelData.views || '14.2M VIEWS';

    // Set video source
    video.src = reelData.videoSrc;
    video.currentTime = 0;

    // Turn ON AUDIO
    video.muted = false;
    video.volume = 1.0;
    if (soundIcon) soundIcon.textContent = '🔊';
    if (soundLabel) soundLabel.textContent = 'AUDIO ON';

    // Show overlay
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');

    // Attempt playback with audio
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          if (playBtnLabel) playBtnLabel.textContent = '⏸ PAUSE';
        })
        .catch(() => {
          // Fallback if browser requires user to unmute manually
          video.muted = true;
          video.play();
          if (soundIcon) soundIcon.textContent = '🔇';
          if (soundLabel) soundLabel.textContent = 'CLICK TO UNMUTE';
        });
    }
  };

  // Video time update for progress bar
  video.addEventListener('timeupdate', () => {
    if (video.duration) {
      const pct = (video.currentTime / video.duration) * 100;
      if (progressBar) progressBar.style.width = `${pct}%`;
    }
  });

  // Seek on progress track click
  if (progressTrack) {
    progressTrack.addEventListener('click', (e) => {
      e.stopPropagation();
      const rect = progressTrack.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const pct = Math.max(0, Math.min(1, clickX / rect.width));
      if (video.duration) {
        video.currentTime = pct * video.duration;
      }
    });
  }

  // Play / Pause Toggle
  if (playToggleBtn) {
    playToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (video.paused) {
        video.play();
        if (playBtnLabel) playBtnLabel.textContent = '⏸ PAUSE';
      } else {
        video.pause();
        if (playBtnLabel) playBtnLabel.textContent = '▶ PLAY';
      }
    });
  }

  // Sound Toggle
  if (soundBtn) {
    soundBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      video.muted = !video.muted;
      if (video.muted) {
        if (soundIcon) soundIcon.textContent = '🔇';
        if (soundLabel) soundLabel.textContent = 'SOUND OFF';
      } else {
        video.volume = 1.0;
        if (soundIcon) soundIcon.textContent = '🔊';
        if (soundLabel) soundLabel.textContent = 'AUDIO ON';
      }
    });
  }

  // Close Modal
  function closeReelModal() {
    video.pause();
    video.muted = true;
    video.removeAttribute('src');
    video.load();
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    if (progressBar) progressBar.style.width = '0%';
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeReelModal();
    });
  }

  overlay.addEventListener('click', (e) => {
    // If clicked on the black backdrop outside the video sheet
    if (e.target === overlay) {
      closeReelModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
      closeReelModal();
    }
  });
}
