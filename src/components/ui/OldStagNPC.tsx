'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { motion } from 'framer-motion';

// Per-row sprite sheets with uniform frame sizes
// idle.png: 11 frames, 390×263px each
// near.png: 11 frames, 390×263px each
// away.png: 11 frames, 385×257px each
const ROWS = {
  idle: { url: '/hollow-knight/stag-frames/idle.png', frames: 11, cellW: 390, cellH: 263 },
  near: { url: '/hollow-knight/stag-frames/near.png', frames: 11, cellW: 390, cellH: 263 },
  away: { url: '/hollow-knight/stag-frames/away.png', frames: 11, cellW: 385, cellH: 257 },
};

const NEAR_THRESHOLD = 200;
const AWAY_THRESHOLD = 400;
const IDLE_FRAME_MS = 180;
const NEAR_FRAME_MS = 120;
const AWAY_FRAME_MS = 100;

type ProximityState = 'idle' | 'near' | 'away';

function getProximityState(dist: number): ProximityState {
  if (dist < NEAR_THRESHOLD) return 'near';
  if (dist > AWAY_THRESHOLD) return 'away';
  return 'idle';
}

export default function OldStagNPC({
  className = '',
  displaySize = 100,
}: {
  className?: string;
  displaySize?: number;
}) {
  const [mounted, setMounted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -9999, y: -9999 });
  const elRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const stateRef = useRef<{
    state: ProximityState;
    frameIndex: number;
    lastFrameTime: number;
  }>({
    state: 'idle',
    frameIndex: 0,
    lastFrameTime: 0,
  });
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const raf = (now: number) => {
      const ref = stateRef.current;
      if (elRef.current) {
        const rect = elRef.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(mousePos.x - cx, mousePos.y - cy);
        const newState = getProximityState(dist);
        if (newState !== ref.state) {
          ref.state = newState;
          ref.frameIndex = 0;
          ref.lastFrameTime = now;
        }
      }
      const frameMs = ref.state === 'idle' ? IDLE_FRAME_MS
                    : ref.state === 'near' ? NEAR_FRAME_MS
                    : AWAY_FRAME_MS;
      const row = ROWS[ref.state];
      if (now - ref.lastFrameTime >= frameMs) {
        ref.frameIndex = (ref.frameIndex + 1) % row.frames;
        ref.lastFrameTime = now;
      }
      forceUpdate(n => n + 1);
      rafRef.current = requestAnimationFrame(raf);
    };
    rafRef.current = requestAnimationFrame(raf);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [mounted, mousePos]);

  if (!mounted) return null;
  const ref = stateRef.current;
  const row = ROWS[ref.state];
  const scale = displaySize / row.cellH;
  const displayW = Math.round(row.cellW * scale);
  const displayH = displaySize;
  const bgW = row.cellW * row.frames * scale;
  const bgH = row.cellH * scale;
  const bgX = ref.frameIndex * row.cellW * scale;

  const spriteStyle: CSSProperties = {
    backgroundImage: 'url("' + row.url + '")',
    backgroundSize: bgW + 'px ' + bgH + 'px',
    backgroundPosition: '-' + bgX + 'px 0px',
    backgroundRepeat: 'no-repeat',
    imageRendering: 'pixelated' as const,
    width: displayW,
    height: displayH,
  };

  const getFilter = () => {
    switch (ref.state) {
      case 'near': return 'brightness(1.2) drop-shadow(0 0 15px rgba(255,200,100,0.6))';
      case 'away': return 'brightness(0.8) drop-shadow(0 0 8px rgba(100,150,200,0.3))';
      default: return 'brightness(1) drop-shadow(0 0 10px rgba(200,180,150,0.4))';
    }
  };

  return (
    <motion.div
      ref={elRef}
      className={`relative inline-block ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{ filter: getFilter(), transition: 'filter 0.3s ease' }}
    >
      <div
        className="absolute inset-0 rounded-lg border-2 border-[rgba(180,160,130,0.5)]"
        style={{
          boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5), 0 0 15px rgba(180,160,130,0.3)',
          background: 'radial-gradient(circle, rgba(40,35,30,0.8) 0%, rgba(20,18,15,0.9) 100%)',
        }}
      />
      <div className="overflow-hidden rounded-lg" style={spriteStyle} />
      {ref.state === 'near' && (
        <div
          className="absolute inset-0 rounded-lg pointer-events-none"
          style={{ boxShadow: '0 0 30px 10px rgba(255,200,100,0.4)', animation: 'hk-stag-pulse 1.5s ease-in-out infinite' }}
        />
      )}
      <div
        className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-mono whitespace-nowrap"
        style={{ color: ref.state === 'near' ? 'rgba(255,200,100,0.8)' : ref.state === 'away' ? 'rgba(150,180,220,0.6)' : 'rgba(180,160,130,0.5)' }}
      >
        Old Stag
      </div>
    </motion.div>
  );
}
