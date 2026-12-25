'use client';

import { useEffect, useRef } from 'react';
import { mount, type View } from './engine';
import type { SceneName } from './shaders';

export type { SceneName } from './shaders';

/* A live scene. The parent sets its size and, through --d0 to --d3, its four tones. */
export function Dither({ scene, cell = 3, className = '' }: { scene: SceneName; cell?: number; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null), view = useRef<View | null>(null);
  const initial = useRef(scene);
  useEffect(() => {
    const node = canvas.current!;
    view.current = mount(node, { kind: 'object', scene: initial.current }, { cell, onReady: () => node.parentElement?.setAttribute('data-live', '') });
    return () => { view.current?.destroy(); view.current = null; };
  }, [cell]);
  useEffect(() => { initial.current = scene; view.current?.setSource({ kind: 'object', scene }); }, [scene]);
  return <div className={`dither ${className}`} aria-hidden="true"><canvas ref={canvas} /></div>;
}

/* The engraving, redrawn live. The original image stays in the page as the fallback. */
export function Engraving({ focus, zoom, calm, cell = 2, priority = false, className = '' }: { focus: [number, number]; zoom?: number; calm?: number; cell?: number; priority?: boolean; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [x, y] = focus;
  useEffect(() => {
    const node = canvas.current!, holder = node.closest<HTMLElement>('[data-engraving]')!, image = holder.querySelector('img')!;
    const view = mount(node, { kind: 'engraving', image, focus: [x, y], zoom, calm }, {
      cell, pointerTarget: node.closest<HTMLElement>('section') ?? undefined, onReady: () => holder.setAttribute('data-live', ''),
    });
    if (!view) holder.setAttribute('data-flat', '');
    return () => view?.destroy();
  }, [x, y, zoom, calm, cell]);
  return <div className={`engraving ${className}`} data-engraving="" aria-hidden="true">
    <picture className="bp-original-art"><source media="(max-width:640px)" srcSet="/assets/ultramarine-engraving-960.webp" />
      <img src="/assets/ultramarine-engraving-1440.webp" width="1440" height="720" alt="" fetchPriority={priority ? 'high' : 'auto'} loading={priority ? 'eager' : 'lazy'} decoding="async" style={{ objectPosition: `${x * 100}% ${y * 100}%` }} /></picture>
    <div className="dither"><canvas ref={canvas} /></div>
  </div>;
}

export function DitherLettering({ text, cell = 3 }: { text: string; cell?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const node = canvas.current!;
    let view: View | null = null, gone = false;
    const font = '600 SIZE "Mona Sans"';
    document.fonts.load(font.replace('SIZE', '100px'), text).catch(() => []).then(() => {
      if (!gone) view = mount(node, { kind: 'lettering', text, font }, { cell, onReady: () => node.parentElement?.setAttribute('data-live', '') });
    });
    return () => { gone = true; view?.destroy(); };
  }, [text, cell]);
  return <div className="dither" aria-hidden="true"><canvas ref={canvas} /></div>;
}
