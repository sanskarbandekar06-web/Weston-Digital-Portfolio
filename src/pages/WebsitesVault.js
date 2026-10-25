/**
 * WESTON DIGITAL — WEBSITES VAULT (EXTENDED SECTION)
 * Displays the complete archive of digital platforms, e-commerce flagships,
 * and 3D web applications engineered by Weston Digital.
 * Features browser chrome mockups with dedicated picture hyperlinks and an exit option.
 */

import { renderAudioVisualizer, initAudioVisualizer } from '../components/AudioVisualizer.js';

export function renderWebsitesVaultPage() {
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
    },
    {
      id: 'the-ordinary-matrix-web',
      title: 'The Ordinary Bio-Active Formulation Matrix',
      client: 'THE ORDINARY CO.',
      category: 'Formulation Engine & E-Commerce',
      domain: 'theordinary.design',
      url: 'https://theordinary.com',
      image: '/assets/reels/active_peptide.jpg',
      description: 'Interactive chemical regimen builder and high-speed product catalog that matches skin types to active formulations with instant checkout.',
      techStack: ['React', 'Next.js', 'Algolia Search', 'GraphQL'],
      metrics: '4.8M Interactive Sessions • 0.12s Instant Search',
      builtScope: 'Interactive Regimen Matrix & UI'
    },
    {
      id: 'aurelia-scent-web',
      title: 'Aurélia Olfactory Scent Architecture',
      client: 'AURÉLIA HAUTE PARFUMERIE',
      category: 'Luxury Scent Finder & Flagship',
      domain: 'aurelia-fragrances.paris',
      url: 'https://instagram.com',
      image: '/assets/reels/solstice_scent.jpg',
      description: 'Sensory fragrance selector using subtle micro-animations and note spectrum visualizers to guide luxury shoppers to their signature perfume.',
      techStack: ['Next.js 15', 'Three.js', 'Framer Motion', 'Stripe'],
      metrics: '+240% Sample Box Sales • 99.8% Uptime',
      builtScope: 'Fragrance Selector & Editorial Storefront'
    }
  ];

  return `
    <main class="site-container" style="padding-top: 2rem; padding-bottom: 6rem;">
      <!-- Exit / Return to Main Landing Page Top Bar -->
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem; background: var(--surface-card); border: 1px solid var(--hairline); padding: 0.85rem 1.25rem; border-radius: var(--radius-sm); margin-bottom: 2.5rem;">
        <div style="display: flex; align-items: center; gap: 0.65rem; font-family: var(--font-label); font-size: 11px; color: var(--secondary);">
          <span style="color: #27c93f;">●</span>
          <span>WEBSITES VAULT // FULL ARCHIVE</span>
          <span style="color: var(--hairline-strong);">•</span>
          <span>${websitesList.length} PRODUCTION FLAGSHIPS</span>
        </div>

        <a href="#websites" onclick="window.exitToLandingPage('websites', event)" class="btn btn-secondary btn-sm" style="display: inline-flex; align-items: center; gap: 0.4rem;" title="Exit back to main landing page">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          <span>← EXIT TO MAIN LANDING PAGE</span>
        </a>
      </div>

      <!-- Page Header -->
      <div style="margin-bottom: 3rem;">
        <span class="label-md" style="color: var(--secondary);">DIGITAL ARCHITECTURE // EXTENDED ARCHIVE</span>
        <h1 class="display-lg" style="margin-top: 0.35rem; margin-bottom: 0.5rem;">
          ALL WEBSITES WE BUILD
        </h1>
        <p class="body-lg" style="max-width: 680px; color: var(--on-surface-variant);">
          Every web platform built by Weston Digital is tailored for extreme performance, aesthetic excellence, and high conversion. Click on any preview picture to launch the experience.
        </p>
      </div>

      <!-- Websites Grid with Sleek Browser Mockup Chrome -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 2rem; margin-bottom: 4rem;">
        ${websitesList.map(site => `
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

      <!-- Interactive WebGL Audio Synthesizer Showcase -->
      <div style="background-color: var(--surface-card); border: 1px solid var(--hairline); border-radius: var(--radius-sm); padding: 2rem; margin-bottom: 4rem;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.25rem;">
          <div>
            <span class="label-sm" style="color: var(--secondary);">INTERACTIVE DEMONSTRATION // WEB AUDIO & GLSL</span>
            <h3 class="headline-md" style="margin-top: 0.25rem;">AURA SPATIAL SOUNDWORKS ACOUSTIC SIMULATOR</h3>
            <p class="body-sm" style="margin-top: 0.25rem; max-width: 600px;">
              Test the real-time audio waveform engine we engineered for Aura Acoustic Systems. Click Play to modulate harmonic frequencies and spatial resonances.
            </p>
          </div>
          <a href="#/case-study/aura-soundworks" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            READ FULL CASE STUDY ↗
          </a>
        </div>

        <!-- Synthesizer Canvas Component -->
        <div style="margin-top: 1rem;">
          ${renderAudioVisualizer()}
        </div>
      </div>

      <!-- Bottom Exit Bar -->
      <footer style="text-align: center; padding-top: 3rem; border-top: 1px solid var(--hairline); margin-top: 4rem;">
        <p class="body-md" style="margin-bottom: 1.5rem; color: var(--text-muted);">
          Ready to return to the landing page?
        </p>
        <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
          <a href="#websites" onclick="window.exitToLandingPage('websites', event)" class="btn btn-primary btn-lg" style="display: inline-flex; align-items: center; gap: 0.5rem;">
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

export function initWebsitesVaultEvents() {
  initAudioVisualizer();
}
