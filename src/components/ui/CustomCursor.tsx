'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { useTheme } from '@/components/providers/ThemeProvider';
import { useYakuzaStyle } from '@/components/ui/YakuzaHUD';
import { YakuzaStyles } from '@/data/yakuza-styles';

type TrailPoint = { id: number; x: number; y: number };

// ─── Grimmchild sprite sheets ──────────────────────────────────
// dw = desired display width (px) on screen; height is computed from frame aspect ratio
const GRIM = {
  idle: { src: '/hollow-knight/grimmchild-anim/idle.png', cols: 6, cw: 230, ch: 245, dw: 100 },
  fly:  { src: '/hollow-knight/grimmchild-anim/fly.png',  cols: 6, cw: 220, ch: 245, dw: 100 },
  turn: { src: '/hollow-knight/grimmchild-anim/turn.png', cols: 2, cw: 232, ch: 252, dw: 100 },
} as const;
// Follower offset from cursor center (px) — positive x = right, positive y = down
const GRIM_OFFSET = { x: -65, y: 65 };
type GrimRow = keyof typeof GRIM;

export default function CustomCursor() {
  const [cursorVisible, setCursorVisible] = useState(true);
  const [isClicking, setIsClicking] = useState(false);

  // HK: ALL refs, zero setState
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const followerInnerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: -999, y: -999 });
  const followerXY = useRef({ x: -999, y: -999 });
  const rafRef = useRef<number>(0);
  const animRef = useRef({
    row: 'idle' as GrimRow, frame: 0, flipX: false,
    prevX: 0, velocity: 0, turnTimer: 0, lastFrameAt: 0,
  });

  const { theme } = useTheme();
  const isOsu = theme.id === 'osu';
  const isHK = theme.id === 'hollowknight';
  const isYakuza = theme.id === 'yakuza';
  const { yakuzaStyle } = useYakuzaStyle();
  const yakuzaCfg = isYakuza ? (YakuzaStyles.find(s => s.id === yakuzaStyle) ?? YakuzaStyles[0]) : null;

  const onMove = useCallback((e: MouseEvent) => {
    mouseRef.current = { x: e.clientX, y: e.clientY };
  }, []);
  const onDown = useCallback(() => setIsClicking(true), []);
  const onUp = useCallback(() => setIsClicking(false), []);
  const onEnter = useCallback(() => setCursorVisible(true), []);
  const onLeave = useCallback(() => setCursorVisible(false), []);

  useEffect(() => {
    if (!portfolioData.effects.customCursorEnabled) return;

    const loop = (now: number) => {
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // 1) CURSOR: snap to mouse, centered
      if (cursorRef.current) {
        cursorRef.current.style.transform =
          `translate(${mx}px,${my}px) translate(-50%,-50%) scale(${isClicking ? 0.85 : 1})`;
      }

      // 2) FOLLOWER: ease toward mouse (or offset target for HK)
      const f = followerXY.current;
      const targetX = isHK ? mx + GRIM_OFFSET.x : mx;
      const targetY = isHK ? my + GRIM_OFFSET.y : my;
      f.x += (targetX - f.x) * 0.06;
      f.y += (targetY - f.y) * 0.06;
      if (followerRef.current) {
        followerRef.current.style.transform =
          `translate(${f.x}px,${f.y}px) translate(-50%,-50%)`;
      }

      // 3) HK GRIMMCHILD ANIMATION — pure DOM, no setState
      if (isHK && followerInnerRef.current) {
        const a = animRef.current;
        const dx = mx - a.prevX;
        a.velocity = a.velocity * 0.6 + Math.abs(dx) * 0.4;
        a.prevX = mx;

        // Direction → turn
        if (a.turnTimer <= 0) {
          if (dx < -0.5 && !a.flipX) {
            a.flipX = true; a.turnTimer = GRIM.turn.cols;
            a.frame = GRIM.turn.cols - 1;
          } else if (dx > 0.5 && a.flipX) {
            a.flipX = false; a.turnTimer = GRIM.turn.cols;
            a.frame = 0;
          }
        }

        // State: turn > fly > idle
        if (a.turnTimer > 0) a.row = 'turn';
        else if (a.velocity > 1.5) a.row = 'fly';
        else if (a.velocity < 0.3) a.row = 'idle';

        const ms = a.row === 'idle' ? 180 : a.row === 'fly' ? 100 : 90;
        const maxF = a.row === 'turn' ? GRIM.turn.cols : GRIM[a.row].cols;

        if (now - a.lastFrameAt >= ms) {
          if (a.row === 'turn' && a.turnTimer > 0) {
            a.frame = a.flipX
              ? Math.max(0, a.frame - 1)
              : Math.min(GRIM.turn.cols - 1, a.frame + 1);
            a.turnTimer--;
            if (a.turnTimer <= 0) {
              a.row = a.velocity > 1.5 ? 'fly' : 'idle';
              a.frame = 0;
            }
          } else {
            a.frame = (a.frame + 1) % maxF;
          }
          a.lastFrameAt = now;

          // Update sprite via DOM — no React setState
          const r = GRIM[a.row];
          const col = a.row === 'turn' ? Math.min(a.frame, r.cols - 1) : a.frame % r.cols;
          const el = followerInnerRef.current;
          // Scale to desired display width; height follows frame aspect ratio
          const dw = r.dw;
          const dh = Math.round(r.ch * dw / r.cw);
          el.style.width = dw + 'px';
          el.style.height = dh + 'px';
          el.style.backgroundImage = `url('${r.src}')`;
          el.style.backgroundSize = `${dw * r.cols}px ${dh}px`;
          el.style.backgroundPosition = `${-col * dw}px 0px`;
          el.style.transform = a.flipX ? 'scaleX(-1)' : '';
        }
      }

      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('mouseup', onUp);
    document.addEventListener('mouseenter', onEnter);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseenter', onEnter);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafRef.current);
    };
  }, [isHK, onMove, onDown, onUp, onEnter, onLeave]);

  if (!portfolioData.effects.customCursorEnabled) return null;

  return (
    <>
      <style jsx global>{`
        *{cursor:none!important}
        a,button,[role="button"],input,textarea,select,.interactive{cursor:none!important}
        @media(pointer:coarse){*{cursor:auto!important}.custom-cursor-layer{display:none!important}}
      `}</style>

      {/* ═══ HK CURSOR: nail cursor.png ═══ */}
      {isHK && (
        <div ref={cursorRef}
          className="custom-cursor-layer fixed pointer-events-none z-[9999]"
          style={{
            left: 0, top: 0,
            width: 28, height: 36,
            opacity: cursorVisible ? 1 : 0,
            backgroundImage: "url('/hollow-knight/cursor.png')",
            backgroundSize: 'contain', backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat', imageRendering: 'pixelated',
            filter: 'drop-shadow(0 0 4px rgba(232,99,42,0.9))',
          }} />
      )}

      {/* ═══ NON-HK CURSORS ═══ */}
      {!isHK && <NonHKCursor cursorVisible={cursorVisible} isClicking={isClicking}
        isOsu={isOsu} isYakuza={isYakuza} yakuzaCfg={yakuzaCfg} />}

      {/* ═══ FOLLOWER: all themes ═══ */}
      {isHK && (
        /* HK: Grimmchild animated sprite */
        <div ref={followerRef}
          className="custom-cursor-layer fixed pointer-events-none z-[9998]"
          style={{ left: 0, top: 0, opacity: cursorVisible ? 0.7 : 0 }}>
          <div ref={followerInnerRef} style={{
            width: GRIM.idle.dw,
            height: Math.round(GRIM.idle.ch * GRIM.idle.dw / GRIM.idle.cw),
            backgroundImage: `url('${GRIM.idle.src}')`,
            backgroundSize: `${GRIM.idle.dw * GRIM.idle.cols}px ${Math.round(GRIM.idle.ch * GRIM.idle.dw / GRIM.idle.cw)}px`,
            backgroundPosition: '0px 0px',
            backgroundRepeat: 'no-repeat', imageRendering: 'pixelated',
            filter: 'brightness(1.2) drop-shadow(0 0 20px rgba(232,99,42,0.9)) drop-shadow(0 0 40px rgba(255,136,68,0.6))',
          }} />
        </div>
      )}

      {!isHK && (
        <NonHKFollower cursorVisible={cursorVisible} isOsu={isOsu} />
      )}
    </>
  );
}

// ─── Non-HK cursor (uses React state for position — fine) ──────
function NonHKCursor({ cursorVisible, isClicking, isOsu, isYakuza, yakuzaCfg }: {
  cursorVisible: boolean; isClicking: boolean;
  isOsu: boolean; isYakuza: boolean;
  yakuzaCfg: typeof YakuzaStyles[0] | null;
}) {
  const [pos, setPos] = useState({ x: -999, y: -999 });
  useEffect(() => {
    const h = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    document.addEventListener('mousemove', h);
    return () => document.removeEventListener('mousemove', h);
  }, []);

  return (
    <div className="custom-cursor-layer fixed pointer-events-none z-[9999] transition-opacity duration-200"
      style={{ left: pos.x, top: pos.y, opacity: cursorVisible ? 1 : 0,
        transform: `translate(-50%,-50%) scale(${isClicking ? 0.82 : 1})` }}>
      {isOsu ? (
        <div className="relative h-9 w-9">
          <Image src="/osu-skin/cursor.png" alt="" fill sizes="36px" priority draggable={false}
            className="select-none object-contain drop-shadow-[0_0_12px_rgba(242,24,57,0.85)]" />
        </div>
      ) : isYakuza && yakuzaCfg?.cursorShape === 'ring' ? (
        <div style={{ width: 26, height: 26, borderRadius: '50%', border: '2px solid #c84bf5',
          background: 'transparent', boxShadow: '0 0 8px rgba(200,75,245,0.6)' }}>
          <div style={{ position: 'absolute', top: '50%', left: '50%', width: 6, height: 6,
            borderRadius: '50%', background: '#ff2d75', transform: 'translate(-50%,-50%)',
            boxShadow: '0 0 6px #ff2d75' }} />
        </div>
      ) : isYakuza && yakuzaCfg?.cursorShape === 'streak' ? (
        <div style={{ width: 30, height: 10,
          background: 'linear-gradient(90deg, transparent, #ff2d2d, transparent)',
          borderRadius: 2, boxShadow: '0 0 6px #ff2d2d' }} />
      ) : isYakuza && yakuzaCfg?.cursorShape === 'goldRing' ? (
        <div style={{ width: 26, height: 26, borderRadius: '50%', border: '2px solid #ffd700',
          background: 'transparent', boxShadow: '0 0 10px rgba(255,215,0,0.6)' }}>
          <div style={{ position: 'absolute', top: '50%', left: '50%', width: 4, height: 4,
            borderRadius: '50%', background: '#ffd700', transform: 'translate(-50%,-50%)',
            boxShadow: '0 0 8px #ffd700' }} />
        </div>
      ) : isYakuza && yakuzaCfg?.cursorShape === 'claw' ? (
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none" style={{ display: 'block' }}>
          <path d="M14 2 L18 12 L26 10 L20 18 L24 26 L14 22 L4 26 L8 18 L2 10 L10 12 Z"
            fill="rgba(255,0,0,0.8)" stroke="#ff0000" strokeWidth="1" />
        </svg>
      ) : (
        <div className="w-4 h-4 rounded-full border border-black/20 relative"
          style={{ boxShadow: '0 0 10px rgba(255,255,255,1), 0 0 20px rgba(255,255,255,0.8), 0 0 30px var(--color-primary)',
            backgroundColor: 'white' }}>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-1 h-1 bg-black rounded-full opacity-50" />
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Non-HK follower ───────────────────────────────────────────
function NonHKFollower({ cursorVisible, isOsu }: { cursorVisible: boolean; isOsu: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: -999, y: -999 });
  const followerPos = useRef({ x: -999, y: -999 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => { mouse.current = { x: e.clientX, y: e.clientY }; };
    document.addEventListener('mousemove', onMove);

    let raf: number;
    const loop = () => {
      const f = followerPos.current;
      f.x += (mouse.current.x - f.x) * 0.18;
      f.y += (mouse.current.y - f.y) * 0.18;
      if (ref.current) {
        ref.current.style.transform = `translate(${f.x}px,${f.y}px) translate(-50%,-50%)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref}
      className="custom-cursor-layer fixed pointer-events-none z-[9998]"
      style={{ left: 0, top: 0, opacity: cursorVisible ? (isOsu ? 0.72 : 0.9) : 0 }}>
      {isOsu ? (
        <div className="relative h-16 w-16">
          <Image src="/osu-skin/approachcircle.png" alt="" fill sizes="64px" draggable={false}
            className="select-none object-contain drop-shadow-[0_0_14px_rgba(255,255,255,0.55)]" />
        </div>
      ) : (
        <div className="w-10 h-10 border-[1.5px] border-white/80 rounded-full"
          style={{ boxShadow: '0 0 10px rgba(255,255,255,0.6), 0 0 20px rgba(255,255,255,0.4)' }} />
      )}
    </div>
  );
}
