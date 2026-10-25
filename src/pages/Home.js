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
import { PROJECTS } from '../data/projects.js';
import { SPRINT_CADENCE } from '../data/services.js';
import { CMS_SCHEMA_DEFINITIONS } from '../data/cmsSchema.js';
import { LANDING_PAGE_REELS } from '../data/reels.js';

export function renderHomePage() {
  const featuredAura = PROJECTS.find(p => p.id === 'aura-soundworks') || PROJECTS[0];

  const websitesList = [
    {
      id: 'aura-soundworks-web',
      title: 'Aura Spatial Soundworks Flagship',
      client: 'AURA SYSTEMS CPH',
      category: 'Headless E-Commerce & 3D WebGL',
      domain: 'aurasoundworks.studio',
      url: '#/case-study/aura-soundworks',
      image: '/assets/projects/aura_speaker.jpg',
      description: 'Next.js 15 flagship e-commerce platform integrating real-time 3D WebGL acoustic simulations, custom audio equalizers, and sub-second headless checkout.',
      techStack: ['Next.js 15', 'Three.js / WebGL', 'Shopify Storefront API', 'Tailwind'],
      metrics: '0.42s WebGL Latency • +312% Growth',
      builtScope: 'Full Web Architecture & 3D Audio Visualizer'
    },
    {
      id: 'nera-objects-web',
      title: 'Nera Objects Tactile Atelier',
      client: 'NERA OBJECTS MILANO',
      category: 'High-Fashion Ceramic Archive',
      domain: 'nera-objects.milano',
      url: '#/case-study/nera-ceramics',
      image: '/assets/projects/nera_ceramic.jpg',
      description: 'Architectural ceramic catalog designed with smooth-momentum pan-and-zoom galleries, tactile typography, and multi-currency global shipping.',
      techStack: ['Next.js App Router', 'Framer Motion', 'Sanity CMS', 'Stripe'],
      metrics: '100/100 Lighthouse • 60 FPS Canvas',
      builtScope: 'Frontend Architecture & Tactile Interactions'
    },
    {
      id: 'rhode-skin-web',
      title: 'Rhode Skin High-Velocity Drop Engine',
      client: 'RHODE SKIN',
      category: 'Flash-Drop E-Commerce Platform',
      domain: 'rhodeskin.com',
      url: 'https://rhodeskin.com',
      image: '/assets/projects/peptide_glaze.jpg',
      description: 'High-concurrency flash drop storefront engineered to process 120,000 simultaneous checkouts during viral peptide drops without queue bottlenecks.',
      techStack: ['Next.js 15', 'Cloudflare Edge', 'Redis Cache', 'Shopify Plus'],
      metrics: '120k Concurrent Users • 90ms Edge Response',
      builtScope: 'Drop Infrastructure & Checkout Optimization'
    },
    {
      id: 'velo-urban-web',
      title: 'Velo Urban Commuter Engine',
      client: 'VELO URBAN MOBILITY',
      category: 'Interactive 3D Configurator',
      domain: 'velomoto.design',
      url: '#/case-study/velo-urban-mobility',
      image: '/assets/projects/velo_urban.jpg',
      description: 'Interactive real-time commuter customizer with monospaced engineering specifications, carbon calculation telemetry, and direct bespoke ordering.',
      techStack: ['Three.js', 'React', 'TypeScript', 'Tailwind'],
      metrics: '+142% Conversion • 4.8M Impressions',
      builtScope: 'Web Engineering & 3D Customizer'
    },
    {
      id: 'maison-chroma-web',
      title: 'Maison Chroma Runway & Atelier',
      client: 'MAISON CHROMA PARIS',
      category: 'Digital Runway & Ready-to-Wear',
      domain: 'maisonchroma.paris',
      url: 'https://maisonchroma.paris',
      image: '/assets/reels/chroma_ss25.jpg',
      description: 'High-fashion digital runway lookbook featuring synchronized HLS video streaming, fluid editorial transitions, and instant pre-order collection access.',
      techStack: ['Next.js', 'GSAP ScrollTrigger', 'HLS Video', 'Shopify'],
      metrics: '14.2M Video Impressions • 3.8m Session Immersion',
      builtScope: 'Full Digital Runway Storefront'
    },
    {
      id: 'issey-monograph-web',
      title: 'Atelier Monograph Editorial Archive',
      client: 'ISSEY MIYAKE ARCHIVE',
      category: 'Editorial Monospace Journal',
      domain: 'ateliermonograph.press',
      url: 'https://ateliermonograph.press',
      image: '/assets/projects/manifesto_journal.jpg',
      description: 'Monospaced typographical publication with dynamic font scaling, reader dark mode, and ultra-fast static generation for archival retrospectives.',
      techStack: ['Next.js App Router', 'CSS Grid Systems', 'Sanity Atelier'],
      metrics: '82% Read Completion • 0.3s Page Switch',
      builtScope: 'Digital Journal Architecture'
    }
  ];

  return `
    <main id="main-content">
      <!-- HERO SECTION -->
      <section class="hero-editorial" id="hero" aria-label="Weston Digital Collective Hero">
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

          <!-- Hero Display Typography -->
          <div class="hero-title-area">
            <span class="hero-script-flourish">the core creative squad</span>
            <h1 class="display-xl hero-display-title">
              COLLECTIVE PORTFOLIO
            </h1>
          </div>

          <!-- 4-Person Principal Hero Grid in Exact Sequence (Directly targeted by MEMBERS nav) -->
          <div class="hero-principals-grid" id="members">
            ${renderPrincipalCards()}
          </div>
        </div>
      </section>

      <!-- SECTION 01 // WEBSITES -->
      <section class="section-works-archive" id="websites" aria-labelledby="heading-websites" style="padding-top: 5rem; padding-bottom: 5rem; border-top: 1px solid var(--hairline);">
        <div class="site-container">
          <div class="works-header-row" style="margin-bottom: 2.5rem;">
            <div>
              <span class="label-md" style="color: var(--secondary);">SECTION 01 // DIGITAL ARCHITECTURE & PLATFORMS</span>
              <h2 class="display-lg" id="heading-websites">WEBSITES WE BUILD</h2>
              <p class="body-sm" style="color: var(--text-muted); margin-top: 0.35rem; max-width: 600px;">
                Every website is engineered for speed, immersion, and conversion. Click on any dedicated website preview to launch the live platform experience in another tab.
              </p>
            </div>

            <div style="font-family: var(--font-label); font-size: 11px; color: var(--secondary); display: flex; align-items: center; gap: 0.5rem;">
              <span>● CLICK PREVIEW PICTURE TO OPEN WEBSITE IN NEW TAB ↗</span>
            </div>
          </div>

          <!-- Websites Grid (Featured 4 Websites) with Sleek Browser Mockup Chrome -->
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 2rem; margin-bottom: 2rem;">
            ${websitesList.slice(0, 4).map(site => `
              <a href="${site.url}" target="_blank" rel="noopener noreferrer" class="website-browser-frame picture-hyperlink-wrap" title="Launch ${site.title} in a new tab">
                <!-- Browser Top Header Bar -->
                <div class="browser-header-bar">
                  <div class="browser-dot red"></div>
                  <div class="browser-dot yellow"></div>
                  <div class="browser-dot green"></div>
                  <div class="browser-url-pill">
                    https://${site.domain} ↗
                  </div>
                  <span style="font-family: var(--font-label); font-size: 9px; color: var(--text-muted); margin-left: auto;">
                    SECURE SSL
                  </span>
                </div>

                <!-- Dedicated Picture Hyperlink Wrap -->
                <div class="picture-hyperlink-wrap" style="aspect-ratio: 16 / 10;">
                  <img src="${site.image}" alt="${site.title} live interface preview" class="picture-hyperlink-img" loading="lazy">
                  <div class="picture-hover-tag">
                    <span class="picture-hover-btn">VISIT LIVE WEBSITE ↗</span>
                  </div>
                  <span class="badge-chip badge-chip-dark" style="position: absolute; top: 0.75rem; right: 0.75rem; z-index: 2;">
                    ${site.category}
                  </span>
                </div>

                <!-- Website Details & Scope -->
                <div style="padding: 1.5rem; display: flex; flex-direction: column; flex-grow: 1;">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
                    <span class="label-sm" style="color: var(--secondary); font-size: 10px;">${site.client}</span>
                    <span class="badge-chip badge-chip-accent" style="font-size: 9px;">LIVE SYSTEM</span>
                  </div>

                  <h3 class="headline-sm" style="margin-bottom: 0.5rem; font-size: 19px;">
                    ${site.title} ↗
                  </h3>

                  <p class="body-sm" style="line-height: 1.5; margin-bottom: 1rem; color: var(--on-surface-variant); font-size: 13px;">
                    ${site.description}
                  </p>

                  <div style="display: flex; flex-wrap: wrap; gap: 0.35rem; margin-bottom: 1.25rem;">
                    ${site.techStack.map(t => `<span class="badge-chip">${t}</span>`).join('')}
                  </div>

                  <div style="margin-top: auto; padding-top: 0.75rem; border-top: 1px solid var(--hairline-subtle); display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-family: var(--font-label); font-size: 10px; color: var(--text-muted);">${site.metrics}</span>
                    <span class="btn btn-secondary btn-sm" style="padding: 0.35rem 0.75rem; font-size: 10px;">
                      LAUNCH ↗
                    </span>
                  </div>
                </div>
              </a>
            `).join('')}
          </div>

          <!-- View More Websites Redirect Button -->
          <div style="text-align: center; margin-top: 2rem;">
            <a href="#/websites-vault" class="btn btn-secondary btn-lg" style="display: inline-flex; align-items: center; gap: 0.75rem;">
              <span>VIEW MORE WEBSITES (ALL WEBSITES WE BUILD)</span>
              <span>↗</span>
            </a>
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
                <!-- Continuously playing silent video from start -->
                <video src="${reel.videoSrc}" autoplay loop muted playsinline preload="auto" class="phone-media-video"></video>
                <div class="phone-overlay-gradient"></div>

                <!-- Top sound & preview badges -->
                <div style="position: absolute; top: 1.25rem; left: 0.75rem; right: 0.75rem; display: flex; justify-content: space-between; align-items: center; z-index: 5;">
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
                  <div style="display: flex; justify-content: space-between; align-items: center; font-family: var(--font-label); font-size: 9px; color: rgba(255,255,255,0.7); border-top: 1px solid rgba(255,255,255,0.15); padding-top: 0.4rem; margin-top: 0.4rem;">
                    <span>CLICK TO ENLARGE WITH SOUND</span>
                    <span>${reel.views} ↗</span>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>

          <!-- View More Reels Redirect Button -->
          <div style="text-align: center; margin-top: 3rem;">
            <a href="#/reels-vault" class="btn btn-dark btn-lg" style="display: inline-flex; align-items: center; gap: 0.75rem; border: 1px solid rgba(255,255,255,0.25);">
              <span>VIEW MORE REELS (9:16 CINEMA VAULT)</span>
              <span>↗</span>
            </a>
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; margin-top: 2.5rem; padding-top: 1.5rem; border-top: 1px solid var(--hairline-dark);">
            <div style="font-family: var(--font-label); font-size: 11px; letter-spacing: 0.1em; color: #a9a29c;">
              ALL COMMERCIAL FOOTAGE AT 4K 60P / STEREO AUDIO MASTERING
            </div>
            <a href="#/reels-vault" class="btn btn-dark btn-sm">
              EXPLORE FULL REEL VAULT ↗
            </a>
          </div>
        </div>
      </section>

      <!-- SECTION 03 // CLIENTS -->
      <section class="section-works-archive" id="clients" aria-labelledby="heading-clients" style="padding-top: 5rem; padding-bottom: 5rem; border-top: 1px solid var(--hairline);">
        <div class="site-container">
          <div class="works-header-row" style="margin-bottom: 2.5rem;">
            <div>
              <span class="label-md" style="color: var(--secondary);">SECTION 03 // CLIENT PARTNERSHIPS</span>
              <h2 class="display-lg" id="heading-clients">OUR CLIENTS & BRANDS WE SERVE</h2>
              <p class="body-sm" style="color: var(--text-muted); margin-top: 0.35rem; max-width: 600px;">
                Click any client picture to open their complete portfolio dossier in another tab, detailing what we did for them and what we are handling through interactive picture hyperlinks.
              </p>
            </div>

            <div style="font-family: var(--font-label); font-size: 11px; color: var(--secondary); display: flex; align-items: center; gap: 0.5rem;">
              <span>● CLICK PICTURE TO OPEN DOSSIER IN NEW TAB ↗</span>
            </div>
          </div>

          <!-- Clients Roster Grid (Featured 4 Clients) -->
          <div class="client-roster-grid">
            ${CLIENTS.slice(0, 4).map(client => `
              <a href="#/client/${client.slug}" class="client-card" title="Open ${client.name} dossier">
                <!-- Dedicated Picture Hyperlink Wrap -->
                <div class="picture-hyperlink-wrap" style="aspect-ratio: 16 / 10;">
                  <img src="${client.heroImage}" alt="${client.name} partnership visual" class="picture-hyperlink-img" loading="lazy">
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
                    <span class="label-sm" style="color: var(--text-muted); display: block; margin-bottom: 0.35rem; font-size: 10px;">WHAT WE HANDLE:</span>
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
                    <span>VIEW WORKS & HANDLING</span>
                    <span>↗</span>
                  </div>
                </div>
              </a>
            `).join('')}
          </div>

          <!-- View More Clients Redirect Button -->
          <div style="text-align: center; margin-top: 3rem;">
            <a href="#/clients-vault" class="btn btn-secondary btn-lg" style="display: inline-flex; align-items: center; gap: 0.75rem;">
              <span>VIEW MORE CLIENTS (EXPLORE ALL ${CLIENTS.length} BRANDS)</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <!-- SECTION 04 // WORKFLOW & CADENCE -->
      <section class="section-services-cadence" id="services-workflow" aria-labelledby="heading-cadence">
        <div class="site-container">
          <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 1rem;">
            <div>
              <span class="label-md" style="color: var(--secondary);">SECTION 04 // RIGOROUS PRODUCTION</span>
              <h2 class="display-lg" id="heading-cadence">CREATIVE WORKFLOW & DELIVERY CADENCE</h2>
            </div>
            <span class="label-sm" style="color: var(--text-muted);">TYPICAL SPRINT CYCLE TIME: 8 TO 12 WEEKS</span>
          </div>

          <div class="cadence-steps-grid">
            ${SPRINT_CADENCE.map(step => `
              <div class="cadence-step-card">
                <div style="display: flex; justify-content: space-between; align-items: baseline;">
                  <span class="step-num">${step.phase.replace('PHASE ', '')}</span>
                  <span class="badge-chip">${step.weeks}</span>
                </div>
                <h3 class="headline-sm">${step.title}</h3>
                <p class="body-sm">${step.description}</p>
                <div style="margin-top: auto; padding-top: 0.75rem; border-top: 1px solid var(--hairline-subtle); font-family: var(--font-label); font-size: 10px; color: var(--secondary); font-weight: 600;">
                  ${step.milestone}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- SECTION 05 // CONTACT / COMMISSION INTAKE -->
      <section class="section-contact-commission" id="commission-intake" aria-labelledby="heading-commission">
        <div class="site-container">
          <div class="commission-box">
            <div>
              <span class="label-md" style="color: var(--secondary);">SECTION 05 // COMMISSIONS</span>
              <h2 class="display-lg" id="heading-commission" style="margin: 0.5rem 0 1.25rem;">
                INITIATE A PROJECT COMMISSION
              </h2>
              <p class="body-lg" style="margin-bottom: 1.5rem;">
                We accept focused engagements per quarter to ensure direct access to our core craftsmen across web, marketing, video, and social.
              </p>

              <div style="display: flex; flex-direction: column; gap: 0.75rem; font-family: var(--font-label); font-size: 11px; color: var(--on-surface-variant);">
                <div>
                  <strong>STUDIO BASE:</strong> Weston Digital Atelier
                </div>
                <div>
                  <strong>CORE CRAFTSMEN:</strong> Sanskar Bandekar, Durwank Parab, Amey Dalvi, Parth Patil
                </div>
                <div>
                  <strong>RESPONSE TIME:</strong> Direct Principal Response in &lt; 24h
                </div>
                <div>
                  <strong>DIRECT LINE:</strong> <a href="mailto:inquire@westondigital.studio" style="color: var(--primary); text-decoration: underline;">inquire@westondigital.studio</a>
                </div>
              </div>
            </div>

            <!-- Interactive Commission Form -->
            <form id="home-commission-form" onsubmit="event.preventDefault(); window.handleCommissionSubmit(this);">
              <div style="margin-bottom: 1.25rem;">
                <label class="form-label" style="display: block; margin-bottom: 0.5rem;">1. SELECT DISCIPLINES REQUIRED</label>
                <div class="filter-bar" id="form-discipline-pills">
                  <button type="button" class="filter-pill active" data-val="Full Flagship Dev">FULL FLAGSHIP DEV</button>
                  <button type="button" class="filter-pill" data-val="Web Development">WEB DEVELOPMENT</button>
                  <button type="button" class="filter-pill" data-val="9:16 Kinetic Video">9:16 KINETIC REELS</button>
                  <button type="button" class="filter-pill" data-val="Social Media & Marketing">SOCIAL MEDIA & MARKETING</button>
                </div>
              </div>

              <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 1rem;">
                <div class="form-group">
                  <label class="form-label" for="comm-name">FULL NAME / REPRESENTATIVE</label>
                  <input type="text" id="comm-name" class="form-input" placeholder="e.g. Maya Thorne" required>
                </div>

                <div class="form-group">
                  <label class="form-label" for="comm-org">BRAND / ORGANIZATION</label>
                  <input type="text" id="comm-org" class="form-input" placeholder="e.g. Atelier Nera" required>
                </div>
              </div>

              <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 1rem;">
                <div class="form-group">
                  <label class="form-label" for="comm-email">DIRECT EMAIL ADDRESS</label>
                  <input type="email" id="comm-email" class="form-input" placeholder="maya@ateliernora.com" required>
                </div>

                <div class="form-group">
                  <label class="form-label" for="comm-budget">ESTIMATED PROJECT INVESTMENT</label>
                  <select id="comm-budget" class="form-select">
                    <option value="$45,000 - $80,000 (Standard)">$45,000 - $80,000 (Standard)</option>
                    <option value="$80,000 - $150,000 (Flagship)">$80,000 - $150,000 (Flagship)</option>
                    <option value="$150,000+ (Full Suite)">$150,000+ (Full Suite)</option>
                    <option value="Monthly Retainer ($25k/mo)">Monthly Retainer ($25k/mo)</option>
                  </select>
                </div>
              </div>

              <div class="form-group" style="margin-bottom: 1.5rem;">
                <label class="form-label" for="comm-brief">PROJECT OBJECTIVE & DESIRED TIMELINE</label>
                <textarea id="comm-brief" class="form-textarea" rows="4" placeholder="Describe your brand challenge, key timeline milestones, and deliverables envisioned..." required></textarea>
              </div>

              <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
                <button type="submit" class="btn btn-primary btn-lg">
                  SUBMIT COMMISSION INQUIRY ↗
                </button>
                <span class="label-sm" style="color: var(--text-muted);">
                  DIRECT RESPONSE IN &lt; 24H
                </span>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  `;
}

function renderPrincipalCards() {
  return TEAM_MEMBERS.map(m => `
    <article class="principal-hero-card" data-member="${m.id}" onclick='window.openMemberModal("${m.id}")' onkeydown='if(event.key==="Enter"||event.key===" "){event.preventDefault();window.openMemberModal("${m.id}");}' style="cursor: pointer;" role="button" tabindex="0" aria-label="Open ${m.name}'s profile dossier" title="Click to open ${m.name}'s profile">
      <div class="principal-card-header">
        <span>${m.code}</span>
        <span>${m.tenure}</span>
      </div>

      <div class="principal-img-wrap">
        <img src="${m.photo}" alt="${m.name} - ${m.role}" class="principal-portrait" loading="eager">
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

export function initHomeEvents() {
  const previewVideos = document.querySelectorAll('#reels .phone-media-video');

  previewVideos.forEach(v => {
    v.muted = true;
    v.playsInline = true;

    const startPlay = () => {
      v.muted = true;
      const p = v.play();
      if (p !== undefined) {
        p.catch(() => {});
      }
    };

    startPlay();
    v.addEventListener('loadeddata', startPlay, { once: true });
    v.addEventListener('canplay', startPlay, { once: true });
  });

  // Keep videos looping smoothly whenever near the reels section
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
        }
      });
    }, { rootMargin: '400px 0px', threshold: 0 });

    reelsObserver.observe(reelsSection);
  }

  // Commission Form Discipline Selector Pills
  const formPills = document.querySelectorAll('#form-discipline-pills .filter-pill');
  formPills.forEach(pill => {
    pill.addEventListener('click', () => {
      pill.classList.toggle('active');
    });
  });

  // Form Submission Handler
  window.handleCommissionSubmit = (form) => {
    const name = form.querySelector('#comm-name').value;
    const org = form.querySelector('#comm-org').value;
    const email = form.querySelector('#comm-email').value;
    const brief = form.querySelector('#comm-brief').value;

    if (!name || !email || !brief) {
      if (window.showToast) window.showToast('Please fill out all required fields.');
      return;
    }

    if (window.showToast) {
      window.showToast(`Thank you, ${name}. Project commission received for ${org}. Direct studio response in < 24h.`);
    }

    form.reset();
  };
}
