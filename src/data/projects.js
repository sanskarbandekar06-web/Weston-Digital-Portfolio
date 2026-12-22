/**
 * WESTON DIGITAL — PROJECT ARCHIVE DATA LAYER
 * Structured records matching the approved Stitch designs and works archive.
 */

/**
 * WEBSITES & DIGITAL SYSTEMS — APPROVED PRODUCTION PROJECTS
 * Unified roster of live websites and desktop software systems engineered by Weston Digital.
 */
export const DIGITAL_SYSTEMS_PROJECTS = [
  {
    id: 'medimesh',
    name: 'MEDIMESH',
    title: 'Medimesh Healthcare Unified Platform',
    type: 'website',
    category: 'WEBSITE DEVELOPMENT',
    subcategory: 'Healthcare Platform',
    badge: 'WEBSITE DEVELOPMENT',
    statusBadge: 'LIVE SYSTEM',
    description: 'Healthcare unified platform for India',
    longDescription: 'A unified digital healthcare platform designed to streamline medical workflows, patient interactions, and healthcare access across India.',
    url: 'https://medimesh-platform.vercel.app/',
    domain: 'medimesh-platform.vercel.app',
    ctaLabel: 'LIVE WEBSITE ↗',
    photos: [
      '/assets/projects/Medimesh/Medimesh 1.webp',
      '/assets/projects/Medimesh/Medimesh 2.webp',
      '/assets/projects/Medimesh/Medimesh 3.webp',
      '/assets/projects/Medimesh/Medimesh 4.webp'
    ],
    techStack: ['Next.js / React', 'Vercel Edge', 'Responsive UI', 'Healthcare UX'],
    scope: 'Unified Healthcare Web Platform',
    metrics: 'Unified Health Network • Vercel Deploy'
  },
  {
    id: 'lexcc',
    name: 'LEXCC',
    title: 'Lexcc Digital E-Commerce Storefront',
    type: 'website',
    category: 'WEBSITE DEVELOPMENT',
    subcategory: 'E-Commerce Platform',
    badge: 'WEBSITE DEVELOPMENT',
    statusBadge: 'LIVE SYSTEM',
    description: 'Ecomerece website',
    longDescription: 'A refined digital e-commerce storefront engineered for modern retail, seamless catalog browsing, and an intuitive, customer-centric checkout experience.',
    url: 'https://www.lexcc.in/',
    domain: 'lexcc.in',
    ctaLabel: 'LIVE WEBSITE ↗',
    photos: [
      '/assets/projects/Lexcc/Lexcc 1.webp',
      '/assets/projects/Lexcc/Lexcc 2.webp',
      '/assets/projects/Lexcc/Lexcc 3.webp',
      '/assets/projects/Lexcc/Lexcc 4.webp'
    ],
    techStack: ['E-Commerce Engine', 'Product Catalog', 'Payment Gateway', 'Responsive Design'],
    scope: 'Full E-Commerce Web Architecture',
    metrics: 'Active Storefront • Secure Direct Checkout'
  },
  {
    id: 'coldingrod',
    name: 'COLDINGROD',
    title: 'Coldingrod Startup Growth & Lead Platform',
    type: 'website',
    category: 'WEBSITE DEVELOPMENT',
    subcategory: 'Lead Management & Startups',
    badge: 'WEBSITE DEVELOPMENT',
    statusBadge: 'LIVE SYSTEM',
    description: 'Unified Platform for startups and small scale businesses to find leads and manage it',
    longDescription: 'A purpose-built lead discovery and pipeline management application enabling startups and small enterprises to identify high-intent leads and accelerate business acquisition.',
    url: 'https://coldingrod.vercel.app/login',
    domain: 'coldingrod.vercel.app',
    ctaLabel: 'LIVE WEBSITE ↗',
    photos: [
      '/assets/projects/Coldingrod/Coldingrod 1.webp',
      '/assets/projects/Coldingrod/Coldingrod 2.webp',
      '/assets/projects/Coldingrod/Coldingrod 3.webp',
      '/assets/projects/Coldingrod/Coldingrod 4.webp'
    ],
    techStack: ['Lead Management', 'CRM Dashboard', 'Startup Pipeline', 'Vercel Deployment'],
    scope: 'Lead Discovery & Business Growth Platform',
    metrics: 'Direct Lead Sourcing • High-Efficiency Pipeline'
  },
  {
    id: 'business-erp',
    name: 'BUSINESS ERP MANAGEMENT SYSTEM',
    title: 'Business ERP Management System',
    type: 'software',
    category: 'DESKTOP SOFTWARE / BUSINESS AUTOMATION',
    subcategory: 'Desktop Software / Business Automation',
    badge: 'DESKTOP SOFTWARE / BUSINESS AUTOMATION',
    statusBadge: 'DESKTOP .EXE',
    description: 'A streamlined business management solution designed to simplify daily operations, manage transactions, track customer accounts and maintain financial records through a unified desktop interface.',
    longDescription: 'A purpose-built business management solution engineered as a standalone Windows desktop software. Designed to replace fragmented paper records and clunky spreadsheets, this solution unifies sales, purchases, payment reconciliation, customer accounts, and real-time ledger accounting into a fast, responsive, and distraction-free interface.',
    url: null,
    domain: 'Desktop Application (Windows Executable)',
    ctaLabel: 'VIEW PROJECT ↗',
    photos: [
      '/assets/projects/Business erp Software/Business erp Software 1.webp',
      '/assets/projects/Business erp Software/Business erp Software 2.webp',
      '/assets/projects/Business erp Software/Business erp Software 3.webp',
      '/assets/projects/Business erp Software/Business erp Software 4.webp'
    ],
    capabilities: [
      'Sales Management',
      'Purchase Management',
      'Quick Payment Recording',
      'Customer Account Management',
      'Outstanding & Remaining Balance Tracking',
      'Transaction History',
      'Opening Balance Management'
    ],
    techStack: [
      'Windows Executable (.exe)',
      'Desktop Native Architecture',
      'High-Speed Local Relational Storage',
      'Real-Time Balance Ledger',
      'Offline-First Data Isolation'
    ],
    specs: [
      { label: 'Form Factor', value: 'Windows Desktop Executable (.exe)' },
      { label: 'Deployment', value: 'Standalone Workstation Installation' },
      { label: 'Database Architecture', value: 'Local Relational Store (Zero Cloud Lag)' },
      { label: 'Financial Computation', value: 'Instantaneous Ledger & Balance Reconciliation' }
    ],
    scope: 'Desktop Business Operations & Financial Management',
    metrics: 'Offline-First • Real-Time Ledger Balance',
    hasProjectDetail: true
  }
];

export const PROJECTS = [
  {
    id: 'aura-soundworks',
    slug: 'aura-soundworks',
    title: 'AURA SPATIAL SOUNDWORKS',
    headline: 'Acoustic Haute Horlogerie',
    client: 'Aura Systems (CPH)',
    clientEntity: 'Nordic Audio Atelier',
    category: 'Web & Systems',
    categories: ['Websites', 'Web & Systems', 'Brand Identity', 'Campaigns'],
    timeline: '12-Week Sprint',
    releaseCycle: 'Autumn 2026',
    scopeDiscipline: 'Headless Web Flagship & Spatial 3D Visualizer',
    description: 'Complete digital re-architecture for a Scandinavian acoustic hardware brand, integrating Three.js 3D acoustic simulation and Redflow headless checkout.',
    longDescription: 'For over a decade, Copenhagen’s Aura Acoustic Systems engineered studio-grade monitors prized strictly by acoustic purists and mastering engineers. Their digital presence, however, was anchored in cumbersome technical PDFs and sterile hardware tables. We orchestrated a complete brand inversion: from fragmented hardware vendor to high-fidelity cultural atelier. By building a custom real-time WebGL waveform renderer paired with headless Shopify checkout, the online platform functions as both an audiophile gallery and a frictionless e-commerce environment.',
    image: '/assets/projects/aura_speaker.jpg',
    billboardImage: '/assets/projects/shibuya_billboard.jpg',
    contributors: [
      { name: 'Parth Patil', role: 'Web Architecture' },
      { name: 'Amey Dalvi', role: 'Marketing Head' },
      { name: 'Sanskar Bandekar', role: 'Web & Audio Dev' },
      { name: 'Durwank Parab', role: 'Social & Video' }
    ],
    primaryTech: ['Next.js 15 App Router', 'Three.js / GLSL', 'Shopify Storefront API', 'Sanity Studio Atelier', 'Web Audio API'],
    telemetry: {
      stat1: { val: '+312%', label: 'Audience Uptake (EMEA)' },
      stat2: { val: '4.8M', label: 'Audio Enthusiast Reach' },
      stat3: { val: '0.42s', label: 'Median Latency (WebGL)' },
      stat4: { val: '99.4%', label: 'System Stability' }
    },
    benchmarks: {
      conversionVelocity: '+142%',
      sessionImmersion: '4m 12s',
      collectorRetention: '38%',
      audioCompletion: '82%'
    },
    specs: [
      { param: 'Largest Contentful Paint (LCP)', legacy: '3.8 seconds', weston: '0.64 seconds', delta: '82% Reduction' },
      { param: 'WebGL Frame Stability', legacy: 'Unstable / Fallback Only', weston: 'Locked 60 FPS (Mobile & Web)', delta: 'Hardware Accelerated' },
      { param: 'Checkout Time-to-Interaction', legacy: '4.2 seconds', weston: '0.31 seconds', delta: '92% Faster' },
      { param: 'Global Edge CDN Hit Ratio', legacy: '61.4%', weston: '98.2% Edge Cache', delta: '+37.3% Cache Velocity' }
    ],
    featured: true,
    hasCaseStudy: true,
    placeholderNotice: 'Note: Aura Soundworks is the approved Stitch design reference case study. All brand metrics and architecture represent illustrative showcase benchmarks.'
  },
  {
    id: 'velo-urban-mobility',
    slug: 'velo-urban-mobility',
    title: 'VELO URBAN MOBILITY',
    headline: 'Identity & Packaging Codex',
    client: 'Velo Moto Ltd',
    clientEntity: 'Urban Electric Mobility',
    category: 'Brand Identity',
    categories: ['Brand Identity', 'Campaigns'],
    timeline: '6-Week Sprint',
    releaseCycle: 'Summer 2026',
    scopeDiscipline: 'Brand Architecture & Custom Monospaced Type Specimen',
    description: 'Redesigning modern commuter ethics. Custom monospaced typography, sustainable packaging systems, and digital unboxing narrative.',
    longDescription: 'Velo required a complete brand elevation to appeal to design-forward metropolitan commuters. Weston Digital designed a custom geometric monospaced typeface (Velo Mono), crafted tactile debossed physical unboxing collateral on recycled stone paper, and launched an interactive typography lookbook.',
    image: '/assets/projects/velo_branding.jpg',
    contributors: [
      { name: 'Parth Patil', role: 'Identity Design' },
      { name: 'Amey Dalvi', role: 'Web Specimen' }
    ],
    primaryTech: ['Glyphs', 'Figma', 'Munken Paper Specs', 'React'],
    telemetry: {
      stat1: { val: '+340%', label: 'Organic Impressions' },
      stat2: { val: '100%', label: 'FSC Certified Stock' },
      stat3: { val: '4.9★', label: 'Unboxing Rating' },
      stat4: { val: '22K', label: 'Specimen Downloads' }
    },
    featured: true,
    hasCaseStudy: true,
    placeholderNotice: 'Showcase design project for brand identity & packaging.'
  },
  {
    id: 'nera-objects',
    slug: 'nera-objects',
    title: 'NERA OBJECTS 3D FLAGSHIP',
    headline: 'Sculptural Artifacts in Real-Time WebGL',
    client: 'Nera Ceramic Atelier',
    clientEntity: 'High-End Brutalist Ceramics',
    category: 'Web & Systems',
    categories: ['Websites', 'Web & Systems'],
    timeline: '8-Week Sprint',
    releaseCycle: 'Winter 2026',
    scopeDiscipline: 'Interactive 3D Configurator & Headless Medusa Store',
    description: 'Interactive 3D spatial artifact showcase featuring customized material shaders, raw clay light dynamics, and tactile sound cues on interaction.',
    longDescription: 'Nera Objects creates bespoke, brutalist stoneware artifacts. To sell one-of-a-kind art pieces globally, we crafted a high-precision WebGL photorealistic viewer with custom glTF compression, enabling collectors to inspect hand-carved stone striations down to the millimeter in real-time on any mobile device.',
    image: '/assets/projects/nera_urn.jpg',
    contributors: [
      { name: 'Parth Patil', role: 'Web Architecture' },
      { name: 'Sanskar Bandekar', role: 'Interactive 3D Dev' }
    ],
    primaryTech: ['Three.js', 'Medusa.js', 'Next.js 15', 'GLSL Shaders'],
    telemetry: {
      stat1: { val: '60 FPS', label: 'Fluid WebGL Loop' },
      stat2: { val: '1.2MB', label: 'Compressed glTF Size' },
      stat3: { val: '+188%', label: 'High-Ticket Cart Value' },
      stat4: { val: '0.38s', label: 'Interaction Latency' }
    },
    featured: true,
    hasCaseStudy: true,
    placeholderNotice: 'Interactive 3D artifact showcase demonstration.'
  },
  {
    id: 'peptide-lip-glaze',
    slug: 'peptide-lip-glaze',
    title: 'PEPTIDE LIP GLAZE // RHODE CAMPAIGN',
    headline: 'Viral Seeding & Omnichannel Content',
    client: 'Rhode Skin & Beauty',
    clientEntity: 'Luxury Clean Cosmetics',
    category: 'Social Campaigns',
    categories: ['Social Media', 'Social Campaigns', 'Campaigns'],
    timeline: '4-Week Sprint',
    releaseCycle: 'Spring 2026',
    scopeDiscipline: 'Omnichannel UGC Curation & 28M Reach Blitz',
    description: 'Social strategy, UGC curation, and viral TikTok product drop generating 28M aggregate impressions and selling out initial launch stock in 18 minutes.',
    longDescription: 'Weston Digital choreographed an airtight social launch sequence: seeded PR mailers, coordinated 9:16 macro-texture video clips, and created interactive aesthetic moodboards that converted social scrollers into high-intent VIP waitlist members.',
    image: '/assets/projects/peptide_glaze.jpg',
    contributors: [
      { name: 'Durwank Parab', role: 'Social Media Strategy' },
      { name: 'Sanskar Bandekar', role: 'Digital Experience' }
    ],
    primaryTech: ['TikTok Studio', 'Meta Ads Manager', 'DaVinci Resolve'],
    telemetry: {
      stat1: { val: '28M', label: 'TikTok Reach' },
      stat2: { val: '18 Min', label: 'Sellout Velocity' },
      stat3: { val: '16.4%', label: 'Click-Through Rate' },
      stat4: { val: '-34%', label: 'Target CAC' }
    },
    featured: true,
    hasCaseStudy: true,
    placeholderNotice: 'Social campaign reference case study.'
  },
  {
    id: 'manifesto-journal',
    slug: 'manifesto-journal',
    title: 'MANIFESTO JOURNAL & BOOKAZINE',
    headline: 'Printed Editorial Monograph Archive',
    client: 'Weston Digital Press',
    clientEntity: 'Editorial Cultural Publication',
    category: 'Brand Identity',
    categories: ['Brand Identity'],
    timeline: 'Annual Edition',
    releaseCycle: 'Autumn 2026',
    scopeDiscipline: '260-Page Hardbound Print & Digital Hybrid Reader',
    description: 'A 260-page bespoke hardbound publication cataloging design essays, monospaced computational typography, printed on Munken uncoated paper with blind deboss.',
    longDescription: 'Manifesto Journal represents Weston Digital’s internal commitment to timeless print craft. Bridging digital architecture and traditional Swiss grid typography, the publication features deep essays on tactile digital design, brutalist web aesthetics, and interview profiles with master craftsmen.',
    image: '/assets/projects/manifesto_book.jpg',
    contributors: [
      { name: 'Parth Patil', role: 'Lead Editorial Design' },
      { name: 'Amey Dalvi', role: 'Digital Reader System' }
    ],
    primaryTech: ['InDesign', 'Glyphs', 'Munken 150gsm', 'Canvas Reader'],
    telemetry: {
      stat1: { val: '260 Pgs', label: 'Archival Volume' },
      stat2: { val: '2,500', label: 'Limited Hand-Numbered' },
      stat3: { val: '100%', label: 'Blind Deboss Finish' },
      stat4: { val: 'Global', label: 'Stocked in 12 Cities' }
    },
    featured: true,
    hasCaseStudy: false,
    placeholderNotice: 'Archival print publication monograph.'
  },
  {
    id: 'chroma-ss25',
    slug: 'chroma-ss25',
    title: 'CHROMA SS25 RUNWAY FILM',
    headline: 'Omnichannel Backstage Cinema',
    client: 'Maison Chroma',
    clientEntity: 'Haute Couture Paris',
    category: 'Video & 9:16 Reels',
    categories: ['Video & Reels', 'Video & 9:16 Reels', 'Campaigns'],
    timeline: '3-Week Sprint',
    releaseCycle: 'Paris Fashion Week',
    scopeDiscipline: '4K Cinema & 9:16 Vertical Runway Short-Form',
    description: '4K 9:16 vertical runway cinematics capturing pleat dynamics and sound design, yielding 14.2M organic runway impressions across social platforms.',
    longDescription: 'Capturing fashion movement requires more than standard footage. We deployed high-speed cinema sensors capturing 120fps slow-motion textile drape, matched with bespoke bass-frequency spatial audio mastering that keeps audiences watching well past the crucial 3-second dropoff.',
    image: '/assets/reels/chroma_ss25.jpg',
    contributors: [
      { name: 'Durwank Parab', role: 'Video Editing & Motion' },
      { name: 'Amey Dalvi', role: 'Campaign Direction' }
    ],
    primaryTech: ['RED V-Raptor', 'DaVinci Resolve', 'Soundmaster Audio'],
    telemetry: {
      stat1: { val: '14.2M', label: 'Organic Impressions' },
      stat2: { val: '92%', label: 'Audience Retention' },
      stat3: { val: '4K 120p', label: 'Capture Fidelity' },
      stat4: { val: '620K', label: 'Saves & Bookmarks' }
    },
    featured: true,
    hasCaseStudy: false,
    placeholderNotice: 'High-fashion video reel production.'
  },
  {
    id: 'solstice-scent',
    slug: 'solstice-scent',
    title: 'SOLSTICE SCENT // EAU DE PARFUM',
    headline: 'Sensory Micro-Droplet Cinematics',
    client: 'Aurélia Fragrances',
    clientEntity: 'Niche Paris Perfumery',
    category: 'Video & 9:16 Reels',
    categories: ['Video & Reels', 'Video & 9:16 Reels', 'Social Media'],
    timeline: '2-Week Sprint',
    releaseCycle: 'Autumn 2026',
    scopeDiscipline: '9:16 Macro Product Cinematics & Sound Design',
    description: 'Atmospheric perfume mist captured in golden hour sunlight. Highlighting tactile fluted amber glass and luxury scent diffusion.',
    longDescription: 'Visualizing invisible scent requires sensory synesthesia. Through hyper-detailed macro photography, warm sunlight refraction, and delicate auditory whisper cues, this reel drove over 3.2M direct views and generated an unprecedented 19% conversion clickthrough.',
    image: '/assets/reels/solstice_scent.jpg',
    contributors: [
      { name: 'Durwank Parab', role: 'Reel Editing & Audio' },
      { name: 'Parth Patil', role: 'Web & Visual Support' }
    ],
    primaryTech: ['Phantom Flex 4K', 'Cinema 4D', 'Dolby Atmos'],
    telemetry: {
      stat1: { val: '3.2M', label: 'Total Plays' },
      stat2: { val: '19.4%', label: 'Conversion CTR' },
      stat3: { val: '98/100', label: 'Sound Index' },
      stat4: { val: '0.8s', label: 'First Frame Hook' }
    },
    featured: false,
    hasCaseStudy: false,
    placeholderNotice: 'Commercial luxury fragrance reel.'
  },
  {
    id: 'active-peptide',
    slug: 'active-peptide',
    title: 'ACTIVE PEPTIDE STREETWEAR HARD DROP',
    headline: 'High-Impact Architectural Street Style',
    client: 'The Ordinary Co.',
    clientEntity: 'Skincare & Streetwear Crossover',
    category: 'Video & 9:16 Reels',
    categories: ['Video & Reels', 'Video & 9:16 Reels', 'Social Media'],
    timeline: '2-Week Sprint',
    releaseCycle: 'London FW',
    scopeDiscipline: 'Dynamic Street Pacing & Rapid Cuts',
    description: 'Electric cobalt coat street style pacing synchronized with high-energy breakbeats and technical kinetic typography.',
    longDescription: 'Choreographed across urban concrete brutalist corridors in London, this vertical reel engaged streetwear enthusiasts and beauty minimalists simultaneously.',
    image: '/assets/reels/active_peptide.jpg',
    contributors: [
      { name: 'Durwank Parab', role: 'Video Editing' },
      { name: 'Sanskar Bandekar', role: 'Social Handling' }
    ],
    primaryTech: ['Sony FX6', 'DaVinci Resolve', 'After Effects'],
    telemetry: {
      stat1: { val: '5.1M', label: 'Total Reel Views' },
      stat2: { val: '84%', label: 'Watch-Through' },
      stat3: { val: '14K', label: 'Shares' },
      stat4: { val: '4.8★', label: 'Engagement Score' }
    },
    featured: false,
    hasCaseStudy: false,
    placeholderNotice: 'High-impact kinetic street style reel.'
  },
  {
    id: 'archive-monograph',
    slug: 'archive-monograph',
    title: 'ARCHIVE MONOGRAPH 02',
    headline: 'Avant-Garde Architectural Fashion Still',
    client: 'Issey Miyake Studio',
    clientEntity: 'Contemporary Tokyo Fashion',
    category: 'Video & 9:16 Reels',
    categories: ['Video & Reels', 'Video & 9:16 Reels', 'Brand Identity'],
    timeline: '3-Week Sprint',
    releaseCycle: 'Tokyo Design Week',
    scopeDiscipline: 'Brutalist Concrete Staging & Minimal Choreography',
    description: 'Sculptural wool tailoring filmed inside raw concrete gallery space with dramatic natural light shafts.',
    longDescription: 'Created as an archival film piece examining the intersection between architectural structure and wearable textiles.',
    image: '/assets/reels/archive_monograph.jpg',
    contributors: [
      { name: 'Parth Patil', role: 'Web & Creative Lead' },
      { name: 'Durwank Parab', role: 'Video & Editing' }
    ],
    primaryTech: ['ARRI Alexa Mini', 'Leica Summilux', 'Spatial Audio'],
    telemetry: {
      stat1: { val: '2.4M', label: 'Gallery Views' },
      stat2: { val: '99%', label: 'Critique Score' },
      stat3: { val: '4K ProRes', label: 'Master Format' },
      stat4: { val: 'Awarded', label: 'Tokyo Short Fest' }
    },
    featured: false,
    hasCaseStudy: false,
    placeholderNotice: 'Architectural fashion film still.'
  }
];

export const WORK_CATEGORIES = [
  { id: 'all', label: 'All Works (48)', filter: 'all' },
  { id: 'web', label: 'Web & Systems (14)', filter: 'Websites' },
  { id: 'social', label: 'Social Campaigns (16)', filter: 'Social Media' },
  { id: 'reels', label: 'Video & 9:16 Reels (12)', filter: 'Video & Reels' },
  { id: 'branding', label: 'Brand Identity (6)', filter: 'Brand Identity' }
];
