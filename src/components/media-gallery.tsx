'use client';

import Image from 'next/image';
import { useState } from 'react';

type MediaItem = { src: string; alt: string };

export function MediaGallery({ items }: { items: MediaItem[] }) {
  const [active, setActive] = useState<MediaItem | null>(null);
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <button key={item.src} onClick={() => setActive(item)} className="overflow-hidden rounded-lg border border-slate-700">
            <Image src={item.src} alt={item.alt} width={900} height={700} className="h-60 w-full object-cover transition-transform hover:scale-105" />
          </button>
        ))}
      </div>
      {active && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-black/85 p-4" onClick={() => setActive(null)}>
          <Image src={active.src} alt={active.alt} width={1200} height={900} className="max-h-[85vh] w-auto rounded" />
        </div>
      )}
    </>
  );
}
