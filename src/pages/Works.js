/**
 * WESTON DIGITAL — WORKS & PORTFOLIO ARCHIVE
 * Single Collective Work Section displaying unified studio output.
 */

import { PROJECTS, WORK_CATEGORIES } from '../data/projects.js';

export function renderWorksPage() {
  return `
    <main class="site-container" style="padding-top: 2.5rem; padding-bottom: 6rem;">
      <!-- Breadcrumb Meta -->
      <div class="hero-meta-bar" style="margin-bottom: 1.5rem;">
        <div>● COLLECTIVE ARCHIVE // CYCLE 2024–2026 / VOL. VIII</div>
        <div>WESTON DIGITAL ATELIER</div>
        <div>UNIFIED STUDIO WORKS</div>
      </div>

      <!-- Page Header & Metrics Row -->
      <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 2rem; margin-bottom: 3rem;">
        <div style="position: relative;">
          <span class="label-md" style="color: var(--secondary);">SINGLE WORK SECTION // COLLECTIVE PORTFOLIO</span>
          <h1 class="display-xl" style="line-height: 0.95; margin-top: 0.35rem;">
            COLLECTIVE WORKS &<br>
            <span class="script-flourish" style="font-size: clamp(32px, 5vw, 64px); text-transform: lowercase; margin-right: 0.5rem;">the</span>ATELIER ARCHIVE
          </h1>
        </div>

        <!-- Telemetry Metrics Capsule -->
        <div style="background: var(--surface-card); border: 1px solid var(--hairline); border-radius: var(--radius-sm); padding: 1.25rem 1.75rem; display: flex; gap: 2.5rem; align-items: center;">
          <div class="telemetry-item">
            <span class="telemetry-val">48</span>
            <span class="telemetry-label">SHIPPED ARTIFACTS</span>
          </div>
          <div class="telemetry-item">
            <span class="telemetry-val">04</span>
            <span class="telemetry-label">CORE CRAFTSMEN</span>
          </div>
          <div class="telemetry-item">
            <span class="telemetry-val">100%</span>
            <span class="telemetry-label">COLLECTIVE SCOPE</span>
          </div>
        </div>
      </div>

      <!-- Filter Controls Toolbar -->
      <div style="background-color: var(--surface-card); border: 1px solid var(--hairline); border-radius: var(--radius-sm); padding: 1rem 1.25rem; margin-bottom: 2rem; display: flex; flex-direction: column; gap: 1rem;">
        <!-- Category Filter Pills -->
        <div class="filter-bar" id="works-category-bar">
          ${WORK_CATEGORIES.map((c, i) => `
            <button class="filter-pill ${i === 0 ? 'active' : ''}" data-category="${c.filter}">
              ${c.label}
            </button>
          `).join('')}
        </div>

        <!-- Search Input & View Toggle -->
        <div style="display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; justify-content: space-between; padding-top: 0.75rem; border-top: 1px solid var(--hairline-subtle);">
          <div style="position: relative; flex: 1; min-width: 260px;">
            <input type="text" id="works-search-input" class="form-input" placeholder="🔍 Search collective works by client, technology, or title..." style="padding-left: 2.2rem; font-size: 13px;" aria-label="Search works">
          </div>

          <div style="display: flex; gap: 1rem; align-items: center;">
            <span class="label-sm" style="color: var(--text-muted);">VIEW:</span>
            <div style="display: flex; gap: 0.25rem; border: 1px solid var(--hairline); border-radius: var(--radius-pill); padding: 2px; background: var(--surface-inset);">
              <button class="btn btn-sm" id="view-mode-grid" style="padding: 0.35rem 0.6rem; border-radius: var(--radius-pill); background: var(--primary); color: #fff;" aria-label="Grid View">
                田
              </button>
              <button class="btn btn-sm" id="view-mode-list" style="padding: 0.35rem 0.6rem; border-radius: var(--radius-pill); background: transparent; color: var(--primary);" aria-label="List View">
                ☰
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Works Gallery Grid -->
      <div id="works-gallery-container" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); gap: 1.5rem;">
        ${renderProjectsList(PROJECTS)}
      </div>

      <!-- Empty Results State -->
      <div id="works-empty-state" style="display: none; text-align: center; padding: 5rem 1rem; background: var(--surface-card); border: 1px solid var(--hairline); border-radius: var(--radius-sm); margin-top: 1rem;">
        <h3 class="headline-md" style="margin-bottom: 0.5rem;">NO ARTIFACTS FOUND</h3>
        <p class="body-md" style="color: var(--text-muted); margin-bottom: 1.5rem;">
          No projects matched your active category and search criteria.
        </p>
        <button class="btn btn-primary" onclick="window.resetWorksFilters()">
          RESET ALL FILTERS
        </button>
      </div>

      <!-- Bottom Retainer CTA Banner -->
      <div style="background-color: var(--surface-dark); color: var(--text-inverse); border-radius: var(--radius-sm); padding: 3rem 2rem; margin-top: 5rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 2rem;">
        <div>
          <span class="label-md" style="color: var(--accent-mauve);">PRIVATE ATELIER COMMISSION // INTAKE</span>
          <h2 class="headline-lg" style="color: #ffffff; margin: 0.5rem 0 0.75rem;">
            COMMISSION AN ARCHIVE PIECE OR FULL CAMPAIGN RETAINER
          </h2>
          <p class="body-md" style="color: #a9a29c; max-width: 580px;">
            We collaborate with visionary brands, businesses, and cultural creators seeking high-impact web design, 9:16 video production, and social media growth.
          </p>
        </div>

        <a href="#/contact" class="btn btn-primary btn-lg" style="background: #ffffff; color: var(--primary);">
          INITIATE INQUEST ↗
        </a>
      </div>
    </main>
  `;
}

export function renderProjectsList(projects) {
  if (!projects || projects.length === 0) return '';

  return projects.map((p, idx) => `
    <article class="editorial-card" data-id="${p.id}" style="display: flex; flex-direction: column;">
      <!-- Header meta tag -->
      <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.65rem 1rem; background: var(--surface-inset); border-bottom: 1px solid var(--hairline); font-family: var(--font-label); font-size: 10px; color: var(--text-muted);">
        <span class="badge-chip" style="font-size: 9px;">${p.category}</span>
        <span>0${idx + 1} // 48</span>
      </div>

      <!-- Image wrap -->
      <div class="project-media-wrap" style="aspect-ratio: 16 / 10;">
        <img src="${p.image}" alt="${p.title}" class="project-media-img" loading="lazy">
      </div>

      <!-- Content -->
      <div style="padding: 1.25rem 1.25rem 1rem; display: flex; flex-direction: column; flex: 1;">
        <h3 class="headline-sm" style="font-size: 19px; line-height: 1.2; margin-bottom: 0.35rem;">
          ${p.title}
        </h3>
        <p class="body-sm" style="line-height: 1.5; margin-bottom: 1rem;">
          ${p.description}
        </p>

        <!-- Action row -->
        <div style="margin-top: auto; padding-top: 0.85rem; border-top: 1px solid var(--hairline-subtle); display: flex; justify-content: space-between; align-items: center; font-family: var(--font-label); font-size: 10px;">
          <span style="color: var(--text-muted);">
            WESTON DIGITAL COLLECTIVE
          </span>
          <a href="#/case-study/${p.slug}" class="btn btn-pill-subtle btn-sm" style="font-size: 9px; padding: 0.35rem 0.75rem;">
            ${p.hasCaseStudy ? 'INSPECT CASE ↗' : 'VIEW DETAILS ↗'}
          </a>
        </div>
      </div>
    </article>
  `).join('');
}

export function initWorksEvents() {
  let activeCategory = 'all';
  let searchQuery = '';

  const categoryPills = document.querySelectorAll('#works-category-bar .filter-pill');
  const searchInput = document.getElementById('works-search-input');
  const gallery = document.getElementById('works-gallery-container');
  const emptyState = document.getElementById('works-empty-state');
  const gridBtn = document.getElementById('view-mode-grid');
  const listBtn = document.getElementById('view-mode-list');

  function filterProjects() {
    const filtered = PROJECTS.filter(p => {
      let matchesCategory = true;
      if (activeCategory !== 'all') {
        matchesCategory = p.categories && p.categories.includes(activeCategory);
      }

      let matchesSearch = true;
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        matchesSearch = (
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.client.toLowerCase().includes(query) ||
          (p.primaryTech && p.primaryTech.some(t => t.toLowerCase().includes(query)))
        );
      }

      return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
      if (gallery) gallery.innerHTML = '';
      if (emptyState) emptyState.style.display = 'block';
    } else {
      if (emptyState) emptyState.style.display = 'none';
      if (gallery) gallery.innerHTML = renderProjectsList(filtered);
    }
  }

  categoryPills.forEach(pill => {
    pill.addEventListener('click', () => {
      categoryPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeCategory = pill.getAttribute('data-category');
      filterProjects();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      filterProjects();
    });
  }

  if (gridBtn && listBtn && gallery) {
    gridBtn.addEventListener('click', () => {
      gridBtn.style.background = 'var(--primary)';
      gridBtn.style.color = '#fff';
      listBtn.style.background = 'transparent';
      listBtn.style.color = 'var(--primary)';
      gallery.style.gridTemplateColumns = 'repeat(auto-fill, minmax(360px, 1fr))';
    });

    listBtn.addEventListener('click', () => {
      listBtn.style.background = 'var(--primary)';
      listBtn.style.color = '#fff';
      gridBtn.style.background = 'transparent';
      gridBtn.style.color = 'var(--primary)';
      gallery.style.gridTemplateColumns = '1fr';
    });
  }

  window.resetWorksFilters = () => {
    activeCategory = 'all';
    searchQuery = '';
    categoryPills.forEach((p, i) => {
      if (i === 0) p.classList.add('active');
      else p.classList.remove('active');
    });
    if (searchInput) searchInput.value = '';
    filterProjects();
  };
}
