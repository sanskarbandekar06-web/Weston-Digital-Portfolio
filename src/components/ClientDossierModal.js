/**
 * WESTON DIGITAL — CLIENT DOSSIER MODAL
 * Dedicated modal view for Section 03 Client Partnerships (e.g. Kids World Kalamboli).
 * Features:
 * - Dimmed backdrop with heavy blur
 * - High-resolution photo gallery of all client photographs with auto-slideshow, prev/next, and thumbnails
 * - Official client logo, partnership status, business description, location
 * - Comprehensive overview and bulleted services handled
 * - Direct platform action buttons: Instagram, Facebook, Website
 * - Keyboard (Escape, ArrowLeft, ArrowRight) & click-outside close handlers
 */

import { CLIENTS } from '../data/clients.js';

let currentClient = null;
let currentSlideIndex = 0;
let slideIntervalId = null;

export function renderClientDossierModal() {
  return `
    <div class="modal-overlay client-dossier-overlay" id="client-dossier-overlay" aria-hidden="true" role="dialog" aria-label="Client Details Dossier">
      <div class="client-dossier-sheet" id="client-dossier-sheet">
        <!-- Close Button -->
        <button class="client-dossier-close-btn" id="client-dossier-close" aria-label="Close client dossier" title="Close dossier">
          ✕
        </button>

        <div class="client-dossier-grid">
          <!-- Left Column: Photo Gallery -->
          <div class="client-dossier-gallery-col">
            <div class="client-dossier-gallery-header">
              <span class="label-sm" style="color: #ffffff; font-size: 10px; letter-spacing: 0.08em;" id="client-modal-gallery-label">
                KIDS WORLD KALAMBOLI — PHOTOGRAPH ARCHIVE
              </span>
              <span class="badge-chip badge-chip-dark" style="font-size: 8px; margin-left: auto;">CAMPUS & ACTIVITIES</span>
            </div>

            <!-- Main Slide Container -->
            <div class="client-dossier-screen-frame" id="client-dossier-screen-frame">
              <div class="client-dossier-slides-container" id="client-dossier-slides-container">
                <!-- Slides injected dynamically -->
              </div>

              <!-- Floating Nav Arrows -->
              <button class="dossier-gallery-nav prev" id="client-prev-btn" aria-label="Previous photograph">‹</button>
              <button class="dossier-gallery-nav next" id="client-next-btn" aria-label="Next photograph">›</button>

              <!-- Slide Counter & Badge -->
              <div class="dossier-slide-counter" id="client-slide-counter">01 / 07</div>
            </div>

            <!-- Thumbnail Ribbon -->
            <div class="client-dossier-thumbs-row" id="client-dossier-thumbs-row">
              <!-- Thumbnails injected dynamically -->
            </div>

            <!-- Photograph Caption Notice -->
            <div class="dossier-caption-bar">
              <span class="caption-icon">ℹ</span>
              <span id="client-caption-text">Photographs courtesy of Kids World Kalamboli — Early Learning Centre.</span>
            </div>
          </div>

          <!-- Right Column: Client Dossier Information -->
          <div class="client-dossier-info-col">
            <!-- Header Meta Row -->
            <div class="client-dossier-meta-row">
              <span class="label-sm" style="color: var(--secondary);" id="client-modal-industry">EDUCATION / PRESCHOOL</span>
              <span class="badge-chip badge-chip-accent" id="client-modal-badge" style="font-size: 9px;">DIGITAL PARTNERSHIP</span>
            </div>

            <div class="client-dossier-brand-row">
              <h2 class="client-dossier-title" id="client-modal-name">KIDS WORLD KALAMBOLI</h2>
              <img src="/assets/clients/kids-world-kalamboli/logo.webp" alt="Client Logo" id="client-modal-logo" class="client-dossier-logo" />
            </div>

            <div class="client-dossier-subtitle" id="client-modal-tagline">
              Preschool & Early Learning Centre · Kalamboli, Navi Mumbai
            </div>

            <div class="client-dossier-divider"></div>

            <!-- Partnership Overview -->
            <div class="client-dossier-section">
              <span class="client-dossier-sec-label">PARTNERSHIP OVERVIEW</span>
              <p class="client-dossier-desc" id="client-modal-overview">
                Kids World Kalamboli is an established preschool and early childhood learning centre in Kalamboli. Weston Digital is commissioned for full digital partnership spanning modern web development, comprehensive Instagram and Facebook social media handling, educational reels, and active community growth.
              </p>
            </div>

            <!-- Services Handled -->
            <div class="client-dossier-section">
              <span class="client-dossier-sec-label">SERVICES HANDLED BY WESTON DIGITAL</span>
              <ul class="client-dossier-services-list" id="client-modal-services-list">
                <!-- Injected dynamically -->
              </ul>
            </div>

            <!-- Footer Return & Direct Platform Actions -->
            <div class="client-dossier-footer">
              <button class="btn btn-secondary btn-sm" id="client-dossier-close-footer" style="display: inline-flex; align-items: center; gap: 0.4rem;">
                <span>← RETURN TO CLIENTS</span>
              </button>
              <div class="client-dossier-action-btns" id="client-dossier-action-btns">
                <!-- Platform Buttons Injected dynamically -->
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function openClientModal(clientId) {
  const client = CLIENTS.find(c => c.id === clientId) || CLIENTS[0];
  if (!client) return;

  currentClient = client;
  currentSlideIndex = 0;

  const overlay = document.getElementById('client-dossier-overlay');
  const sheet = document.getElementById('client-dossier-sheet');
  if (!overlay || !sheet) return;

  // Text content
  const nameEl = document.getElementById('client-modal-name');
  const industryEl = document.getElementById('client-modal-industry');
  const badgeEl = document.getElementById('client-modal-badge');
  const logoEl = document.getElementById('client-modal-logo');
  const taglineEl = document.getElementById('client-modal-tagline');
  const overviewEl = document.getElementById('client-modal-overview');
  const galleryLabelEl = document.getElementById('client-modal-gallery-label');
  const servicesListEl = document.getElementById('client-modal-services-list');
  const metricsGridEl = document.getElementById('client-modal-metrics-grid');
  const actionBtnsEl = document.getElementById('client-dossier-action-btns');

  if (nameEl) nameEl.textContent = client.name;
  if (industryEl) industryEl.textContent = client.industry;
  if (badgeEl) badgeEl.textContent = client.relationshipBadge || 'DIGITAL PARTNERSHIP';
  if (taglineEl) taglineEl.textContent = `${client.businessDescription || client.tagline} · ${client.location || 'India'}`;
  if (overviewEl) overviewEl.textContent = client.overview;
  if (galleryLabelEl) galleryLabelEl.textContent = `${client.name} — PHOTOGRAPH ARCHIVE`;

  if (logoEl) {
    if (client.logo) {
      logoEl.src = client.logo;
      logoEl.alt = `${client.name} Logo`;
      logoEl.style.display = 'block';
    } else {
      logoEl.style.display = 'none';
    }
  }

  // Services
  if (servicesListEl) {
    const services = client.services || client.handlingScope || [];
    servicesListEl.innerHTML = services.map(s => `
      <li>
        <span class="service-bullet">▸</span>
        <span class="service-text">${s}</span>
      </li>
    `).join('');
  }

  // Metrics
  if (metricsGridEl) {
    const metrics = client.metrics || [
      { val: '100%', label: 'Digital Transformation' },
      { val: '12K+', label: 'Parent & Community Reach' }
    ];
    metricsGridEl.innerHTML = metrics.map(m => `
      <div class="spec-card">
        <span class="spec-value" style="font-size: 16px; font-family: var(--font-display);">${m.val}</span>
        <span class="spec-label">${m.label}</span>
      </div>
    `).join('');
  }

  // Platform Action Buttons
  if (actionBtnsEl) {
    let btnsHtml = '';

    if (client.instagramUrl || client.instagram?.url) {
      const url = client.instagramUrl || client.instagram.url;
      btnsHtml += `
        <a href="${url}" target="_blank" rel="noopener noreferrer" class="client-platform-btn client-platform-btn-primary" style="text-decoration: none;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          <span>INSTAGRAM ↗</span>
        </a>
      `;
    }

    if (client.facebookUrl || client.facebook?.url) {
      const url = client.facebookUrl || client.facebook.url;
      btnsHtml += `
        <a href="${url}" target="_blank" rel="noopener noreferrer" class="client-platform-btn client-platform-btn-secondary" style="text-decoration: none;">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          <span>FACEBOOK ↗</span>
        </a>
      `;
    }

    if (client.websiteUrl || client.liveWebsite?.url) {
      const url = client.websiteUrl || client.liveWebsite.url;
      btnsHtml += `
        <a href="${url}" target="_blank" rel="noopener noreferrer" class="client-platform-btn client-platform-btn-secondary" style="text-decoration: none;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
          <span>WEBSITE ↗</span>
        </a>
      `;
    }

    actionBtnsEl.innerHTML = btnsHtml;
  }

  // Populate Slides
  const slidesContainer = document.getElementById('client-dossier-slides-container');
  const thumbsRow = document.getElementById('client-dossier-thumbs-row');
  const photos = (client.photos && client.photos.length > 0) ? client.photos : [client.heroImage];

  if (slidesContainer) {
    slidesContainer.innerHTML = photos.map((photo, idx) => `
      <div class="client-modal-slide ${idx === 0 ? 'active' : ''}" data-index="${idx}">
        <img src="${photo}" alt="${client.name} Photograph ${idx + 1}" class="client-modal-slide-img" />
      </div>
    `).join('');
  }

  if (thumbsRow) {
    thumbsRow.innerHTML = photos.map((photo, idx) => `
      <button class="client-modal-thumb-btn ${idx === 0 ? 'active' : ''}" data-index="${idx}" aria-label="View photo ${idx + 1}">
        <img src="${photo}" alt="Thumbnail ${idx + 1}" class="client-modal-thumb-img" />
      </button>
    `).join('');

    thumbsRow.querySelectorAll('.client-modal-thumb-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        goToClientSlide(idx);
      });
    });
  }

  updateClientSlideView();
  startClientAutoSlide();

  // Show Modal
  overlay.classList.add('active');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

export function closeClientModal() {
  const overlay = document.getElementById('client-dossier-overlay');
  if (!overlay) return;

  stopClientAutoSlide();
  overlay.classList.remove('active');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function goToClientSlide(index) {
  if (!currentClient || !currentClient.photos) return;
  const total = currentClient.photos.length;
  currentSlideIndex = (index + total) % total;
  updateClientSlideView();
}

function updateClientSlideView() {
  if (!currentClient || !currentClient.photos) return;
  const photos = currentClient.photos;
  const total = photos.length;

  const slides = document.querySelectorAll('.client-modal-slide');
  const thumbs = document.querySelectorAll('.client-modal-thumb-btn');
  const counterEl = document.getElementById('client-slide-counter');

  slides.forEach((s, idx) => {
    s.classList.toggle('active', idx === currentSlideIndex);
  });

  thumbs.forEach((t, idx) => {
    t.classList.toggle('active', idx === currentSlideIndex);
  });

  if (counterEl) {
    counterEl.textContent = `0${currentSlideIndex + 1} / 0${total}`;
  }
}

function startClientAutoSlide() {
  stopClientAutoSlide();
  slideIntervalId = setInterval(() => {
    if (currentClient && currentClient.photos && currentClient.photos.length > 1) {
      goToClientSlide(currentSlideIndex + 1);
    }
  }, 3000);
}

function stopClientAutoSlide() {
  if (slideIntervalId) {
    clearInterval(slideIntervalId);
    slideIntervalId = null;
  }
}

export function initClientDossierModal() {
  const overlay = document.getElementById('client-dossier-overlay');
  const closeBtn = document.getElementById('client-dossier-close');
  const footerCloseBtn = document.getElementById('client-dossier-close-footer');
  const prevBtn = document.getElementById('client-prev-btn');
  const nextBtn = document.getElementById('client-next-btn');
  const screenFrame = document.getElementById('client-dossier-screen-frame');

  if (closeBtn) closeBtn.addEventListener('click', closeClientModal);
  if (footerCloseBtn) footerCloseBtn.addEventListener('click', closeClientModal);

  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeClientModal();
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      goToClientSlide(currentSlideIndex - 1);
      startClientAutoSlide();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      goToClientSlide(currentSlideIndex + 1);
      startClientAutoSlide();
    });
  }

  if (screenFrame) {
    screenFrame.addEventListener('mouseenter', stopClientAutoSlide);
    screenFrame.addEventListener('mouseleave', startClientAutoSlide);
  }

  // Keyboard accessibility
  document.addEventListener('keydown', (e) => {
    const isModalOpen = overlay && overlay.classList.contains('active');
    if (!isModalOpen) return;

    if (e.key === 'Escape') {
      closeClientModal();
    } else if (e.key === 'ArrowLeft') {
      goToClientSlide(currentSlideIndex - 1);
    } else if (e.key === 'ArrowRight') {
      goToClientSlide(currentSlideIndex + 1);
    }
  });

  // Global helpers
  window.openClientModal = openClientModal;
  window.closeClientModal = closeClientModal;
}

