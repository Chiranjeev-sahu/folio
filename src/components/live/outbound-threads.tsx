'use client';

import { Eye } from '@phosphor-icons/react/dist/ssr/Eye';
import { ShieldCheck } from '@phosphor-icons/react/dist/ssr/ShieldCheck';
import { checks } from '@/data/outbound-run';
import { usePlay } from './use-play';

const STEP = 120, WIDTH = STEP * checks.length, MIDDLE = 130;
const tools = [['apollo.svg'], [], ['clay.png'], ['clay.png'], [], ['hubspot.svg']];

/* Companies that dropped out earliest sit at the outside, so the bundle narrows evenly. */
const order = Array.from({ length: checks.at(-1)!.left }, (_, index) => index);
for (let index = order.length; index < checks[0].left; index++) if (index % 2) order.push(index); else order.unshift(index);
const heights = checks.map(({ left }) => {
  const inside = order.filter(index => index < left), spread = 236 * Math.pow(left / 50, 1.7);
  return new Map(inside.map((index, rank) => [index, MIDDLE + (rank / (left - 1) - .5) * spread]));
});
const threads = order.map(index => {
  let path = `M0 ${heights[0].get(index)!.toFixed(1)}`, y = heights[0].get(index)!;
  for (let check = 1; check < checks.length; check++) {
    const from = (check - 1) * STEP + 46, to = check * STEP, next = heights[check].get(index);
    if (next === undefined) {
      const x = to - 14, end = y + (y < MIDDLE ? -7 : 7);
      return { index, path: `${path}H${from}C${from + 26} ${y.toFixed(1)} ${x - 22} ${end.toFixed(1)} ${x} ${end.toFixed(1)}`, stop: [x, end] };
    }
    path += `H${from}C${from + 37} ${y.toFixed(1)} ${to - 37} ${next.toFixed(1)} ${to} ${next.toFixed(1)}`;
    y = next;
  }
  return { index, path: `${path}H${WIDTH}`, stop: null };
});
const pulses = threads.filter(thread => !thread.stop).filter((_, index) => index % 4 === 1);

export function OutboundThreads() {
  const { ref, phase } = usePlay<HTMLDivElement>(.5);
  return <div className="threads" ref={ref} data-phase={phase}>
    <ol className="threads-checks">{checks.map(({ label, left }, index) => <li key={label} style={{ '--i': index }}>
      <strong>{left}</strong><span>{label}</span>
      <span className="tool-tile" aria-hidden="true">{tools[index][0] ? <img src={`/assets/tools/${tools[index][0]}`} width="20" height="20" alt="" loading="lazy" /> : index === 1 ? <Eye weight="fill" /> : <ShieldCheck weight="fill" />}</span>
    </li>)}</ol>
    <svg viewBox={`0 0 ${WIDTH} ${MIDDLE * 2}`} fill="none" aria-hidden="true">
      <g className="threads-lines">{threads.map(({ index, path, stop }) => <path key={index} d={path} data-lost={stop ? '' : undefined} />)}</g>
      <g className="threads-stops">{threads.map(({ index, stop }) => stop && <circle key={index} cx={stop[0]} cy={stop[1]} r="3" />)}</g>
      <g className="threads-pulses">{pulses.map(({ index, path }, place) => <path key={index} d={path} pathLength="1" style={{ '--i': place * 5 % pulses.length }} />)}</g>
    </svg>
  </div>;
}
