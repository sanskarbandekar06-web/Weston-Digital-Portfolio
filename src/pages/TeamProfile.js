/**
 * WESTON DIGITAL — INDIVIDUAL TEAM MEMBER PROFILE
 * Reusable editorial profile template based on image.png/screen.png
 * Features honest placeholders, individual vs collaborative contributions,
 * tooling, qualifications, and project showcases.
 */

import { TEAM_MEMBERS } from '../data/team.js';
import { PROJECTS } from '../data/projects.js';

export function renderTeamProfilePage(slug = 'parth-patil') {
  const member = TEAM_MEMBERS.find(m => m.slug === slug) || TEAM_MEMBERS[0];
  const nextMember = TEAM_MEMBERS.find(m => m.id !== member.id) || TEAM_MEMBERS[1];

  // Filter projects by this contributor
  const memberProjects = PROJECTS.filter(p => 
    p.contributors && p.contributors.some(c => c.name.toLowerCase().includes(member.name.toLowerCase()))
  );

  return `
    <main class="site-container" style="padding-top: 2.5rem; padding-bottom: 6rem;">
      <!-- Breadcrumb Bar -->
      <div class="hero-meta-bar" style="margin-bottom: 2rem;">
        <div>STUDIO // ROSTER // ${member.name.toUpperCase()}</div>
        <div>${member.code} • ${member.tenure}</div>
        <div>
          <a href="#/team" style="color: var(--primary); text-decoration: underline;">← BACK TO SQUAD DIRECTORY</a>
        </div>
      </div>

      <!-- Editorial Profile Masthead (Inspired by image.png) -->
      <header class="profile-hero" style="position: relative;">
        <span class="script-flourish" style="font-size: clamp(32px, 6vw, 72px); position: absolute; top: -10px; left: 0; z-index: 2; pointer-events: none;">
          ${member.name.split(' ')[0].toLowerCase()}'s
        </span>

        <div class="profile-hero-grid" style="position: relative; z-index: 1;">
          <div>
            <h1 class="display-xl" style="line-height: 0.9; margin-top: 2rem; margin-bottom: 1rem;">
              ${member.roleTag.toUpperCase()}<br>PORTFOLIO
            </h1>
            <p class="body-lg" style="margin-bottom: 1.5rem;">
              Authentic creative direction, computational architecture, and tactile execution engineered for culture-shaping brands.
            </p>

            <div style="background-color: var(--surface-card); border: 1px solid var(--hairline); border-radius: var(--radius-sm); padding: 1.25rem; margin-bottom: 1.5rem;">
              <span class="label-sm" style="color: var(--secondary); display: block; margin-bottom: 0.35rem;">VERIFICATION & SQUAD ATTRIBUTION NOTICE</span>
              <p class="body-sm" style="font-size: 12px; color: var(--text-muted);">
                ${member.unverifiedNotice}
              </p>
            </div>

            <!-- Profile Metrics -->
            <div style="display: flex; gap: 2rem; align-items: baseline;">
              ${Object.entries(member.metrics || {}).map(([key, val]) => `
                <div class="telemetry-item">
                  <span class="telemetry-val" style="font-size: 28px;">${val.split(' ')[0]}</span>
                  <span class="telemetry-label">${val.split(' ').slice(1).join(' ') || key}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Portrait Frame -->
          <div style="display: flex; justify-content: center;">
            <div class="profile-portrait-frame" style="width: 100%; max-width: 380px;">
              <img src="${member.suppliedPhoto}" alt="${member.name} - ${member.role}" loading="eager">
              <div style="padding: 1rem; background: var(--surface-card); border-top: 1px solid var(--hairline); display: flex; justify-content: space-between; align-items: center;">
                <span class="label-sm"><strong>${member.name}</strong> • ${member.studioLocation}</span>
                <span class="badge-chip">${member.tenure}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- Section: WHO AM I & QUALIFICATIONS (Editorial Grid) -->
      <section style="display: grid; grid-template-columns: 1fr; gap: 1.5rem; margin: 4rem 0;" class="case-study-content-grid">
        <!-- Who Am I Card -->
        <div class="editorial-card" style="padding: 2rem;">
          <span class="label-md" style="color: var(--secondary); display: block; margin-bottom: 0.5rem;">01 // DOSSIER</span>
          <h2 class="headline-md" style="margin-bottom: 1rem;">WHO AM I</h2>
          <p class="body-md" style="margin-bottom: 1.25rem; line-height: 1.6;">
            ${member.shortBio}
          </p>
          <p class="body-sm" style="color: var(--text-muted); margin-bottom: 1.5rem;">
            Operating at the intersection of high fashion, tactile print, and computational software. I reject generic layouts in favor of tight editorial magazine columns, distinct framing, and mathematical rhythm.
          </p>

          <div style="border-top: 1px solid var(--hairline-subtle); padding-top: 1rem;">
            <span class="label-sm" style="color: var(--text-muted); display: block; margin-bottom: 0.5rem;">TRUSTED BRAND COLLABORATIONS</span>
            <div style="display: flex; flex-wrap: wrap; gap: 1rem; font-family: var(--font-label); font-size: 11px; font-weight: 700; color: var(--primary);">
              <span>AURA SYSTEMS</span> • <span>VELO MOTO</span> • <span>MAISON CHROMA</span> • <span>ISSEY MIYAKE</span> • <span>RHODE</span>
            </div>
          </div>
        </div>

        <!-- Qualifications & Tooling Card -->
        <div class="editorial-card" style="padding: 2rem;">
          <span class="label-md" style="color: var(--secondary); display: block; margin-bottom: 0.5rem;">02 // CAPABILITIES</span>
          <h2 class="headline-md" style="margin-bottom: 1rem;">QUALIFICATIONS & TOOLING</h2>

          <div style="margin-bottom: 1.5rem;">
            <span class="label-sm" style="color: var(--text-muted); display: block; margin-bottom: 0.5rem;">PRIMARY TECHNICAL TOOLING</span>
            <div style="display: flex; flex-wrap: wrap; gap: 0.4rem;">
              ${member.tooling.map(t => `<span class="badge-chip">${t}</span>`).join('')}
            </div>
          </div>

          <div>
            <span class="label-sm" style="color: var(--text-muted); display: block; margin-bottom: 0.5rem;">CORE AREAS OF EXPERTISE</span>
            <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.4rem;">
              ${member.skills.map(s => `
                <li style="font-size: 13px; display: flex; align-items: center; gap: 0.5rem;">
                  <span style="color: var(--secondary);">✓</span>
                  <span>${s}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        </div>
      </section>

      <!-- Section: INDIVIDUAL VS COLLABORATIVE CONTRIBUTIONS -->
      <section style="margin: 4rem 0;" aria-labelledby="heading-contributions">
        <span class="label-md" style="color: var(--secondary);">03 // CONTRIBUTION BREAKDOWN</span>
        <h2 class="headline-lg" id="heading-contributions" style="margin: 0.5rem 0 1.5rem;">
          INDIVIDUAL & SQUAD CONTRIBUTIONS
        </h2>

        <div style="display: grid; grid-template-columns: 1fr; gap: 1.5rem;" class="case-study-content-grid">
          <!-- Individual Contributions -->
          <div class="editorial-card" style="padding: 2rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
              <h3 class="headline-sm">INDIVIDUAL CONTRIBUTIONS</h3>
              <span class="badge-chip">SOLO CRAFT</span>
            </div>
            <p class="body-sm" style="color: var(--text-muted); margin-bottom: 1rem;">
              Disciplines and source assets directly authored, engineered, or staged by ${member.name}:
            </p>
            <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.75rem;">
              ${member.individualContributions.map(c => `
                <li style="font-size: 13px; line-height: 1.5; padding-left: 1rem; border-left: 2px solid var(--secondary);">
                  ${c}
                </li>
              `).join('')}
            </ul>
          </div>

          <!-- Collaborative Projects -->
          <div class="editorial-card" style="padding: 2rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
              <h3 class="headline-sm">COLLABORATIVE SQUAD WORK</h3>
              <span class="badge-chip">CROSS-DISCIPLINE</span>
            </div>
            <p class="body-sm" style="color: var(--text-muted); margin-bottom: 1rem;">
              Integrated projects synthesized alongside the other Weston Digital principals:
            </p>
            <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.75rem;">
              ${member.collaborativeProjects.map(c => `
                <li style="font-size: 13px; line-height: 1.5; padding-left: 1rem; border-left: 2px solid var(--primary);">
                  ${c}
                </li>
              `).join('')}
            </ul>
          </div>
        </div>
      </section>

      <!-- Section: SELECTED WORKS BY THIS PRINCIPAL -->
      <section style="margin: 4rem 0;" aria-labelledby="heading-member-works">
        <span class="label-md" style="color: var(--secondary);">04 // CURATED PORTFOLIO</span>
        <h2 class="headline-lg" id="heading-member-works" style="margin: 0.5rem 0 1.5rem;">
          SELECTED WORKS & CASE STUDIES
        </h2>

        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 1.5rem;">
          ${memberProjects.map(p => `
            <article class="editorial-card">
              <div class="project-media-wrap" style="aspect-ratio: 16 / 10;">
                <img src="${p.image}" alt="${p.title}" class="project-media-img" loading="lazy">
              </div>
              <div style="padding: 1.25rem;">
                <span class="badge-chip" style="font-size: 9px; margin-bottom: 0.35rem;">${p.category}</span>
                <h3 class="headline-sm">${p.title}</h3>
                <p class="body-sm" style="margin: 0.5rem 0 1rem;">${p.description}</p>
                <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--hairline-subtle); padding-top: 0.75rem;">
                  <span class="label-sm" style="color: var(--text-muted);">${p.client}</span>
                  <a href="#/case-study/${p.slug}" class="btn btn-pill-subtle btn-sm">VIEW STUDY ↗</a>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      <!-- Bottom Profile Navigation -->
      <nav aria-label="Team Profile Navigation" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; padding: 2.5rem 0; border-top: 1px solid var(--hairline); margin-top: 4rem;">
        <a href="#/team" class="btn btn-secondary btn-sm">
          ← BACK TO SQUAD ROSTER
        </a>
        <a href="#/team/${nextMember.slug}" class="btn btn-primary btn-sm">
          VIEW NEXT DOSSIER: ${nextMember.name.toUpperCase()} →
        </a>
      </nav>
    </main>
  `;
}
