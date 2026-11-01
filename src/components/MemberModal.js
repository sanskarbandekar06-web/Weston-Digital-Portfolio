/**
 * WESTON DIGITAL — INDIVIDUAL MEMBER PROFILE MODAL
 * Opens when clicking on any principal photo card in "COLLECTIVE PORTFOLIO".
 * Features:
 * - Dimmed backdrop veil with blur (matching Reels cinema modal)
 * - Photo slides smoothly to the left
 * - Comprehensive editorial details, capabilities, tooling, and bio on the right
 * - Systematic, well-proportioned composition
 * - Prev/Next member quick navigation
 */

import { TEAM_MEMBERS } from '../data/team.js';

export function renderMemberModal() {
  return `
    <div class="modal-overlay" id="member-modal-overlay" aria-hidden="true" role="dialog" aria-label="Team Member Profile Dossier">
      <div class="member-modal-sheet" id="member-modal-sheet">
        <!-- Close Button -->
        <button class="member-modal-close-btn" id="member-modal-close" aria-label="Close profile modal" title="Close profile">
          ✕
        </button>

        <!-- Left Column: Portrait Photo (Slides to Left) -->
        <div class="member-modal-visual">
          <img src="" alt="" id="member-modal-photo" class="member-modal-img" loading="eager">
          <div class="member-modal-visual-gradient"></div>
          
          <div class="member-modal-visual-badge-top">
            <span class="badge-chip badge-chip-dark" id="member-modal-code">01. / DEV & SOCIAL</span>
            <span class="badge-chip badge-chip-dark" id="member-modal-tenure">WEB & SOCIAL</span>
          </div>

          <div class="member-modal-visual-footer">
            <span class="member-modal-studio-tag">WESTON DIGITAL COLLECTIVE</span>
            <span class="member-modal-location-tag" id="member-modal-location">ATELIER CORE CRAFTSMAN</span>
          </div>
        </div>

        <!-- Right Column: Systematic Member Info -->
        <div class="member-modal-content">
          <!-- Top Meta Row -->
          <div class="member-modal-meta-row">
            <span class="label-sm" style="color: var(--secondary);" id="member-modal-tag">01 // CORE TEAM PROFILE</span>
            <span class="badge-chip" style="font-size: 9px; display: inline-flex; align-items: center; gap: 4px;">
              <span style="color: #27c93f;">●</span> ACTIVE IN-HOUSE
            </span>
          </div>

          <!-- Name & Primary Title -->
          <div class="member-modal-header">
            <h2 class="member-modal-name" id="member-modal-name">SANSKAR BANDEKAR</h2>
            <div class="member-modal-role" id="member-modal-role">WEB DEVELOPER & SOCIAL MEDIA SPECIALIST</div>
            <div class="member-modal-experience" id="member-modal-exp">Web Development · Project Experience</div>
          </div>

          <!-- Divider -->
          <div class="member-modal-divider"></div>

          <!-- Role Overview / Bio -->
          <div class="member-modal-section">
            <span class="member-modal-sec-label">ROLE OVERVIEW & FOCUS</span>
            <p class="member-modal-bio" id="member-modal-bio">
              I build responsive web experiences and digital interfaces, combining frontend development with creative thinking. My work spans website development, UI implementation, digital content creation, and social-first creative execution.
            </p>
          </div>

          <!-- Core Disciplines & Capabilities -->
          <div class="member-modal-section">
            <span class="member-modal-sec-label">CORE DISCIPLINES & CAPABILITIES</span>
            <ul class="member-modal-skills-list" id="member-modal-skills">
              <!-- Dynamically populated -->
            </ul>
          </div>

          <!-- Primary Focus & Tools Badges -->
          <div class="member-modal-section">
            <span class="member-modal-sec-label">PRIMARY FOCUS & TOOLS</span>
            <div class="member-modal-tooling-chips" id="member-modal-tooling">
              <!-- Dynamically populated -->
            </div>
          </div>

          <!-- Footer Navigation & Inquire Action -->
          <div class="member-modal-footer-bar">
            <button type="button" class="btn btn-primary btn-sm" id="member-modal-inquire-btn">
              <span>WORK WITH SQUAD ↗</span>
            </button>
            
            <div class="member-modal-nav-arrows">
              <button type="button" class="btn btn-secondary btn-sm" id="member-prev-btn" title="Previous member" aria-label="Previous member">
                ← PREV
              </button>
              <button type="button" class="btn btn-secondary btn-sm" id="member-next-btn" title="Next member" aria-label="Next member">
                NEXT →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initMemberModal() {
  const overlay = document.getElementById('member-modal-overlay');
  const closeBtn = document.getElementById('member-modal-close');
  const photo = document.getElementById('member-modal-photo');
  const codeEl = document.getElementById('member-modal-code');
  const tenureEl = document.getElementById('member-modal-tenure');
  const locationEl = document.getElementById('member-modal-location');
  const tagEl = document.getElementById('member-modal-tag');
  const nameEl = document.getElementById('member-modal-name');
  const roleEl = document.getElementById('member-modal-role');
  const expEl = document.getElementById('member-modal-exp');
  const bioEl = document.getElementById('member-modal-bio');
  const skillsEl = document.getElementById('member-modal-skills');
  const toolingEl = document.getElementById('member-modal-tooling');
  const prevBtn = document.getElementById('member-prev-btn');
  const nextBtn = document.getElementById('member-next-btn');
  const inquireBtn = document.getElementById('member-modal-inquire-btn');

  if (!overlay) return;

  let currentMemberIndex = 0;

  function populateMember(member) {
    if (!member) return;

    if (photo) {
      photo.src = member.photo;
      photo.alt = `${member.name} - ${member.role}`;
    }
    if (codeEl) codeEl.textContent = member.code;
    if (tenureEl) tenureEl.textContent = member.tenure;
    if (locationEl) locationEl.textContent = member.focus ? member.focus.toUpperCase() : 'ATELIER CORE CRAFTSMAN';
    if (tagEl) tagEl.textContent = member.profileNumber || `${member.code.split('.')[0]} // CORE TEAM PROFILE`;
    if (nameEl) nameEl.textContent = member.name.toUpperCase();
    if (roleEl) roleEl.textContent = member.role.toUpperCase();
    if (expEl) expEl.textContent = member.subtitle || member.experience;
    if (bioEl) bioEl.textContent = member.roleOverview || member.shortBio;

    // Render skills list
    if (skillsEl) {
      const skills = member.skills || [];
      skillsEl.innerHTML = skills.map(s => `
        <li class="member-modal-skill-item">
          <span style="color: var(--secondary); font-size: 11px;">▸</span>
          <span>${s}</span>
        </li>
      `).join('');
    }

    // Render tooling chips (using landing page badge-chip class)
    if (toolingEl) {
      const tooling = member.tooling || [];
      toolingEl.innerHTML = tooling.map(t => `
        <span class="badge-chip" style="font-size: 10px;">${t}</span>
      `).join('');
    }
  }

  window.openMemberModal = (memberIdOrSlug) => {
    let index = TEAM_MEMBERS.findIndex(m => m.id === memberIdOrSlug || m.slug === memberIdOrSlug || m.code.includes(memberIdOrSlug));
    if (index === -1) index = 0;
    currentMemberIndex = index;

    populateMember(TEAM_MEMBERS[currentMemberIndex]);

    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  function closeMemberModal() {
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  window.closeMemberModal = closeMemberModal;

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeMemberModal();
    });
  }

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeMemberModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
      closeMemberModal();
    } else if (e.key === 'ArrowRight' && overlay.classList.contains('active')) {
      currentMemberIndex = (currentMemberIndex + 1) % TEAM_MEMBERS.length;
      populateMember(TEAM_MEMBERS[currentMemberIndex]);
    } else if (e.key === 'ArrowLeft' && overlay.classList.contains('active')) {
      currentMemberIndex = (currentMemberIndex - 1 + TEAM_MEMBERS.length) % TEAM_MEMBERS.length;
      populateMember(TEAM_MEMBERS[currentMemberIndex]);
    }
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currentMemberIndex = (currentMemberIndex - 1 + TEAM_MEMBERS.length) % TEAM_MEMBERS.length;
      populateMember(TEAM_MEMBERS[currentMemberIndex]);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currentMemberIndex = (currentMemberIndex + 1) % TEAM_MEMBERS.length;
      populateMember(TEAM_MEMBERS[currentMemberIndex]);
    });
  }

  if (inquireBtn) {
    inquireBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeMemberModal();
      if (window.scrollToSection) {
        window.scrollToSection('commission-intake', e);
      }
    });
  }
}
