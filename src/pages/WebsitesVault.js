/**
 * WESTON DIGITAL — WEBSITES & DIGITAL SYSTEMS VAULT (EXTENDED ARCHIVE)
 * Complete archive of digital platforms, e-commerce flagships,
 * and desktop software systems engineered by Weston Digital.
 */

import { DIGITAL_SYSTEMS_PROJECTS } from '../data/projects.js';
import { renderAudioVisualizer, initAudioVisualizer } from '../components/AudioVisualizer.js';
import { initProjectCarousels } from './Home.js';

export function renderWebsitesVaultPage() {
  const projects = DIGITAL_SYSTEMS_PROJECTS;

  return `
    <main class="site-container" style="padding-top: 2rem; padding-bottom: 6rem;">
      <!-- Exit / Return to Main Landing Page Top Bar -->
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem; background: var(--surface-card); border: 1px solid var(--hairline); padding: 0.85rem 1.25rem; border-radius: var(--radius-sm); margin-bottom: 2.5rem;">
        <div style="display: flex; align-items: center; gap: 0.65rem; font-family: var(--font-label); font-size: 11px; color: var(--secondary);">
          <span style="color: #27c93f;">●</span>
          <span>DIGITAL SYSTEMS VAULT // COMPLETE ROSTER</span>
          <span style="color: var(--hairline-strong);">•</span>
          <span>${projects.length} ACTIVE DIGITAL PROJECTS</span>
        </div>

        <a href="#websites" onclick="window.exitToLandingPage('websites', event)" class="btn btn-secondary btn-sm" style="display: inline-flex; align-items: center; gap: 0.4rem;" title="Exit back to main landing page">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          <span>← EXIT TO MAIN LANDING PAGE</span>
        </a>
      </div>

      <!-- Page Header -->
      <div style="margin-bottom: 3rem;">
        <span class="label-md" style="color: var(--secondary);">DIGITAL ARCHITECTURE & SYSTEMS // ARCHIVE</span>
        <h1 class="display-lg" style="margin-top: 0.35rem; margin-bottom: 0.5rem;">
          WEBSITES & DIGITAL SYSTEMS
        </h1>
        <p class="body-lg" style="max-width: 680px; color: var(--on-surface-variant);">
          From high-performance websites to purpose-built business software, we design and develop digital experiences that help businesses operate, connect and grow.
        </p>
      </div>

      <!-- Unified Projects Grid with Sleek Browser / Desktop Window Chrome -->
      <div class="digital-systems-grid">
        ${projects.map(project => {
          const isWebsite = project.type === 'website';
          const photos = project.photos || [];

          if (isWebsite) {
            return `
              <article class="website-browser-frame picture-hyperlink-wrap" data-project-id="${project.id}" role="button" tabindex="0" onclick='if(!event.target.closest(".project-carousel-dot")) window.openProjectDossier("${project.id}")' onkeydown='if(event.key==="Enter"||event.key===" "){event.preventDefault();window.openProjectDossier("${project.id}");}' title="Click to inspect ${project.name} project dossier">
                <!-- Browser Top Header Bar -->
                <div class="browser-header-bar">
                  <div class="browser-dot red"></div>
                  <div class="browser-dot yellow"></div>
                  <div class="browser-dot green"></div>
                  <div class="browser-url-pill">
                    https://${project.domain} ↗
                  </div>
                  <span style="font-family: var(--font-label); font-size: 9px; color: var(--text-muted); margin-left: auto;">
                    SECURE SSL
                  </span>
                </div>

                <!-- Dedicated Picture Hyperlink Slideshow Wrap -->
                <div class="project-carousel-wrap" data-carousel-id="${project.id}">
                  <div class="project-carousel-slides">
                    ${photos.map((photo, idx) => `
                      <img src="${photo}" alt="${project.name} preview screenshot ${idx + 1}" class="project-carousel-slide ${idx === 0 ? 'active' : ''}" loading="eager">
                    `).join('')}
                  </div>

                  <div class="picture-hover-tag">
                    <button type="button" class="picture-hover-btn picture-hover-btn-details" data-open-dossier="${project.id}" onclick="event.stopPropagation(); window.openProjectDossier('${project.id}');" title="Open ${project.name} detailed dossier modal">
                      <span>DETAILS</span>
                      <span>↗</span>
                    </button>
                    <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="picture-hover-btn picture-hover-btn-live" onclick="event.stopPropagation();" title="Visit ${project.name} live website directly">
                      <span>LIVE WEBSITE</span>
                      <span>↗</span>
                    </a>
                  </div>

                  <span class="badge-chip badge-chip-dark" style="position: absolute; top: 0.75rem; right: 0.75rem; z-index: 3;">
                    ${project.category}
                  </span>

                  ${photos.length > 1 ? `
                    <div class="project-carousel-dots" aria-hidden="true">
                      ${photos.map((_, idx) => `
                        <span class="project-carousel-dot ${idx === 0 ? 'active' : ''}" data-index="${idx}"></span>
                      `).join('')}
                    </div>
                  ` : ''}
                </div>

                <!-- Website Details & Scope -->
                <div style="padding: 1.5rem; display: flex; flex-direction: column; flex-grow: 1;">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
                    <span class="label-sm" style="color: var(--secondary); font-size: 10px;">${project.subcategory || 'WEBSITE DEVELOPMENT'}</span>
                    <span class="badge-chip badge-chip-accent" style="font-size: 9px;">${project.statusBadge || 'LIVE SYSTEM'}</span>
                  </div>

                  <h3 class="headline-sm" style="margin-bottom: 0.5rem; font-size: 19px; display: flex; justify-content: space-between; align-items: center;">
                    <span>${project.name}</span>
                    <span style="font-size: 16px; color: var(--secondary);">↗</span>
                  </h3>

                  <p class="body-sm" style="line-height: 1.5; margin-bottom: 1rem; color: var(--on-surface-variant); font-size: 13px;">
                    ${project.description}
                  </p>

                  <div style="display: flex; flex-wrap: wrap; gap: 0.35rem; margin-bottom: 1.25rem;">
                    ${(project.techStack || []).map(t => `<span class="badge-chip">${t}</span>`).join('')}
                  </div>

                  <div style="margin-top: auto; padding-top: 0.75rem; border-top: 1px solid var(--hairline-subtle); display: flex; justify-content: space-between; align-items: center; gap: 0.5rem;">
                    <span style="font-family: var(--font-label); font-size: 10px; color: var(--text-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${project.metrics || 'Live Platform'}</span>
                    <div style="display: flex; align-items: center; gap: 0.4rem; flex-shrink: 0;">
                      <button type="button" class="btn btn-secondary btn-sm" style="padding: 0.35rem 0.65rem; font-size: 10px;" data-open-dossier="${project.id}" onclick="event.stopPropagation(); window.openProjectDossier('${project.id}');" title="Open details modal">
                        DETAILS ↗
                      </button>
                      <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="padding: 0.35rem 0.65rem; font-size: 10px; text-decoration: none;" onclick="event.stopPropagation();" title="Visit live website directly">
                        LIVE ↗
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            `;
          } else {
            return `
              <div class="desktop-app-frame picture-hyperlink-wrap" data-project-id="${project.id}" role="button" tabindex="0" onclick='if(!event.target.closest(".project-carousel-dot")) window.openProjectDossier("${project.id}")' onkeydown='if(event.key==="Enter"||event.key===" "){event.preventDefault();window.openProjectDossier("${project.id}");}' title="Click to inspect ${project.name} project dossier">
                <!-- Desktop Application Title Bar (Windows Style) -->
                <div class="desktop-app-header-bar">
                  <div class="desktop-app-title-group">
                    <span class="desktop-app-icon">❖</span>
                    <span class="desktop-app-title">${project.name}</span>
                  </div>
                  <div class="desktop-window-controls" aria-hidden="true">
                    <span class="desktop-win-ctrl" title="Minimize">🗕</span>
                    <span class="desktop-win-ctrl" title="Maximize">🗖</span>
                    <span class="desktop-win-ctrl close" title="Close">✕</span>
                  </div>
                </div>

                <!-- Dedicated Picture Slideshow Wrap -->
                <div class="project-carousel-wrap" data-carousel-id="${project.id}">
                  <div class="project-carousel-slides">
                    ${photos.map((photo, idx) => `
                      <img src="${photo}" alt="${project.name} interface screenshot ${idx + 1}" class="project-carousel-slide ${idx === 0 ? 'active' : ''}" loading="eager">
                    `).join('')}
                  </div>

                  <div class="picture-hover-tag">
                    <button type="button" class="picture-hover-btn picture-hover-btn-details" data-open-dossier="${project.id}" onclick="event.stopPropagation(); window.openProjectDossier('${project.id}');" title="Open ${project.name} detailed dossier modal">
                      <span>VIEW DETAILS</span>
                      <span>↗</span>
                    </button>
                  </div>

                  <span class="badge-chip badge-chip-dark" style="position: absolute; top: 0.75rem; right: 0.75rem; z-index: 3;">
                    ${project.badge || 'DESKTOP SOFTWARE / BUSINESS AUTOMATION'}
                  </span>

                  ${photos.length > 1 ? `
                    <div class="project-carousel-dots" aria-hidden="true">
                      ${photos.map((_, idx) => `
                        <span class="project-carousel-dot ${idx === 0 ? 'active' : ''}" data-index="${idx}"></span>
                      `).join('')}
                    </div>
                  ` : ''}
                </div>

                <!-- Software Details & Scope -->
                <div style="padding: 1.5rem; display: flex; flex-direction: column; flex-grow: 1;">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
                    <span class="label-sm" style="color: var(--secondary); font-size: 10px;">${project.subcategory || 'BUSINESS AUTOMATION'}</span>
                    <span class="badge-chip badge-chip-accent" style="font-size: 9px;">${project.statusBadge || 'DESKTOP .EXE'}</span>
                  </div>

                  <h3 class="headline-sm" style="margin-bottom: 0.5rem; font-size: 19px; display: flex; justify-content: space-between; align-items: center;">
                    <span>${project.name}</span>
                    <span style="font-size: 16px; color: var(--secondary);">↗</span>
                  </h3>

                  <p class="body-sm" style="line-height: 1.5; margin-bottom: 1rem; color: var(--on-surface-variant); font-size: 13px;">
                    ${project.description}
                  </p>

                  <div style="display: flex; flex-wrap: wrap; gap: 0.35rem; margin-bottom: 1.25rem;">
                    ${(project.capabilities || []).slice(0, 4).map(c => `<span class="badge-chip">${c}</span>`).join('')}
                  </div>

                  <div style="margin-top: auto; padding-top: 0.75rem; border-top: 1px solid var(--hairline-subtle); display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-family: var(--font-label); font-size: 10px; color: var(--text-muted);">${project.metrics || 'Desktop Workstation'}</span>
                    <button type="button" class="btn btn-secondary btn-sm" style="padding: 0.35rem 0.75rem; font-size: 10px;" data-open-dossier="${project.id}">
                      ${project.ctaLabel || 'VIEW PROJECT ↗'}
                    </button>
                  </div>
                </div>
              </div>
            `;
          }
        }).join('')}
      </div>

      <!-- Bottom Exit Bar -->
      <footer style="text-align: center; padding-top: 3rem; border-top: 1px solid var(--hairline); margin-top: 4rem;">
        <p class="body-md" style="margin-bottom: 1.5rem; color: var(--text-muted);">
          Ready to return to the landing page?
        </p>
        <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
          <a href="#websites" onclick="window.exitToLandingPage('websites', event)" class="btn btn-primary btn-lg" style="display: inline-flex; align-items: center; gap: 0.5rem;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
            <span>EXIT TO MAIN LANDING PAGE</span>
          </a>
          <a href="#contact" onclick="window.exitToLandingPage('contact', event)" class="btn btn-secondary btn-lg">
            INITIATE A COMMISSION ↗
          </a>
        </div>
      </footer>
    </main>
  `;
}

export function initWebsitesVaultEvents() {
  initProjectCarousels();
  initAudioVisualizer();
}
