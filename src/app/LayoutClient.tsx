'use client';

import { useState } from 'react';
import MusicManager from '@/components/ui/MusicManager';
import GameSelector from '@/components/ui/GameSelector';

export default function LayoutClient() {
  const [managerOpen, setManagerOpen] = useState(false);

  return (
    <>
      <MusicManager isOpen={managerOpen} onClose={() => setManagerOpen(false)} />
      <GameSelector onMusicManagerToggle={() => setManagerOpen((v) => !v)} />
    </>
  );
}
