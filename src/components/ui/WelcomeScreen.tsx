'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/components/providers/ThemeProvider';

export default function WelcomeScreen() {
  const { theme } = useTheme();
  const isOsuTheme = theme.id === 'osu';
  const [visible, setVisible] = useState(false);
  const hasMounted = useRef(false);

  useEffect(() => {
    if (!isOsuTheme) return;

    // Show on every osu theme switch — no localStorage gating
    setVisible(true);

    // Auto-dismiss after 4s
    const timer = setTimeout(() => {
      setVisible(false);
    }, 3200);

    return () => clearTimeout(timer);
  }, [isOsuTheme]);

  // Stagger the initial mount so the animation re-triggers on each theme switch
  useEffect(() => {
    if (!isOsuTheme) return;
    hasMounted.current = true;
    const timer = setTimeout(() => {
      if (hasMounted.current) setVisible(true);
    }, 50);
    return () => clearTimeout(timer);
  }, [isOsuTheme]);

  if (!isOsuTheme) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, #1a0a10 0%, #0d0408 70%, #000 100%)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Glow behind logo */}
          <motion.div
            className="absolute w-64 h-64 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(242,24,57,0.45) 0%, rgba(242,24,57,0.1) 40%, transparent 70%)',
              filter: 'blur(30px)',
            }}
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1.4, opacity: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />

          {/* osu! circle logo */}
          <motion.div
            className="relative"
            initial={{ scale: 0, rotate: -180, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{
              duration: 0.7,
              ease: [0.34, 1.56, 0.64, 1], // spring-like bounce
              delay: 0.2,
            }}
          >
            {/* Outer ring glow */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(242,24,57,0.6) 0%, transparent 70%)',
                filter: 'blur(12px)',
                width: '140%',
                height: '140%',
                margin: '-20%',
              }}
            />

            {/* Main circle */}
            <div
              className="rounded-full flex items-center justify-center"
              style={{
                width: 160,
                height: 160,
                background: 'radial-gradient(circle at 35% 35%, #ff6b8a, #F21839 50%, #8b0020 100%)',
                boxShadow: '0 0 50px rgba(242,24,57,0.8), 0 0 100px rgba(242,24,57,0.4), inset 0 0 30px rgba(255,100,130,0.3)',
              }}
            >
              {/* Text */}
              <span
                className="font-black select-none"
                style={{
                  fontFamily: 'Montserrat, Poppins, system-ui, sans-serif',
                  fontSize: 64,
                  fontWeight: 900,
                  color: '#ffffff',
                  letterSpacing: '-0.02em',
                  textShadow: '0 0 20px rgba(255,255,255,0.8), 0 2px 8px rgba(0,0,0,0.6)',
                }}
              >
                osu!
              </span>
            </div>
          </motion.div>

          {/* Welcome text */}
          <motion.p
            className="mt-8 font-display font-bold text-xl tracking-widest uppercase"
            style={{
              color: '#FFDDE7',
              textShadow: '0 0 20px rgba(242,24,57,0.9), 0 0 40px rgba(242,24,57,0.5)',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Welcome to Doki Doki Osu Club
          </motion.p>

          {/* Subtitle */}
          <motion.p
            className="mt-2 font-mono text-xs tracking-wider"
            style={{ color: 'rgba(255,221,231,0.55)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.0 }}
          >
            DDLC Skin v1.0 by GamblaH
          </motion.p>

          {/* Dismiss hint */}
          <motion.p
            className="mt-12 font-mono text-xs tracking-widest"
            style={{ color: 'rgba(255,221,231,0.35)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.7, 0] }}
            transition={{ duration: 1.5, delay: 2.0, repeat: Infinity }}
          >
            click anywhere to continue
          </motion.p>

          {/* Click-to-dismiss overlay */}
          <div
            className="absolute inset-0 cursor-pointer"
            onClick={() => {
              setVisible(false);
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
