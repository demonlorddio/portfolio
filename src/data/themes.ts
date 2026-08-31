import { Gamepad2, Skull, Zap, Leaf, Sparkles, Monitor, Flame, Swords } from 'lucide-react';
import { YakuzaStyles, type YakuzaStyle } from './yakuza-styles';

export interface Theme {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  colors: {
    background: string;
    foreground: string;
    primary: string;
    primaryForeground: string;
    secondary: string;
    secondaryForeground: string;
    accent: string;
    accentForeground: string;
    muted: string;
    mutedForeground: string;
    border: string;
    card: string;
    cardForeground: string;
  };
  fonts: {
    mono: string;
    sans: string;
    display?: string;
  };
  effects: {
    particleColors: string[];
    cursorColor: string;
    cursorGlow: string;
    backgroundPattern: 'grid' | 'dots' | 'mesh' | 'stars' | 'none';
    glowIntensity: number;
  };
  animations: {
    floatSpeed: number;
    pulseSpeed: number;
    transitionDuration: string;
  };
  yakuzaStyle?: YakuzaStyle;
}

// Theme definitions
export const themes: Record<string, Theme & { yakuzaStyle?: YakuzaStyle }> = {
  techy: {
    id: 'techy',
    name: 'Techy',
    icon: Monitor,
    description: 'Clean terminal aesthetic with green accents',
    colors: {
      background: '#030712',
      foreground: '#f1f5f9',
      primary: '#00ff88',
      primaryForeground: '#030712',
      secondary: '#1f2937',
      secondaryForeground: '#f1f5f9',
      accent: '#00ccff',
      accentForeground: '#030712',
      muted: '#111827',
      mutedForeground: '#6b7280',
      border: '#374151',
      card: '#0f172a',
      cardForeground: '#f1f5f9',
    },
    fonts: {
      mono: '"JetBrains Mono", "Fira Code", monospace',
      sans: '"Inter", system-ui, sans-serif',
      display: '"Space Grotesk", system-ui, sans-serif',
    },
    effects: {
      particleColors: ['#00ff88', '#00ccff', '#ff0066', '#ffff00', '#ffffff'],
      cursorColor: '#ffffff',
      cursorGlow: '#00ff88',
      backgroundPattern: 'dots',
      glowIntensity: 0.6,
    },
    animations: {
      floatSpeed: 6,
      pulseSpeed: 3,
      transitionDuration: '0.3s',
    },
  },

  osu: {
    id: 'osu',
    name: 'osu!',
    icon: Gamepad2,
    description: 'DDLC Skin v1.0 inspired osu! interface',
    colors: {
      background: '#16070B',
      foreground: '#FFF7FA',
      primary: '#F21839',
      primaryForeground: '#FFFFFF',
      secondary: '#3B101B',
      secondaryForeground: '#FFDDE7',
      accent: '#FFC000',
      accentForeground: '#1B070B',
      muted: '#2A0B14',
      mutedForeground: '#FFD0DC',
      border: '#F07A96',
      card: '#250A12',
      cardForeground: '#FFF7FA',
    },
    fonts: {
      mono: '"JetBrains Mono", "Roboto Mono", monospace',
      sans: '"Inter", system-ui, sans-serif',
      display: '"Montserrat", "Poppins", system-ui, sans-serif',
    },
    effects: {
      particleColors: ['#FFC000', '#00CA00', '#127CFF', '#F21839', '#FF8DB0'],
      cursorColor: '#F21839',
      cursorGlow: '#FFC0CB',
      backgroundPattern: 'none',
      glowIntensity: 0.85,
    },
    animations: {
      floatSpeed: 8,
      pulseSpeed: 2,
      transitionDuration: '0.2s',
    },
  },

  retro: {
    id: 'retro',
    name: 'Retro Gaming',
    icon: Zap,
    description: '8-bit pixel aesthetic with CRT vibes',
    colors: {
      background: '#1a1a2e',
      foreground: '#00ff00',
      primary: '#00ff00',
      primaryForeground: '#1a1a2e',
      secondary: '#16213e',
      secondaryForeground: '#00ff00',
      accent: '#ff00ff',
      accentForeground: '#1a1a2e',
      muted: '#0f0f23',
      mutedForeground: '#008800',
      border: '#00ff00',
      card: '#0f0f23',
      cardForeground: '#00ff00',
    },
    fonts: {
      mono: '"Press Start 2P", "JetBrains Mono", monospace',
      sans: '"Press Start 2P", "JetBrains Mono", monospace',
      display: '"Press Start 2P", "JetBrains Mono", monospace',
    },
    effects: {
      particleColors: ['#00ff00', '#ffff00', '#ff00ff', '#00ffff', '#ff8800'],
      cursorColor: '#00ff00',
      cursorGlow: '#00ff00',
      backgroundPattern: 'dots',
      glowIntensity: 0.4,
    },
    animations: {
      floatSpeed: 8,
      pulseSpeed: 1.5,
      transitionDuration: '0.1s',
    },
  },

  minimal: {
    id: 'minimal',
    name: 'Minimal',
    icon: Sparkles,
    description: 'Clean monochrome with subtle motion',
    colors: {
      background: '#fafafa',
      foreground: '#171717',
      primary: '#171717',
      primaryForeground: '#fafafa',
      secondary: '#e5e5e5',
      secondaryForeground: '#171717',
      accent: '#737373',
      accentForeground: '#fafafa',
      muted: '#f5f5f5',
      mutedForeground: '#a3a3a3',
      border: '#e5e5e5',
      card: '#ffffff',
      cardForeground: '#171717',
    },
    fonts: {
      mono: '"JetBrains Mono", "Fira Code", monospace',
      sans: '"Inter", system-ui, sans-serif',
      display: '"Inter", system-ui, sans-serif',
    },
    effects: {
      particleColors: ['#171717', '#737373', '#a3a3a3', '#d4d4d4'],
      cursorColor: '#171717',
      cursorGlow: '#737373',
      backgroundPattern: 'none',
      glowIntensity: 0.1,
    },
    animations: {
      floatSpeed: 10,
      pulseSpeed: 5,
      transitionDuration: '0.4s',
    },
  },

  nature: {
    id: 'nature',
    name: 'Nature',
    icon: Leaf,
    description: 'Earth tones with organic feel',
    colors: {
      background: '#0d1b0d',
      foreground: '#e8f5e9',
      primary: '#4ade80',
      primaryForeground: '#0d1b0d',
      secondary: '#1b3a1b',
      secondaryForeground: '#e8f5e9',
      accent: '#facc15',
      accentForeground: '#0d1b0d',
      muted: '#14532d',
      mutedForeground: '#86efac',
      border: '#22c55e',
      card: '#14532d',
      cardForeground: '#e8f5e9',
    },
    fonts: {
      mono: '"JetBrains Mono", "Fira Code", monospace',
      sans: '"DM Sans", system-ui, sans-serif',
      display: '"Playfair Display", serif',
    },
    effects: {
      particleColors: ['#4ade80', '#86efac', '#facc15', '#fde047', '#a3e635'],
      cursorColor: '#4ade80',
      cursorGlow: '#86efac',
      backgroundPattern: 'mesh',
      glowIntensity: 0.5,
    },
    animations: {
      floatSpeed: 8,
      pulseSpeed: 4,
      transitionDuration: '0.5s',
    },
  },

  space: {
    id: 'space',
    name: 'Space',
    icon: Sparkles,
    description: 'Deep cosmos with starfield particles',
    colors: {
      background: '#050510',
      foreground: '#e8e8f0',
      primary: '#a855f7',
      primaryForeground: '#ffffff',
      secondary: '#1e1e3f',
      secondaryForeground: '#e8e8f0',
      accent: '#06b6d4',
      accentForeground: '#050510',
      muted: '#111122',
      mutedForeground: '#7c7c9c',
      border: '#3b3b6b',
      card: '#0f0f23',
      cardForeground: '#e8e8f0',
    },
    fonts: {
      mono: '"JetBrains Mono", "Fira Code", monospace',
      sans: '"Space Grotesk", system-ui, sans-serif',
      display: '"Exo 2", system-ui, sans-serif',
    },
    effects: {
      particleColors: ['#a855f7', '#06b6d4', '#ec4899', '#fbbf24', '#ffffff'],
      cursorColor: '#a855f7',
      cursorGlow: '#06b6d4',
      backgroundPattern: 'stars',
      glowIntensity: 0.8,
    },
    animations: {
      floatSpeed: 12,
      pulseSpeed: 6,
      transitionDuration: '0.6s',
    },
  },

  hollowknight: {
    id: 'hollowknight',
    name: 'Hollow Knight',
    icon: Flame,
    description: 'Explore the cursed kingdom of Hallownest',
    colors: {
      background: '#08080c',
      foreground: '#c8c8d4',
      primary: '#8ab4d4',
      primaryForeground: '#08080c',
      secondary: '#12121c',
      secondaryForeground: '#c8c8d4',
      accent: '#e8632a',
      accentForeground: '#08080c',
      muted: '#0e0e16',
      mutedForeground: '#5a5a72',
      border: '#2a2a3a',
      card: '#0c0c14',
      cardForeground: '#c8c8d4',
    },
    fonts: {
      mono: '"JetBrains Mono", "Fira Code", monospace',
      sans: '"Inter", system-ui, sans-serif',
      display: '"Cinzel", "Playfair Display", serif',
    },
    effects: {
      particleColors: ['#8ab4d4', '#e8632a', '#c8c8d4', '#5a5a72', '#a8d4e8'],
      cursorColor: '#e8632a',
      cursorGlow: '#ff8844',
      backgroundPattern: 'none',
      glowIntensity: 0.7,
    },
    animations: {
      floatSpeed: 14,
      pulseSpeed: 4,
      transitionDuration: '0.5s',
    },
  },

  yakuza: {
    id: 'yakuza',
    name: 'Yakuza',
    icon: Swords,
    description: '4 fighting styles — Prowler, Rush, Dragon, Beast',
    colors: {
      background: '#0a0510',
      foreground: '#e8d0f8',
      primary: '#c84bf5',
      primaryForeground: '#0a0510',
      secondary: '#1a0a2e',
      secondaryForeground: '#e8d0f8',
      accent: '#ff2d75',
      accentForeground: '#0a0510',
      muted: '#0d0818',
      mutedForeground: 'rgba(200,160,230,0.5)',
      border: '#2a1a4a',
      card: '#0d0818',
      cardForeground: '#e8d0f8',
    },
    fonts: {
      mono: '"JetBrains Mono", "Fira Code", monospace',
      sans: '"Inter", system-ui, sans-serif',
      display: '"Orbitron", "Rajdhani", system-ui, sans-serif',
    },
    effects: {
      particleColors: ['#c84bf5', '#ff2d75', '#ffd700', '#ff0000', '#ffffff'],
      cursorColor: '#c84bf5',
      cursorGlow: '#ff2d75',
      backgroundPattern: 'none',
      glowIntensity: 0.9,
    },
    animations: {
      floatSpeed: 6,
      pulseSpeed: 2,
      transitionDuration: '0.3s',
    },
    yakuzaStyle: 'prowler',
  },
};

export type ThemeId = keyof typeof themes;

export const defaultTheme: ThemeId = 'techy';

export function getTheme(id: ThemeId): Theme {
  return themes[id] || themes[defaultTheme];
}

export function getAllThemes(): Theme[] {
  return Object.values(themes);
}

export { YakuzaStyles } from './yakuza-styles';
export type { YakuzaStyle } from './yakuza-styles';
