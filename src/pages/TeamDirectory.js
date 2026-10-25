/**
 * WESTON DIGITAL — TEAM SQUAD DIRECTORY
 * Core squad arranged in requested sequence:
 * 1. Sanskar Bandekar — Web Developer (~1.5 Yrs) & Social Media
 * 2. Durwank Parab — Social Media Handler & Video Editor
 * 3. Amey Dalvi — Marketing Head & Manager
 * 4. Parth Patil — Web Developer (3+ Yrs Experience)
 * 
 * Works are presented collectively in the unified works section.
 */

import { TEAM_MEMBERS, SQUAD_SYNERGY_MATRIX } from '../data/team.js';

export function renderTeamDirectoryPage() {
  return `
    <main class="site-container section-squad-directory">
      <!-- Breadcrumb Meta -->
      <div class="hero-meta-bar" style="margin-bottom: 1.5rem;">
        <div>● ACTIVE STUDIO ROSTER // 2024–2026 / ATELIER COLLECTIVE</div>
        <div>04 CORE CRAFTSMEN</div>
        <div>STATUS: ALLOCATING NEW COMMISSIONS</div>
      </div>

      <!-- Page Header & Metrics Row -->
      <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 2rem; margin-bottom: 2.5rem;">
        <div>
          <h1 class="display-lg" style="margin-bottom: 0.75rem;">
            THE SQUAD ROSTER // CORE COLLECTIVE
          </h1>
          <p class="body-lg" style="max-width: 620px;">
            Four core craftsmen across web engineering, social media handling, video editing, and marketing management. No middle managers. Direct collaboration from kickoff to launch.
          </p>
        </div>

        <!-- Telemetry Capsules -->
        <div style="background: var(--surface-card); border: 1px solid var(--hairline); border-radius: var(--radius-sm); padding: 1.25rem 2rem; display: flex; gap: 2.5rem;">
          <div class="telemetry-item">
            <span class="telemetry-val">04</span>
            <span class="telemetry-label">CRAFTSMEN</span>
          </div>
          <div class="telemetry-item">
            <span class="telemetry-val">100%</span>
            <span class="telemetry-label">DIRECT ACCESS</span>
          </div>
          <div class="telemetry-item">
            <span class="telemetry-val">14+</span>
            <span class="telemetry-label">GLOBAL HONORS</span>
          </div>
        </div>
      </div>

      <!-- Manifesto Note #08 -->
      <div style="background: var(--surface-card); border: 1px solid var(--hairline); border-radius: var(--radius-sm); padding: 2rem; margin-bottom: 3.5rem;">
        <span class="label-sm" style="color: var(--secondary); display: block; margin-bottom: 0.35rem;">MANIFESTO NOTE #08</span>
        <h2 class="headline-md" style="margin-bottom: 1rem;">THE AGILE ATELIER</h2>
        
        <div style="display: grid; grid-template-columns: 1fr; gap: 1.5rem;" class="case-study-content-grid">
          <div>
            <span class="label-sm" style="color: var(--primary); display: block; margin-bottom: 0.25rem;">DIRECT CRAFTSMAN ENGAGEMENT</span>
            <p class="body-sm">
              When clients partner with Weston Digital, they liaise directly with the people who write the code, edit the reels, manage the social channels, and architect the marketing strategies.
            </p>
          </div>
          <div>
            <span class="label-sm" style="color: var(--primary); display: block; margin-bottom: 0.25rem;">UNIFIED COLLECTIVE OUTPUT</span>
            <p class="body-sm">
              Instead of isolated silos, our team operates in shared multi-disciplinary sprints, uniting modern web engineering with high-impact short-form video and strategic distribution.
            </p>
          </div>
        </div>
      </div>

      <!-- Section 01 // Senior Principals Dossier -->
      <section aria-labelledby="heading-dossiers">
        <div style="display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid var(--hairline); padding-bottom: 0.75rem; margin-bottom: 2rem;">
          <h2 class="label-lg" id="heading-dossiers">SECTION 01 // CORE SQUAD DOSSIER</h2>
          <span class="label-sm" style="color: var(--text-muted);">REF: WD-CORE-SQ-4</span>
        </div>

        <div class="principals-dossiers-grid">
          ${TEAM_MEMBERS.map(m => `
            <article class="principal-dossier-card">
              <div class="dossier-img-col">
                <img src="${m.photo}" alt="${m.name} - ${m.role}" class="dossier-img" loading="lazy">
                <span class="badge-chip badge-chip-dark" style="position: absolute; top: 1rem; left: 1rem;">
                  ${m.code}
                </span>
                <span class="badge-chip badge-chip-dark" style="position: absolute; bottom: 1rem; right: 1rem; font-size: 9px;">
                  ${m.tenure}
                </span>
              </div>

              <div class="dossier-info-col">
                <div>
                  <div style="display: flex; justify-content: space-between; align-items: baseline; font-family: var(--font-label); font-size: 10px; color: var(--text-muted); margin-bottom: 0.25rem;">
                    <span>${m.roleTag}</span>
                    <span>${m.experience}</span>
                  </div>
                  <h3 class="display-lg" style="font-size: 30px; line-height: 1.0; margin-bottom: 0.5rem;">
                    ${m.name}
                  </h3>
                  <p class="label-sm" style="color: var(--secondary); margin-bottom: 0.75rem;">
                    ${m.role}
                  </p>
                  <p class="body-sm" style="margin-bottom: 1.25rem;">
                    ${m.shortBio}
                  </p>

                  <div style="margin-bottom: 1.25rem;">
                    <span class="label-sm" style="color: var(--text-muted); display: block; margin-bottom: 0.35rem;">PRIMARY SKILLS & FOCUS</span>
                    <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.35rem; font-size: 12px;">
                      ${m.skills.map(s => `
                        <li style="display: flex; align-items: center; gap: 0.4rem;">
                          <span style="color: var(--secondary);">✓</span>
                          <span>${s}</span>
                        </li>
                      `).join('')}
                    </ul>
                  </div>

                  <div style="margin-bottom: 1.25rem;">
                    <span class="label-sm" style="color: var(--text-muted); display: block; margin-bottom: 0.35rem;">PRIMARY TOOLING</span>
                    <div style="display: flex; flex-wrap: wrap; gap: 0.35rem;">
                      ${m.tooling.map(t => `<span class="badge-chip">${t}</span>`).join('')}
                    </div>
                  </div>
                </div>

                <div style="padding-top: 1rem; border-top: 1px solid var(--hairline-subtle);">
                  <a href="#/works" class="btn btn-secondary btn-sm" style="width: 100%; justify-content: space-between;">
                    <span>VIEW COLLECTIVE WORKS</span>
                    <span>→</span>
                  </a>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      <!-- Section 02 // Collaborative Practice Architecture -->
      <section style="margin: 5rem 0;" aria-labelledby="heading-collaborative">
        <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.5rem;">
          <div>
            <span class="label-md" style="color: var(--secondary);">SQUAD SYNERGY MATRIX</span>
            <h2 class="headline-lg" id="heading-collaborative">COLLABORATIVE PRACTICE ARCHITECTURE</h2>
          </div>
          <p class="body-sm" style="max-width: 480px; color: var(--text-muted);">
            How our four leads synthesize domain expertise across Weston Digital’s unified engagement models.
          </p>
        </div>

        <div class="editorial-table-wrap">
          <table class="editorial-table">
            <thead>
              <tr>
                <th style="min-width: 180px;">ENGAGEMENT MODEL</th>
                <th style="min-width: 220px;">SANSKAR BANDEKAR (WEB & SOCIAL)</th>
                <th style="min-width: 220px;">DURWANK PARAB (SOCIAL & EDITING)</th>
                <th style="min-width: 220px;">AMEY DALVI (MARKETING HEAD)</th>
                <th style="min-width: 220px;">PARTH PATIL (WEB DEVELOPER)</th>
              </tr>
            </thead>
            <tbody>
              ${SQUAD_SYNERGY_MATRIX.map(m => `
                <tr>
                  <td>
                    <strong>${m.model}</strong><br>
                    <span class="label-sm" style="color: var(--secondary);">${m.subtitle}</span>
                  </td>
                  <td>${m.sanskar}</td>
                  <td>${m.durwank}</td>
                  <td>${m.amey}</td>
                  <td>${m.parth}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <!-- 4-Stage Sprint Cadence Bar -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin-top: 2rem;">
          <div class="editorial-card" style="padding: 1.25rem;">
            <span class="badge-chip badge-chip-accent" style="margin-bottom: 0.5rem;">1</span>
            <h4 class="headline-sm" style="font-size: 15px;">BRIEF ALIGNMENT</h4>
            <p class="body-sm" style="font-size: 12px; margin-top: 0.25rem;">Direct kickoff call with our core studio team.</p>
          </div>
          <div class="editorial-card" style="padding: 1.25rem;">
            <span class="badge-chip badge-chip-accent" style="margin-bottom: 0.5rem;">2</span>
            <h4 class="headline-sm" style="font-size: 15px;">PARALLEL FORGE</h4>
            <p class="body-sm" style="font-size: 12px; margin-top: 0.25rem;">Web development, video editing, & marketing sync.</p>
          </div>
          <div class="editorial-card" style="padding: 1.25rem;">
            <span class="badge-chip badge-chip-accent" style="margin-bottom: 0.5rem;">3</span>
            <h4 class="headline-sm" style="font-size: 15px;">CONTENT PUSH</h4>
            <p class="body-sm" style="font-size: 12px; margin-top: 0.25rem;">Social media rollout, video distribution, and hook tuning.</p>
          </div>
          <div class="editorial-card" style="padding: 1.25rem;">
            <span class="badge-chip badge-chip-accent" style="margin-bottom: 0.5rem;">4</span>
            <h4 class="headline-sm" style="font-size: 15px;">HANDOFF & SCALE</h4>
            <p class="body-sm" style="font-size: 12px; margin-top: 0.25rem;">Polished web code release, video delivery, & post-care.</p>
          </div>
        </div>
      </section>

      <!-- Book a Discovery Session Dark Banner -->
      <section style="background-color: var(--surface-dark); color: var(--text-inverse); border-radius: var(--radius-sm); padding: 3.5rem 2.5rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 2rem;">
        <div>
          <span class="label-md" style="color: var(--accent-mauve);">● DIRECT TEAM ACCESS</span>
          <h2 class="display-lg" style="color: #ffffff; margin: 0.5rem 0 1rem; font-size: clamp(28px, 4vw, 48px);">
            BOOK A DISCOVERY SESSION DIRECTLY<br>WITH THE SQUAD LEADS
          </h2>
          <p class="body-md" style="color: #a9a29c; max-width: 580px; margin-bottom: 1.5rem;">
            Skip the middleman. Bring your project brief, website goals, or social media campaign straight to Sanskar, Durwank, Amey, and Parth for a direct technical and creative consultation.
          </p>

          <div style="display: flex; gap: 1.5rem; font-family: var(--font-label); font-size: 11px; color: #a9a29c;">
            <span>✓ DIRECT CONSULTATION</span>
            <span>✓ 24H RESPONSE</span>
            <span>✓ WEB • VIDEO • MARKETING • SOCIAL</span>
          </div>
        </div>

        <div>
          <a href="#/contact" class="btn btn-primary btn-lg" style="background: #ffffff; color: var(--primary);">
            SCHEDULE DISCOVERY ↗
          </a>
        </div>
      </section>
    </main>
  `;
}
