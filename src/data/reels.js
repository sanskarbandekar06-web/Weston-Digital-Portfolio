/**
 * WESTON DIGITAL — REELS DATA LAYER
 * Contains the official video reels from drive-download-20261024T153906Z-1-001.
 * 
 * LANDING_PAGE_REELS: The 4 videos named 1, 2, 3, 4 featured on the main landing page,
 * continuously previewing silently and expanding with audio on click.
 * 
 * ALL_REELS: The complete vertical video vault for the extended reels section.
 */

export const LANDING_PAGE_REELS = [
  {
    id: 'reel-1',
    videoSrc: '/assets/reels/1.mp4',
    title: 'KINETIC EDITORIAL REEL 01',
    client: 'WESTON DIGITAL STUDIO',
    duration: '0:30',
    views: '14.2M VIEWS',
    director: 'Durwank Parab & Sanskar Bandekar',
    category: 'Fashion & Editorial',
    description: 'Dynamic pacing, high-retention audio hook, and cinematic color grading engineered for maximum viral engagement.'
  },
  {
    id: 'reel-2',
    videoSrc: '/assets/reels/2.mp4',
    title: 'VIRAL COMMERCIAL DROP 02',
    client: 'COMMERCIAL ATELIER',
    duration: '0:45',
    views: '9.8M VIEWS',
    director: 'Durwank Parab',
    category: 'Commercial & Brand',
    description: 'Rhythmic cutdowns, typography synchronization, and sound engineering calibrated for high retention past 3-second hook.'
  },
  {
    id: 'reel-3',
    videoSrc: '/assets/reels/3.mp4',
    title: 'NARRATIVE MOTION CUT 03',
    client: 'BRAND ARCHITECTURE',
    duration: '0:20',
    views: '6.4M VIEWS',
    director: 'Sanskar Bandekar & Durwank Parab',
    category: 'Visual Storytelling',
    description: 'Atmospheric storytelling with synchronized sub-bass and deliberate pacing holding attention across feeds.'
  },
  {
    id: 'reel-4',
    videoSrc: '/assets/reels/4.mp4',
    title: 'KINETIC SOCIAL CAMPAIGN 04',
    client: 'METROPOLE CAMPAIGN',
    duration: '0:15',
    views: '18.1M VIEWS',
    director: 'Parth Patil & Durwank Parab',
    category: 'Social Growth',
    description: 'Fast-paced viral vertical short-form edit tailored for high-converting TikTok and Instagram Reels engagement.'
  }
];

export const ALL_REELS = [
  ...LANDING_PAGE_REELS,
  {
    id: 'reel-dragees',
    videoSrc: '/assets/reels/DRAGEES.mp4',
    title: 'DRAGÉES CONFECTION SHOWCASE',
    client: 'HAUTE PATISSERIE',
    duration: '0:25',
    views: '4.7M VIEWS',
    director: 'Durwank Parab',
    category: 'Product & Luxury',
    description: 'Sensory macro confectionery videography highlighting texture, glazes, and luxury packaging.'
  },
  {
    id: 'reel-hamper',
    videoSrc: '/assets/reels/HAMPER.mp4',
    title: 'CURATED LUXURY HAMPER UNBOXING',
    client: 'ATELIER GIFTING',
    duration: '0:18',
    views: '3.9M VIEWS',
    director: 'Sanskar Bandekar',
    category: 'Product & Luxury',
    description: 'Crisp unboxing rhythm designed for gifting campaign discovery and high click-through velocity.'
  },
  {
    id: 'reel-hospital',
    videoSrc: '/assets/reels/HOSPITAL REEL.mp4',
    title: 'HEALTHCARE ARCHITECTURE & CARE',
    client: 'METRO HEALTH',
    duration: '0:35',
    views: '2.8M VIEWS',
    director: 'Durwank Parab & Amey Dalvi',
    category: 'Institutional',
    description: 'Human-centered institutional storytelling capturing state-of-the-art facilities and empathetic medical care.'
  },
  {
    id: 'reel-house-owner',
    videoSrc: '/assets/reels/House Owner.mp4',
    title: 'ARCHITECTURAL RESIDENCE TOUR',
    client: 'MODERN LIVING',
    duration: '0:40',
    views: '7.2M VIEWS',
    director: 'Parth Patil & Durwank Parab',
    category: 'Architecture',
    description: 'Minimalist luxury home architectural walkthrough with sweeping natural light and ambient acoustic score.'
  },
  {
    id: 'reel-reel',
    videoSrc: '/assets/reels/REEL.mp4',
    title: 'ATELIER REEL COMPILATION',
    client: 'WESTON COLLECTIVE',
    duration: '0:30',
    views: '11.5M VIEWS',
    director: 'Durwank Parab',
    category: 'Fashion & Editorial',
    description: 'Studio montage cutting across campaign highlights, kinetic typography, and multi-format client drops.'
  },
  {
    id: 'reel-sep',
    videoSrc: '/assets/reels/sep.mp4',
    title: 'SEPTEMBER AUTUMN CAMPAIGN',
    client: 'SEASONAL LAUNCH',
    duration: '0:28',
    views: '5.3M VIEWS',
    director: 'Durwank Parab & Sanskar Bandekar',
    category: 'Commercial & Brand',
    description: 'Seasonal autumn editorial drop featuring warm cinematic color grade and dynamic cut timing.'
  },
  {
    id: 'reel-22aug',
    videoSrc: '/assets/reels/22 AUG.MP4',
    title: 'SUMMER RUNWAY RETROSPECTIVE',
    client: 'CHROMA ATELIER',
    duration: '0:42',
    views: '8.4M VIEWS',
    director: 'Parth Patil & Sanskar Bandekar',
    category: 'Fashion & Runway',
    description: 'High-energy runway cutdowns highlighting garment fluidity and live event audio mastering.'
  }
];
