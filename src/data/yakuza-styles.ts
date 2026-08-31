// Yakuza fighting styles — per-style data for the Yakuza theme
// Keyboard shortcuts: P (Prowler), R (Rush), D (Dragon), B (Beast)

export type YakuzaStyle = 'prowler' | 'rush' | 'dragon' | 'beast';

export interface YakuzaStyleConfig {
  id: YakuzaStyle;
  label: string;
  key: string; // keyboard shortcut
  kanji: string; // single kanji for HUD
  kanjiReading: string; // romaji reading
  heroKanji: string; // large hero background kanji
  resolvePercent: number; // HUD resolve bar value (0–100)
  heroTitle: string; // style-specific hero subtitle
  heroTagline: string; // style-specific tagline
  // Cursor config
  cursorShape: 'ring' | 'streak' | 'goldRing' | 'claw';
  cursorColor: string;
  cursorTrail: boolean;
  // Background type
  bgType: 'rain' | 'speedlines' | 'particles' | 'bloodDrips';
  // Physics enabled
  physicsEnabled: boolean;
  // Card style
  cardRadius: number; // border-radius in px
  cardHoverTranslateX: number; // lunge distance on hover
  cardHoverTranslateY: number;
  cardShadowStyle: 'glow' | 'offset' | 'bloom' | 'heavy';
  // Scroll feel
  scrollMomentum: number; // 0 = none, 1 = max
  // Entrance animation
  entrance: 'fade' | 'slideLeft' | 'zoomBounce' | 'none';
}

export const YakuzaStyles: YakuzaStyleConfig[] = [
  {
    id: 'prowler',
    label: 'PROWLER',
    key: 'P',
    kanji: '潜',
    kanjiReading: 'Sen',
    heroKanji: '影',
    resolvePercent: 30,
    heroTitle: 'The Shadow Walks',
    heroTagline: 'You don\'t need to be seen to be dangerous.',
    cursorShape: 'ring',
    cursorColor: '#c84bf5',
    cursorTrail: true,
    bgType: 'rain',
    physicsEnabled: false,
    cardRadius: 4,
    cardHoverTranslateX: 0,
    cardHoverTranslateY: -2,
    cardShadowStyle: 'glow',
    scrollMomentum: 0,
    entrance: 'fade',
  },
  {
    id: 'rush',
    label: 'RUSH',
    key: 'R',
    kanji: '速',
    kanjiReading: 'Soku',
    heroKanji: '雷',
    resolvePercent: 75,
    heroTitle: 'All-Out Attack',
    heroTagline: 'Hesitation is defeat.',
    cursorShape: 'streak',
    cursorColor: '#ff2d2d',
    cursorTrail: true,
    bgType: 'speedlines',
    physicsEnabled: false,
    cardRadius: 0,
    cardHoverTranslateX: 8,
    cardHoverTranslateY: 0,
    cardShadowStyle: 'offset',
    scrollMomentum: 1,
    entrance: 'slideLeft',
  },
  {
    id: 'dragon',
    label: 'DRAGON',
    key: 'D',
    kanji: '龍',
    kanjiReading: 'Ryuu',
    heroKanji: '龍',
    resolvePercent: 60,
    heroTitle: 'The Emperor\'s Gaze',
    heroTagline: 'Power does not rush. It arrives.',
    cursorShape: 'goldRing',
    cursorColor: '#ffd700',
    cursorTrail: true,
    bgType: 'particles',
    physicsEnabled: false,
    cardRadius: 0,
    cardHoverTranslateX: 0,
    cardHoverTranslateY: -4,
    cardShadowStyle: 'bloom',
    scrollMomentum: 0.5,
    entrance: 'zoomBounce',
  },
  {
    id: 'beast',
    label: 'BEAST',
    key: 'B',
    kanji: '獣',
    kanjiReading: 'Juu',
    heroKanji: '獣',
    resolvePercent: 90,
    heroTitle: 'Gravity Has No Mercy',
    heroTagline: 'The rules don\'t apply here.',
    cursorShape: 'claw',
    cursorColor: '#ff0000',
    cursorTrail: false,
    bgType: 'bloodDrips',
    physicsEnabled: true,
    cardRadius: 0,
    cardHoverTranslateX: 0,
    cardHoverTranslateY: 0,
    cardShadowStyle: 'heavy',
    scrollMomentum: 0,
    entrance: 'none',
  },
];

export const defaultYakuzaStyle: YakuzaStyle = 'prowler';

export function getYakuzaStyle(id: YakuzaStyle): YakuzaStyleConfig {
  return YakuzaStyles.find((s) => s.id === id) ?? YakuzaStyles[0];
}

// Color palettes per style (from YAKUZA.md)
export const YakuzaPalettes: Record<YakuzaStyle, {
  background: string;
  primary: string;
  accent: string;
  secondary: string;
  foreground: string;
  mutedForeground: string;
  border: string;
  card: string;
}> = {
  prowler: {
    background: '#0a0510',
    primary: '#c84bf5',
    accent: '#ff2d75',
    secondary: '#1a0a2e',
    foreground: '#e8d0f8',
    mutedForeground: 'rgba(200,160,230,0.5)',
    border: '#2a1a4a',
    card: '#0d0818',
  },
  rush: {
    background: '#0d0000',
    primary: '#ff2d2d',
    accent: '#ff6644',
    secondary: '#1a0000',
    foreground: '#ffe8e8',
    mutedForeground: 'rgba(255,200,200,0.5)',
    border: '#3a0a0a',
    card: '#140000',
  },
  dragon: {
    background: '#0a0000',
    primary: '#ffd700',
    accent: '#ff8c00',
    secondary: '#1a0800',
    foreground: '#ffe8c0',
    mutedForeground: 'rgba(255,215,100,0.5)',
    border: '#3a1a00',
    card: '#0f0500',
  },
  beast: {
    background: '#0a0000',
    primary: '#8b0000',
    accent: '#ff0000',
    secondary: '#1a0000',
    foreground: '#ffcccc',
    mutedForeground: 'rgba(255,150,150,0.5)',
    border: '#3a0000',
    card: '#0f0000',
  },
};
