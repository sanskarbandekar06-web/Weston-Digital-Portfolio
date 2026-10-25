/**
 * WESTON DIGITAL — CASE STUDY PAGE (AURA SOUNDWORKS REFERENCE & REUSABLE TEMPLATE)
 * Faithful implementation of case_study_aura_soundworks/screen.png
 */

import { PROJECTS } from '../data/projects.js';
import { renderAudioVisualizer, initAudioVisualizer } from '../components/AudioVisualizer.js';

export function renderCaseStudyPage(slug = 'aura-soundworks') {
  const project = PROJECTS.find(p => p.slug === slug) || PROJECTS[0];
  const nextProject = PROJECTS.find(p => p.id !== project.id && p.hasCaseStudy) || PROJECTS[1];

  const reels = [
    { title: 'THE SOUND OF VOID', duration: '0:15', views: '1.8M VIEWS', client: project.client, image: '/assets/reels/chroma_ss25.jpg', desc: 'Macro close-up capturing aluminum vibration under sub-bass frequencies.' },
    { title: 'FLUID RESONANCE', duration: '0:30', views: '2.4M VIEWS', client: project.client, image: '/assets/reels/solstice_scent.jpg', desc: 'Copenhagen acoustic lab documentary cut highlighting acoustic tuning.' },
    { title: 'SCULPTED SPACE', duration: '0:20', views: '620K VIEWS', client: project.client, image: '/assets/reels/active_peptide.jpg', desc: 'Choreography with Royal Danish Ballet exploring sound in three dimensions.' }
  ];

  return `
    <main class="site-container" style="padding-top: 2rem; padding-bottom: 6rem;">
      <!-- Breadcrumb Bar -->
      <div class="hero-meta-bar" style="margin-bottom: 1.5rem;">
        <div>STUDIO // WORKS // ${project.title}</div>
        <div>CASE STUDY 01 // ${project.scopeDiscipline}</div>
        <div>
          <a href="#/works" style="color: var(--primary); text-decoration: underline;">← BACK TO ARCHIVE</a>
        </div>
      </div>

      <!-- Case Study Hero Title Area -->
      <header class="case-study-hero">
        <span class="script-flourish" style="font-size: clamp(28px, 4vw, 48px); display: block; margin-bottom: 0.25rem;">
          ${project.headline}
        </span>
        <h1 class="display-xl" style="line-height: 0.95; margin-bottom: 1.5rem;">
          ${project.title}
        </h1>

        <!-- Metadata Strip -->
        <div class="case-metadata-grid" style="border-top: 1px solid var(--hairline); border-bottom: 1px solid var(--hairline); padding: 1.25rem 0;">
          <div>
            <span class="label-sm" style="color: var(--text-muted); display: block;">CLIENT ENTITY</span>
            <strong style="font-family: var(--font-label); font-size: 13px;">${project.client}</strong><br>
            <span class="body-sm">${project.clientEntity}</span>
          </div>

          <div>
            <span class="label-sm" style="color: var(--text-muted); display: block;">TIMELINE</span>
            <strong style="font-family: var(--font-label); font-size: 13px;">${project.timeline}</strong><br>
            <span class="body-sm">Concept to Global Launch</span>
          </div>

          <div>
            <span class="label-sm" style="color: var(--text-muted); display: block;">RELEASE CYCLE</span>
            <strong style="font-family: var(--font-label); font-size: 13px;">${project.releaseCycle}</strong><br>
            <span class="body-sm">Global Public Rollout</span>
          </div>

          <div>
            <span class="label-sm" style="color: var(--text-muted); display: block;">SCOPE DISCIPLINE</span>
            <strong style="font-family: var(--font-label); font-size: 13px;">SPATIAL DIRECTION</strong><br>
            <span class="body-sm">${project.category}</span>
          </div>
        </div>

        <!-- Squad Unit Badges -->
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; margin-top: 1rem;">
          <div style="display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap;">
            <span class="label-sm" style="color: var(--text-muted);">SQUAD UNIT // CORE ATELIER DEPLOYMENT:</span>
            ${project.contributors.map(c => `
              <span class="badge-chip">
                <strong>${c.name}</strong> • ${c.role}
              </span>
            `).join('')}
          </div>
          <span class="badge-chip badge-chip-accent">${project.placeholderNotice || 'APPROVED REFERENCE SPECIFICATION'}</span>
        </div>
      </header>

      <!-- Inverted Telemetry Strip -->
      <section class="case-telemetry-banner" style="border-radius: var(--radius-sm); padding: 2rem 2.5rem; margin: 3rem 0;">
        <div class="telemetry-4-bar">
          <div class="telemetry-item">
            <span class="telemetry-val" style="color: #ffffff;">${project.telemetry.stat1.val}</span>
            <span class="telemetry-label" style="color: #a8a19b;">${project.telemetry.stat1.label}</span>
          </div>
          <div class="telemetry-item">
            <span class="telemetry-val" style="color: #ffffff;">${project.telemetry.stat2.val}</span>
            <span class="telemetry-label" style="color: #a8a19b;">${project.telemetry.stat2.label}</span>
          </div>
          <div class="telemetry-item">
            <span class="telemetry-val" style="color: #ffffff;">${project.telemetry.stat3.val}</span>
            <span class="telemetry-label" style="color: #a8a19b;">${project.telemetry.stat3.label}</span>
          </div>
          <div class="telemetry-item">
            <span class="telemetry-val" style="color: #ffffff;">${project.telemetry.stat4.val}</span>
            <span class="telemetry-label" style="color: #a8a19b;">${project.telemetry.stat4.label}</span>
          </div>
        </div>
      </section>

      <!-- 01 // CONTEXT & MANDATE -->
      <section style="margin: 4rem 0;" aria-labelledby="heading-mandate">
        <span class="label-md" style="color: var(--secondary);">01 // CONTEXT & MANDATE</span>
        <div style="display: grid; grid-template-columns: 1fr; gap: 2.5rem; margin-top: 1rem;" class="case-study-content-grid">
          <div>
            <h2 class="headline-lg" id="heading-mandate" style="margin-bottom: 1.5rem;">
              TRANSMUTING SOUNDWAVES INTO ARCHITECTURAL SCULPTURE
            </h2>

            <blockquote style="background-color: var(--surface-card); border-left: 3px solid var(--secondary); padding: 1.5rem; border-radius: 0 var(--radius-sm) var(--radius-sm) 0; margin-bottom: 1.5rem;">
              <p class="script-callout" style="font-size: 20px; line-height: 1.4; color: var(--primary);">
                “A strong brand doesn’t just look good. It speaks clearly — vibrating at the exact frequency of its purest acoustical output.”
              </p>
              <footer style="margin-top: 0.75rem; font-family: var(--font-label); font-size: 10px; color: var(--text-muted); text-transform: uppercase;">
                — Parth Patil • Principal Web Developer & Creative Lead
              </footer>
            </blockquote>
          </div>

          <div style="display: grid; grid-template-columns: 1fr; gap: 1.5rem;">
            <div style="background-color: var(--surface-card); border: 1px solid var(--hairline); border-radius: var(--radius-sm); padding: 1.5rem;">
              <span class="label-sm" style="color: var(--secondary); display: block; margin-bottom: 0.5rem;">THE PROBLEM SPACE</span>
              <p class="body-md">
                ${project.longDescription.split('. ')[0]}. Their digital presence was anchored in cumbersome technical PDFs and sterile hardware spec sheets that failed to communicate the emotional resonance of spatial audio.
              </p>
            </div>

            <div style="background-color: var(--surface-card); border: 1px solid var(--hairline); border-radius: var(--radius-sm); padding: 1.5rem;">
              <span class="label-sm" style="color: var(--secondary); display: block; margin-bottom: 0.5rem;">THE WESTON INTERVENTION</span>
              <p class="body-md">
                We orchestrated a complete brand inversion: from fragmented hardware vendor to high-fidelity cultural atelier. By building a custom real-time WebGL waveform renderer paired with headless Shopify checkout, the online platform functions as both an audiophile gallery and a frictionless e-commerce environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- 02 // SPATIAL ENGINE & CHECKOUT FLOW -->
      <section style="margin: 4rem 0;" aria-labelledby="heading-spatial-engine">
        <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.5rem;">
          <div>
            <span class="label-md" style="color: var(--secondary);">02 // DIGITAL SURFACE INTERFACES</span>
            <h2 class="headline-lg" id="heading-spatial-engine">SPATIAL ENGINE & CHECKOUT FLOW</h2>
          </div>
          <p class="body-md" style="max-width: 500px; color: var(--text-muted);">
            A bespoke 3D WebGL sound visualizer that translates live frequency bands into fluid mathematical sculptures, directly coupled to instantaneous headless cart initialization.
          </p>
        </div>

        <div style="display: grid; grid-template-columns: 1fr; gap: 2rem;" class="case-study-content-grid">
          <!-- Interactive Desktop Simulation -->
          <div>
            ${renderAudioVisualizer()}
          </div>

          <!-- Mobile Phone Simulation Mockup -->
          <div style="display: flex; justify-content: center; align-items: center; background: var(--surface-card); border: 1px solid var(--hairline); border-radius: var(--radius-sm); padding: 2rem;">
            <div style="max-width: 280px; width: 100%;" class="phone-mockup-frame">
              <img src="${project.image}" alt="Aura mobile experience" class="phone-media-img" loading="lazy">
              <div class="phone-overlay-gradient"></div>
              <div class="phone-content" style="padding-bottom: 1.5rem;">
                <span class="label-sm" style="color: var(--accent-mauve);">AURA 01 // FLAGSHIP</span>
                <h4 class="headline-sm" style="color: #fff; margin: 0.25rem 0;">AURA PRECISION DRIVER 01</h4>
                <p style="font-size: 11px; color: rgba(255,255,255,0.7); margin-bottom: 0.75rem;">Spatial room calibration sensor included.</p>
                <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(255,255,255,0.2); padding-top: 0.5rem;">
                  <span style="font-weight: 700; font-family: var(--font-label); font-size: 12px; color: #fff;">€1,450 EUR</span>
                  <span class="badge-chip badge-chip-dark" style="font-size: 9px;">EXPRESS CART</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 03 // VERTICAL CINEMATICS & PACKAGING -->
      <section style="margin: 4rem 0;" aria-labelledby="heading-vertical-cinematics">
        <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.5rem;">
          <div>
            <span class="label-md" style="color: var(--secondary);">03 // VIRAL CAMPAIGN & OOH MEDIA</span>
            <h2 class="headline-lg" id="heading-vertical-cinematics">VERTICAL CINEMATICS & PACKAGING</h2>
          </div>
          <p class="body-md" style="max-width: 480px; color: var(--text-muted);">
            A multi-tiered social motion blitz generating 4.8 million views across fashion and industrial design spaces within 72 hours of drop.
          </p>
        </div>

        <!-- 3 Vertical 9:16 Reels Grid -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.25rem; margin-bottom: 2rem;">
          ${reels.map(r => `
            <div class="phone-mockup-frame" onclick='window.openReelModal(${JSON.stringify(r)})' style="cursor: pointer;" role="button" aria-label="Play ${r.title}">
              <img src="${r.image}" alt="${r.title}" class="phone-media-img" loading="lazy">
              <div class="phone-overlay-gradient"></div>
              <div style="position: absolute; top: 1rem; left: 0.75rem; right: 0.75rem; display: flex; justify-content: space-between; align-items: center; z-index: 5;">
                <span class="badge-chip badge-chip-dark">${r.duration}</span>
                <span class="badge-chip badge-chip-dark">${r.views}</span>
              </div>
              <div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; z-index: 5;">
                <div class="play-btn-circle">▶</div>
              </div>
              <div class="phone-content">
                <h4 class="headline-sm" style="color: #fff; font-size: 15px;">${r.title}</h4>
                <p style="font-size: 11px; color: rgba(255,255,255,0.7); line-height: 1.3; margin-top: 0.25rem;">${r.desc}</p>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Campaign OOH Billboards & Sustainable Packaging -->
        <div style="display: grid; grid-template-columns: 1fr; gap: 1.5rem;" class="case-study-content-grid">
          <div class="editorial-card">
            <div class="project-media-wrap" style="aspect-ratio: 16 / 9;">
              <img src="${project.billboardImage || '/assets/projects/shibuya_billboard.jpg'}" alt="Global Metropole Billboards" class="project-media-img" loading="lazy">
            </div>
            <div style="padding: 1rem 1.25rem;">
              <h3 class="headline-sm">GLOBAL METROPOLE BILLBOARDS</h3>
              <p class="body-sm" style="margin-top: 0.25rem;">Synchronized 3D billboard takeovers executed simultaneously in Shibuya, Piccadilly Circus, and SoHo NYC over opening weekend.</p>
            </div>
          </div>

          <div class="editorial-card">
            <div class="project-media-wrap" style="aspect-ratio: 16 / 9;">
              <img src="${project.image}" alt="Sustainable tactile packaging unboxing" class="project-media-img" loading="lazy">
            </div>
            <div style="padding: 1rem 1.25rem;">
              <h3 class="headline-sm">SUSTAINABLE TACTILE PACKAGING</h3>
              <p class="body-sm" style="margin-top: 0.25rem;">100% biodegradable custom molded cellulose pulp shells encased in raw debossed linen sleeves with NFC pairing tokens.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 04 // SYSTEM ARCHITECTURE & DATA ORCHESTRATION -->
      <section style="margin: 4rem 0;" aria-labelledby="heading-headless-specs">
        <span class="label-md" style="color: var(--secondary);">04 // SYSTEM ARCHITECTURE & DATA ORCHESTRATION</span>
        <h2 class="headline-lg" id="heading-headless-specs" style="margin: 0.5rem 0 1.5rem;">
          HEADLESS PIPELINE SPECIFICATIONS
        </h2>

        <!-- 4 Tech Stacks Cards -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin-bottom: 2rem;">
          <div class="editorial-card" style="padding: 1.25rem;">
            <span class="badge-chip badge-chip-accent" style="margin-bottom: 0.5rem;">01</span>
            <h4 class="headline-sm" style="font-size: 15px;">STOREFRONT TIER</h4>
            <p class="label-sm" style="color: var(--primary); margin: 0.25rem 0;">Next.js 15 App Router</p>
            <p class="body-sm" style="font-size: 12px;">Server-side streaming with React Server Components deployed on Vercel Edge.</p>
          </div>

          <div class="editorial-card" style="padding: 1.25rem;">
            <span class="badge-chip badge-chip-accent" style="margin-bottom: 0.5rem;">02</span>
            <h4 class="headline-sm" style="font-size: 15px;">AUDIO GRAPHICS ENGINE</h4>
            <p class="label-sm" style="color: var(--primary); margin: 0.25rem 0;">Three.js / GLSL Shaders</p>
            <p class="body-sm" style="font-size: 12px;">Synthesized ambisonic sound field calculation rendered in zero-footprint canvas.</p>
          </div>

          <div class="editorial-card" style="padding: 1.25rem;">
            <span class="badge-chip badge-chip-accent" style="margin-bottom: 0.5rem;">03</span>
            <h4 class="headline-sm" style="font-size: 15px;">COMMERCE ENGINE</h4>
            <p class="label-sm" style="color: var(--primary); margin: 0.25rem 0;">Shopify Storefront API</p>
            <p class="body-sm" style="font-size: 12px;">GraphQL schema connecting inventory across international fulfillment hubs.</p>
          </div>

          <div class="editorial-card" style="padding: 1.25rem;">
            <span class="badge-chip badge-chip-accent" style="margin-bottom: 0.5rem;">04</span>
            <h4 class="headline-sm" style="font-size: 15px;">CONTENT LAYER</h4>
            <p class="label-sm" style="color: var(--primary); margin: 0.25rem 0;">Sanity Studio Atelier</p>
            <p class="body-sm" style="font-size: 12px;">Structured editorial schema facilitating real-time multi-lingual localized drops.</p>
          </div>
        </div>

        <!-- Benchmark Comparison Table -->
        <div class="editorial-table-wrap">
          <table class="editorial-table">
            <thead>
              <tr>
                <th>PARAMETER</th>
                <th>LEGACY SYSTEM</th>
                <th>WESTON DIGITAL HEADLESS DEPLOY</th>
                <th>PERFORMANCE DELTA</th>
              </tr>
            </thead>
            <tbody>
              ${(project.specs || []).map(s => `
                <tr>
                  <td><strong>${s.param}</strong></td>
                  <td>${s.legacy}</td>
                  <td><strong style="color: var(--primary);">${s.weston}</strong></td>
                  <td><span class="badge-chip badge-chip-accent">${s.delta}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- 05 // EMPIRICAL COMMERCIAL IMPACT -->
      <section style="margin: 4rem 0;" aria-labelledby="heading-benchmarks">
        <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.5rem;">
          <div>
            <span class="label-md" style="color: var(--secondary);">05 // EMPIRICAL COMMERCIAL IMPACT</span>
            <h2 class="headline-lg" id="heading-benchmarks">LAUNCH BENCHMARKS</h2>
          </div>
          <span class="badge-chip">● VERIFIED 30-DAY POST-LAUNCH TELEMETRY</span>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem;">
          <div class="editorial-card" style="padding: 1.75rem;">
            <span class="label-sm" style="color: var(--text-muted);">E-COMMERCE VELOCITY</span>
            <div class="telemetry-val" style="margin: 0.5rem 0;">${project.benchmarks?.conversionVelocity || '+142%'}</div>
            <p class="body-sm">Direct checkout conversion rate compared to previous monolithic web store.</p>
          </div>

          <div class="editorial-card" style="padding: 1.75rem;">
            <span class="label-sm" style="color: var(--text-muted);">SESSION IMMERSION</span>
            <div class="telemetry-val" style="margin: 0.5rem 0;">${project.benchmarks?.sessionImmersion || '4m 12s'}</div>
            <p class="body-sm">Average session duration catalyzed by the interactive spatial 3D audio synthesizer.</p>
          </div>

          <div class="editorial-card" style="padding: 1.75rem;">
            <span class="label-sm" style="color: var(--text-muted);">COLLECTOR RETENTION</span>
            <div class="telemetry-val" style="margin: 0.5rem 0;">${project.benchmarks?.collectorRetention || '38%'}</div>
            <p class="body-sm">Return collector repurchase rate acquiring expansion modules within 90 days.</p>
          </div>
        </div>
      </section>

      <!-- Bottom Navigation Controls -->
      <nav aria-label="Case Study Navigation" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; padding: 2.5rem 0; border-top: 1px solid var(--hairline); margin-top: 4rem;">
        <a href="#/works" class="btn btn-secondary btn-sm">
          ← BACK TO ALL WORKS & INDEX
        </a>
        <a href="#/case-study/${nextProject.slug}" class="btn btn-primary btn-sm">
          NEXT SELECTED CASE: ${nextProject.title} →
        </a>
      </nav>
    </main>
  `;
}

export function initCaseStudyEvents() {
  initAudioVisualizer();
}
