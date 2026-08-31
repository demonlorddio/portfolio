'use client';

import { createContext, useContext, useEffect, useReducer, useCallback, ReactNode } from 'react';
import { themes, Theme, ThemeId, getTheme, defaultTheme } from '@/data/themes';

interface ThemeState {
  currentTheme: Theme;
  themeId: ThemeId;
}

type ThemeAction =
  | { type: 'SET_THEME'; payload: ThemeId }
  | { type: 'INIT'; payload: ThemeId };

const initialState: ThemeState = {
  currentTheme: themes[defaultTheme],
  themeId: defaultTheme,
};

function themeReducer(state: ThemeState, action: ThemeAction): ThemeState {
  switch (action.type) {
    case 'SET_THEME': {
      const theme = getTheme(action.payload);
      return {
        ...state,
        currentTheme: theme,
        themeId: action.payload,
      };
    }
    case 'INIT': {
      const theme = getTheme(action.payload);
      return {
        ...state,
        currentTheme: theme,
        themeId: action.payload,
      };
    }
    default:
      return state;
  }
}

interface ThemeContextType {
  theme: Theme;
  themeId: ThemeId;
  setTheme: (id: ThemeId) => void;
  themes: Theme[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(themeReducer, initialState);

  // Apply theme to document root
  const applyTheme = useCallback((theme: Theme) => {
    const root = document.documentElement;
    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
    root.style.setProperty('--font-mono', theme.fonts.mono);
    root.style.setProperty('--font-sans', theme.fonts.sans);
    if (theme.fonts.display) {
      root.style.setProperty('--font-display', theme.fonts.display);
    }
    // Effects
    root.style.setProperty('--cursor-color', theme.effects.cursorColor);
    root.style.setProperty('--cursor-glow', theme.effects.cursorGlow);
    root.style.setProperty('--glow-intensity', theme.effects.glowIntensity.toString());
    root.style.setProperty('--float-speed', `${theme.animations.floatSpeed}s`);
    root.style.setProperty('--pulse-speed', `${theme.animations.pulseSpeed}s`);
    root.style.setProperty('--transition-duration', theme.animations.transitionDuration);
    root.style.setProperty('--particle-colors', theme.effects.particleColors.join(','));
    root.style.setProperty('--background-pattern', theme.effects.backgroundPattern);

    // Data attribute for CSS selectors
    root.setAttribute('data-theme', theme.id);
  }, []);

  // Initialize from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('portfolio-theme') as ThemeId | null;
    if (saved && themes[saved]) {
      dispatch({ type: 'INIT', payload: saved });
    }
  }, []);

  // Apply theme on change
  useEffect(() => {
    applyTheme(state.currentTheme);
    localStorage.setItem('portfolio-theme', state.themeId);
  }, [state.currentTheme, applyTheme]);

  const setTheme = useCallback((id: ThemeId) => {
    dispatch({ type: 'SET_THEME', payload: id });
  }, []);

  return (
    <ThemeContext.Provider value={{
      theme: state.currentTheme,
      themeId: state.themeId,
      setTheme,
      themes: Object.values(themes),
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}