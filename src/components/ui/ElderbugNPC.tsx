'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { motion } from 'framer-motion';

import { ELDERBUG_CONFIG as CFG } from '@/lib/sprite-config';

// Use config values
const { spriteSheet: SHEET_URL, sheetWidth: SHEET_W, sheetHeight: SHEET_H,
        cellWidth: CELL_W, cellHeight: CELL_H,
        contentOffsetX: CO_X, contentOffsetY: CO_Y,
        contentWidth: CW, contentHeight: CH } = CFG;

const ROWS = {
  idleRight: { y: CFG.rows.idleRight.y, frames: CFG.rows.idleRight.frames },
  idleLeft:  { y: CFG.rows.idleLeft.y,  frames: CFG.rows.idleLeft.frames },
  turn:      { y: CFG.rows.turn.y,      frames: CFG.rows.turn.frames },
};

const IDLE_FRAME_MS = CFG.idleFrameMs;
const TURN_FRAME_MS = CFG.turnFrameMs;

type Direction = 'left' | 'right';

export default function ElderbugNPC({
  className = '',
  displaySize = 80,
}: {
  className?: string;
  displaySize?: number;
}) {
  const [mounted, setMounted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -9999, y: -9999 });
  const elRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const animRef = useRef<{
    direction: Direction;
    isTurning: boolean;
    turnDirection: Direction;
    frameIndex: number;
    lastFrameTime: number;
  }>({
    direction: 'right',
    isTurning: false,
    turnDirection: 'right',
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
      const ref = animRef.current;

      if (elRef.current) {
        const rect = elRef.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const newDirection: Direction = mousePos.x < cx ? 'left' : 'right';

        if (newDirection !== ref.direction && !ref.isTurning) {
          ref.isTurning = true;
          ref.frameIndex = 0;
          ref.lastFrameTime = now;
          ref.turnDirection = newDirection;
          ref.direction = newDirection;
        }
      }

      if (ref.isTurning) {
        if (now - ref.lastFrameTime >= TURN_FRAME_MS) {
          if (ref.turnDirection === 'right') {
            ref.frameIndex++;
          } else {
            ref.frameIndex--;
          }
          ref.lastFrameTime = now;
          if (ref.frameIndex >= ROWS.turn.frames || ref.frameIndex < 0) {
            ref.isTurning = false;
            ref.frameIndex = 0;
          }
        }
      } else {
        const row = ref.direction === 'right' ? ROWS.idleRight : ROWS.idleLeft;
        if (now - ref.lastFrameTime >= IDLE_FRAME_MS) {
          ref.frameIndex = (ref.frameIndex + 1) % row.frames;
          ref.lastFrameTime = now;
        }
      }

      forceUpdate(n => n + 1);
      rafRef.current = requestAnimationFrame(raf);
    };

    rafRef.current = requestAnimationFrame(raf);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [mounted, mousePos]);

  if (!mounted) return null;

  const ref = animRef.current;
  const row = ref.isTurning
    ? ROWS.turn
    : ref.direction === 'right' ? ROWS.idleRight : ROWS.idleLeft;

  // Scale to fit displaySize height, maintain aspect ratio
  const scale = displaySize / CH;
  const displayW = Math.round(CW * scale);
  const displayH = displaySize;

  const bgW = SHEET_W * (displayW / CW);
  const bgH = SHEET_H * (displayH / CH);
  const bgX = (ref.frameIndex * CELL_W + CO_X) * scale;

  const spriteStyle: CSSProperties = {
    backgroundImage: 'url("' + SHEET_URL + '")',
    backgroundSize: bgW + 'px ' + bgH + 'px',
    backgroundPosition: '-' + bgX + 'px -' + ((ROWS[ref.isTurning ? 'turn' : ref.direction === 'right' ? 'idleRight' : 'idleLeft'].y + CO_Y) * (displayH / CH)) + 'px',
    backgroundRepeat: 'no-repeat',
    imageRendering: 'pixelated' as const,
    width: displayW,
    height: displayH,
  };

  return (
    <motion.div
      ref={elRef}
      className={`relative inline-block ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Sprite */}
      <div
        className="overflow-hidden rounded-lg"
        style={spriteStyle}
      />

      {/* Name label */}
      <div
        className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[9px] font-mono whitespace-nowrap"
        style={{ color: 'rgba(180,160,130,0.6)' }}
      >
        Elderbug
      </div>
    </motion.div>
  );
}
