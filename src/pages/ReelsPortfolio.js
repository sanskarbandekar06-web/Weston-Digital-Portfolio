/**
 * WESTON DIGITAL — DEDICATED SOCIAL MEDIA & 9:16 VIDEO PORTFOLIO
 * Features continuous silent video previews from drive-download reels
 * and instant click-to-enlarge playback with full audio in the cinema theater.
 */

import { ALL_REELS } from '../data/reels.js';

export function renderReelsPortfolioPage() {
  const categories = ['all', 'Fashion & Editorial', 'Commercial & Brand', 'Visual Storytelling', 'Product & Luxury', 'Social Growth'];

  return `
    <main class="site-container" style="padding-top: 2rem; padding-bottom: 6rem;">
      <!-- Exit / Return to Main Landing Page Top Bar -->
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem; background: var(--surface-card); border: 1px solid var(--hairline); padding: 0.85rem 1.25rem; border-radius: var(--radius-sm); margin-bottom: 2.5rem;">
        <div style="display: flex; align-items: center; gap: 0.65rem; font-family: var(--font-label); font-size: 11px; color: var(--secondary);">
          <span style="color: #27c93f;">●</span>
          <span>REELS VAULT // EXTENDED ARCHIVE</span>
          <span style="color: var(--hairline-strong);">•</span>
          <span>${ALL_REELS.length} PRODUCTION REELS • 4K 60P CINEMA</span>
        </div>

        <a href="#reels" onclick="window.exitToLandingPage('reels', event)" class="btn btn-secondary btn-sm" style="display: inline-flex; align-items: center; gap: 0.4rem;" title="Exit back to main landing page">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          <span>← EXIT TO MAIN LANDING PAGE</span>
        </a>
      </div>

      <!-- Header & Headline -->
      <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 2rem; margin-bottom: 3rem;">
        <div>
          <span class="label-md" style="color: var(--secondary);">VERTICAL CINEMA & SOCIAL ARCHITECTURE</span>
          <h1 class="display-lg" style="margin-top: 0.35rem; margin-bottom: 0.5rem;">
            9:16 SHORT-FORM REELS & CAMPAIGNS
          </h1>
          <p class="body-lg" style="max-width: 600px;">
            Continuously previewing our studio video reels. Click any reel to enlarge into the cinema theater with full audio, while the background smoothly fades out.
          </p>
        </div>

        <!-- Filter tabs -->
        <div class="filter-bar" id="reels-filter-bar">
          <button class="filter-pill active" data-category="all">All Reels (${ALL_REELS.length})</button>
          <button class="filter-pill" data-category="Fashion & Editorial">Fashion & Editorial</button>
          <button class="filter-pill" data-category="Commercial & Brand">Commercial</button>
          <button class="filter-pill" data-category="Product & Luxury">Product & Luxury</button>
          <button class="filter-pill" data-category="Social Growth">Social Growth</button>
        </div>
      </div>

      <!-- 9:16 Reels Grid (Responsive Phone Mockups with Continuous Silent Video Preview) -->
      <div id="reels-vault-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5rem; margin-bottom: 5rem;">
        ${renderReelsCards(ALL_REELS)}
      </div>

      <!-- Bottom Exit Bar -->
      <footer style="text-align: center; padding-top: 3rem; border-top: 1px solid var(--hairline); margin-top: 4rem;">
        <p class="body-md" style="margin-bottom: 1.5rem; color: var(--text-muted);">
          Ready to return to the landing page?
        </p>
        <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
          <a href="#reels" onclick="window.exitToLandingPage('reels', event)" class="btn btn-primary btn-lg" style="display: inline-flex; align-items: center; gap: 0.5rem;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
            <span>EXIT TO MAIN LANDING PAGE</span>
          </a>
          <a href="#commission-intake" onclick="window.exitToLandingPage('commission-intake', event)" class="btn btn-secondary btn-lg">
            INITIATE A COMMISSION ↗
          </a>
        </div>
      </footer>
    </main>
  `;
}

function renderReelsCards(reels) {
  return reels.map(r => `
    <div class="phone-mockup-frame reel-preview-card" onclick='window.openReelModal(${JSON.stringify(r)})' style="cursor: pointer;" role="button" tabindex="0" aria-label="Play ${r.title} with audio" title="Click to enlarge and play with audio">
      <!-- Continuously looping silent video preview (Without clicking, automatically playing when visible) -->
      <video src="${r.videoSrc}" loop muted playsinline preload="metadata" class="phone-media-video"></video>
      <div class="phone-overlay-gradient"></div>

      <!-- Top sound & duration pill -->
      <div style="position: absolute; top: 1.25rem; left: 0.75rem; right: 0.75rem; display: flex; justify-content: space-between; align-items: center; z-index: 5;">
        <span class="badge-chip badge-chip-dark" style="font-size: 9px; display: inline-flex; align-items: center; gap: 4px;">
          <span style="color: #27c93f;">●</span> PREVIEWING
        </span>
        <span class="badge-chip badge-chip-dark" style="font-size: 9px;">${r.duration}</span>
      </div>

      <!-- Center Play Button with Hover Reveal -->
      <div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; z-index: 5;">
        <div class="play-btn-circle" style="transform: scale(0.9); transition: transform 0.2s ease;">
          ▶
        </div>
      </div>

      <!-- Hover Button -->
      <div class="picture-hover-tag">
        <span class="picture-hover-btn" style="background: rgba(20, 18, 17, 0.94); color: #fff; border: 1px solid rgba(255,255,255,0.25);">
          🔊 PLAY WITH AUDIO ↗
        </span>
      </div>

      <!-- Bottom Reel Information -->
      <div class="phone-content" style="z-index: 6;">
        <span class="label-sm" style="color: var(--accent-mauve);">${r.client}</span>
        <h3 class="headline-sm" style="color: #ffffff; font-size: 16px; margin: 0.2rem 0;">${r.title}</h3>
        <p style="font-size: 11px; color: rgba(255,255,255,0.7); line-height: 1.3; margin-bottom: 0.5rem;">${r.description}</p>
        <div style="display: flex; justify-content: space-between; align-items: center; font-family: var(--font-label); font-size: 9px; color: rgba(255,255,255,0.65); border-top: 1px solid rgba(255,255,255,0.15); padding-top: 0.4rem;">
          <span>DIRECTOR: ${r.director}</span>
          <span>${r.views} ↗</span>
        </div>
      </div>
    </div>
  `).join('');
}

export function initReelsEvents() {
  const filterPills = document.querySelectorAll('#reels-filter-bar .filter-pill');
  const container = document.getElementById('reels-vault-grid');
  if (!container) return;

  let cardObserver = null;

  function bindVideoObservers() {
    if (cardObserver) {
      cardObserver.disconnect();
    }

    const cards = container.querySelectorAll('.reel-preview-card');

    if ('IntersectionObserver' in window) {
      cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          const video = entry.target.querySelector('.phone-media-video');
          if (!video) return;

          if (entry.isIntersecting) {
            // All visible reels continuously preview silently without clicking!
            video.muted = true;
            video.playsInline = true;
            const p = video.play();
            if (p !== undefined) {
              p.catch(() => {
                video.addEventListener('canplay', () => {
                  video.play().catch(() => {});
                }, { once: true });
              });
            }
          } else {
            // Off-screen reels pause to preserve smooth 60 FPS scrolling
            video.pause();
          }
        });
      }, {
        rootMargin: '100px 0px',
        threshold: 0.08
      });

      cards.forEach(card => cardObserver.observe(card));
    } else {
      // Fallback
      cards.forEach(card => {
        const video = card.querySelector('.phone-media-video');
        if (video) {
          video.muted = true;
          const p = video.play();
          if (p !== undefined) p.catch(() => {});
        }
      });
    }
  }

  bindVideoObservers();

  window.cleanupReelsEvents = () => {
    if (cardObserver) {
      cardObserver.disconnect();
      cardObserver = null;
    }
    const allVideos = container.querySelectorAll('.phone-media-video');
    allVideos.forEach(v => {
      try { v.pause(); } catch (_) {}
    });
  };

  // Category filter tabs
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const cat = pill.getAttribute('data-category');

      // Pause existing videos before re-rendering
      const currentVideos = container.querySelectorAll('.phone-media-video');
      currentVideos.forEach(v => {
        try { v.pause(); } catch (_) {}
      });

      if (cat === 'all') {
        container.innerHTML = renderReelsCards(ALL_REELS);
      } else {
        const filtered = ALL_REELS.filter(r => r.category === cat);
        container.innerHTML = renderReelsCards(filtered);
      }

      bindVideoObservers();
    });
  });
}
