/**
 * WESTON DIGITAL — PROJECT DOSSIER MODAL
 * Dedicated modal view for all digital projects (Websites & Desktop Software).
 * Features:
 * - Dimmed backdrop with heavy blur
 * - High-resolution screenshot gallery with automatic rotation, manual next/prev, and thumbnails
 * - Dynamic chrome: macOS browser chrome for websites, Windows desktop chrome for software
 * - Comprehensive overview, core capabilities list, verified architecture specs
 * - Action buttons: "VISIT LIVE WEBSITE ↗" for web platforms, "INQUIRE ABOUT CUSTOM SYSTEMS ↗" for software
 * - Keyboard (Escape, ArrowLeft, ArrowRight) & click-outside close handlers
 */

import { DIGITAL_SYSTEMS_PROJECTS } from '../data/projects.js';

let currentProject = null;
let currentSlideIndex = 0;
let slideIntervalId = null;

export function renderProjectDossierModal() {
  return `
    <div class="modal-overlay project-dossier-overlay" id="project-dossier-overlay" aria-hidden="true" role="dialog" aria-label="Project Details Dossier">
      <div class="project-dossier-sheet" id="project-dossier-sheet">
        <!-- Close Button -->
        <button class="project-dossier-close-btn" id="project-dossier-close" aria-label="Close project dossier" title="Close dossier">
          ✕
        </button>

        <div class="project-dossier-grid">
          <!-- Left Column: High-Res Screenshot Viewer & Gallery -->
          <div class="project-dossier-gallery-col">
            <!-- Dynamic Window Header Bar -->
            <div class="project-dossier-window-chrome" id="dossier-window-chrome">
              <!-- Dynamically populated based on website vs software -->
            </div>

            <!-- Main Slide Container -->
            <div class="project-dossier-screen-frame" id="dossier-screen-frame">
              <div class="project-dossier-slides-container" id="dossier-slides-container">
                <!-- Slides injected dynamically -->
              </div>

              <!-- Floating Nav Arrows -->
              <button class="dossier-gallery-nav prev" id="dossier-prev-btn" aria-label="Previous screenshot">‹</button>
              <button class="dossier-gallery-nav next" id="dossier-next-btn" aria-label="Next screenshot">›</button>

              <!-- Slide Counter & Badge -->
              <div class="dossier-slide-counter" id="dossier-slide-counter">01 / 04</div>
            </div>

            <!-- Thumbnail Ribbon -->
            <div class="project-dossier-thumbs-row" id="dossier-thumbs-row">
              <!-- Thumbnails injected dynamically -->
            </div>

            <!-- Screenshot Caption Notice -->
            <div class="dossier-caption-bar">
              <span class="caption-icon">ℹ</span>
              <span id="dossier-caption-text">Interface preview.</span>
            </div>
          </div>

          <!-- Right Column: Project Dossier Information -->
          <div class="project-dossier-info-col">
            <!-- Header Meta Row -->
            <div class="project-dossier-meta-row">
              <span class="label-sm" style="color: var(--secondary);" id="dossier-category-tag">PROJECT CATEGORY</span>
              <span class="badge-chip badge-chip-accent" id="dossier-status-pill" style="font-size: 9px;">STATUS</span>
            </div>

            <h2 class="project-dossier-title" id="dossier-title">PROJECT TITLE</h2>
            <div class="project-dossier-subtitle" id="dossier-subtitle">Project Subtitle</div>

            <div class="project-dossier-divider"></div>

            <!-- Overview -->
            <div class="project-dossier-section">
              <span class="project-dossier-sec-label" id="dossier-overview-label">OVERVIEW</span>
              <p class="project-dossier-desc" id="dossier-overview">
                Project description.
              </p>
            </div>

            <!-- Core Capabilities / Scope -->
            <div class="project-dossier-section">
              <span class="project-dossier-sec-label" id="dossier-features-label">CORE CAPABILITIES & SCOPE</span>
              <ul class="project-dossier-features-list" id="dossier-features-list">
                <!-- Injected dynamically -->
              </ul>
            </div>

            <!-- Architecture & Specs -->
            <div class="project-dossier-section">
              <span class="project-dossier-sec-label" id="dossier-specs-label">VERIFIED ARCHITECTURE & SPECS</span>
              <div class="project-dossier-specs-grid" id="dossier-specs-grid">
                <!-- Injected dynamically -->
              </div>
            </div>

            <!-- Footer Return & Action Buttons -->
            <div class="project-dossier-footer">
              <button class="btn btn-secondary btn-sm" id="dossier-close-footer-btn" style="display: inline-flex; align-items: center; gap: 0.5rem;">
                <span>← RETURN TO PORTFOLIO</span>
              </button>
              <div id="dossier-action-mount">
                <!-- Injected dynamically: VISIT LIVE WEBSITE or INQUIRE ABOUT SYSTEMS -->
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function openProjectDossier(projectId) {
  const project = DIGITAL_SYSTEMS_PROJECTS.find(p => p.id === projectId) || DIGITAL_SYSTEMS_PROJECTS[0];
  if (!project) return;

  currentProject = project;
  currentSlideIndex = 0;

  const overlay = document.getElementById('project-dossier-overlay');
  const sheet = document.getElementById('project-dossier-sheet');
  if (!overlay || !sheet) return;

  const isWebsite = project.type === 'website';

  // 1. Window Chrome Header
  const windowChrome = document.getElementById('dossier-window-chrome');
  if (windowChrome) {
    if (isWebsite) {
      windowChrome.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.35rem;">
          <span style="width: 9px; height: 9px; border-radius: 50%; background: #ff5f56; display: inline-block;"></span>
          <span style="width: 9px; height: 9px; border-radius: 50%; background: #ffbd2e; display: inline-block;"></span>
          <span style="width: 9px; height: 9px; border-radius: 50%; background: #27c93f; display: inline-block;"></span>
        </div>
        <div style="margin-left: 0.6rem; background: rgba(255,255,255,0.15); padding: 0.2rem 0.75rem; border-radius: 4px; font-family: var(--font-label); font-size: 10px; color: #ece8df; letter-spacing: 0.04em; max-width: 280px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
          https://${project.domain || 'platform.live'} ↗
        </div>
        <span class="badge-chip badge-chip-dark" style="font-size: 8px; margin-left: auto;">SECURE SSL · LIVE WEB</span>
      `;
    } else {
      windowChrome.innerHTML = `
        <div class="project-dossier-window-controls">
          <span class="win-btn win-min" title="Minimize">🗕</span>
          <span class="win-btn win-max" title="Maximize">🗖</span>
          <span class="win-btn win-close" title="Close">✕</span>
        </div>
        <div class="project-dossier-window-title" id="dossier-window-title">
          ${project.name} — Desktop Application Preview
        </div>
        <span class="badge-chip badge-chip-dark" style="font-size: 8px; margin-left: auto;">STANDALONE .EXE</span>
      `;
    }
  }

  // 2. Caption Text
  const captionEl = document.getElementById('dossier-caption-text');
  if (captionEl) {
    captionEl.textContent = isWebsite
      ? `Actual live web application screenshots for ${project.name}.`
      : `Actual Windows desktop software interface preview for ${project.name}.`;
  }

  // 3. Information Column
  const titleEl = document.getElementById('dossier-title');
  const subtitleEl = document.getElementById('dossier-subtitle');
  const catEl = document.getElementById('dossier-category-tag');
  const statusEl = document.getElementById('dossier-status-pill');
  const overviewEl = document.getElementById('dossier-overview');
  const featuresLabelEl = document.getElementById('dossier-features-label');
  const featuresListEl = document.getElementById('dossier-features-list');
  const specsGridEl = document.getElementById('dossier-specs-grid');
  const actionMount = document.getElementById('dossier-action-mount');

  if (titleEl) titleEl.textContent = project.name;
  if (subtitleEl) subtitleEl.textContent = project.title || `${project.name} · Digital Experience`;
  if (catEl) catEl.textContent = project.category;
  if (statusEl) statusEl.textContent = project.statusBadge || (isWebsite ? 'LIVE SYSTEM' : 'DESKTOP .EXE');
  if (overviewEl) overviewEl.textContent = project.longDescription || project.description;

  // Capabilities
  if (featuresListEl) {
    if (featuresLabelEl) {
      featuresLabelEl.textContent = isWebsite ? 'KEY FEATURES & PLATFORM SCOPE' : 'CORE CAPABILITIES & FUNCTIONALITY';
    }

    let caps = project.capabilities;
    if (!caps || caps.length === 0) {
      if (project.id === 'medimesh') {
        caps = [
          'Unified Healthcare Digital Infrastructure',
          'Hospital Directory & Medical Specialties Index',
          'Patient Access & Discovery Flow',
          'Responsive Cross-Platform Medical UX',
          'Vercel Edge Global Deployment'
        ];
      } else if (project.id === 'lexcc') {
        caps = [
          'Modern High-Fashion E-Commerce Architecture',
          'Dynamic Product Collections & Visual Lookbooks',
          'Optimized Direct Checkout Funnel',
          'Mobile-First Responsive Shopping Experience',
          'Secure Payment & Order Processing'
        ];
      } else if (project.id === 'coldingrod') {
        caps = [
          'Startup Lead Discovery & Sourcing Engine',
          'High-Efficiency Pipeline CRM Dashboard',
          'Workspace Management & Meeting Loggers',
          'Vercel Edge Real-Time Cloud Infrastructure',
          'Analytics & Conversion Intelligence'
        ];
      } else {
        caps = project.techStack || ['Frontend Web Development', 'Responsive UI', 'Modern Architecture'];
      }
    }

    featuresListEl.innerHTML = caps.map(cap => `
      <li>
        <span class="feature-bullet">▸</span>
        <span class="feature-text">${cap}</span>
      </li>
    `).join('');
  }

  // System Specs
  if (specsGridEl) {
    let specs = project.specs;
    if (!specs || specs.length === 0) {
      if (isWebsite) {
        specs = [
          { label: 'Form Factor', value: 'High-Performance Web Platform' },
          { label: 'Deployment', value: 'Vercel Edge Global Network' },
          { label: 'Architecture', value: 'Modern Component Framework (React / Next.js)' },
          { label: 'Optimization', value: '100% Mobile & Desktop Responsive' }
        ];
      } else {
        specs = [
          { label: 'Form Factor', value: 'Windows Desktop Executable (.exe)' },
          { label: 'Deployment', value: 'Standalone Workstation Installation' },
          { label: 'Database Architecture', value: 'Local Relational Store (Zero Cloud Lag)' },
          { label: 'Financial Computation', value: 'Instantaneous Ledger & Balance Reconciliation' }
        ];
      }
    }

    specsGridEl.innerHTML = specs.map(spec => `
      <div class="spec-card">
        <span class="spec-label">${spec.label}</span>
        <span class="spec-value">${spec.value}</span>
      </div>
    `).join('');
  }

  // 4. Action Button (VISIT LIVE WEBSITE ↗ for websites, INQUIRE for software)
  if (actionMount) {
    if (isWebsite && project.url) {
      actionMount.innerHTML = `
        <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="display: inline-flex; align-items: center; gap: 0.5rem; text-decoration: none;">
          <span>VISIT LIVE WEBSITE</span>
          <span>↗</span>
        </a>
      `;
    } else {
      actionMount.innerHTML = `
        <a href="#contact" onclick="window.closeProjectDossier();" class="btn btn-primary btn-sm" style="display: inline-flex; align-items: center; gap: 0.5rem; text-decoration: none;">
          <span>INQUIRE ABOUT CUSTOM SYSTEMS</span>
          <span>↗</span>
        </a>
      `;
    }
  }

  // 5. Populate Slides
  const slidesContainer = document.getElementById('dossier-slides-container');
  const thumbsRow = document.getElementById('dossier-thumbs-row');
  const photos = project.photos || [];

  if (slidesContainer) {
    slidesContainer.innerHTML = photos.map((photo, idx) => `
      <div class="dossier-slide ${idx === 0 ? 'active' : ''}" data-index="${idx}">
        <img src="${photo}" alt="${project.name} Interface Screenshot ${idx + 1}" class="dossier-slide-img" />
      </div>
    `).join('');
  }

  if (thumbsRow) {
    thumbsRow.innerHTML = photos.map((photo, idx) => `
      <button class="dossier-thumb-btn ${idx === 0 ? 'active' : ''}" data-index="${idx}" aria-label="View screenshot ${idx + 1}">
        <img src="${photo}" alt="Thumbnail ${idx + 1}" class="dossier-thumb-img" />
      </button>
    `).join('');

    thumbsRow.querySelectorAll('.dossier-thumb-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        goToSlide(idx);
      });
    });
  }

  updateSlideView();
  startAutoSlide();

  // Show Modal
  overlay.classList.add('active');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

export function closeProjectDossier() {
  const overlay = document.getElementById('project-dossier-overlay');
  if (!overlay) return;

  stopAutoSlide();
  overlay.classList.remove('active');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function goToSlide(index) {
  if (!currentProject || !currentProject.photos) return;
  const total = currentProject.photos.length;
  currentSlideIndex = (index + total) % total;
  updateSlideView();
}

function updateSlideView() {
  if (!currentProject || !currentProject.photos) return;
  const photos = currentProject.photos;
  const total = photos.length;

  const slides = document.querySelectorAll('.dossier-slide');
  const thumbs = document.querySelectorAll('.dossier-thumb-btn');
  const counterEl = document.getElementById('dossier-slide-counter');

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

function startAutoSlide() {
  stopAutoSlide();
  slideIntervalId = setInterval(() => {
    if (currentProject && currentProject.photos && currentProject.photos.length > 1) {
      goToSlide(currentSlideIndex + 1);
    }
  }, 3200);
}

function stopAutoSlide() {
  if (slideIntervalId) {
    clearInterval(slideIntervalId);
    slideIntervalId = null;
  }
}

export function initProjectDossierModal() {
  const overlay = document.getElementById('project-dossier-overlay');
  const closeBtn = document.getElementById('project-dossier-close');
  const footerCloseBtn = document.getElementById('dossier-close-footer-btn');
  const prevBtn = document.getElementById('dossier-prev-btn');
  const nextBtn = document.getElementById('dossier-next-btn');
  const screenFrame = document.getElementById('dossier-screen-frame');

  if (closeBtn) closeBtn.addEventListener('click', closeProjectDossier);
  if (footerCloseBtn) footerCloseBtn.addEventListener('click', closeProjectDossier);

  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeProjectDossier();
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      goToSlide(currentSlideIndex - 1);
      startAutoSlide();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      goToSlide(currentSlideIndex + 1);
      startAutoSlide();
    });
  }

  if (screenFrame) {
    screenFrame.addEventListener('mouseenter', stopAutoSlide);
    screenFrame.addEventListener('mouseleave', startAutoSlide);
  }

  // Keyboard accessibility
  document.addEventListener('keydown', (e) => {
    const isModalOpen = overlay && overlay.classList.contains('active');
    if (!isModalOpen) return;

    if (e.key === 'Escape') {
      closeProjectDossier();
    } else if (e.key === 'ArrowLeft') {
      goToSlide(currentSlideIndex - 1);
    } else if (e.key === 'ArrowRight') {
      goToSlide(currentSlideIndex + 1);
    }
  });

  // Global helpers
  window.openProjectDossier = openProjectDossier;
  window.closeProjectDossier = closeProjectDossier;
}
