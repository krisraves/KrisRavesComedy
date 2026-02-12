'use client';

import { ReactNode, useEffect, useState } from 'react';
import { GameOverlay } from './game-overlay';
import { pageToGame } from '@/lib/game-map';
import { PageKey } from '@/lib/types';

export function EasterEggProvider({ page, children }: { page: PageKey; children: ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onHotkey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'g') setOpen(true);
    };
    window.addEventListener('keydown', onHotkey);
    return () => window.removeEventListener('keydown', onHotkey);
  }, []);

  return (
    <>
      {children}
      <button
        aria-label="Secret game"
        title=""
        onClick={() => setOpen(true)}
        className="fixed bottom-2 right-2 z-40 h-6 w-6 rounded-full opacity-0 hover:opacity-20 focus:opacity-30"
      />
      <GameOverlay open={open} game={pageToGame[page]} onClose={() => setOpen(false)} />
    </>
  );
}
