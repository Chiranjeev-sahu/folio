'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { AddressBook } from '@phosphor-icons/react/dist/ssr/AddressBook';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr/ArrowRight';
import { Browsers } from '@phosphor-icons/react/dist/ssr/Browsers';
import { EnvelopeSimple } from '@phosphor-icons/react/dist/ssr/EnvelopeSimple';
import { Hand } from '@phosphor-icons/react/dist/ssr/Hand';
import { SquaresFour } from '@phosphor-icons/react/dist/ssr/SquaresFour';
import { Table } from '@phosphor-icons/react/dist/ssr/Table';
import { span, spline, type Point } from '@/lib/spline';
import { still } from './use-play';

/* Units are hundredths of the drawing's width. `messy` is where a part lies before it is sorted: x, y and tilt. */
const HIGH = 80, STEPS = 16, core = { x: 54, y: 40, w: 27 };
const parts: { name: string; Icon: typeof Hand; messy: [number, number, number]; loops: number; turn: number }[] = [
  { name: 'Browser tabs', Icon: Browsers, messy: [18, 17, -8], loops: 2, turn: .4 },
  { name: 'Spreadsheet', Icon: Table, messy: [44, 66, 7], loops: -2, turn: 2.1 },
  { name: 'Inbox', Icon: EnvelopeSimple, messy: [24, 44, 11], loops: 1, turn: 3.6 },
  { name: 'CRM', Icon: AddressBook, messy: [49, 13, -5], loops: -1, turn: 5.2 },
  { name: 'Manual steps', Icon: Hand, messy: [17, 69, -12], loops: 2, turn: 1.2 },
];
const tidy = parts.map((_, index): Point => [14.5, 11 + index * 14.5]);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const lines = parts.map(({ messy: [mx, my], loops, turn }, index) => {
  const [x, y] = tidy[index], straight: Point[] = [], knotted: Point[] = [];
  for (let step = 0; step <= STEPS; step++) {
    const t = step / STEPS, u = 1 - t, from = x + 11, to = core.x - core.w / 2 + 1, bend = (to - from) * .55;
    straight.push([u ** 3 * from + 3 * u * u * t * (from + bend) + 3 * u * t * t * (to - bend) + t ** 3 * to, y * (u ** 3 + 3 * u * u * t) + core.y * (3 * u * t * t + t ** 3)]);
    const swing = Math.sin(Math.PI * t) * 19, angle = turn + loops * Math.PI * 2 * t;
    knotted.push([mix(mx, core.x, t) + Math.cos(angle) * swing, Math.min(HIGH - 3, Math.max(3, mix(my, core.y, t) + Math.sin(angle) * swing * .95))]);
  }
  return { straight, knotted, length: span(straight) };
});
const settle = (t: number) => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
const last = `M${core.x + core.w / 2 - 1} ${core.y}H${78}`;

/* A tangle of the places work hides in, sorted into one system. */
export function Untangle() {
  const stage = useRef<HTMLDivElement>(null), at = useRef(1), frame = useRef(0);
  const [state, setState] = useState<'done' | 'messy' | 'sorting' | 'tangling' | 'tidy'>('done');
  const draw = useCallback((whole: number) => {
    at.current = whole;
    const items = stage.current!.querySelectorAll<HTMLElement>('[data-place]'), wires = stage.current!.querySelectorAll('[data-line]');
    parts.forEach(({ messy }, index) => {
      const t = settle(Math.min(1, Math.max(0, whole * 1.4 - index * .1))), item = items[index].style;
      item.setProperty('--x', String(mix(messy[0], tidy[index][0], t))); item.setProperty('--y', String(mix(messy[1], tidy[index][1], t) / HIGH * 100)); item.rotate = `${mix(messy[2], 0, t)}deg`;
      wires[index].setAttribute('d', spline(lines[index].straight.map(([x, y], step): Point => [mix(lines[index].knotted[step][0], x, t), mix(lines[index].knotted[step][1], y, t)])));
    });
  }, []);
  const go = useCallback((to: number) => {
    cancelAnimationFrame(frame.current);
    const end = () => setState(to ? 'tidy' : 'messy');
    if (still()) { draw(to); end(); return; }
    setState(to ? 'sorting' : 'tangling');
    const from = at.current, began = performance.now(), time = 1300 * Math.abs(to - from);
    const step = (now: number) => { const t = Math.min(1, Math.max(0, now - began) / time); draw(mix(from, to, t)); if (t < 1) frame.current = requestAnimationFrame(step); else end(); };
    frame.current = requestAnimationFrame(step);
  }, [draw]);
  useEffect(() => {
    if (still()) return;
    draw(0); setState('messy');
    let timer: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { observer.disconnect(); timer = setTimeout(() => go(1), 900); } }, { threshold: .5 });
    observer.observe(stage.current!);
    const finish = () => { observer.disconnect(); clearTimeout(timer); cancelAnimationFrame(frame.current); draw(1); flushSync(() => setState('tidy')); };
    addEventListener('beforeprint', finish);
    return () => { removeEventListener('beforeprint', finish); observer.disconnect(); clearTimeout(timer); cancelAnimationFrame(frame.current); };
  }, [draw, go]);
  const sorted = state === 'tidy' || state === 'done' || state === 'sorting';
  return <figure className="circuit untangle" data-state={state} data-phase={state === 'done' ? 'done' : 'play'}>
    <p className="sr-only">Browser tabs, a spreadsheet, an inbox, a CRM and manual steps, untangled into one system with a clear next step.</p>
    <div className="circuit-stage" ref={stage} aria-hidden="true" data-running="" style={{ '--cycle': '4.4s', aspectRatio: `100 / ${HIGH}` }}>
      <svg viewBox={`0 0 100 ${HIGH}`} fill="none">
        {lines.map(({ straight, length }, index) => <g key={index} style={{ '--l': length, '--s': index * .22 }}><path className="wire" data-line="" d={spline(straight)} /><path className="packet" d={spline(straight)} /></g>)}
        <g className="untangle-out" style={{ '--l': 12, '--s': 1.7 }}><path className="wire" d={last} /><path className="packet" d={last} /></g>
      </svg>
      {parts.map(({ name, Icon }, index) => <div className="part" data-place="" key={name} style={{ '--x': tidy[index][0], '--y': tidy[index][1] / HIGH * 100, '--w': 25, '--s': 0 }}><span className="part-icon"><Icon weight="fill" /></span><span><b>{name}</b></span></div>)}
      <div className="part untangle-core" data-look="core" style={{ '--x': core.x, '--y': core.y / HIGH * 100, '--w': core.w, '--s': 1 }}><span className="part-icon"><SquaresFour weight="fill" /></span><span><b>One system</b><span>built around the work</span></span></div>
      <div className="part untangle-out" style={{ '--x': 88, '--y': core.y / HIGH * 100, '--w': 21, '--s': 2 }}><span className="part-icon"><ArrowRight weight="bold" /></span><span><b>A clear next step</b></span></div>
    </div>
    <button type="button" className="chip" onClick={() => go(sorted ? 0 : 1)}>{sorted ? 'Tangle it up again' : 'Untangle it'}</button>
  </figure>;
}
