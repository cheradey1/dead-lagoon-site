const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const SUPPLIED_ASSETS = {
  logo: publicAsset('assets/aistudio/Logo_512_512_bf0dc3de.png'),
  gameplayHex: publicAsset('assets/aistudio/_________24c3921f.png'),
  weapons: {
    rocket: publicAsset('assets/aistudio/Rocket_2673a0ae.png'),
    torpedo: publicAsset('assets/aistudio/Torpedo_71d67dd3.png'),
    mine: publicAsset('assets/aistudio/Mine_27bd4d5d.png'),
  },
  ships: {
    A1: publicAsset('assets/aistudio/A1_b8b7c59d.png'),
    B1: publicAsset('assets/aistudio/B1_be92268d.png'),
    B2: publicAsset('assets/aistudio/B2_473f401f.png'),
    C1: publicAsset('assets/aistudio/C1_d72b3520.png'),
    C2: publicAsset('assets/aistudio/C2_6ac1c87a.png'),
    D1: publicAsset('assets/aistudio/D1_4eaeaf4c.png'),
    D2: publicAsset('assets/aistudio/D2_401cb047.png'),
    E1: publicAsset('assets/aistudio/E1_32833bc9.png'),
    E2: publicAsset('assets/aistudio/E2_f05ab380.png'),
  },
  gameplayVideo: {
    youtubeId: 'bXLs3OAeHHM',
    shareUrl: 'https://youtu.be/bXLs3OAeHHM?si=lHztdDWU3GX_u0AP',
    embedUrl: 'https://www.youtube.com/embed/bXLs3OAeHHM?rel=0&modestbranding=1&playsinline=1',
  },
  promoVideo: {
    videoId: '7720615211757079814',
    localMp4: publicAsset('assets/dead_lagoon_promo.mp4'),
    poster: publicAsset('assets/dead_lagoon_poster.jpg'),
    shareUrl:
      'https://www.tiktok.com/@andriyliashkevic/video/7720615211757079814?is_from_webapp=1&sender_device=pc',
    embedUrl:
      'https://www.tiktok.com/player/v1/7720615211757079814?embed_from=oembed&autoplay=1&muted=1&loop=1&controls=1&description=0&music_info=0&rel=0',
  },
} as const;

export const ANDROID_APK_DOWNLOAD_URL =
  'https://drive.google.com/uc?export=download&id=1VG_jcLuethjdW0Ns73JaAHLYaVf-sPIU';

export type FeatureStatus = 'Implemented' | 'Partially Implemented' | 'Unverified';

export interface SubmarineModel {
  id: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'D1' | 'D2' | 'E1' | 'E2';
  name: string;
  subtitle?: string;
  tier: 1 | 2 | 3 | null;
  image: string | null;
  torpedoRange: string;
  mineRange: string;
  rocketRange: string;
  torpedoAmmo: string;
  mineAmmo: string;
  rocketAmmo: string;
  unlockMatches: number;
  progressionRequirement: string;
  shopProductId: string | null;
  targetPriceSpec: string | null;
  matchmakingAvailable: boolean;
  notes: string;
}

export const SUBMARINE_CATALOG: SubmarineModel[] = [
  {
    id: 'A1',
    name: 'A1',
    subtitle: 'Starting Submarine',
    tier: 1,
    image: SUPPLIED_ASSETS.ships.A1,
    torpedoRange: '3 hexes',
    mineRange: '1 hex',
    rocketRange: 'Entire board',
    torpedoAmmo: '12',
    mineAmmo: '12',
    rocketAmmo: 'Unlimited',
    unlockMatches: 0,
    progressionRequirement: '0 matches (Available from the beginning)',
    shopProductId: null,
    targetPriceSpec: null,
    matchmakingAvailable: true,
    notes:
      'Tier 1 starting submarine available immediately to all commanders. Armed with 12 shared torpedoes (3-hex range), 12 shared mines (1-hex range), and unlimited board-wide rockets.',
  },
  {
    id: 'A2',
    name: 'A2',
    subtitle: 'Legacy Asset',
    tier: null,
    image: null,
    torpedoRange: 'N/A',
    mineRange: 'N/A',
    rocketRange: 'N/A',
    torpedoAmmo: 'N/A',
    mineAmmo: 'N/A',
    rocketAmmo: 'N/A',
    unlockMatches: 20,
    progressionRequirement: '20 completed matches (Legacy entry)',
    shopProductId: null,
    targetPriceSpec: null,
    matchmakingAvailable: false,
    notes:
      'Legacy submarine asset retained in the project catalog. Not available in the current matchmaking catalog.',
  },
  {
    id: 'B1',
    name: 'B1',
    tier: 1,
    image: SUPPLIED_ASSETS.ships.B1,
    torpedoRange: '4 hexes',
    mineRange: '1 hex',
    rocketRange: 'Entire board',
    torpedoAmmo: '16',
    mineAmmo: '16',
    rocketAmmo: 'Unlimited',
    unlockMatches: 40,
    progressionRequirement: '40 completed matches',
    shopProductId: 'deadlagoon_ship_b1',
    targetPriceSpec: '$6 spec target (unverified)',
    matchmakingAvailable: true,
    notes:
      'Tier 1 submarine with extended 4-hex torpedo range, 16-unit shared torpedo/mine reserves, and unlimited board-wide rockets.',
  },
  {
    id: 'B2',
    name: 'B2',
    tier: 1,
    image: SUPPLIED_ASSETS.ships.B2,
    torpedoRange: '5 hexes',
    mineRange: '2 hexes',
    rocketRange: 'Entire board',
    torpedoAmmo: '20',
    mineAmmo: '20',
    rocketAmmo: 'Unlimited',
    unlockMatches: 80,
    progressionRequirement: '80 completed matches',
    shopProductId: null,
    targetPriceSpec: null,
    matchmakingAvailable: true,
    notes:
      'Tier 1 submarine reaching 5 hexes on torpedoes and 2 hexes on mine deployment, backed by 20 shared units each and unlimited rockets.',
  },
  {
    id: 'C1',
    name: 'C1',
    tier: 2,
    image: SUPPLIED_ASSETS.ships.C1,
    torpedoRange: '6 hexes',
    mineRange: '3 hexes',
    rocketRange: 'Entire board',
    torpedoAmmo: '24',
    mineAmmo: '24',
    rocketAmmo: 'Unlimited',
    unlockMatches: 160,
    progressionRequirement: '160 completed matches',
    shopProductId: 'deadlagoon_ship_c1',
    targetPriceSpec: '$8 spec target (unverified)',
    matchmakingAvailable: true,
    notes:
      'Entry Tier 2 submarine with 6-hex torpedo reach, 3-hex mine range, 24 shared torpedoes and mines, and unlimited board-wide rockets.',
  },
  {
    id: 'C2',
    name: 'C2',
    tier: 2,
    image: SUPPLIED_ASSETS.ships.C2,
    torpedoRange: '7 hexes',
    mineRange: '4 hexes',
    rocketRange: 'Entire board',
    torpedoAmmo: '30',
    mineAmmo: '30',
    rocketAmmo: 'Unlimited',
    unlockMatches: 320,
    progressionRequirement: '320 completed matches',
    shopProductId: null,
    targetPriceSpec: null,
    matchmakingAvailable: true,
    notes:
      'Tier 2 combat submarine with 7-hex torpedo range, 4-hex mine range, 30-unit shared torpedo/mine reserves, and unlimited rockets.',
  },
  {
    id: 'D1',
    name: 'D1',
    tier: 2,
    image: SUPPLIED_ASSETS.ships.D1,
    torpedoRange: '8 hexes',
    mineRange: '5 hexes',
    rocketRange: 'Entire board',
    torpedoAmmo: '36',
    mineAmmo: '36',
    rocketAmmo: 'Unlimited',
    unlockMatches: 640,
    progressionRequirement: '640 completed matches',
    shopProductId: 'deadlagoon_ship_d1',
    targetPriceSpec: '$10 spec target (unverified)',
    matchmakingAvailable: true,
    notes:
      'High-capacity Tier 2 submarine reaching 8 hexes on torpedoes and 5 hexes on mines, carrying 36 shared torpedoes and mines.',
  },
  {
    id: 'D2',
    name: 'D2',
    tier: 3,
    image: SUPPLIED_ASSETS.ships.D2,
    torpedoRange: '10 hexes',
    mineRange: '7 hexes',
    rocketRange: 'Entire board',
    torpedoAmmo: '48',
    mineAmmo: '48',
    rocketAmmo: 'Unlimited',
    unlockMatches: 1280,
    progressionRequirement: '1,280 completed matches',
    shopProductId: null,
    targetPriceSpec: null,
    matchmakingAvailable: true,
    notes:
      'Entry Tier 3 submarine with 10-hex torpedo range, 7-hex mine deployment range, and 48-unit shared torpedo and mine pools.',
  },
  {
    id: 'E1',
    name: 'E1',
    tier: 3,
    image: SUPPLIED_ASSETS.ships.E1,
    torpedoRange: '12 hexes',
    mineRange: '10 hexes',
    rocketRange: 'Entire board',
    torpedoAmmo: '64',
    mineAmmo: '64',
    rocketAmmo: 'Unlimited',
    unlockMatches: 2560,
    progressionRequirement: '2,560 completed matches',
    shopProductId: 'deadlagoon_ship_e1',
    targetPriceSpec: '$12 spec target (unverified)',
    matchmakingAvailable: true,
    notes:
      'Tier 3 heavy submarine carrying 64 shared torpedoes and 64 shared mines with 12-hex torpedo and 10-hex mine reach.',
  },
  {
    id: 'E2',
    name: 'E2',
    tier: 3,
    image: SUPPLIED_ASSETS.ships.E2,
    torpedoRange: '13 hexes',
    mineRange: 'Entire board',
    rocketRange: 'Entire board',
    torpedoAmmo: 'Unlimited',
    mineAmmo: 'Unlimited',
    rocketAmmo: 'Unlimited',
    unlockMatches: 5120,
    progressionRequirement: '5,120 completed matches',
    shopProductId: null,
    targetPriceSpec: null,
    matchmakingAvailable: true,
    notes:
      'Top Tier 3 submarine with 13-hex torpedo range, board-wide mine range, and unlimited torpedoes, mines, and rockets.',
  },
];

export const THE_GAME_FEATURES: string[] = [
  'Turn-based tactical combat.',
  'Multiplayer matches for 2–6 players.',
  'Free-for-All battles.',
  '12 submarines per player.',
  'Hexagonal battlefield.',
  'Three weapon types: rockets, torpedoes and mines.',
  'Different submarine types with different weapon ranges and ammunition capacities.',
  'Progression through completed matches.',
  'Server-authoritative online match rules.',
];

export interface WeaponInfo {
  id: 'rockets' | 'torpedoes' | 'mines';
  name: string;
  headline: string;
  image: string;
  rules: string[];
}

export const WEAPONS_DATA: WeaponInfo[] = [
  {
    id: 'rockets',
    name: 'Rocket',
    headline: 'Unlimited ammunition. Unlimited board range.',
    image: SUPPLIED_ASSETS.weapons.rocket,
    rules: [
      'Launch a rocket at any valid hex on the battlefield.',
      'All living submarines occupying the target hex are destroyed.',
      'This includes friendly submarines.',
      'Adjacent hexes are not affected.',
    ],
  },
  {
    id: 'torpedoes',
    name: 'Torpedo',
    headline: 'Directional attacks with limited range.',
    image: SUPPLIED_ASSETS.weapons.torpedo,
    rules: [
      'Launch a torpedo in one of six hex directions.',
      'Travels in a straight line and stops at the first occupied hex or the edge of the battlefield.',
      'All living submarines occupying the impact hex are destroyed.',
      'If no occupied hex is reached within the permitted range, the torpedo misses.',
      'Torpedo ammunition is shared across the player’s fleet.',
    ],
  },
  {
    id: 'mines',
    name: 'Naval Mine',
    headline: 'Hidden battlefield traps.',
    image: SUPPLIED_ASSETS.weapons.mine,
    rules: [
      'Deploy a mine on a legal hex within the selected submarine’s mine range.',
      'An active mine is designed to remain hidden from opponents (subject to release Fog of War verification).',
      'When a submarine moves onto a mined hex, the mine is triggered.',
      'The explosion destroys living submarines on the mine’s hex and all adjacent hexes.',
      'Mines can also destroy submarines belonging to their owner, and mine ammunition is shared across the fleet.',
    ],
  },
];

export interface ShopProduct {
  shipId: 'B1' | 'C1' | 'D1' | 'E1';
  productId: string;
  tier: 1 | 2 | 3;
  unlockMatches: number;
  image: string;
  description: string;
}

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    shipId: 'B1',
    productId: 'deadlagoon_ship_b1',
    tier: 1,
    unlockMatches: 40,
    image: SUPPLIED_ASSETS.ships.B1,
    description: 'Permanent unlock alternative to reaching 40 completed matches for Model B1.',
  },
  {
    shipId: 'C1',
    productId: 'deadlagoon_ship_c1',
    tier: 2,
    unlockMatches: 160,
    image: SUPPLIED_ASSETS.ships.C1,
    description: 'Permanent unlock alternative to reaching 160 completed matches for Model C1.',
  },
  {
    shipId: 'D1',
    productId: 'deadlagoon_ship_d1',
    tier: 2,
    unlockMatches: 640,
    image: SUPPLIED_ASSETS.ships.D1,
    description: 'Permanent unlock alternative to reaching 640 completed matches for Model D1.',
  },
  {
    shipId: 'E1',
    productId: 'deadlagoon_ship_e1',
    tier: 3,
    unlockMatches: 2560,
    image: SUPPLIED_ASSETS.ships.E1,
    description: 'Permanent unlock alternative to reaching 2,560 completed matches for Model E1.',
  },
];

export const MATCHMAKING_TIERS = [
  {
    tier: 'TIER 1',
    ships: ['A1', 'B1', 'B2'],
    note: 'Starting and Tier 1 progression submarines matched together.',
  },
  {
    tier: 'TIER 2',
    ships: ['C1', 'C2', 'D1'],
    note: 'Mid-tier tactical hulls matched exclusively within Tier 2.',
  },
  {
    tier: 'TIER 3',
    ships: ['D2', 'E1', 'E2'],
    note: 'Top-tier submarines matched exclusively within Tier 3.',
  },
];

export interface FeatureMatrixItem {
  area: string;
  status: FeatureStatus;
  notes: string;
}

export const FEATURE_MATRIX: FeatureMatrixItem[] = [
  {
    area: 'Core FFA Turn-Based Hex Rules (2–6 players, 12 ships, 30s timers)',
    status: 'Implemented',
    notes:
      'Hex movement, stacking multiple subs on one hex, 2 successful actions per turn, rockets, torpedoes, mines, and friendly fire.',
  },
  {
    area: 'Server-Authoritative Matchmaking Tiers (Tiers 1–3) & Progression',
    status: 'Implemented',
    notes:
      'Completed FFA matches grant progression credits (0 to 5,120 matches); A2 is excluded from matchmaking.',
  },
  {
    area: 'Private Rooms (Room Code Creation & Invites)',
    status: 'Partially Implemented',
    notes:
      'Designed for room code invites; full room creation, joining, and match start flow requires release verification.',
  },
  {
    area: 'Fog of War (Hidden Enemy Positions & Mines)',
    status: 'Partially Implemented',
    notes:
      'Server uses player-specific match views, but complete Fog of War behavior is not yet fully release-verified.',
  },
  {
    area: 'Google Play Permanent Unlocks (B1, C1, D1, E1)',
    status: 'Unverified',
    notes:
      'Product IDs are configured, but localized Google Play prices and full runtime purchase behavior are not yet verified.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'players',
    question: 'How many players can join a match?',
    answer: 'Matches support 2–6 players.',
  },
  {
    id: 'team-game',
    question: 'Is Dead Lagoon a team game?',
    answer: 'The main game mode is Free-for-All. Every player competes independently.',
  },
  {
    id: 'fleet-count',
    question: 'How many submarines does each player control?',
    answer: 'Each player commands 12 submarines of one selected type.',
  },
  {
    id: 'turn-based',
    question: 'Is combat turn-based?',
    answer: 'Yes. Each player receives a turn with up to two successful actions.',
  },
  {
    id: 'weapons-available',
    question: 'Which weapons are available?',
    answer: 'Rockets, torpedoes and naval mines.',
  },
  {
    id: 'rockets-unlimited',
    question: 'Are rockets limited?',
    answer: 'No. Rockets have unlimited ammunition and unlimited board range.',
  },
  {
    id: 'torpedoes-unlimited',
    question: 'Are torpedoes unlimited?',
    answer: 'Most submarine types have a limited shared torpedo pool. E2 has unlimited torpedoes.',
  },
  {
    id: 'unlock-subs',
    question: 'How do I unlock new submarines?',
    answer: 'By completing matches. Progression is based on matches played, not wins.',
  },
  {
    id: 'tiers-matchmaking',
    question: 'Can I use different submarine tiers in online matchmaking?',
    answer: 'No. Online matchmaking requires players to use submarines from the same tier.',
  },
  {
    id: 'teams-or-ai',
    question: 'Does the game have teams or AI opponents?',
    answer: 'The main FFA mode has no teams and no AI opponents.',
  },
];

export interface NewsItem {
  id: string;
  category: string;
  statusTag: FeatureStatus;
  title: string;
  excerpt: string;
  body: string[];
}

export const NEWS_UPDATES: NewsItem[] = [
  {
    id: 'catalog-and-rules-published',
    category: 'Game Rules & Fleet',
    statusTag: 'Implemented',
    title: 'Official Submarine Catalog & Turn Rules Published',
    excerpt:
      'Complete specifications for all 9 active matchmaking submarines across Tiers 1–3, plus full Free-for-All turn and weapon rules.',
    body: [
      'Every player enters Free-for-All matches with 12 submarines of a single selected model, placed during a 30-second deployment phase.',
      'All active matchmaking submarines carry unlimited rockets, while torpedo and mine ranges and shared ammunition pools scale across Tiers 1, 2, and 3 up to E2.',
    ],
  },
  {
    id: 'fog-of-war-and-rooms',
    category: 'Online Systems',
    statusTag: 'Partially Implemented',
    title: 'Fog of War & Private Rooms Verification Status',
    excerpt:
      'Server-authoritative match views and private room code flows are under active release verification.',
    body: [
      'While the server provides player-specific match views, complete Fog of War behavior hiding every enemy position and mine is not yet fully release-verified.',
      'Private room creation, joining, and match start flows will be advertised as fully available once verified in the current release.',
    ],
  },
  {
    id: 'google-play-shop-status',
    category: 'Store Configuration',
    statusTag: 'Unverified',
    title: 'Permanent Submarine Unlocks & Runtime Billing Notice',
    excerpt:
      'Product IDs deadlagoon_ship_b1 through deadlagoon_ship_e1 are configured without altering combat balance or matchmaking tiers.',
    body: [
      'Optional permanent unlock products exist in configuration for B1, C1, D1, and E1 as alternatives to match progression.',
      'Google Play product configuration, localized pricing, and complete runtime purchase behavior remain unverified, so active store pricing and buy buttons are withheld.',
    ],
  },
];

export type GalleryCategory =
  | 'Battlefield'
  | 'Main Menu'
  | 'Submarine Fleet'
  | 'Rocket Combat'
  | 'Torpedo Combat'
  | 'Mine Warfare';

export interface GalleryMediaItem {
  id: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  image: string;
  isScreenshot?: boolean;
}

export const GALLERY_MEDIA: GalleryMediaItem[] = [
  {
    id: 'battlefield-hex',
    title: 'Hexagonal Battlefield & 12-Ship Placement',
    caption:
      'Actual Dead Lagoon gameplay screenshot showing the bright blue hex arena, 6 player counters ([P1=12] through P6=12), and 12 deployed submarines.',
    category: 'Battlefield',
    image: SUPPLIED_ASSETS.gameplayHex,
    isScreenshot: true,
  },
  {
    id: 'main-key-art',
    title: 'Dead Lagoon Official Emblem & Promotional Art',
    caption:
      'Original 512×512 Dead Lagoon key artwork showcasing submarine combat with torpedoes, rockets, and mines.',
    category: 'Main Menu',
    image: SUPPLIED_ASSETS.logo,
  },
  {
    id: 'rocket-ordnance',
    title: 'Rocket Ordnance — Unlimited Board Range',
    caption: 'Rocket asset used for unlimited-range hex attacks across the battlefield.',
    category: 'Rocket Combat',
    image: SUPPLIED_ASSETS.weapons.rocket,
  },
  {
    id: 'torpedo-ordnance',
    title: 'Torpedo Ordnance — 6-Direction Line Strike',
    caption: 'Torpedo asset fired along one of six straight hex directions.',
    category: 'Torpedo Combat',
    image: SUPPLIED_ASSETS.weapons.torpedo,
  },
  {
    id: 'mine-ordnance',
    title: 'Naval Mine — Hidden Hex & Adjacent Blast',
    caption: 'Naval mine asset triggered when a submarine moves onto a mined hex.',
    category: 'Mine Warfare',
    image: SUPPLIED_ASSETS.weapons.mine,
  },
  {
    id: 'fleet-e1',
    title: 'Tier 3 Submarine — Model E1',
    caption: '12-hex torpedo range, 10-hex mine range, 64 shared torpedoes & mines.',
    category: 'Submarine Fleet',
    image: SUPPLIED_ASSETS.ships.E1,
  },
  {
    id: 'fleet-e2',
    title: 'Tier 3 Submarine — Model E2',
    caption: '13-hex torpedo range, board-wide mine range, unlimited torpedoes, mines & rockets.',
    category: 'Submarine Fleet',
    image: SUPPLIED_ASSETS.ships.E2,
  },
  {
    id: 'fleet-c1',
    title: 'Tier 2 Submarine — Model C1',
    caption: '6-hex torpedo range, 3-hex mine range, 24 shared torpedoes & mines.',
    category: 'Submarine Fleet',
    image: SUPPLIED_ASSETS.ships.C1,
  },
];
