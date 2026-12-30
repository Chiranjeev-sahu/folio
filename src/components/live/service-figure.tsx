'use client';

import type { ReactNode } from 'react';
import { usePlay } from './use-play';

/* One small drawing for each service. `s` is when a piece arrives, in beats. */
const at = (s: number) => ({ '--s': s });
const tick = (x: number, y: number, s: number, size = 1) => <path className="fig-draw fig-white" pathLength="1" d={`M${x + 4.5 * size} ${y + 9.5 * size}l${3 * size} ${3 * size} ${6 * size}-${6.5 * size}`} style={at(s)} />;
const box = (x: number, y: number, s: number, size = 18) => <><rect className="fig-hole" x={x} y={y} width={size} height={size} rx="5" /><rect className="fig-pop fig-key" x={x} y={y} width={size} height={size} rx="5" style={at(s)} />{tick(x, y, s + .6, size / 18)}</>;
const bar = (x: number, y: number, width: number, strong = false) => <rect className={strong ? 'fig-bar-ink' : 'fig-bar'} x={x} y={y} width={width} height="7" rx="3.5" />;
const run = (d: string, length: number, s: number, key?: number) => <g key={key ?? d} style={{ ...at(s), '--l': length }}><path className="fig-wire" d={d} /><path className="fig-packet" d={d} /></g>;
const person = (x: number, y: number, s: number, on = false) => <g key={y} className="fig-pop" style={at(s)}><circle className={on ? 'fig-key' : 'fig-card'} cx={x} cy={y} r="21" /><circle className={on ? 'fig-white-fill' : 'fig-ink'} cx={x} cy={y - 5} r="5.5" /><path className={on ? 'fig-white-fill' : 'fig-ink'} d={`M${x - 10} ${y + 11}a10 8.5 0 0 1 20 0z`} /></g>;

/* Accounts around a target, fixed so that the page is the same every time. */
const field: [number, number][] = [[148, 104], [174, 98], [166, 128], [140, 130], [186, 118], [128, 108], [158, 82], [116, 134], [196, 92], [152, 150], [86, 70], [236, 66], [250, 128], [68, 118], [90, 172], [226, 176], [134, 46], [190, 42], [268, 90], [46, 82], [160, 194], [262, 164], [50, 158]];

const figures: Record<string, ReactNode> = {
  'custom-applications': <><rect className="fig-card" x="38" y="26" width="244" height="180" rx="14" /><path className="fig-line" d="M38 62h244" />{bar(56, 41, 72, true)}<rect className="fig-pop fig-key" x="222" y="35" width="46" height="19" rx="7" style={at(7)} />
    {[0, 1, 2].map(row => <g key={row}>{box(56, 80 + row * 40, 1 + row * 1.5)}{bar(88, 81 + row * 40, [96, 78, 108][row], true)}{bar(88, 93 + row * 40, [62, 90, 54][row])}<path className="fig-line" d={`M56 ${109 + row * 40}h208`} opacity={row < 2 ? 1 : 0} /></g>)}</>,
  outbound: <>{[38, 77, 116, 155, 194].map((y, index) => { const lost = index === 0 || index === 3; return <g key={y}>{lost ? <><path className="fig-wire fig-faint" d={`M44 ${y}C70 ${y} 78 ${y} 96 ${y + (y < 116 ? 4 : -4)}`} /><rect className="fig-hole" x="96" y={y + (y < 116 ? 0 : -8)} width="8" height="8" rx="2.5" /></> : run(`M44 ${y}C92 ${y} 88 116 136 116`, 118, index * .5)}<rect className={lost ? 'fig-hole' : 'fig-key'} x="24" y={y - 10} width="20" height="20" rx="6" /></g>; })}
    <rect className="fig-card" x="126" y="82" width="96" height="68" rx="11" /><path className="fig-draw fig-stroke" pathLength="1" d="M130 90l39 29q5 3.5 10 0l39-29" style={at(2)} /><g className="fig-pop" style={at(4)}><circle className="fig-key" cx="215" cy="146" r="12" />{tick(206.5, 137.5, 4.6, .95)}</g>
    {run('M222 116H262', 40, 3.2)}{person(284, 116, 5)}</>,
  'ai-research': <>{[20, 88, 156].map((y, index) => <g key={y}><rect className="fig-card" x="26" y={y} width="82" height="56" rx="9" />{bar(37, y + 11, 44)}{bar(37, y + 37, 52)}<rect className="fig-grow fig-ink" x="37" y={y + 24} width="60" height="7" rx="3.5" style={at(.6 + index)} />{run(`M108 ${y + 28}C150 ${y + 28} 142 ${76 + index * 40} 184 ${76 + index * 40}`, [97, 80, 97][index], index * .7, y)}</g>)}
    <rect className="fig-card" x="176" y="40" width="122" height="152" rx="13" />{[0, 1, 2].map(row => <g key={row}><rect className="fig-pop fig-key" x="188" y={67 + row * 40} width="18" height="18" rx="5" style={at(2.4 + row)} />{bar(216, 67 + row * 40, [66, 54, 70][row], true)}{bar(216, 79 + row * 40, [44, 62, 36][row])}</g>)}</>,
  'account-sourcing': <><circle className="fig-ring fig-dash" cx="160" cy="116" r="102" /><circle className="fig-ring" cx="160" cy="116" r="58" /><circle className="fig-scan" cx="160" cy="116" r="58" /><path className="fig-ring" d="M160 6v28M160 198v28M50 116h28M242 116h28" />
    {field.map(([x, y], index) => index < 10 ? <g key={index}><rect className="fig-hole" x={x - 6} y={y - 6} width="12" height="12" rx="3.5" /><rect className="fig-pop fig-key" x={x - 6} y={y - 6} width="12" height="12" rx="3.5" style={at(1 + index * .35)} /></g> : <rect key={index} className="fig-hole" x={x - 5} y={y - 5} width="10" height="10" rx="3" />)}</>,
  enrichment: <><rect className="fig-card" x="46" y="26" width="228" height="180" rx="14" /><rect className="fig-key" x="64" y="42" width="30" height="30" rx="9" />{bar(106, 47, 84, true)}{bar(106, 60, 56)}<path className="fig-line" d="M46 88h228" />
    {[0, 1, 2, 3].map(row => <g key={row}>{bar(64, 104 + row * 24, 40)}<rect className="fig-hole fig-dash" x="122" y={101 + row * 24} width={[118, 96, 128, 84][row]} height="13" rx="4" />{row < 3 && <rect className="fig-grow fig-ink" x="122" y={101 + row * 24} width={[118, 96, 128][row]} height="13" rx="4" style={at(1 + row * 1.3)} />}</g>)}
    <g className="fig-pop" style={at(5.2)}><circle className="fig-key" cx="272" cy="30" r="17" />{tick(259.5, 17.5, 5.8, 1.35)}</g></>,
  'lead-routing': <>{run('M40 116H92', 52, 0)}<rect className="fig-key" x="22" y="106" width="20" height="20" rx="6" /><path className="fig-wire fig-faint" d="M172 116C216 116 212 46 258 46M172 116C216 116 212 186 258 186" />{run('M172 116H258', 86, 1.1)}
    <rect className="fig-card" x="90" y="78" width="84" height="76" rx="13" />{[0, 1, 2, 3].map(step => <rect key={step} className="fig-hole" x={102 + step * 15.5} y="126" width="11" height="14" rx="3" />)}{[0, 1, 2].map(step => <rect key={step} className="fig-pop fig-key" x={102 + step * 15.5} y="126" width="11" height="14" rx="3" style={at(1 + step * .7)} />)}{bar(102, 92, 48, true)}{bar(102, 105, 34)}
    {person(280, 46, 0)}{person(280, 116, 3.6, true)}{person(280, 186, 0)}</>,
};

export function ServiceFigure({ id }: { id: string }) {
  const { ref, phase, replay } = usePlay<HTMLDivElement>(.6);
  return <div className="service-figure" ref={ref} data-phase={phase} aria-hidden="true" onPointerEnter={event => { if (event.pointerType === 'mouse' && phase === 'play') replay(); }}><svg viewBox="0 0 320 232" fill="none">{figures[id]}</svg></div>;
}
