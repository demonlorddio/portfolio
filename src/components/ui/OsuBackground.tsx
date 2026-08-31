'use client';

import Image from 'next/image';
import { useTheme } from '@/components/providers/ThemeProvider';
import { useEffect, useState } from 'react';

export default function OsuBackground() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || theme.id !== 'osu') return null;

  return (
    <div className="osu-artwork" aria-hidden="true">
      <Image
        src="/osu-skin/menu-background.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="osu-ddlc-background"
      />

      <div className="osu-background-soften" />
      <div className="osu-combo-glow osu-combo-glow-yellow" />
      <div className="osu-combo-glow osu-combo-glow-green" />
      <div className="osu-combo-glow osu-combo-glow-blue" />
      <div className="osu-combo-glow osu-combo-glow-red" />

      <Image
        src="/osu-skin/comboburst-0.png"
        alt=""
        width={420}
        height={620}
        className="osu-comboburst-decor"
        priority
      />

      <div className="osu-menu-texture" />
      <div className="osu-readability-wash" />
      <div className="osu-vignette" />
    </div>
  );
}
