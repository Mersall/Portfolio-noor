
'use client';

import { cn } from '@/lib/utils';

export function HeroBlob() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div 
        className={cn(
          "absolute -top-1/4 -left-1/4 w-[150%] h-[150%]",
          "bg-gradient-to-br from-primary/5 via-primary/20 to-primary/5",
          "animate-blob-spin"
        )}
      >
        <div className={cn(
          "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
          "w-[600px] h-[600px] max-w-full max-h-full aspect-square",
          "bg-primary/10 rounded-full",
          "animate-blob-shape-1",
          "blur-3xl"
        )} />
        <div className={cn(
          "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
          "w-[500px] h-[500px] max-w-full max-h-full aspect-square",
          "bg-accent/10 rounded-full",
          "animate-blob-shape-2",
          "blur-3xl"
        )} />
      </div>
    </div>
  );
}
