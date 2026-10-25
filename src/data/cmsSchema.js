/**
 * WESTON DIGITAL — CMS SCHEMA ARCHITECTURE
 * Structured architecture definition preparing the portfolio for a headless CMS backend.
 * Directly corresponds to the CMS Schema Architecture table in the approved desktop design.
 */

export const CMS_SCHEMA_DEFINITIONS = [
  {
    fieldId: 'att10_001_serie',
    type: 'E-Commerce Web',
    description: 'Aura Spatial Soundworks Headless Flagship',
    contributors: 'Bandekar, Patil, Dalvi',
    status: 'PUBLISHED',
    lastModified: '2026-10-20T14:32:00Z',
    schemaProps: {
      title: 'string (required)',
      client: 'reference -> clients.id',
      disciplines: 'array of string',
      spatialEngineConfig: 'json { shaders, audioApi, fps }',
      mediaVault: 'array of mediaItem { url, aspect, poster }',
      telemetry: 'object { latency, conversionDelta, stability }'
    }
  },
  {
    fieldId: 'att10_002_reels',
    type: 'Brand & Packaging',
    description: 'Velo Urban Electric Identity Monograph',
    contributors: 'Patil, Dalvi',
    status: 'PUBLISHED',
    lastModified: '2026-10-18T09:15:00Z',
    schemaProps: {
      typeSpecimen: 'file (pdf/font)',
      unboxingCollateral: 'array of image assets',
      stockPaperSpec: 'string'
    }
  },
  {
    fieldId: 'att10_003_42M_rms2',
    type: '9:16 Kinetic Video',
    description: '14M Mobility Retention TikTok & IG Reel',
    contributors: 'Bandekar, Parab',
    status: 'PUBLISHED',
    lastModified: '2026-10-15T18:45:00Z',
    schemaProps: {
      videoSrc: 'url (mp4 / m3u8)',
      aspectRatio: '9:16',
      durationSeconds: 'number',
      hookText: 'string',
      targetCpm: 'number'
    }
  },
  {
    fieldId: 'att10_004_node',
    type: 'Viral Growth Funnel',
    description: 'Rhode Peptide Seeding Architecture',
    contributors: 'Parab, Bandekar',
    status: 'PUBLISHED',
    lastModified: '2026-10-12T11:20:00Z',
    schemaProps: {
      funnelSteps: 'array of steps',
      influencerRoster: 'reference -> creators',
      conversionRateTarget: 'number'
    }
  },
  {
    fieldId: 'att10_005_draft',
    type: 'Spatial Configurator',
    description: 'Nera Objects 3D glTF Texture Engine (Revision 04)',
    contributors: 'Dalvi, Bandekar',
    status: 'DRAFT',
    lastModified: '2026-10-24T12:00:00Z',
    schemaProps: {
      gltfModelUrl: 'string',
      dracoCompression: 'boolean',
      materialVariantList: 'array of materials'
    }
  }
];

export const CMS_ARCH_NOTICE = {
  status: 'READY_FOR_INTEGRATION',
  backendType: 'Decoupled Headless API (Sanity / Strapi / Supabase)',
  isLocalOnly: true,
  integrationDocs: 'To connect a production CMS: configure CMS_ENDPOINT and API_KEY in environment variables. The data schemas in src/data/ directly map to document types.'
};
