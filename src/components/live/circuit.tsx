'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowsClockwise } from '@phosphor-icons/react/dist/ssr/ArrowsClockwise';
import { Briefcase } from '@phosphor-icons/react/dist/ssr/Briefcase';
import { Buildings } from '@phosphor-icons/react/dist/ssr/Buildings';
import { ChatText } from '@phosphor-icons/react/dist/ssr/ChatText';
import { ClipboardText } from '@phosphor-icons/react/dist/ssr/ClipboardText';
import { CopySimple } from '@phosphor-icons/react/dist/ssr/CopySimple';
import { Crosshair } from '@phosphor-icons/react/dist/ssr/Crosshair';
import { Database } from '@phosphor-icons/react/dist/ssr/Database';
import { Eye } from '@phosphor-icons/react/dist/ssr/Eye';
import { FileText } from '@phosphor-icons/react/dist/ssr/FileText';
import { Gavel } from '@phosphor-icons/react/dist/ssr/Gavel';
import { MagnifyingGlass } from '@phosphor-icons/react/dist/ssr/MagnifyingGlass';
import { PaperPlaneTilt } from '@phosphor-icons/react/dist/ssr/PaperPlaneTilt';
import { PencilSimple } from '@phosphor-icons/react/dist/ssr/PencilSimple';
import { Quotes } from '@phosphor-icons/react/dist/ssr/Quotes';
import { Robot } from '@phosphor-icons/react/dist/ssr/Robot';
import { Scales } from '@phosphor-icons/react/dist/ssr/Scales';
import { ShieldCheck } from '@phosphor-icons/react/dist/ssr/ShieldCheck';
import { User } from '@phosphor-icons/react/dist/ssr/User';
import { circuits, HEIGHT, type CircuitNode, type Glyph } from '@/data/circuits';
import type { ProjectTheme } from '@/data/types';
import { usePlay } from './use-play';

const glyphs: Record<Glyph, typeof Eye> = { buildings: Buildings, user: User, robot: Robot, shield: ShieldCheck, database: Database, copy: CopySimple, eye: Eye, quote: Quotes, form: ClipboardText, chat: ChatText, plane: PaperPlaneTilt, repeat: ArrowsClockwise, search: MagnifyingGlass, target: Crosshair, briefcase: Briefcase, pen: PencilSimple, file: FileText, gavel: Gavel, brief: ClipboardText, scales: Scales };
const width = (node: CircuitNode) => node.w ?? 26, tall = (node: CircuitNode) => node.figure ? 9 : 6;

/* A wire leaves one part squarely, and arrives squarely at the next. Parts sit on top of the wires, so each
   end is tucked a little way under and still meets its part when the text inside takes another line. */
function curve(a: CircuitNode, b: CircuitNode, bend: 'across' | 'down') {
  const at = bend === 'down'
    ? (() => { const s = Math.sign(b.y - a.y), y1 = a.y + s * tall(a) / 2, y2 = b.y - s * tall(b) / 2, x2 = a.x === b.x ? b.x : b.x + Math.sign(a.x - b.x) * (Math.abs(a.x - b.x) > 30 ? width(b) / 4 : 0), m = (y2 - y1) * .55; return [a.x, y1, a.x, y1 + m, x2, y2 - m, x2, y2]; })()
    : (() => { const s = Math.sign(b.x - a.x), x1 = a.x + s * (width(a) / 2 - 1), x2 = b.x - s * (width(b) / 2 - 1), m = (x2 - x1) * .55; return [x1, a.y, x1 + m, a.y, x2 - m, b.y, x2, b.y]; })();
  let length = 0, [px, py] = at;
  for (let t = 1 / 24; t < 1.001; t += 1 / 24) {
    const u = 1 - t, p = (i: number) => u ** 3 * at[i] + 3 * u * u * t * at[i + 2] + 3 * u * t * t * at[i + 4] + t ** 3 * at[i + 6], x = p(0), y = p(1);
    length += Math.hypot(x - px, y - py); px = x; py = y;
  }
  const [x1, y1, ...rest] = at.map(value => Math.round(value * 100) / 100);
  return { d: `M${x1} ${y1}C${rest.join(' ')}`, length: Math.round(length * 100) / 100 };
}
const drawn = Object.fromEntries(Object.entries(circuits).map(([theme, { nodes, wires }]) => {
  const find = (id: string) => nodes.find(node => node.id === id)!;
  const last = Math.max(...wires.map(wire => wire.stage));
  return [theme, {
    last, wires: wires.map(wire => ({ ...wire, ...curve(find(wire.from), find(wire.to), wire.bend ?? 'across') })),
    /* A part appears just as the first wire reaches it. */
    nodes: nodes.map(node => { const reach = wires.filter(wire => wire.to === node.id), ahead = reach.filter(wire => !wire.back), into = (ahead.length || wires.some(wire => wire.from === node.id) ? ahead : reach).map(wire => wire.stage + 1); return { ...node, order: into.length ? Math.min(...into) : 0 }; }),
  }];
}));

/* A system, drawn as its parts and the wires between them. It wires itself up, then packets run through it
   for as long as it is on screen. Pointing at a part picks out what it is connected to. */
export function Circuit({ theme, bare = false }: { theme: ProjectTheme; bare?: boolean }) {
  const { ref, phase } = usePlay<HTMLElement>(.3), stage = useRef<HTMLDivElement>(null), [on, setOn] = useState<string>();
  const { nodes, wires, last } = drawn[theme], { says, caption } = circuits[theme];
  const near = new Set(on ? [on, ...wires.flatMap(wire => wire.from === on ? [wire.to] : wire.to === on ? [wire.from] : [])] : []);
  useEffect(() => {
    const node = stage.current!, observer = new IntersectionObserver(([entry]) => node.toggleAttribute('data-running', entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <figure className="circuit" ref={ref} data-phase={phase}>
    {!bare && <p className="sr-only">{says}</p>}
    <div className="circuit-stage" ref={stage} aria-hidden="true" data-on={on ? '' : undefined} style={{ '--cycle': `${(last + 1) * .75 + 1.6}s`, aspectRatio: `100 / ${HEIGHT}` }}>
      <svg viewBox={`0 0 100 ${HEIGHT}`} fill="none">{wires.map(({ from, to, d, length, stage: step, back }) => <g key={from + to} data-back={back || undefined} data-lit={on === from || on === to || undefined} style={{ '--s': step, '--l': length }}>
        <path className="wire" d={d} /><path className="packet" d={d} /></g>)}</svg>
      {nodes.map(({ id, x, y, w, name, note, glyph, logo, figure, look, order }) => {
        const Icon = glyph && glyphs[glyph];
        return <div key={id} className="part" data-look={look} data-figure={figure ? '' : undefined} data-far={on && !near.has(id) ? '' : undefined} onPointerEnter={() => setOn(id)} onPointerLeave={() => setOn(undefined)} style={{ '--x': x, '--y': y / HEIGHT * 100, '--w': w ?? 26, '--s': order }}>
          {(Icon || logo) && <span className="part-icon">{logo ? <img src={`/assets/tools/${logo}`} width="20" height="20" alt="" /> : Icon && <Icon weight="fill" />}</span>}
          <span>{figure && <strong>{figure}</strong>}<b>{name}</b>{note && <span>{note}</span>}</span></div>;
      })}
    </div>
    {!bare && <figcaption>{caption}</figcaption>}
  </figure>;
}
