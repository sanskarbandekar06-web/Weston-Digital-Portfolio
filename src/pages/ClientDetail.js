/**
 * WESTON DIGITAL — CLIENT DOSSIER & DETAILED WORKS VIEW
 * Opened in a separate tab when clicking any client card.
 * Details what we handle for them, our deliverables, and dedicated picture hyperlinks
 * to live websites, Instagram pages, and campaign reels.
 */

import { CLIENTS } from '../data/clients.js';

export function renderClientDetailPage(slug = 'aura-systems') {
  const client = CLIENTS.find(c => c.slug === slug || c.id === slug) || CLIENTS[0];

  return `
    <main class="site-container" style="padding-top: 2rem; padding-bottom: 6rem;">
      <!-- Exit / Return to Main Landing Page Top Bar -->
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem; background: var(--surface-card); border: 1px solid var(--hairline); padding: 0.85rem 1.25rem; border-radius: var(--radius-sm); margin-bottom: 2.5rem;">
        <div style="display: flex; align-items: center; gap: 0.65rem; font-family: var(--font-label); font-size: 11px; color: var(--secondary);">
          <span style="color: #27c93f;">●</span>
          <span>CLIENT DOSSIER // ${client.name}</span>
          <span style="color: var(--hairline-strong);">•</span>
          <span>${client.location}</span>
        </div>

        <a href="#clients" onclick="window.exitToLandingPage('clients', event)" class="btn btn-secondary btn-sm" style="display: inline-flex; align-items: center; gap: 0.4rem;" title="Exit back to main landing page">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          <span>← EXIT TO MAIN LANDING PAGE</span>
        </a>
      </div>

      <!-- Client Header Banner -->
      <header style="margin-bottom: 3.5rem;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1.5rem; margin-bottom: 1.5rem;">
          <div>
            <span class="label-md" style="color: var(--secondary);">CLIENT ARCHITECTURE & DELIVERABLES</span>
            <h1 class="display-lg" style="margin-top: 0.35rem; margin-bottom: 0.5rem; font-size: clamp(36px, 5.5vw, 68px);">
              ${client.name}
            </h1>
            <p class="body-lg" style="max-width: 680px; color: var(--primary);">
              ${client.tagline}
            </p>
          </div>

          <!-- Quick Action Links -->
          <div style="display: flex; flex-direction: column; gap: 0.65rem; min-width: 240px;">
            <a href="${client.instagram.url}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" style="width: 100%; justify-content: space-between;">
              <span>VISIT INSTAGRAM (${client.instagram.handle})</span>
              <span>↗</span>
            </a>
            <a href="${client.liveWebsite.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="width: 100%; justify-content: space-between;">
              <span>VISIT LIVE PLATFORM</span>
              <span>↗</span>
            </a>
          </div>
        </div>

        <!-- Hero Visual Banner (Dedicated Picture Hyperlink) -->
        <a href="${client.liveWebsite.url}" target="_blank" rel="noopener noreferrer" class="project-media-wrap" style="aspect-ratio: 21 / 9; border-radius: var(--radius-sm); position: relative; display: block; overflow: hidden;" title="Open live project in new tab">
          <img src="${client.heroImage}" alt="${client.name} hero showcase" class="project-media-img" style="filter: brightness(0.92);">
          <div style="position: absolute; bottom: 1.25rem; left: 1.25rem; background: rgba(30, 28, 26, 0.85); backdrop-filter: blur(8px); padding: 0.5rem 1rem; border-radius: var(--radius-xs); border: 1px solid rgba(255,255,255,0.15); display: flex; align-items: center; gap: 0.75rem; color: #ffffff; font-family: var(--font-label); font-size: 11px;">
            <span>● PARTNERSHIP SHOWCASE</span>
            <span>|</span>
            <span>CLICK TO OPEN LIVE EXPERIENCE ↗</span>
          </div>
        </a>
      </header>

      <!-- 2-Column: Overview & What We Handle -->
      <section style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2rem; margin-bottom: 4rem;">
        <!-- Overview & Telemetry -->
        <div style="background-color: var(--surface-card); border: 1px solid var(--hairline); border-radius: var(--radius-sm); padding: 2rem;">
          <span class="label-sm" style="color: var(--secondary); display: block; margin-bottom: 0.5rem;">CLIENT BACKGROUND & COLLABORATION</span>
          <h2 class="headline-md" style="margin-bottom: 1rem;">THE STRATEGIC CONTEXT</h2>
          <p class="body-md" style="line-height: 1.7; margin-bottom: 1.75rem;">
            ${client.overview}
          </p>

          <!-- Metrics Row -->
          <span class="label-sm" style="color: var(--text-muted); display: block; margin-bottom: 0.75rem;">KEY TELEMETRY & PERFORMANCE</span>
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem;">
            ${client.metrics.map(m => `
              <div style="background-color: var(--surface-inset); padding: 1rem; border-radius: var(--radius-xs); border: 1px solid var(--hairline-subtle);">
                <span class="telemetry-val" style="font-size: 26px;">${m.val}</span>
                <span class="telemetry-label" style="display: block; font-size: 10px; margin-top: 0.2rem;">${m.label}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- What We Handle (Scope of Services) -->
        <div style="background-color: var(--surface-card); border: 1px solid var(--hairline); border-radius: var(--radius-sm); padding: 2rem;">
          <span class="label-sm" style="color: var(--secondary); display: block; margin-bottom: 0.5rem;">RESPONSIBILITY ARCHITECTURE</span>
          <h2 class="headline-md" style="margin-bottom: 1rem;">WHAT WE HANDLE FOR ${client.name}</h2>
          <p class="body-sm" style="margin-bottom: 1.5rem;">
            Weston Digital operates as an integrated creative atelier, taking direct end-to-end ownership across these core disciplines:
          </p>

          <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.85rem;">
            ${client.handlingScope.map((scope, idx) => `
              <li style="display: flex; align-items: flex-start; gap: 0.75rem; padding-bottom: 0.85rem; border-bottom: 1px solid var(--hairline-subtle);">
                <span style="font-family: var(--font-label); font-size: 11px; color: var(--secondary); font-weight: 700; padding-top: 2px;">0${idx + 1}.</span>
                <div>
                  <span style="font-size: 14px; font-weight: 600; color: var(--primary); display: block;">${scope.split(' (')[0]}</span>
                  ${scope.includes('(') ? `<span style="font-size: 12px; color: var(--text-muted);">${scope.split(' (')[1].replace(')', '')}</span>` : ''}
                </div>
              </li>
            `).join('')}
          </ul>
        </div>
      </section>

      <!-- WHAT WE DID FOR THEM // WORKS LIST (PICTURE HYPERLINKS) -->
      <section style="margin-bottom: 5rem;">
        <div style="display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid var(--hairline); padding-bottom: 0.75rem; margin-bottom: 2rem;">
          <div>
            <span class="label-sm" style="color: var(--secondary);">PORTFOLIO DELIVERABLES</span>
            <h2 class="headline-lg" style="margin-top: 0.25rem;">WHAT WE DID FOR THEM // DEDICATED WORKS</h2>
          </div>
          <span class="label-sm" style="color: var(--text-muted);">CLICK ANY PICTURE TO OPEN LINK ↗</span>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2rem;">
          ${client.works.map(work => `
            <article class="editorial-card" style="display: flex; flex-direction: column; overflow: hidden;">
              <!-- The Dedicated Picture AS the Clickable Hyperlink -->
              <a href="${work.url}" target="_blank" rel="noopener noreferrer" class="project-media-wrap" style="aspect-ratio: 16 / 10; display: block; position: relative;" title="Open ${work.title} in new tab">
                <img src="${work.image}" alt="${work.title}" class="project-media-img" loading="lazy">
                
                <span class="badge-chip badge-chip-dark" style="position: absolute; top: 1rem; right: 1rem;">
                  ${work.badge}
                </span>

                <div style="position: absolute; inset: 0; background: rgba(30, 28, 26, 0.4); opacity: 0; transition: opacity 0.25s ease; display: flex; align-items: center; justify-content: center;" class="hover-overlay">
                  <span style="background: #ffffff; color: var(--primary); font-family: var(--font-label); font-size: 11px; font-weight: 700; padding: 0.5rem 1rem; border-radius: var(--radius-xs); letter-spacing: 0.05em;">
                    ${work.externalLabel}
                  </span>
                </div>
              </a>

              <!-- Card Content -->
              <div style="padding: 1.5rem; display: flex; flex-direction: column; flex-grow: 1;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                  <span class="label-sm" style="color: var(--secondary);">${work.type}</span>
                  <span class="label-sm" style="color: var(--text-muted);">${work.roleHandled}</span>
                </div>

                <h3 class="headline-sm" style="margin-bottom: 0.5rem;">
                  <a href="${work.url}" target="_blank" rel="noopener noreferrer" style="color: inherit; text-decoration: none;">
                    ${work.title} ↗
                  </a>
                </h3>

                <p class="body-sm" style="line-height: 1.5; margin-bottom: 1.25rem;">
                  ${work.description}
                </p>

                <div style="margin-top: auto; padding-top: 0.75rem; border-top: 1px solid var(--hairline-subtle);">
                  <a href="${work.url}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" style="width: 100%; justify-content: center;">
                    ${work.externalLabel}
                  </a>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      <!-- Bottom Navigation / Exit Dossier -->
      <footer style="text-align: center; padding-top: 3rem; border-top: 1px solid var(--hairline); margin-top: 4rem;">
        <p class="body-md" style="margin-bottom: 1.5rem; color: var(--text-muted);">
          Finished reviewing ${client.name}? Return to the main landing page anytime.
        </p>
        <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
          <a href="#clients" onclick="window.exitToLandingPage('clients', event)" class="btn btn-primary btn-lg" style="display: inline-flex; align-items: center; gap: 0.5rem;">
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
