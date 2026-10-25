/**
 * WESTON DIGITAL — EXTENDED CLIENTS VAULT
 * Displays the complete roster of clients and brand partnerships.
 * Features dedicated picture hyperlinks to full client dossiers and an exit option
 * to return directly to the main landing page.
 */

import { CLIENTS } from '../data/clients.js';

export function renderClientsVaultPage() {
  return `
    <main class="site-container" style="padding-top: 2rem; padding-bottom: 6rem;">
      <!-- Exit / Return to Main Landing Page Top Bar -->
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem; background: var(--surface-card); border: 1px solid var(--hairline); padding: 0.85rem 1.25rem; border-radius: var(--radius-sm); margin-bottom: 2.5rem;">
        <div style="display: flex; align-items: center; gap: 0.65rem; font-family: var(--font-label); font-size: 11px; color: var(--secondary);">
          <span style="color: #27c93f;">●</span>
          <span>CLIENTS VAULT // ALL PARTNERSHIPS</span>
          <span style="color: var(--hairline-strong);">•</span>
          <span>${CLIENTS.length} ACTIVE BRANDS</span>
        </div>

        <a href="#clients" onclick="window.exitToLandingPage('clients', event)" class="btn btn-secondary btn-sm" style="display: inline-flex; align-items: center; gap: 0.4rem;" title="Exit back to main landing page">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          <span>← EXIT TO MAIN LANDING PAGE</span>
        </a>
      </div>

      <!-- Page Header -->
      <div style="margin-bottom: 3rem;">
        <span class="label-md" style="color: var(--secondary);">COMPREHENSIVE ROSTER // EXTENDED SECTION</span>
        <h1 class="display-lg" style="margin-top: 0.35rem; margin-bottom: 0.5rem;">
          CLIENT PARTNERSHIPS & BRANDS WE SERVE
        </h1>
        <p class="body-lg" style="max-width: 680px; color: var(--on-surface-variant);">
          Explore every brand we collaborate with. Click on any client picture to inspect their full dossier, what we handle for them, and our deliverables.
        </p>
      </div>

      <!-- Clients Grid -->
      <div class="client-roster-grid">
        ${CLIENTS.map(client => `
          <a href="#/client/${client.slug}" class="client-card" title="Open ${client.name} dossier">
            <!-- Dedicated Picture Hyperlink Wrap -->
            <div class="picture-hyperlink-wrap" style="aspect-ratio: 16 / 10;">
              <img src="${client.heroImage}" alt="${client.name} visual" class="picture-hyperlink-img" loading="lazy">
              <div class="picture-hover-tag">
                <span class="picture-hover-btn">OPEN DOSSIER ↗</span>
              </div>
              <span class="badge-chip badge-chip-dark" style="position: absolute; top: 0.75rem; right: 0.75rem; z-index: 2;">
                ${client.brandTag}
              </span>
            </div>

            <!-- Client Content Details -->
            <div style="padding: 1.5rem; display: flex; flex-direction: column; flex-grow: 1;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
                <span class="label-sm" style="color: var(--secondary);">${client.location}</span>
                <span class="label-sm" style="color: var(--text-muted);">${client.metrics[0].val} Growth</span>
              </div>

              <h3 class="headline-sm" style="margin-bottom: 0.35rem; font-size: 19px;">
                ${client.name} ↗
              </h3>

              <p class="body-sm" style="color: var(--text-muted); font-size: 12px; line-height: 1.5; margin-bottom: 1rem;">
                ${client.industry}
              </p>

              <div style="margin-top: auto; padding-top: 0.75rem; border-top: 1px solid var(--hairline-subtle);">
                <span class="label-sm" style="color: var(--text-muted); display: block; margin-bottom: 0.35rem; font-size: 10px;">RESPONSIBILITY SCOPE:</span>
                <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.25rem; font-size: 12px; color: var(--primary);">
                  <li style="display: flex; align-items: center; gap: 0.4rem;">
                    <span style="color: var(--secondary); font-size: 10px;">▸</span>
                    <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${client.handlingScope[0].split(' (')[0]}</span>
                  </li>
                  <li style="display: flex; align-items: center; gap: 0.4rem;">
                    <span style="color: var(--secondary); font-size: 10px;">▸</span>
                    <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${client.handlingScope[1].split(' (')[0]}</span>
                  </li>
                </ul>
              </div>

              <div style="margin-top: 1rem; display: flex; justify-content: space-between; align-items: center; font-family: var(--font-label); font-size: 11px; color: var(--primary); font-weight: 700;">
                <span>OPEN DOSSIER & WORKS</span>
                <span>↗</span>
              </div>
            </div>
          </a>
        `).join('')}
      </div>

      <!-- Bottom Exit Bar -->
      <footer style="text-align: center; padding-top: 3rem; border-top: 1px solid var(--hairline); margin-top: 4rem;">
        <p class="body-md" style="margin-bottom: 1.5rem; color: var(--text-muted);">
          Ready to return to the landing page?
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
