
'use client';

import { cn } from '@/lib/utils';

export function HeroBlob() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className={cn(
          "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] max-w-[90vw] aspect-square",
          "bg-gradient-to-br from-primary/20 via-primary/5 to-accent/20",
          "animate-blob-shape",
          "blur-3xl"
        )} />
    </div>
  );
}
