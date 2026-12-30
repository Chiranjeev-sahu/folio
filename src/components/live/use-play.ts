'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

/* `done` is the finished picture: what the server renders, and all that reduced motion ever shows.
   Otherwise a visual waits until it is properly in view, then plays once. */
export type Phase = 'done' | 'wait' | 'play';
export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function usePlay<T extends HTMLElement>(amount = .45) {
  const ref = useRef<T>(null), [phase, setPhase] = useState<Phase>('done');
  useEffect(() => {
    if (still()) return;
    setPhase('wait');
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setPhase('play'); observer.disconnect(); } }, { threshold: amount });
    observer.observe(ref.current!);
    // While it is on screen, lights may keep running through it.
    const awake = new IntersectionObserver(([entry]) => ref.current?.toggleAttribute('data-running', entry.isIntersecting));
    awake.observe(ref.current!);
    // Paper gets the finished picture, even of a part nobody has scrolled to yet.
    const finish = () => flushSync(() => setPhase('done'));
    addEventListener('beforeprint', finish);
    return () => { observer.disconnect(); awake.disconnect(); removeEventListener('beforeprint', finish); };
  }, [amount]);
  const replay = useCallback(() => {
    if (still()) return;
    setPhase('wait');
    requestAnimationFrame(() => requestAnimationFrame(() => setPhase('play')));
  }, []);
  return { ref, phase, replay };
}

/* Rolls the number inside `ref` to its new value without re-rendering. */
export function useCount(value: number, duration = 520) {
  const ref = useRef<HTMLSpanElement>(null), shown = useRef(value);
  useEffect(() => {
    const from = shown.current, began = performance.now();
    let frame = 0;
    const write = (next: number) => { shown.current = next; if (ref.current) ref.current.textContent = String(Math.round(next)); };
    if (from === value || !duration || still()) { write(value); return; }
    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, now - began) / duration); // a frame can be stamped before the effect ran
      write(from + (value - from) * (1 - Math.pow(1 - t, 3)));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value, duration]);
  return ref;
}
