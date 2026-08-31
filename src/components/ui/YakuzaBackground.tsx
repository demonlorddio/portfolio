'use client';

import { useEffect, useState } from 'react';
import { useTheme } from '@/components/providers/ThemeProvider';
import { YakuzaStyles, type YakuzaStyle } from '@/data/yakuza-styles';

interface YakuzaBackgroundProps {
  activeStyle: YakuzaStyle;
}

export default function YakuzaBackground({ activeStyle }: YakuzaBackgroundProps) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const style = YakuzaStyles.find((s) => s.id === activeStyle) ?? YakuzaStyles[0];

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || theme.id !== 'yakuza') return null;

  return (
    <div className="yakuza-background" aria-hidden="true">
      {/* Base gradient per style */}
      <div
        className="yakuza-bg-gradient"
        style={{
          background:
            activeStyle === 'prowler'
              ? 'radial-gradient(ellipse at 30% 40%, rgba(200,75,245,0.06) 0%, transparent 60%), linear-gradient(180deg, #0a0510 0%, #0d0818 100%)'
              : activeStyle === 'rush'
              ? 'radial-gradient(ellipse at 70% 30%, rgba(255,45,45,0.08) 0%, transparent 50%), linear-gradient(180deg, #0d0000 0%, #1a0000 100%)'
              : activeStyle === 'dragon'
              ? 'radial-gradient(ellipse at 50% 50%, rgba(139,0,0,0.1) 0%, transparent 60%), linear-gradient(180deg, #0a0000 0%, #1a0800 100%)'
              : 'radial-gradient(ellipse at 50% 30%, rgba(139,0,0,0.15) 0%, transparent 50%), linear-gradient(180deg, #0a0000 0%, #1a0000 100%)',
        }}
      />

      {/* Prowler: vertical rain streaks */}
      {activeStyle === 'prowler' && (
        <div className="yakuza-rain">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="yakuza-rain-drop"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 4}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
                height: `${20 + Math.random() * 40}px`,
                opacity: 0.15 + Math.random() * 0.15,
              }}
            />
          ))}
        </div>
      )}

      {/* Rush: horizontal speed lines */}
      {activeStyle === 'rush' && (
        <div className="yakuza-speedlines">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="yakuza-speedline"
              style={{
                top: `${5 + i * 5}%`,
                animationDelay: `${i * 0.1}s`,
                animationDuration: `${0.4 + Math.random() * 0.4}s`,
                width: `${20 + Math.random() * 40}%`,
                opacity: 0.1 + Math.random() * 0.15,
              }}
            />
          ))}
        </div>
      )}

      {/* Dragon: rising gold particles */}
      {activeStyle === 'dragon' && (
        <div className="yakuza-particles">
          {Array.from({ length: 25 }).map((_, i) => (
            <div
              key={i}
              className="yakuza-particle"
              style={{
                left: `${5 + (i % 10) * 10}%`,
                animationDelay: `${i * 0.3}s`,
                animationDuration: `${8 + Math.random() * 6}s`,
                width: `${2 + Math.random() * 3}px`,
                height: `${2 + Math.random() * 3}px`,
                opacity: 0.2 + Math.random() * 0.3,
              }}
            />
          ))}
        </div>
      )}

      {/* Beast: blood drips from top */}
      {activeStyle === 'beast' && (
        <>
          <div className="yakuza-blood-drips">
            {Array.from({ length: 15 }).map((_, i) => (
              <div
                key={i}
                className="yakuza-blood-drip"
                style={{
                  left: `${3 + i * 7}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${3 + Math.random() * 4}s`,
                  height: `${30 + Math.random() * 80}px`,
                  opacity: 0.3 + Math.random() * 0.3,
                }}
              />
            ))}
          </div>
          {/* Cracked stone overlay */}
          <div className="yakuza-cracks" />
        </>
      )}

      {/* Vignette for all styles */}
      <div
        className="yakuza-vignette"
        style={{
          background:
            activeStyle === 'prowler'
              ? 'radial-gradient(ellipse at center, transparent 30%, rgba(10,5,16,0.8) 100%)'
              : activeStyle === 'rush'
              ? 'radial-gradient(ellipse at center, transparent 20%, rgba(13,0,0,0.85) 100%)'
              : activeStyle === 'dragon'
              ? 'radial-gradient(ellipse at center, transparent 25%, rgba(10,0,0,0.85) 100%)'
              : 'radial-gradient(ellipse at center, transparent 15%, rgba(10,0,0,0.9) 100%)',
        }}
      />
    </div>
  );
}
