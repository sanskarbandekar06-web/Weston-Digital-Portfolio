/**
 * WESTON DIGITAL — SERVICES & STUDIO DELIVERY WORKFLOW
 * Faithful implementation of services_workflow/screen.png
 */

import { CORE_DISCIPLINES, SPRINT_CADENCE, ENGAGEMENT_TIERS } from '../data/services.js';

export function renderServicesPage() {
  return `
    <main class="site-container" style="padding-top: 2.5rem; padding-bottom: 6rem;">
      <!-- Breadcrumb Bar -->
      <div class="hero-meta-bar" style="margin-bottom: 1.5rem;">
        <div>DISCIPLINE ARCHITECTURE & METHODOLOGY</div>
        <div>EDITION 2026 // SIX CORE DISCIPLINES</div>
        <div>STATUS: ACCEPTING Q3/Q4 COMMISSIONS</div>
      </div>

      <!-- Title & Headline -->
      <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 2rem; margin-bottom: 2.5rem;">
        <div>
          <h1 class="display-lg" style="margin-bottom: 0.75rem;">
            SERVICES & STUDIO DELIVERY WORKFLOW
          </h1>
          <p class="body-lg" style="max-width: 600px;">
            We operate as an integrated production unit. From strategic discovery to high-speed code and algorithmic distribution.
          </p>
        </div>

        <!-- 4 Badges -->
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.75rem;">
          <div class="badge-chip" style="padding: 0.5rem 1rem;">GLOBAL CADENCE: 4-PHASE SPRINTS</div>
          <div class="badge-chip" style="padding: 0.5rem 1rem;">STACK: HEADLESS & WEBGL</div>
          <div class="badge-chip" style="padding: 0.5rem 1rem;">OUTPUT: 4K CINEMA + 9:16</div>
          <div class="badge-chip" style="padding: 0.5rem 1rem;">DELIVERY: SUB-SECOND DEPLOY</div>
        </div>
      </div>

      <!-- Atelier Studio Hero Block -->
      <div class="editorial-card" style="padding: 2rem; margin-bottom: 4rem; display: grid; grid-template-columns: 1fr; gap: 2rem;" class="case-study-content-grid">
        <div>
          <span class="label-sm" style="color: var(--secondary); display: block; margin-bottom: 0.35rem;">BESPOKE PRODUCTION ATELIER</span>
          <h2 class="headline-md" style="font-size: 28px; line-height: 1.15; margin-bottom: 1rem;">
            SCULPTED BRAND ARCHITECTURE MEETS COMPUTATIONAL FLUIDITY
          </h2>
          <p class="body-md" style="margin-bottom: 1.5rem; line-height: 1.6;">
            Every artifact leaving the studio is stress-tested against brutal aesthetic thresholds and algorithmic performance. We bypass traditional agency friction to assemble cross-disciplinary squads that deploy in synchronized multi-week production pulses.
          </p>

          <div style="display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: auto;">
            <span class="badge-chip">NEXT.JS APP ROUTER</span>
            <span class="badge-chip">THREE.JS CUSTOM SHADERS</span>
            <span class="badge-chip">CINEMA 4K / ARRI ALEXA</span>
            <span class="badge-chip">SANITY / STORYBLOK</span>
          </div>
        </div>

        <div class="project-media-wrap" style="aspect-ratio: 16 / 10;">
          <img src="/assets/projects/studio_atelier.jpg" alt="Studio Venice Beach atelier interior" class="project-media-img" loading="lazy">
          <div style="position: absolute; bottom: 0.75rem; right: 0.75rem; background: rgba(0,0,0,0.7); color: #fff; font-family: var(--font-label); font-size: 9px; padding: 0.2rem 0.5rem; border-radius: 2px;">
            STUDIO VENICE BEACH // ARCHIVE UNIT 04
          </div>
        </div>
      </div>

      <!-- Section: CORE DISCIPLINES MATRIX -->
      <section style="margin: 4rem 0;" aria-labelledby="heading-disciplines-matrix">
        <div style="display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid var(--hairline); padding-bottom: 0.75rem; margin-bottom: 2rem;">
          <h2 class="label-lg" id="heading-disciplines-matrix">SCOPE & COMPETENCIES // CORE DISCIPLINES MATRIX</h2>
          <span class="label-sm" style="color: var(--text-muted);">EDITION 2026 / SIX DISCIPLINES</span>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); gap: 1.5rem;">
          ${CORE_DISCIPLINES.map(d => `
            <article class="editorial-card" style="padding: 1.75rem; display: flex; flex-direction: column;">
              <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.75rem;">
                <span class="step-num" style="font-size: 28px;">${d.number}</span>
                <span class="badge-chip">${d.duration}</span>
              </div>

              <h3 class="headline-sm" style="margin-bottom: 0.5rem; font-size: 18px;">
                ${d.title}
              </h3>
              <p class="body-sm" style="margin-bottom: 1.25rem;">
                ${d.description}
              </p>

              <div style="margin-top: auto; padding-top: 1rem; border-top: 1px solid var(--hairline-subtle);">
                <span class="label-sm" style="color: var(--text-muted); display: block; margin-bottom: 0.4rem;">INCLUDED DELIVERABLES:</span>
                <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.35rem; font-size: 12px; margin-bottom: 1rem;">
                  ${d.deliverables.map(item => `
                    <li style="display: flex; align-items: flex-start; gap: 0.4rem;">
                      <span style="color: var(--secondary);">•</span>
                      <span>${item}</span>
                    </li>
                  `).join('')}
                </ul>

                <div style="display: flex; justify-content: space-between; align-items: center; font-family: var(--font-label); font-size: 10px; color: var(--secondary); font-weight: 600;">
                  <span>${d.tech}</span>
                  <a href="#/contact" style="color: var(--primary);">INQUIRE →</a>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      <!-- Section: THE 4-STEP SPRINT CADENCE -->
      <section style="margin: 5rem 0;" aria-labelledby="heading-sprint-cadence">
        <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 1rem; margin-bottom: 2rem;">
          <div>
            <span class="label-md" style="color: var(--secondary);">RIGOROUS EXECUTION</span>
            <h2 class="headline-lg" id="heading-sprint-cadence">THE 4-STEP SPRINT CADENCE</h2>
          </div>
          <p class="body-sm" style="max-width: 480px; color: var(--text-muted);">
            Disciplined milestones eliminate ambiguity. Every production phase delivers tangible code, mastered assets, and operational transparency.
          </p>
        </div>

        <div class="cadence-steps-grid">
          ${SPRINT_CADENCE.map(step => `
            <div class="cadence-step-card">
              <div style="display: flex; justify-content: space-between; align-items: baseline;">
                <span class="step-num">${step.phase.replace('PHASE ', '')}</span>
                <span class="badge-chip">${step.weeks}</span>
              </div>
              <h3 class="headline-sm" style="font-size: 16px;">${step.title}</h3>
              <p class="body-sm" style="font-size: 13px;">${step.description}</p>
              <div style="margin-top: auto; padding-top: 0.75rem; border-top: 1px solid var(--hairline-subtle); font-family: var(--font-label); font-size: 10px; color: var(--secondary); font-weight: 600;">
                ${step.milestone}
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Section: ENGAGEMENT TIERS -->
      <section style="margin: 5rem 0;" aria-labelledby="heading-engagement-tiers">
        <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 1rem; margin-bottom: 2rem;">
          <div>
            <span class="label-md" style="color: var(--secondary);">ENGAGEMENT FRAMEWORKS</span>
            <h2 class="headline-lg" id="heading-engagement-tiers">ENGAGEMENT TIERS</h2>
          </div>
          <p class="body-sm" style="max-width: 460px; color: var(--text-muted);">
            Select the appropriate engagement model suited to your company’s lifecycle and current trajectory.
          </p>
        </div>

        <div class="tiers-grid">
          ${ENGAGEMENT_TIERS.map(t => `
            <div class="tier-card ${t.recommended ? 'recommended' : ''}">
              <div>
                <span class="label-sm" style="color: var(--text-muted);">${t.tier}</span>
                <h3 class="headline-md" style="font-size: 22px; margin: 0.25rem 0 0.5rem;">${t.name}</h3>
                <span class="badge-chip" style="margin-bottom: 1rem;">${t.duration}</span>
                <p class="body-sm" style="margin-bottom: 1.25rem;">${t.tagline}</p>

                <div style="border-top: 1px solid var(--hairline-subtle); padding-top: 1rem;">
                  <span class="label-sm" style="color: var(--text-muted); display: block; margin-bottom: 0.5rem;">ENGAGEMENT SCOPE:</span>
                  <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.4rem; font-size: 12px;">
                    ${t.scope.map(s => `
                      <li style="display: flex; align-items: flex-start; gap: 0.4rem;">
                        <span style="color: var(--primary);">✓</span>
                        <span>${s}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>
              </div>

              <a href="#/contact" class="btn ${t.recommended ? 'btn-primary' : 'btn-secondary'}" style="width: 100%; justify-content: center;">
                ${t.ctaText}
              </a>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Editorial Showcase Photography Trio -->
      <section style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin: 5rem 0;">
        <div class="editorial-card">
          <div class="project-media-wrap" style="aspect-ratio: 4 / 3;">
            <img src="/assets/projects/velo_branding.jpg" alt="Print and identity artifacts" class="project-media-img" loading="lazy">
          </div>
          <div style="padding: 1rem; font-family: var(--font-label); font-size: 11px; font-weight: 600; color: var(--primary);">
            PRINT & IDENTITY ARTIFACTS
          </div>
        </div>

        <div class="editorial-card">
          <div class="project-media-wrap" style="aspect-ratio: 4 / 3;">
            <img src="/assets/reels/chroma_ss25.jpg" alt="9:16 kinetic video direction" class="project-media-img" loading="lazy">
          </div>
          <div style="padding: 1rem; font-family: var(--font-label); font-size: 11px; font-weight: 600; color: var(--primary);">
            9:16 KINETIC VIDEO DIRECTION
          </div>
        </div>

        <div class="editorial-card">
          <div class="project-media-wrap" style="aspect-ratio: 4 / 3;">
            <img src="/assets/projects/nera_urn.jpg" alt="Headless 3D & spatial code" class="project-media-img" loading="lazy">
          </div>
          <div style="padding: 1rem; font-family: var(--font-label); font-size: 11px; font-weight: 600; color: var(--primary);">
            HEADLESS 3D & SPATIAL CODE
          </div>
        </div>
      </section>

      <!-- Bottom Direct Brief Intake Box -->
      <section style="background-color: var(--surface-dark); color: var(--text-inverse); border-radius: var(--radius-sm); padding: 3rem 2.5rem;" class="form-dark">
        <span class="label-md" style="color: var(--accent-mauve);">DIRECT DISPATCH</span>
        <h2 class="headline-lg" style="color: #ffffff; margin: 0.5rem 0 1.25rem;">
          INITIATE A PROJECT BRIEF
        </h2>
        <p class="body-md" style="color: #a9a29c; max-width: 620px; margin-bottom: 2rem;">
          We evaluate commissions on creative fit, technological ambition, and schedule availability. Outline your scope below for an immediate studio response within 24 hours.
        </p>

        <form onsubmit="event.preventDefault(); window.handleBriefSubmit(this);">
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem; margin-bottom: 1rem;">
            <input type="text" class="form-input" placeholder="e.g. Jean Mercier, Atelier V" required aria-label="Name and company">
            <input type="email" class="form-input" placeholder="jmercier@atelierv.com" required aria-label="Email address">
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem; margin-bottom: 1rem;">
            <select class="form-select" aria-label="Select engagement tier">
              <option>Tier B: Full Flagship Launch (8–12 Wks)</option>
              <option>Tier A: Single Discipline Sprint (4–6 Wks)</option>
              <option>Tier C: Strategic Retainer (Monthly)</option>
            </select>
            <select class="form-select" aria-label="Desired start timeline">
              <option>Immediate (Next 30 Days)</option>
              <option>Next Quarter (Q4 2026)</option>
              <option>Planning Horizon (2027)</option>
            </select>
          </div>

          <div style="margin-bottom: 1.5rem;">
            <textarea class="form-textarea" rows="4" placeholder="Describe your objectives, current tech stack, desired deliverables, and creative ambition..." required aria-label="Brief description"></textarea>
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
            <span style="font-family: var(--font-label); font-size: 10px; color: #8e8881;">
              CONFIDENTIAL & DIRECT TO STUDIO PRINCIPALS
            </span>
            <button type="submit" class="btn btn-primary" style="background: #ffffff; color: var(--primary);">
              INITIATE A PROJECT BRIEF ↗
            </button>
          </div>
        </form>
      </section>
    </main>
  `;
}

export function initServicesEvents() {
  window.handleBriefSubmit = (form) => {
    if (window.showToast) {
      window.showToast('Brief successfully transmitted to Weston Digital studio principals.');
    }
    form.reset();
  };
}
