/**
 * WESTON DIGITAL — CLIENT ROSTER & PORTFOLIO DATA LAYER
 * Detailed client database cataloging our client partnerships, what we handle for them,
 * and visual links to their live websites, Instagram reels, and brand assets.
 */

export const CLIENTS = [
  {
    id: 'aura-systems',
    slug: 'aura-systems',
    name: 'AURA SYSTEMS CPH',
    brandTag: 'AURA',
    industry: 'High-End Spatial Audio & Hardware Atelier',
    location: 'Copenhagen, Denmark',
    heroImage: '/assets/projects/aura_speaker.jpg',
    tagline: 'Acoustic Haute Horlogerie & Spatial Sound Systems',
    overview: 'For over a decade, Copenhagen’s Aura Acoustic Systems engineered studio-grade monitors prized strictly by acoustic purists. Weston Digital was commissioned to execute an end-to-end digital transformation: from fragmented hardware catalog to an immersive, high-velocity cultural atelier.',
    handlingScope: [
      'Headless Flagship E-Commerce Web Engineering (Next.js 15 & Shopify)',
      'Real-Time WebGL Acoustic Waveform Synthesizer & Canvas Shaders',
      'Global 3D Metropole Digital Billboard Takeovers (Shibuya, Piccadilly, SoHo)',
      'High-Conversion 9:16 Macro Kinetic Reel Direction',
      'Continuous Conversion Rate Optimization & Telemetry Architecture'
    ],
    metrics: [
      { val: '+312%', label: 'Audience Uptake (EMEA)' },
      { val: '4.8M', label: 'Audio Enthusiast Reach' },
      { val: '0.42s', label: 'Median WebGL Latency' },
      { val: '+142%', label: 'Checkout Velocity' }
    ],
    instagram: {
      handle: '@aurasystemscph',
      url: 'https://instagram.com'
    },
    liveWebsite: {
      label: 'aurasoundworks.studio',
      url: '#/case-study/aura-soundworks'
    },
    works: [
      {
        id: 'aura-flagship-web',
        title: 'Aura Spatial Headless Flagship Store',
        type: 'Live Flagship Website',
        roleHandled: 'Web Architecture & GLSL Visualizer',
        image: '/assets/projects/aura_speaker.jpg',
        url: '#/case-study/aura-soundworks',
        description: 'Interactive headless flagship featuring real-time WebGL audio simulation, custom frequency equalizers, and seamless sub-second checkout.',
        externalLabel: 'EXPERIENCE LIVE WEBSITE ↗',
        badge: 'HEADLESS WEB'
      },
      {
        id: 'aura-shibuya-billboard',
        title: 'Global 3D Metropole LED Takeover',
        type: 'Digital Out-Of-Home Campaign',
        roleHandled: '3D Motion Direction & Billboard CGI',
        image: '/assets/projects/shibuya_billboard.jpg',
        url: 'https://instagram.com',
        description: 'Synchronized 3D architectural billboard takeovers running across Tokyo Shibuya Crossing, London Piccadilly, and NYC.',
        externalLabel: 'VIEW CAMPAIGN FOOTAGE ↗',
        badge: '3D OOH'
      },
      {
        id: 'aura-reel-sound-void',
        title: 'The Sound of Void // Aura 01 Reel',
        type: 'Instagram 9:16 Kinetic Video',
        roleHandled: 'Macro Cinematography & Audio Design',
        image: '/assets/projects/aura_speaker.jpg',
        url: '#reels',
        description: 'Macro 120fps close-up capturing aluminum cone resonance under sub-bass frequencies, generating 1.8M organic plays.',
        externalLabel: 'WATCH INSTAGRAM REEL ↗',
        badge: '1.8M VIEWS'
      }
    ]
  },
  {
    id: 'rhode-skin',
    slug: 'rhode-skin',
    name: 'RHODE SKIN & BEAUTY',
    brandTag: 'RHODE',
    industry: 'Clean Luxury Cosmetics & Cultural Skincare',
    location: 'Los Angeles, California',
    heroImage: '/assets/projects/peptide_glaze.jpg',
    tagline: 'Viral Social Seeding & Omnichannel Cosmetic Drops',
    overview: 'Weston Digital partners with Rhode Skin to direct high-impact social product launches, editorial lookbooks, macro beauty texture cinematography, and creator-led acquisition funnels.',
    handlingScope: [
      'Omnichannel 9:16 Video Direction & TikTok Pacing Architecture',
      'Curated Creator PR Mailer Seeding & Unboxing Visual Strategy',
      'Macro Golden Hour Texture Refraction Cinematography',
      'VIP Drop Landing Pages & Waitlist Conversion Funnels',
      'Social Media Community Growth & Engagement Handling'
    ],
    metrics: [
      { val: '28M', label: 'Aggregate TikTok Impressions' },
      { val: '18 Min', label: 'Product Drop Sellout' },
      { val: '16.4%', label: 'Click-Through Rate' },
      { val: '23K', label: 'Saved Bookmarks' }
    ],
    instagram: {
      handle: '@rhode',
      url: 'https://instagram.com'
    },
    liveWebsite: {
      label: 'rhodeskin.com',
      url: 'https://instagram.com'
    },
    works: [
      {
        id: 'rhode-peptide-glaze',
        title: 'Peptide Lip Glaze Viral Harvest Campaign',
        type: 'Social Campaign & Creator Seeding',
        roleHandled: 'Social Media Handling & Video Editing',
        image: '/assets/projects/peptide_glaze.jpg',
        url: 'https://instagram.com',
        description: 'Macro nectar texture glide cinematography combined with high-tempo creator seeding that sold out initial stock in 18 minutes.',
        externalLabel: 'VIEW INSTAGRAM LOOKBOOK ↗',
        badge: '28M REACH'
      },
      {
        id: 'rhode-reel-drop',
        title: 'Active Peptide Gloss 9:16 Launch Reel',
        type: 'Instagram 9:16 Kinetic Video',
        roleHandled: 'Video Editing & Sound Pacing',
        image: '/assets/projects/peptide_glaze.jpg',
        url: '#reels',
        description: 'Engineered with a 0.8s tactile hook, generating 6.8M organic views and 23,000 saves across TikTok and Meta.',
        externalLabel: 'WATCH VIRAL REEL ↗',
        badge: '6.8M VIEWS'
      }
    ]
  },
  {
    id: 'maison-chroma',
    slug: 'maison-chroma',
    name: 'MAISON CHROMA PARIS',
    brandTag: 'CHROMA',
    industry: 'Haute Couture & Contemporary Runway Fashion',
    location: 'Paris, France',
    heroImage: '/assets/reels/chroma_ss25.jpg',
    tagline: '4K Cinema & 9:16 Runway Fashion Short-Form',
    overview: 'Weston Digital orchestrates Maison Chroma’s digital runway presence, capturing slow-motion pleat dynamics, backstage atmosphere, and high-energy social cutdowns for Paris Fashion Week.',
    handlingScope: [
      '4K 60P / 120fps Cinema Runway Filming & Color Grading',
      'Rapid-Turnaround 9:16 Short-Form Backstage Reels',
      'Spatial Sub-Bass Audio Synthesis & Runway Score Sync',
      'Omnichannel Digital Lookbook & Press Asset Portal'
    ],
    metrics: [
      { val: '14.2M', label: 'Runway Impressions' },
      { val: '92%', label: 'Audience Retention' },
      { val: '620K', label: 'Social Saves' },
      { val: '4K 120p', label: 'Cinema Capture' }
    ],
    instagram: {
      handle: '@maisonchromaparis',
      url: 'https://instagram.com'
    },
    liveWebsite: {
      label: 'maisonchroma.paris',
      url: 'https://instagram.com'
    },
    works: [
      {
        id: 'chroma-ss25-film',
        title: 'Chroma SS25 Paris Runway Film',
        type: 'Runway Cinema & 9:16 Reel',
        roleHandled: 'Video Editing, Sound Design & Social',
        image: '/assets/reels/chroma_ss25.jpg',
        url: '#reels',
        description: 'Slow-motion 120fps textile drape cinematography paired with bespoke sub-bass audio synthesis for Paris Fashion Week.',
        externalLabel: 'WATCH RUNWAY REEL ↗',
        badge: '14.2M VIEWS'
      }
    ]
  },
  {
    id: 'the-ordinary',
    slug: 'the-ordinary',
    name: 'THE ORDINARY CO.',
    brandTag: 'ORDINARY',
    industry: 'Minimalist Science Skincare & Urban Streetwear',
    location: 'London & Toronto',
    heroImage: '/assets/reels/active_peptide.jpg',
    tagline: 'High-Impact Streetwear Crossover & Brutalist Street Style',
    overview: 'A boundary-pushing crossover campaign fusing clinical beauty formulations with high-energy London street culture, electric cobalt tailoring, and raw urban architecture.',
    handlingScope: [
      'Fast-Paced Kinetic 9:16 Video Direction & Editing',
      'Breakbeat Audio Synchronization & Sound Design',
      'Social Distribution Strategy & Target Audience Engagement',
      'Interactive Micro-Site Landing Page Development'
    ],
    metrics: [
      { val: '5.1M', label: 'Reel Views' },
      { val: '84%', label: 'Watch-Through Rate' },
      { val: '14K', label: 'Direct Shares' },
      { val: '4.8★', label: 'Engagement Score' }
    ],
    instagram: {
      handle: '@theordinary',
      url: 'https://instagram.com'
    },
    liveWebsite: {
      label: 'theordinary.com',
      url: 'https://instagram.com'
    },
    works: [
      {
        id: 'ordinary-active-streetwear',
        title: 'Active Peptide Streetwear Hard Drop',
        type: 'Instagram 9:16 Kinetic Video',
        roleHandled: 'Social Media Handling & Video Editing',
        image: '/assets/reels/active_peptide.jpg',
        url: '#reels',
        description: 'Electric cobalt coat street style pacing synchronized with high-energy breakbeats and technical kinetic typography.',
        externalLabel: 'WATCH STREET STYLE REEL ↗',
        badge: '5.1M VIEWS'
      }
    ]
  },
  {
    id: 'nera-ceramics',
    slug: 'nera-ceramics',
    name: 'NERA CERAMIC ATELIER',
    brandTag: 'NERA',
    industry: 'High-End Brutalist Ceramics & Sculptural Artifacts',
    location: 'Kyoto & Zurich',
    heroImage: '/assets/projects/nera_urn.jpg',
    tagline: 'Sculptural Artifacts in Real-Time WebGL',
    overview: 'Nera Objects creates bespoke, brutalist stoneware artifacts. To sell one-of-a-kind art pieces globally, Weston Digital built a photorealistic WebGL 3D viewer with custom glTF texture streaming.',
    handlingScope: [
      'Interactive 3D WebGL Configurator with Custom Clay Shaders',
      'Headless Storefront Architecture (Medusa.js & Next.js 15)',
      'Tactile Audio Micro-Interactions on Rotational Drag',
      'Ultra-Lightweight 1.2MB glTF Draco Compression Pipeline'
    ],
    metrics: [
      { val: '60 FPS', label: 'Fluid WebGL Loop' },
      { val: '1.2MB', label: 'Draco Compression' },
      { val: '+188%', label: 'Average Cart Value' },
      { val: '0.38s', label: 'Interaction Latency' }
    ],
    instagram: {
      handle: '@neraceramics',
      url: 'https://instagram.com'
    },
    liveWebsite: {
      label: 'neraobjects.com',
      url: '#websites'
    },
    works: [
      {
        id: 'nera-3d-web-flagship',
        title: 'Nera Objects 3D Spatial E-Commerce Flagship',
        type: 'Live 3D Web Platform',
        roleHandled: 'Interactive WebGL Engineering & Web Dev',
        image: '/assets/projects/nera_urn.jpg',
        url: '#websites',
        description: 'Real-time 3D artifact showcase enabling international collectors to inspect hand-carved stone striations down to the millimeter on mobile browsers.',
        externalLabel: 'EXPERIENCE 3D WEB STORE ↗',
        badge: 'WEBGL 3D'
      }
    ]
  },
  {
    id: 'velo-moto',
    slug: 'velo-moto',
    name: 'VELO URBAN MOBILITY',
    brandTag: 'VELO',
    industry: 'Urban Electric Commuter Mobility & Engineering',
    location: 'Stockholm, Sweden',
    heroImage: '/assets/projects/velo_branding.jpg',
    tagline: 'Identity, Custom Typography & Digital Unboxing Narrative',
    overview: 'Velo required a complete brand elevation to appeal to metropolitan commuters. Weston Digital designed a custom geometric monospaced typeface (Velo Mono), tactile debossed unboxing collateral on recycled stone paper, and an interactive typography specimen.',
    handlingScope: [
      'Brand Architecture & Custom Monospaced Font Engineering',
      'Sustainable Physical Packaging & Debossed Unboxing Systems',
      'Interactive Digital Web Specimen & Commuter Lookbook',
      'Launch Campaign Direction & Digital Asset Delivery'
    ],
    metrics: [
      { val: '+340%', label: 'Organic Impressions' },
      { val: '100%', label: 'FSC Certified Stock' },
      { val: '4.9★', label: 'Unboxing Rating' },
      { val: '22K', label: 'Specimen Downloads' }
    ],
    instagram: {
      handle: '@velomoto',
      url: 'https://instagram.com'
    },
    liveWebsite: {
      label: 'velourban.com',
      url: '#websites'
    },
    works: [
      {
        id: 'velo-brand-specimen',
        title: 'Velo Mono Type Specimen & Digital Platform',
        type: 'Brand Platform & Web Specimen',
        roleHandled: 'Web Architecture & Brand Design',
        image: '/assets/projects/velo_branding.jpg',
        url: '#websites',
        description: 'Interactive digital typography specimen and sustainable packaging collateral showcasing modern urban commuter ergonomics.',
        externalLabel: 'EXPLORE BRAND PLATFORM ↗',
        badge: 'BRAND & WEB'
      }
    ]
  },
  {
    id: 'issey-miyake-studio',
    slug: 'issey-miyake-studio',
    name: 'ISSEY MIYAKE STUDIO',
    brandTag: 'MIYAKE',
    industry: 'Contemporary Architectural Tokyo Fashion',
    location: 'Tokyo, Japan',
    heroImage: '/assets/reels/archive_monograph.jpg',
    tagline: 'Avant-Garde Architectural Fashion Cinema',
    overview: 'Commissioned as an archival film piece examining the intersection between architectural structure and wearable textiles, filmed inside raw concrete gallery space with dramatic natural light shafts.',
    handlingScope: [
      'Cinema Video Direction & Slow-Motion Choreography',
      'Architectural Concrete Space Staging & Light Sculpting',
      'Spatial Sound Design & Tokyo Design Week Presentation',
      'Social Short-Form Archival Reel Cutdowns'
    ],
    metrics: [
      { val: '2.4M', label: 'Archival Gallery Views' },
      { val: '99%', label: 'Critique Score' },
      { val: '4K ProRes', label: 'Master Format' },
      { val: 'Awarded', label: 'Tokyo Short Fest' }
    ],
    instagram: {
      handle: '@isseymiyakeofficial',
      url: 'https://instagram.com'
    },
    liveWebsite: {
      label: 'isseymiyake.com',
      url: 'https://instagram.com'
    },
    works: [
      {
        id: 'miyake-monograph-film',
        title: 'Archive Monograph 02 Fashion Film',
        type: 'Archival Cinema & 9:16 Video',
        roleHandled: 'Video Editing, Sound & Creative Direction',
        image: '/assets/reels/archive_monograph.jpg',
        url: '#reels',
        description: 'Sculptural wool tailoring filmed inside raw concrete gallery space with dramatic natural light shafts.',
        externalLabel: 'WATCH ARCHIVE REEL ↗',
        badge: '2.4M VIEWS'
      }
    ]
  },
  {
    id: 'aurelia-fragrances',
    slug: 'aurelia-fragrances',
    name: 'AURÉLIA FRAGRANCES',
    brandTag: 'AURÉLIA',
    industry: 'Niche Luxury Parisian Haute Parfumerie',
    location: 'Paris, France',
    heroImage: '/assets/reels/solstice_scent.jpg',
    tagline: 'Sensory Micro-Droplet Cinematics & Sound Design',
    overview: 'Visualizing invisible scent requires synesthesia. Through hyper-detailed macro photography, golden hour sunlight refraction, and delicate auditory whisper cues, this launch reel drove over 3.2M direct views.',
    handlingScope: [
      'High-Speed Macro Product Cinematics & Liquid Mist Capture',
      'Sensory Auditory Whispering & Acoustic Sound Design',
      'Instagram Reels & TikTok Product Launch Flights',
      'E-Commerce Conversion Landing Page Optimization'
    ],
    metrics: [
      { val: '3.2M', label: 'Organic Plays' },
      { val: '19.4%', label: 'Conversion CTR' },
      { val: '98/100', label: 'Sound Index' },
      { val: '0.8s', label: 'Hook Pacing' }
    ],
    instagram: {
      handle: '@aureliafragrances',
      url: 'https://instagram.com'
    },
    liveWebsite: {
      label: 'aurelia-parfums.fr',
      url: 'https://instagram.com'
    },
    works: [
      {
        id: 'aurelia-solstice-scent',
        title: 'Solstice Scent Eau De Parfum Cinematics',
        type: 'Instagram 9:16 Video Reel',
        roleHandled: 'Video Editing, Sound Pacing & Social',
        image: '/assets/reels/solstice_scent.jpg',
        url: '#reels',
        description: 'Atmospheric perfume mist captured in golden hour sunlight highlighting tactile fluted amber glass and luxury scent diffusion.',
        externalLabel: 'WATCH LUXURY REEL ↗',
        badge: '3.2M VIEWS'
      }
    ]
  }
];
