'use client';

import { useEffect, type ReactNode } from 'react';
import { useCount, usePlay } from './use-play';

/* Plays when it arrives, and again whenever a mouse points at the card it sits on. */
export function MiniPlay({ total, unit, says, children }: { total: number; unit?: string; says: string; children: ReactNode }) {
  const { ref, phase, replay } = usePlay<HTMLDivElement>(.6), number = useCount(phase === 'wait' ? 0 : total, phase === 'play' ? 800 : 0);
  useEffect(() => {
    const card = ref.current!.closest('.panel');
    const enter = (event: Event) => { if ((event as PointerEvent).pointerType === 'mouse') replay(); };
    card?.addEventListener('pointerenter', enter);
    return () => card?.removeEventListener('pointerenter', enter);
  }, [ref, replay]);
  return <div className="mini" ref={ref} data-phase={phase}><p className="mini-says"><strong><span ref={number}>{total}</span>{unit}</strong>{says}</p>{children}</div>;
}
