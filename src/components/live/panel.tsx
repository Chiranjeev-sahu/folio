'use client';

import type { PointerEvent, ReactNode } from 'react';

/* A raised surface whose edge catches the light nearest the pointer. */
export function Panel({ className, children }: { className: string; children: ReactNode }) {
  const light = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - box.top}px`);
  };
  return <article className={`panel rise ${className}`} onPointerMove={light}>{children}</article>;
}
