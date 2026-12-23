/**
 * WESTON DIGITAL — HOMEPAGE IMPLEMENTATION
 * High-fashion editorial design showcasing:
 * - MEMBERS: Collective Portfolio with interactive expanded modal dossiers
 * 01. WEBSITES: Websites we build with browser frame picture hyperlinks opening in a new tab
 * 02. REELS: 9:16 vertical cinema with dedicated picture hyperlinks opening in a new tab
 * 03. CLIENTS: Roster of brands we serve with dedicated picture hyperlinks opening client dossiers in a new tab
 * 04. WORKFLOW: Production & sprint cadence
 * 05. CONTACT: Commission intake form
 */

import { TEAM_MEMBERS } from '../data/team.js';
import { CLIENTS } from '../data/clients.js';
import { PROJECTS, DIGITAL_SYSTEMS_PROJECTS } from '../data/projects.js';
import { OUR_PROCESS_STAGES, DELIVERY_WAYS, APPROVAL_STATEMENT } from '../data/services.js';
import { CMS_SCHEMA_DEFINITIONS } from '../data/cmsSchema.js';
import { LANDING_PAGE_REELS } from '../data/reels.js';

function getWorkflowIcon(iconName) {
  switch(iconName) {
    case 'instagram':
      return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`;
    case 'laptop':
      return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"></rect><line x1="2" y1="20" x2="22" y2="20"></line></svg>`;
    case 'calendar':
      return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`;
    case 'camera':
      return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>`;
    case 'check':
      return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="16 9 10 15 7 12"></polyline></svg>`;
    case 'send':
      return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>`;
    case 'document':
      return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`;
    case 'palette':
      return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg>`;
    case 'code':
      return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`;
    case 'rocket':
      return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path></svg>`;
    default:
      return '';
  }
}

export function renderHomePage() {
  const featuredAura = PROJECTS.find(p => p.id === 'aura-soundworks') || PROJECTS[0];

  return `
    <main id="main-content">
      <!-- HERO FLAGSHIP SECTION -->
      <section class="hero-flagship" id="hero" aria-label="Weston Digital Editorial Hero">
        <!-- Brutalist Architecture Background Layer -->
        <div class="hero-bg-architecture" aria-hidden="true">
          <img src="/assets/Brutalist%20Geometry%20Beneath%20a%20Pale%20Sky.webp" alt="Brutalist Geometry Beneath a Pale Sky — Weston Digital" class="hero-architecture-img" fetchpriority="high" decoding="sync" />
        </div>

        <div class="site-container hero-flagship-content">
          <!-- Editorial Kicker -->
          <div class="hero-kicker">
            <span>INDEPENDENT DIGITAL CREATIVE STUDIO</span>
            <span class="hero-kicker-dot">•</span>
            <span>INDIA</span>
          </div>

          <!-- Master Typographic Spread -->
          <div class="hero-masthead-grid">
            <!-- Left: Bold Condensed Headline -->
            <div class="hero-headline-wrap">
              <h1 class="hero-display-giant">
                <span class="hero-display-row hero-row-weston">WESTON</span>
                <span class="hero-display-row hero-row-digital">DIGITAL</span>
              </h1>
            </div>

            <!-- Right: Italic Serif Poetry Couplets -->
            <div class="hero-poetic-flourish" aria-label="designing the web, creating the culture, growing brands">
              <div class="hero-poetic-couplet">
                <span class="poetic-line">designing</span>
                <span class="poetic-line">the web.</span>
              </div>
              <div class="hero-poetic-couplet">
                <span class="poetic-line">creating</span>
                <span class="poetic-line">the culture.</span>
              </div>
              <div class="hero-poetic-couplet">
                <span class="poetic-line">growing</span>
                <span class="poetic-line">brands.</span>
              </div>
            </div>
          </div>

          <!-- Narrative Mission & Call to Action -->
          <div class="hero-narrative-group">
            <p class="hero-mission-p">
              A collective of creators building websites,<br />
              content and digital experiences that<br />
              make brands stand out.
            </p>

            <div class="hero-cta-flex">
              <a href="#websites" onclick="window.scrollToSection('websites', event)" class="hero-btn-pill-primary" id="hero-view-work">
                <span>VIEW OUR WORK</span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>

              <a href="#members" onclick="window.scrollToSection('members', event)" class="hero-btn-circle-down" aria-label="Scroll to collective members" title="Discover The Collective">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
              </a>
            </div>
          </div>
        </div>

        <!-- Hero Bottom Ticker & Discovery Bar -->
        <div class="hero-bottom-ticker">
          <div class="site-container hero-ticker-container">
            <div class="hero-services-labels">
              <span>WEB DEVELOPMENT</span>
              <span class="ticker-dot">•</span>
              <span>SOCIAL MEDIA</span>
              <span class="ticker-dot">•</span>
              <span>CREATIVE DIRECTION</span>
              <span class="ticker-dot">•</span>
              <span>VIDEO PRODUCTION</span>
            </div>

            <div class="hero-ticker-rule" aria-hidden="true"></div>

            <a href="#members" onclick="window.scrollToSection('members', event)" class="hero-discover-trigger">
              <span>DISCOVER THE COLLECTIVE</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
            </a>
          </div>
        </div>
      </section>

      <!-- SECTION: COLLECTIVE SQUAD / MEMBERS -->
      <section class="section-members-squad" id="members" aria-labelledby="heading-members">
        <div class="site-container">
          <!-- Editorial Meta Top Bar -->
          <div class="hero-meta-bar">
            <div class="hero-meta-badge">
              <span style="color: #27c93f;">●</span>
              <span>STUDIO STATUS: ACCEPTING COMMISSIONS</span>
              <span style="color: var(--hairline-strong);">|</span>
              <span>WEB ARCHITECTURE • SOCIAL GROWTH • 9:16 CINEMA</span>
            </div>
            <div>COLLECTIVE VOL. 08</div>
            <div>DIRECTED BY 04 CORE CRAFTSMEN</div>
          </div>

          <!-- Section Title Area -->
          <div class="hero-title-area">
            <span class="hero-script-flourish">the core creative squad</span>
            <h2 class="display-xl hero-display-title" id="heading-members">
              COLLECTIVE PORTFOLIO
            </h2>
          </div>

          <!-- 4-Person Principal Grid -->
          <div class="hero-principals-grid">
            ${renderPrincipalCards()}
          </div>
        </div>
      </section>

      <!-- SECTION 01 // WEBSITES & DIGITAL SYSTEMS -->
      <section class="section-works-archive" id="websites" aria-labelledby="heading-websites" style="padding-top: 2.75rem; padding-bottom: 2.75rem; border-top: 1px solid var(--hairline);">
        <div class="site-container">
          <div class="works-header-row works-systems-header" style="margin-bottom: 1.5rem;">
            <div class="works-systems-title-wrap">
              <span class="label-md" style="color: var(--secondary);">SECTION 01 // DIGITAL ARCHITECTURE & SYSTEMS</span>
              <h2 class="display-lg section-systems-heading" id="heading-websites">WEBSITES & DIGITAL SYSTEMS</h2>
              <p class="body-sm" style="color: var(--text-muted); margin-top: 0.35rem; max-width: 680px;">
                From high-performance websites to purpose-built business software, we design and develop digital experiences that help businesses operate, connect and grow.
              </p>
            </div>

            <div class="works-systems-instruction">
              <span>● EXPLORE OUR DIGITAL PROJECTS — CLICK ANY PROJECT TO DISCOVER MORE ↗</span>
            </div>
          </div>

          <!-- Unified Projects Grid (Websites & Desktop Software) -->
          <div class="digital-systems-grid">
            ${renderProjectCards()}
          </div>
        </div>
      </section>

      <!-- SECTION 02 // REELS -->
      <section class="section-reels-dark" id="reels" aria-labelledby="heading-reels">
        <div class="site-container">
          <div style="display: flex; flex-direction: column; gap: 0.5rem; position: relative;">
            <span class="script-flourish" style="font-size: 32px; color: var(--accent-mauve);">9:16 vertical cinema</span>
            <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 1rem;">
              <div>
                <span class="label-md" style="color: var(--accent-mauve); margin-bottom: 0.25rem; display: block;">SECTION 02 // 9:16 CINEMA & VIRAL CAMPAIGNS</span>
                <h2 class="display-lg" id="heading-reels" style="color: #ffffff;">
                  REELS // 9:16 CINEMA & VIRAL CAMPAIGNS
                </h2>
              </div>
              <p style="max-width: 520px; font-size: 14px; color: #a9a29c; line-height: 1.6;">
                Continuously previewing our studio video reels. Click any reel to enlarge into the cinema theater with full audio, while the page smoothly fades into the background.
              </p>
            </div>
          </div>

          <!-- 4 Vertical Phone Frames (Featured 4 Real Video Reels: 1, 2, 3, 4) -->
          <div class="reels-grid-4">
            ${LANDING_PAGE_REELS.map(reel => `
              <div class="phone-mockup-frame reel-preview-card" onclick='window.openReelModal(${JSON.stringify(reel)})' style="cursor: pointer;" role="button" tabindex="0" aria-label="Watch ${reel.title} with audio" title="Click to enlarge and play with audio">
                <!-- Continuously playing silent video when in viewport -->
                <video src="${reel.videoSrc}" loop muted playsinline preload="metadata" class="phone-media-video"></video>
                <div class="phone-overlay-gradient"></div>

                <!-- Top sound & preview badges -->
                <div class="reel-top-badges">
                  <span class="badge-chip badge-chip-dark" style="font-size: 9px; display: inline-flex; align-items: center; gap: 4px;">
                    <span style="color: #27c93f;">●</span> PREVIEWING
                  </span>
                  <span class="badge-chip badge-chip-dark" style="font-size: 9px;">🔇 MUTED</span>
                </div>

                <!-- Center Play Button with Hover Reveal -->
                <div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; z-index: 5;">
                  <div class="play-btn-circle" style="transform: scale(0.9); transition: transform 0.2s ease;">
                    ▶
                  </div>
                </div>

                <!-- Picture Hover Overlay Button -->
                <div class="picture-hover-tag">
                  <span class="picture-hover-btn" style="background: rgba(20, 18, 17, 0.94); color: #fff; border: 1px solid rgba(255,255,255,0.25);">
                    🔊 PLAY WITH AUDIO ↗
                  </span>
                </div>

                <!-- Bottom Reel Information -->
                <div class="phone-content" style="z-index: 6;">
                  <span class="label-sm" style="color: var(--accent-mauve);">${reel.client}</span>
                  <h4 class="headline-sm" style="color: #ffffff; font-size: 16px; margin: 0.2rem 0;">${reel.title}</h4>
                  <div style="display: flex; align-items: center; font-family: var(--font-label); font-size: 9px; color: rgba(255,255,255,0.7); border-top: 1px solid rgba(255,255,255,0.15); padding-top: 0.4rem; margin-top: 0.4rem;">
                    <span>CLICK TO ENLARGE WITH SOUND</span>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>

          <!-- View More Reels Redirect Button -->
          <div style="text-align: center; margin-top: 1.75rem;">
            <a href="#/reels-vault" class="btn btn-dark btn-lg" style="display: inline-flex; align-items: center; gap: 0.75rem; border: 1px solid rgba(255,255,255,0.25);">
              <span>VIEW MORE REELS (9:16 CINEMA VAULT)</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <!-- SECTION 03 // CLIENTS (Temporarily hidden until requested) -->
      <section class="section-works-archive" id="clients" hidden aria-hidden="true" aria-labelledby="heading-clients" style="display: none !important; padding-top: 2.75rem; padding-bottom: 2.75rem; border-top: 1px solid var(--hairline);">
        <div class="site-container">
          <div class="works-header-row" style="margin-bottom: 1.25rem;">
            <div>
              <span class="label-md" style="color: var(--secondary); letter-spacing: 0.12em;">SECTION 03 // CLIENTS</span>
              <h2 class="display-lg" id="heading-clients" style="margin: 0.4rem 0 0.35rem;">
                BRANDS WE WORK WITH.
              </h2>
              <span class="script-flourish" style="font-size: clamp(20px, 2.2vw, 26px); color: var(--accent-mauve); display: block; margin-bottom: 0.6rem; font-style: italic;">
                Building their digital presence.
              </span>
              <p class="body-sm" style="color: var(--text-muted); max-width: 640px; line-height: 1.6; margin: 0;">
                From managing social media platforms to developing digital experiences, we partner with brands to strengthen their online presence and grow their businesses.
              </p>
            </div>
          </div>

          <!-- Clients Network Grid -->
          <div class="client-network-grid ${CLIENTS.length === 1 ? 'has-single-client' : ''}">
            ${renderClientCards()}
          </div>
        </div>
      </section>

      <!-- SECTION 04 // OUR PROCESS (FROM BRIEF TO DELIVERY) -->
      <section class="section-services-cadence" id="services-workflow" aria-labelledby="heading-cadence">
        <div class="site-container">
          <!-- Section Header matching reference image -->
          <div class="process-section-header">
            <span class="label-md process-section-label">SECTION 04 // OUR PROCESS</span>
            <div class="process-headline-row">
              <h2 class="display-lg process-main-title" id="heading-cadence">FROM BRIEF TO DELIVERY.</h2>
              <span class="process-header-divider" aria-hidden="true"></span>
              <span class="process-header-flourish">A considered process. A collaborative partnership.</span>
            </div>
            <p class="body-sm process-header-desc">
              Every engagement begins with understanding your business, planning the right approach and keeping you involved at every important stage.
            </p>
          </div>

          <!-- Four Main Workflow Stage Cards -->
          <div class="process-cards-grid">
            ${OUR_PROCESS_STAGES.map(stage => `
              <div class="process-stage-card" data-stage="${stage.number}">
                <div class="process-stage-top">
                  <span class="process-stage-num">${stage.number}</span>
                  <span class="process-stage-badge">${stage.badge}</span>
                </div>
                <h3 class="process-stage-title">${stage.title}</h3>
                <p class="process-stage-desc">${stage.description}</p>
                
                <ul class="process-stage-activities">
                  ${stage.activities.map(act => `
                    <li>
                      <span class="process-activity-check" aria-hidden="true">✓</span>
                      <span>${act}</span>
                    </li>
                  `).join('')}
                </ul>

                <div class="process-milestone-box">
                  <svg class="process-milestone-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path>
                    <line x1="4" y1="22" x2="4" y2="15"></line>
                  </svg>
                  <span class="process-milestone-text"><strong>MILESTONE:</strong> ${stage.milestone}</span>
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Two Ways We Deliver -->
          <div class="process-delivery-ways">
            <div class="delivery-ways-header">
              <h3 class="delivery-ways-title">TWO WAYS WE DELIVER.</h3>
              <span class="process-header-divider" aria-hidden="true"></span>
              <span class="delivery-ways-flourish">Different needs, the same disciplined approach.</span>
            </div>

            <div class="delivery-ways-list">
              ${DELIVERY_WAYS.map(way => `
                <div class="delivery-way-card" id="delivery-${way.id}">
                  <div class="delivery-way-main">
                    <div class="delivery-way-identity">
                      <div class="delivery-way-icon" aria-hidden="true">
                        ${getWorkflowIcon(way.icon)}
                      </div>
                      <div class="delivery-way-info">
                        <h4 class="delivery-way-name">${way.title}</h4>
                        <p class="delivery-way-desc">${way.description}</p>
                      </div>
                    </div>

                    <div class="delivery-way-badge-wrap">
                      <span class="delivery-way-badge">${way.badge}</span>
                    </div>

                    <div class="delivery-way-pipeline">
                      ${way.pipeline.map((step, sIdx) => `
                        <div class="pipeline-step-chip">
                          <span class="pipeline-step-icon" aria-hidden="true">${getWorkflowIcon(step.icon)}</span>
                          <span class="pipeline-step-label">${step.label}</span>
                        </div>
                        ${sIdx < way.pipeline.length - 1 ? `<span class="pipeline-step-arrow" aria-hidden="true">→</span>` : ''}
                      `).join('')}
                    </div>

                    <button type="button" class="delivery-protocol-toggle" onclick="window.toggleWorkflowProtocol('${way.id}')" aria-expanded="false" id="toggle-${way.id}" title="View detailed operational protocol">
                      <span class="toggle-text">OPERATIONAL PROTOCOL</span>
                      <svg class="toggle-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"></polyline></svg>
                    </button>
                  </div>

                  <!-- Expandable Operational Protocol Drawer -->
                  <div class="delivery-protocol-drawer" id="protocol-${way.id}">
                    <div class="protocol-drawer-inner">
                      <div class="protocol-drawer-header">
                        <span class="protocol-header-title">EXECUTION PROTOCOL & WORKING TERMS</span>
                        <span class="protocol-header-count">${way.operationalDetails.length} OPERATIONAL CHECKS</span>
                      </div>
                      <div class="protocol-items-grid">
                        ${way.operationalDetails.map((detail, dIdx) => `
                          <div class="protocol-item">
                            <span class="protocol-item-num">0${dIdx + 1}</span>
                            <p class="protocol-item-text">${detail}</p>
                          </div>
                        `).join('')}
                      </div>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Bottom Approval Statement -->
          <div class="workflow-approval-container">
            <div class="workflow-approval-line" aria-hidden="true"></div>
            <div class="workflow-approval-pill">
              <svg class="approval-pill-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="16 9 10 15 7 12"></polyline>
              </svg>
              <span class="approval-pill-text">${APPROVAL_STATEMENT}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 05 // ENQUIRY -->
      <section class="section-contact-commission" id="commission-intake" aria-labelledby="heading-commission">
        <div class="site-container">
          <div class="commission-box">
            <div style="display: flex; flex-direction: column; justify-content: flex-start;">
              <span class="label-md" style="color: var(--secondary);">SECTION 05 // ENQUIRY</span>
              <h2 class="display-lg" id="heading-commission" style="margin: 0.5rem 0 1.25rem; font-size: clamp(32px, 4.2vw, 54px); line-height: 1.05;">
                WANT TO CONNECT DIRECTLY?<br>INITIATE A ENQUIRY
              </h2>
              <p class="body-lg" style="margin-bottom: 1.5rem; line-height: 1.6; color: var(--on-surface-variant);">
                Have an idea, a business to grow, or a digital presence to improve? Tell us a little about what you have in mind, and let's explore how Weston Digital can bring it to life.
              </p>
            </div>

            <!-- Interactive Enquiry Form -->
            <form id="home-commission-form" onsubmit="event.preventDefault(); window.handleCommissionSubmit(this);">
              <div style="margin-bottom: 1.25rem;">
                <label class="form-label" style="display: block; margin-bottom: 0.5rem;">1. SELECT DISCIPLINES REQUIRED</label>
                <div class="filter-bar" id="form-discipline-pills">
                  <button type="button" class="filter-pill active" data-val="Web Development">WEB DEVELOPMENT</button>
                  <button type="button" class="filter-pill" data-val="Social Media & Marketing">SOCIAL MEDIA & MARKETING</button>
                  <button type="button" class="filter-pill" data-val="Website Redesign">WEBSITE REDESIGN</button>
                </div>
              </div>

              <div class="commission-form-row">
                <div class="form-group">
                  <label class="form-label" for="comm-name">FULL NAME / REPRESENTATIVE</label>
                  <input type="text" id="comm-name" class="form-input" placeholder="FULL NAME / REPRESENTATIVE" required>
                </div>

                <div class="form-group">
                  <label class="form-label" for="comm-org">
                    BRAND / ORGANIZATION NAME <span class="form-optional-tag">(optional)</span>
                  </label>
                  <input type="text" id="comm-org" class="form-input" placeholder="BRAND / ORGANIZATION NAME">
                </div>
              </div>

              <div class="commission-form-row">
                <div class="form-group">
                  <label class="form-label" for="comm-phone">CONTACT NUMBER</label>
                  <input type="tel" id="comm-phone" class="form-input" placeholder="CONTACT NUMBER" required>
                </div>

                <div class="form-group">
                  <label class="form-label" for="comm-email">
                    EMAIL ADDRESS <span class="form-optional-tag">(optional)</span>
                  </label>
                  <input type="email" id="comm-email" class="form-input" placeholder="EMAIL ADDRESS">
                </div>
              </div>

              <div class="form-group" style="margin-bottom: 1.5rem;">
                <label class="form-label" for="comm-brief">PROJECT OBJECTIVE & DESIRED TIMELINE</label>
                <textarea id="comm-brief" class="form-textarea" rows="4" placeholder="PROJECT OBJECTIVE & DESIRED TIMELINE" required></textarea>
              </div>

              <div style="display: flex; align-items: center; gap: 1rem;">
                <button type="submit" class="btn btn-primary btn-lg">
                  SUBMIT ENQUIRY ↗
                </button>
              </div>
            </form>

            <!-- Dynamic Submission Feedback & Dispatch Receipt -->
            <div id="home-commission-feedback" style="display: none; grid-column: 1 / -1; margin-top: 1.5rem;"></div>
          </div>
        </div>
      </section>
    </main>
  `;
}

function renderProjectCards() {
  return DIGITAL_SYSTEMS_PROJECTS.map(project => {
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
                <img src="${photo}" alt="${project.name} preview screenshot ${idx + 1}" class="project-carousel-slide ${idx === 0 ? 'active' : ''}" loading="${idx === 0 ? 'eager' : 'lazy'}" decoding="async">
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
      // Desktop Software Card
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
                <img src="${photo}" alt="${project.name} interface screenshot ${idx + 1}" class="project-carousel-slide ${idx === 0 ? 'active' : ''}" loading="${idx === 0 ? 'eager' : 'lazy'}" decoding="async">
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
  }).join('');
}

function renderPrincipalCards() {
  return TEAM_MEMBERS.map(m => `
    <article class="principal-hero-card" data-member="${m.id}" onclick='window.openMemberModal("${m.id}")' onkeydown='if(event.key==="Enter"||event.key===" "){event.preventDefault();window.openMemberModal("${m.id}");}' style="cursor: pointer;" role="button" tabindex="0" aria-label="Open ${m.name}'s profile dossier" title="Click to open ${m.name}'s profile">
      <div class="principal-card-header">
        <span>${m.code}</span>
        <span>${m.tenure}</span>
      </div>

      <div class="principal-img-wrap">
        <img src="${m.photo}" alt="${m.name} - ${m.role}" class="principal-portrait" loading="eager" decoding="async">
        <div class="principal-card-overlay">
          <h3 class="principal-name">${m.name}</h3>
          <p class="principal-role">${m.role}</p>
        </div>
      </div>

      <div class="principal-card-footer">
        <div style="color: inherit; display: flex; align-items: center; justify-content: space-between; width: 100%;">
          <span>VIEW MEMBER PROFILE</span>
          <span style="font-size: 13px;">↗</span>
        </div>
      </div>
    </article>
  `).join('');
}

function renderClientPlatformButtons(client) {
  const buttons = [];

  if (client.instagramUrl || client.instagram?.url) {
    const url = client.instagramUrl || client.instagram.url;
    buttons.push(`
      <a href="${url}" target="_blank" rel="noopener noreferrer" class="client-platform-btn client-platform-btn-primary" onclick="event.stopPropagation();" aria-label="Visit ${client.name} on Instagram">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
        <span>INSTAGRAM ↗</span>
      </a>
    `);
  }

  if (client.facebookUrl || client.facebook?.url) {
    const url = client.facebookUrl || client.facebook.url;
    buttons.push(`
      <a href="${url}" target="_blank" rel="noopener noreferrer" class="client-platform-btn client-platform-btn-secondary" onclick="event.stopPropagation();" aria-label="Visit ${client.name} on Facebook">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
        <span>FACEBOOK ↗</span>
      </a>
    `);
  }

  if (client.websiteUrl || client.liveWebsite?.url) {
    const url = client.websiteUrl || client.liveWebsite.url;
    buttons.push(`
      <a href="${url}" target="_blank" rel="noopener noreferrer" class="client-platform-btn client-platform-btn-secondary" onclick="event.stopPropagation();" aria-label="Visit ${client.name} Website">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="2" y1="12" x2="22" y2="12"></line>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        </svg>
        <span>WEBSITE ↗</span>
      </a>
    `);
  }

  return buttons.join('');
}

function renderClientCards() {
  return CLIENTS.map(client => `
    <article class="client-network-card picture-hyperlink-wrap" data-client="${client.id}" role="button" tabindex="0" onclick='if(!event.target.closest(".client-platform-btn") && !event.target.closest(".client-carousel-dot")) window.openClientModal("${client.id}")' onkeydown='if(event.key==="Enter"||event.key===" "){if(!event.target.closest(".client-platform-btn")){event.preventDefault();window.openClientModal("${client.id}");}}' title="Click to inspect ${client.name} partnership dossier">
      <!-- Automatic Image Carousel -->
      <div class="client-carousel-wrap" data-carousel-id="${client.id}">
        <div class="client-carousel-slides">
          ${(client.photos && client.photos.length > 0 ? client.photos : [client.heroImage]).map((photo, idx) => `
            <img src="${photo}" alt="${client.name} photograph ${idx + 1}" class="client-carousel-slide ${idx === 0 ? 'active' : ''}" loading="${idx === 0 ? 'eager' : 'lazy'}" decoding="async">
          `).join('')}
        </div>
        
        <div class="picture-hover-tag">
          <button type="button" class="picture-hover-btn picture-hover-btn-details" onclick="event.stopPropagation(); window.openClientModal('${client.id}');" title="Open ${client.name} partnership dossier">
            <span>VIEW CLIENT DOSSIER</span>
            <span aria-hidden="true">↗</span>
          </button>
        </div>

        <!-- Service / Relationship Badge -->
        <div class="client-carousel-badge">
          <span class="badge-chip">${client.relationshipBadge || 'DIGITAL PARTNERSHIP'}</span>
        </div>

        <!-- Carousel Indicators -->
        ${(client.photos && client.photos.length > 1) ? `
          <div class="client-carousel-dots" aria-hidden="true">
            ${client.photos.map((_, idx) => `
              <span class="client-carousel-dot ${idx === 0 ? 'active' : ''}" data-index="${idx}"></span>
            `).join('')}
          </div>
        ` : ''}
      </div>

      <!-- Card Editorial Content -->
      <div class="client-card-body">
        <div class="client-card-meta-row">
          <div>
            <span class="client-card-industry">${client.industry}</span>
            <h3 class="client-card-name">${client.name}</h3>
          </div>
          ${client.logo ? `
            <img src="${client.logo}" alt="${client.name} Logo" class="client-card-logo" loading="eager" decoding="async">
          ` : ''}
        </div>

        <p class="client-card-description">${client.businessDescription || client.tagline}</p>

        <!-- Services Handled -->
        <div class="client-card-services">
          <span class="client-services-label">SERVICES HANDLED BY WESTON DIGITAL:</span>
          <ul class="client-services-list">
            ${(client.services || client.handlingScope || []).map(service => `
              <li>
                <span class="service-bullet">▸</span>
                <span>${service}</span>
              </li>
            `).join('')}
          </ul>
        </div>

        <!-- Platform CTA Buttons -->
        <div class="client-platform-actions">
          ${renderClientPlatformButtons(client)}
        </div>
      </div>
    </article>
  `).join('');
}

export function initClientCarousels() {
  const carousels = document.querySelectorAll('.client-carousel-wrap');
  
  if (window._clientCarouselIntervals) {
    window._clientCarouselIntervals.forEach(id => clearInterval(id));
  }
  window._clientCarouselIntervals = [];

  carousels.forEach(carousel => {
    const slides = carousel.querySelectorAll('.client-carousel-slide');
    const dots = carousel.querySelectorAll('.client-carousel-dot');
    if (slides.length <= 1) return;

    let currentIndex = 0;

    const showSlide = (nextIndex) => {
      slides[currentIndex].classList.remove('active');
      if (dots[currentIndex]) dots[currentIndex].classList.remove('active');

      currentIndex = nextIndex;

      slides[currentIndex].classList.add('active');
      if (dots[currentIndex]) dots[currentIndex].classList.add('active');
    };

    const intervalId = setInterval(() => {
      const nextIndex = (currentIndex + 1) % slides.length;
      showSlide(nextIndex);
    }, 2600);

    window._clientCarouselIntervals.push(intervalId);

    dots.forEach((dot, dotIdx) => {
      dot.style.cursor = 'pointer';
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        showSlide(dotIdx);
      });
    });
  });

  // Attach click listener for client cards
  const clientCards = document.querySelectorAll('.client-network-card');
  clientCards.forEach(card => {
    const clientId = card.getAttribute('data-client');
    const triggerClientModal = (e) => {
      if (e.target.closest('.client-platform-btn') || e.target.closest('.client-carousel-dot')) return;
      if (window.openClientModal) {
        window.openClientModal(clientId);
      }
    };

    card.addEventListener('click', triggerClientModal);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (!e.target.closest('.client-platform-btn')) {
          e.preventDefault();
          triggerClientModal(e);
        }
      }
    });
  });
}

export function initProjectCarousels() {
  const carousels = document.querySelectorAll('.project-carousel-wrap');

  if (window._projectCarouselIntervals) {
    window._projectCarouselIntervals.forEach(id => clearInterval(id));
  }
  window._projectCarouselIntervals = [];

  carousels.forEach(carousel => {
    const slides = carousel.querySelectorAll('.project-carousel-slide');
    const dots = carousel.querySelectorAll('.project-carousel-dot');
    if (slides.length <= 1) return;

    let currentIndex = 0;

    const showSlide = (nextIndex) => {
      slides[currentIndex].classList.remove('active');
      if (dots[currentIndex]) dots[currentIndex].classList.remove('active');

      currentIndex = nextIndex;

      slides[currentIndex].classList.add('active');
      if (dots[currentIndex]) dots[currentIndex].classList.add('active');
    };

    const intervalId = setInterval(() => {
      const nextIndex = (currentIndex + 1) % slides.length;
      showSlide(nextIndex);
    }, 2800);

    window._projectCarouselIntervals.push(intervalId);

    dots.forEach((dot, dotIdx) => {
      dot.style.cursor = 'pointer';
      dot.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        showSlide(dotIdx);
      });
    });
  });

  // Attach click listener for ALL digital systems cards (Websites & Desktop Software)
  const projectCards = document.querySelectorAll('.digital-systems-grid [data-project-id]');
  projectCards.forEach(card => {
    const projectId = card.getAttribute('data-project-id');
    const triggerModal = (e) => {
      if (e.target.closest('.project-carousel-dot')) return;
      if (window.openProjectDossier) {
        window.openProjectDossier(projectId);
      }
    };

    card.addEventListener('click', triggerModal);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerModal(e);
      }
    });

    const openBtns = card.querySelectorAll('[data-open-dossier]');
    openBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        triggerModal(e);
      });
    });
  });
}

export function initHomeEvents() {
  // Initialize Client Carousels
  initClientCarousels();

  // Initialize Digital Systems Carousels & Dossier
  initProjectCarousels();

  const previewVideos = document.querySelectorAll('#reels .phone-media-video');

  previewVideos.forEach(v => {
    v.muted = true;
    v.playsInline = true;
  });

  // Play preview videos only when #reels is near/in viewport; pause when off-screen to prevent GPU/CPU lag
  const reelsSection = document.getElementById('reels');
  if (reelsSection && 'IntersectionObserver' in window) {
    const reelsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          previewVideos.forEach(v => {
            if (v.paused) {
              v.muted = true;
              v.play().catch(() => {});
            }
          });
        } else {
          previewVideos.forEach(v => {
            if (!v.paused) {
              v.pause();
            }
          });
        }
      });
    }, { rootMargin: '250px 0px', threshold: 0 });

    reelsObserver.observe(reelsSection);
  }

  // Commission Form Discipline Selector Pills
  const formPills = document.querySelectorAll('#form-discipline-pills .filter-pill');
  formPills.forEach(pill => {
    pill.addEventListener('click', () => {
      pill.classList.toggle('active');
    });
  });

  // Workflow Operational Protocol Drawer Toggle
  window.toggleWorkflowProtocol = function(id) {
    const drawer = document.getElementById(`protocol-${id}`);
    const btn = document.getElementById(`toggle-${id}`);
    if (!drawer || !btn) return;
    const isExpanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', !isExpanded);
    drawer.classList.toggle('is-open', !isExpanded);
    const toggleText = btn.querySelector('.toggle-text');
    if (toggleText) {
      toggleText.textContent = isExpanded ? 'OPERATIONAL PROTOCOL' : 'HIDE PROTOCOL';
    }
  };

  // Form Submission Handler
  window.handleCommissionSubmit = async (form) => {
    const submitBtn = form.querySelector('button[type="submit"]');
    const name = form.querySelector('#comm-name')?.value?.trim();
    const org = form.querySelector('#comm-org')?.value?.trim();
    const phone = form.querySelector('#comm-phone')?.value?.trim();
    const email = form.querySelector('#comm-email')?.value?.trim();
    const brief = form.querySelector('#comm-brief')?.value?.trim();

    // Clear previous error states
    form.querySelectorAll('.form-input, .form-textarea').forEach(el => el.classList.remove('error'));

    // Mandatory Field Validations with dedicated user alerts
    if (!name) {
      const input = form.querySelector('#comm-name');
      if (input) {
        input.classList.add('error');
        input.focus();
        input.addEventListener('input', () => input.classList.remove('error'), { once: true });
      }
      if (window.showToast) window.showToast('Please fill out your Full Name / Representative.');
      return;
    }

    if (!phone) {
      const input = form.querySelector('#comm-phone');
      if (input) {
        input.classList.add('error');
        input.focus();
        input.addEventListener('input', () => input.classList.remove('error'), { once: true });
      }
      if (window.showToast) window.showToast('Please fill out your Contact Number.');
      return;
    }

    const selectedPills = Array.from(
      form.querySelectorAll('#form-discipline-pills .filter-pill.active')
    ).map(p => p.getAttribute('data-val') || p.innerText.trim());
    
    if (selectedPills.length === 0) {
      if (window.showToast) window.showToast('Please select at least one discipline required.');
      return;
    }
    const disciplinesStr = selectedPills.join(', ');

    if (!brief) {
      const textarea = form.querySelector('#comm-brief');
      if (textarea) {
        textarea.classList.add('error');
        textarea.focus();
        textarea.addEventListener('input', () => textarea.classList.remove('error'), { once: true });
      }
      if (window.showToast) window.showToast('Please fill out your Project Objective & Desired Timeline.');
      return;
    }

    const timestamp = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'full',
      timeStyle: 'medium'
    });

    const structuredBrief = 
`==================================================================
WESTON DIGITAL — PROJECT ENQUIRY DOSSIER
==================================================================

1. CLIENT DOSSIER:
• Client / Representative : ${name}
• Contact Number         : ${phone}
• Email Address          : ${email || 'Not provided (Optional)'}
• Brand / Organization   : ${org || 'Not provided (Optional)'}
• Submission Timestamp   : ${timestamp} (IST)

2. ENQUIRY SPECIFICATION:
• Disciplines Required   : ${disciplinesStr}

3. PROJECT OBJECTIVE & BRIEF:
------------------------------------------------------------------
${brief}
------------------------------------------------------------------

==================================================================
WESTON DIGITAL STUDIO LLC • ATELIER DISPATCH
Target Mailbox : digitalweston@outlook.com
Studio Lines   : +91 98670 09590 / +91 92252 55941 (WhatsApp)
==================================================================`;

    const originalBtnText = submitBtn ? submitBtn.innerHTML : 'SUBMIT ENQUIRY ↗';

    // 1. Fire-and-forget Background Dispatch to digitalweston@outlook.com (instant UI, no waiting)
    fetch('https://formsubmit.co/ajax/digitalweston@outlook.com', {
      method: 'POST',
      keepalive: true,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        _subject: `[Weston Digital Enquiry] ${name}${org ? ' — ' + org : ''}`,
        _template: 'table',
        _captcha: 'false',
        _replyto: email || 'digitalweston@outlook.com',
        'Full Name': name,
        'Contact Number': phone,
        'Email Address': email || 'Not provided (Optional)',
        'Brand / Organization': org || 'Not provided (Optional)',
        'Disciplines Required': disciplinesStr,
        'Project Brief': brief,
        'Formatted Dossier': structuredBrief
      })
    })
      .then(res => res.json().catch(() => ({})).then(data => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (!ok || data.success === 'false' || data.success === false) {
          const fallbackBtn = document.getElementById('enquiry-outlook-fallback');
          const statusDot = document.getElementById('enquiry-status-dot');
          const statusLabel = document.getElementById('enquiry-status-label');
          if (fallbackBtn) fallbackBtn.style.display = 'inline-flex';
          if (statusDot) statusDot.style.background = '#c9933e';
          if (statusLabel) statusLabel.textContent = 'ENQUIRY STAGED — CLICK OPEN OUTLOOK WEB TO SEND';
        }
      })
      .catch(() => {
        const fallbackBtn = document.getElementById('enquiry-outlook-fallback');
        if (fallbackBtn) fallbackBtn.style.display = 'inline-flex';
      });

    // 2. Outlook Web fallback URL
    const mailtoSubject = encodeURIComponent(`[Project Enquiry] ${name}${org ? ' — ' + org : ''}`);
    const mailtoBody = encodeURIComponent(structuredBrief);
    const outlookWebUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=digitalweston@outlook.com&subject=${mailtoSubject}&body=${mailtoBody}`;

    // 3. WhatsApp notification URLs
    const waText = encodeURIComponent(`*New Project Enquiry — Weston Digital*\n\n*Client:* ${name}\n*Contact:* ${phone}\n*Email:* ${email || 'N/A'}\n*Brand:* ${org || 'N/A'}\n*Disciplines:* ${disciplinesStr}\n\n*Brief:* ${brief}`);
    const waUrl1 = `https://wa.me/919867009590?text=${waText}`;
    const waUrl2 = `https://wa.me/919225255941?text=${waText}`;

    // 4. Render Rich Feedback Receipt
    const feedbackEl = document.getElementById('home-commission-feedback');
    if (feedbackEl) {
      feedbackEl.style.display = 'block';
      feedbackEl.innerHTML = `
        <div style="background: var(--surface-inset, #F5F3EF); border: 1px solid var(--primary, #1A1A1A); border-radius: var(--radius-sm, 2px); padding: 1.5rem; animation: fadeIn 0.3s ease;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; border-bottom: 1px solid var(--hairline, rgba(0,0,0,0.1)); padding-bottom: 0.75rem; flex-wrap: wrap; gap: 0.5rem;">
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <span id="enquiry-status-dot" style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #2e7d32;"></span>
              <span id="enquiry-status-label" style="font-family: var(--font-label); font-size: 11px; font-weight: 700; letter-spacing: 0.1em; color: var(--primary);">
                ENQUIRY SENT DIRECTLY TO DIGITALWESTON@OUTLOOK.COM
              </span>
            </div>
            <span style="font-family: var(--font-mono, monospace); font-size: 10px; color: var(--text-muted);">
              REF: WD-${Date.now().toString().slice(-6)}
            </span>
          </div>

          <p style="font-size: 13px; line-height: 1.5; color: var(--on-surface); margin-bottom: 0.85rem;">
            Thank you, <strong>${name}</strong>. Your enquiry${org ? ` for <strong>${org}</strong>` : ''} has been sent directly to our Outlook inbox (<strong>digitalweston@outlook.com</strong>). If you'd also like to connect personally on DM, click a WhatsApp number below:
          </p>

          <div style="background: rgba(0,0,0,0.03); border: 1px solid var(--hairline); padding: 0.85rem 1rem; margin-bottom: 1.25rem; font-family: var(--font-mono, monospace); font-size: 11px; line-height: 1.6; color: var(--on-surface-variant); white-space: pre-wrap; max-height: 180px; overflow-y: auto;">
${structuredBrief}
          </div>

          <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center;">
            <a href="${outlookWebUrl}" id="enquiry-outlook-fallback" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="display: none; padding: 0.5rem 0.95rem; font-size: 10.5px; letter-spacing: 0.06em; text-decoration: none;">
              OPEN OUTLOOK WEB ↗
            </a>
            <a href="${waUrl1}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="padding: 0.55rem 1rem; font-size: 11px; letter-spacing: 0.08em; text-decoration: none; display: inline-flex; align-items: center; gap: 0.4rem;">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#25D366" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
              DM +91 98670 09590 ↗
            </a>
            <a href="${waUrl2}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="padding: 0.55rem 1rem; font-size: 11px; letter-spacing: 0.08em; text-decoration: none; display: inline-flex; align-items: center; gap: 0.4rem;">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#25D366" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
              DM +91 92252 55941 ↗
            </a>
            <button type="button" class="btn btn-secondary" id="copy-brief-btn" style="padding: 0.55rem 1rem; font-size: 11px; letter-spacing: 0.08em;">
              COPY DOSSIER
            </button>
          </div>
        </div>
      `;

      // Copy Dossier listener
      const copyBtn = document.getElementById('copy-brief-btn');
      if (copyBtn) {
        copyBtn.addEventListener('click', () => {
          navigator.clipboard.writeText(structuredBrief).then(() => {
            copyBtn.innerText = '✓ COPIED TO CLIPBOARD';
            setTimeout(() => { copyBtn.innerText = 'COPY DOSSIER'; }, 2500);
          }).catch(() => {
            if (window.showToast) window.showToast('Brief copied');
          });
        });
      }

      feedbackEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `✓ ENQUIRY DISPATCHED`;
      setTimeout(() => {
        submitBtn.innerHTML = originalBtnText;
      }, 3500);
    }

    if (window.showToast) {
      window.showToast(`Enquiry transmitted to digitalweston@outlook.com.`);
    }

    form.reset();
  };
}
