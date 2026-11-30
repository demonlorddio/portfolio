'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { useTheme } from '@/components/providers/ThemeProvider';
import { YakuzaStyles, type YakuzaStyle } from '@/data/yakuza-styles';
import { createPhysicsEngine, destroyPhysicsEngine, type PhysicsEngine } from '@/lib/yakuza-physics';
import { motion } from 'framer-motion';
import { ChevronUp, ChevronDown, Zap } from 'lucide-react';

// Persist active Yakuza sub-style to localStorage
const STORAGE_KEY = 'yakuza-style';

function getStoredStyle(): YakuzaStyle {
  if (typeof window === 'undefined') return 'prowler';
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && YakuzaStyles.some((s) => s.id === stored)) return stored as YakuzaStyle;
  return 'prowler';
}

function setStoredStyle(style: YakuzaStyle) {
  localStorage.setItem(STORAGE_KEY, style);
}

interface YakuzaHUDProps {
  style: YakuzaStyle;
  onSwitch: (style: YakuzaStyle) => void;
  isBeastMode: boolean;
}

export default function YakuzaHUD({ style, onSwitch, isBeastMode }: YakuzaHUDProps) {
  const { theme, themeId } = useTheme();
  const styleConfig = YakuzaStyles.find((s) => s.id === style) ?? YakuzaStyles[0];
  const resolveWidth = `${styleConfig.resolvePercent}%`;

  // Keyboard shortcut handler
  useEffect(() => {
    if (themeId !== 'yakuza') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Never hijack typing or browser/OS shortcuts
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const key = e.key.toUpperCase();
      if (key === 'P' || key === 'R' || key === 'D' || key === 'B') {
        const targetStyle = YakuzaStyles.find((s) => s.key === key);
        if (targetStyle && targetStyle.id !== style && onSwitch) {
          onSwitch(targetStyle.id);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [themeId, style, onSwitch]);

  if (themeId !== 'yakuza') return null;

  return (
    <>
      {/* Fixed HUD — top-right: style name + kanji + resolve bar */}
      <div className="yakuza-hud" aria-hidden="true">
        {/* Style badge */}
        <div className="yakuza-hud-badge">
          <span className="yakuza-hud-kanji">{styleConfig.kanji}</span>
          <span className="yakuza-hud-label">{styleConfig.label}</span>
          <span className="yakuza-hud-reading">{styleConfig.kanjiReading}</span>
        </div>

        {/* Resolve bar */}
        <div className="yakuza-hud-resolve-container">
          <div className="yakuza-hud-resolve-label">
            <span>Resolve</span>
            <span>{styleConfig.resolvePercent}%</span>
          </div>
          <div className="yakuza-hud-resolve-track">
            <div
              className="yakuza-hud-resolve-fill"
              style={{
                width: resolveWidth,
                animation: isBeastMode ? 'yakuza-beast-pulse 1s ease-in-out infinite' : 'none',
              }}
            />
          </div>
        </div>

        {/* Style switcher buttons */}
        <div className="yakuza-hud-switcher">
          {YakuzaStyles.map((s) => (
            <button
              key={s.id}
              onClick={() => onSwitch(s.id)}
              className={`yakuza-hud-switch-btn ${style === s.id ? 'yakuza-hud-switch-active' : ''}`}
              title={`${s.label} (${s.key})`}
              style={
                style === s.id
                  ? { borderColor: s.id === 'prowler' ? '#c84bf5' : s.id === 'rush' ? '#ff2d2d' : s.id === 'dragon' ? '#ffd700' : '#ff0000' }
                  : undefined
              }
            >
              <span className="yakuza-switch-key">{s.key}</span>
              <span className="yakuza-switch-kanji">{s.kanji}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Flash transition overlay (shown on style switch) */}
      <StyleFlashOverlay activeStyle={style ?? 'prowler'} />
    </>
  );
}

// Flash overlay that shows when switching styles
function StyleFlashOverlay({ activeStyle }: { activeStyle: YakuzaStyle }) {
  const [showing, setShowing] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastStyleRef = useRef<YakuzaStyle | null>(null);

  useEffect(() => {
    if (activeStyle !== lastStyleRef.current) {
      lastStyleRef.current = activeStyle;
      setShowing(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setShowing(false), 500);
    }
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [activeStyle]);

  const styleConfig = YakuzaStyles.find((s) => s.id === activeStyle) ?? YakuzaStyles[0];
  const flashColor =
    activeStyle === 'prowler' ? '#c84bf5' :
    activeStyle === 'rush' ? '#ff2d2d' :
    activeStyle === 'dragon' ? '#ffd700' : '#ff0000';

  return (
    <motion.div
      className="yakuza-flash-overlay"
      initial={{ opacity: 0 }}
      animate={showing ? { opacity: [0, 0.35, 0] } : { opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{ background: flashColor }}
      aria-hidden="true"
    >
      <motion.span
        className="yakuza-flash-text"
        initial={{ opacity: 0, scale: 1.5 }}
        animate={showing ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        style={{ color: flashColor, fontFamily: 'var(--font-orbitron, monospace)' }}
      >
        {styleConfig.label}
      </motion.span>
    </motion.div>
  );
}

// YakuzaStyleSwitcher component — mobile-friendly pill switcher (alternative to HUD)
export function YakuzaStyleSwitcher({ style, onSwitch, isBeastMode }: YakuzaHUDProps) {
  if (typeof window === 'undefined') return null;
  return (
    <div className="yakuza-style-switcher">
      {YakuzaStyles.map((s) => (
        <button
          key={s.id}
          onClick={() => onSwitch(s.id)}
          className={`yakuza-switch-pill ${style === s.id ? 'yakuza-switch-active' : ''}`}
          style={
            style === s.id
              ? {
                  background: `rgba(${
                    s.id === 'prowler' ? '200,75,245' :
                    s.id === 'rush' ? '255,45,45' :
                    s.id === 'dragon' ? '255,215,0' : '255,0,0'
                  },0.2)`,
                  borderColor: s.id === 'prowler' ? '#c84bf5' : s.id === 'rush' ? '#ff2d2d' : s.id === 'dragon' ? '#ffd700' : '#ff0000',
                  boxShadow: isBeastMode
                    ? `0 0 12px ${s.id === 'dragon' ? '#ffd700' : '#ff0000'}`
                    : s.id === 'dragon' ? '0 0 10px rgba(255,215,0,0.4)' : 'none',
                }
              : undefined
          }
        >
          <span className="yakuza-switch-label">{s.label}</span>
          <span className="yakuza-switch-kanji-sm">{s.kanji}</span>
        </button>
      ))}
    </div>
  );
}

// Hook to manage Yakuza sub-style state
export function useYakuzaStyle() {
  const { themeId, setTheme } = useTheme();
  const [yakuzaStyle, setYakuzaStyleState] = useState<YakuzaStyle>(getStoredStyle);
  const [isBeastMode, setIsBeastMode] = useState(false);
  const physicsEngineRef = useRef<PhysicsEngine | null>(null);

  // Sync with theme
  useEffect(() => {
    if (themeId !== 'yakuza') return;
    setIsBeastMode(getYakuzaStyle(getStoredStyle()).physicsEnabled);
  }, [themeId]);

  const switchStyle = useCallback((newStyle: YakuzaStyle) => {
    setStoredStyle(newStyle);
    setYakuzaStyleState(newStyle);
    setIsBeastMode(getYakuzaStyle(newStyle).physicsEnabled);

    // Toggle Beast physics
    if (newStyle === 'beast') {
      if (!physicsEngineRef.current) {
        physicsEngineRef.current = createPhysicsEngine();
        physicsEngineRef.current.activate();
      }
    } else {
      if (physicsEngineRef.current) {
        physicsEngineRef.current.deactivate();
        physicsEngineRef.current = null;
      }
    }
  }, []);

  useEffect(() => {
    return () => {
      if (physicsEngineRef.current) {
        physicsEngineRef.current.deactivate();
        destroyPhysicsEngine();
      }
    };
  }, []);

  return { yakuzaStyle, isBeastMode, switchStyle };
}

function getYakuzaStyle(id: YakuzaStyle) {
  return YakuzaStyles.find((s) => s.id === id) ?? YakuzaStyles[0];
}
