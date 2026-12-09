export const FPS = 30;
export const TOTAL_FRAMES = 1740; // 58.0 seconds @ 30fps

// Exact sampled palette from References/9155ec81841c2e4acc20a249038e3e32_720w.mp4
export const PALETTE = {
  cream: '#FDF6EF',
  creamCard: '#F7EFE5',
  creamGrid: 'rgba(180, 170, 158, 0.22)',
  ribbonGray: '#CFCBC3',
  pinnedCardGray: '#9EA0A3',
  tapeBeige: '#C5A776',
  black: '#030303',
  blackElevated: '#101012',
  blackBorder: 'rgba(255, 255, 255, 0.12)',
  inkDark: '#111111',
  inkMutedDark: '#57534E',
  inkLight: '#F8F8F8',
  inkMutedLight: '#A3A3A3',
  redCream: '#E5090A',
  redDark: '#FF2426',
  redGlow: 'rgba(255, 24, 24, 0.48)',
  white: '#FFFFFF',
  success: '#16A34A',
  successLight: '#22C55E',
} as const;

export const FONT_FAMILY = "'StudioInter', 'Inter', 'Helvetica Neue', Arial, sans-serif";

// Scene boundaries (frames @ 30fps) synced to Whisper word-level transcript
export const SCENES = {
  hook: { start: 0, end: 187 },           // 0.00s - 6.23s
  frontend: { start: 187, end: 468 },     // 6.23s - 15.60s
  backend: { start: 468, end: 766 },      // 15.60s - 25.53s
  database: { start: 766, end: 1094 },    // 25.53s - 36.47s
  payment: { start: 1094, end: 1320 },    // 36.47s - 44.00s
  order: { start: 1320, end: 1560 },      // 44.00s - 52.00s
  outro: { start: 1560, end: 1740 },      // 52.00s - 58.00s
} as const;

// Exact global frame timestamps from voiceover_whisper.json
export const CUES = {
  // Scene 1: Hook
  hookEver: 2,
  hookHappens: 38,
  hookClick: 57,
  hookBuyNow: 68,
  hookEcommerce: 94,
  hookItsMore: 134,
  hookMoreThanButton: 142,

  // Scene 2: Frontend
  feFirst: 187,
  feFrontend: 214,
  feEverything: 235,
  feImages: 266,
  fePrices: 296,
  feButtons: 312,
  feCart: 331,
  feBuiltUsing: 365,
  feHtml: 392,
  feCss: 411,
  feJs: 432,

  // Scene 3: Backend
  beMagicPhrase: 473,
  beMagicWord: 499,
  beClickBuyNow: 537,
  beRequest: 567,
  beTravels: 581,
  beBackend: 604,
  bePoweredBy: 633,
  beNode: 687,
  bePython: 711,
  beJava: 744,

  // Scene 4: Database
  dbChecks: 782,
  dbDatabase: 797,
  dbInStock: 840,
  dbPrice: 871,
  dbStoresOrder: 916,
  dbDatabasesLike: 955,
  dbPostgres: 992,
  dbMongo: 1030,

  // Scene 5: Payment
  payNext: 1094,
  payGateway: 1109,
  payRazorpay: 1147,
  payStripe: 1168,
  payProcesses: 1197,
  payConfirms: 1244,
  paySuccessful: 1298,

  // Scene 6: Order Processing
  ordConfirmed: 1352,
  ordCreated: 1382,
  ordInventory: 1426,
  ordUpdated: 1452,
  ordSeller: 1483,
  ordPackage: 1525,

  // Scene 7: Outro
  outroStart: 1560,
  outroBuyNow: 1592,
  outroConnects: 1611,
  outroEntireSystem: 1628,
  outroFollow: 1661,
  outroSimple: 1690,
} as const;
