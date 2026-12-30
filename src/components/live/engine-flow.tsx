'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowClockwise } from '@phosphor-icons/react/dist/ssr/ArrowClockwise';
import { Broadcast } from '@phosphor-icons/react/dist/ssr/Broadcast';
import { Buildings } from '@phosphor-icons/react/dist/ssr/Buildings';
import { EnvelopeSimple } from '@phosphor-icons/react/dist/ssr/EnvelopeSimple';
import { User } from '@phosphor-icons/react/dist/ssr/User';
import { accounts } from '@/data/engine-run';
import { usePlay } from './use-play';

/* Every distance here is in hundredths of the stage's width. */
const PITCH = 2.9, MIDDLE = 27, TRAY = 44.5, IN = 17, OUT = 80;
const gates = [
  { name: 'Company', Icon: Buildings, at: 27 },
  { name: 'Person', Icon: User, at: 42 },
  { name: 'Email', Icon: EnvelopeSimple, at: 57 },
  { name: 'Signal', Icon: Broadcast, at: 72 },
];
const STAGGER = 65, TRIP = 1700;

/* Each account leaves in a mixed order, and stops at the first check it fails. */
const queue = accounts.map((_, place) => accounts[place * 7 % accounts.length]);
const stopped = gates.map(() => 0);
let listed = 0;
const tokens = queue.map((account, place) => {
  const start = [.5 + place % 4 * PITCH, MIDDLE - 13 + Math.floor(place / 4) * PITCH], lane = MIDDLE - 5.8 + place % 5 * PITCH, gate = account.passed.indexOf(false);
  if (gate < 0) { const slot = listed++; return { id: account.id, start, lane, gate, end: [85.4 + slot % 5 * PITCH, MIDDLE - 8.6 + Math.floor(slot / 5) * PITCH] }; }
  return { id: account.id, start, lane, gate, end: [gates[gate].at - 1.1, TRAY + stopped[gate]++ * PITCH] };
});
const passed = gates.map((_, gate) => tokens.filter(token => token.gate < 0 || token.gate > gate).length);
const move = (x: number, y: number) => `translate(${x}cqw, ${y}cqw)`;

export function EngineFlow() {
  const { ref, phase, replay } = usePlay<HTMLDivElement>(.55), items = useRef<HTMLDivElement>(null), [count, setCount] = useState(listed);
  useEffect(() => {
    if (phase !== 'play') setCount(phase === 'done' ? listed : 0);
    if (phase !== 'play') return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const fades: Animation[] = [];
    const runs = [...items.current!.children].map((node, place) => {
      const { start, lane, gate, end } = tokens[place], delay = place * STAGGER;
      const frames: Keyframe[] = [{ transform: move(start[0], start[1]), easing: 'cubic-bezier(.5, 0, .3, 1)' }, { transform: move(IN, lane), offset: .22, easing: 'linear' }];
      if (gate < 0) {
        frames.push({ transform: move(OUT, lane), offset: .78, easing: 'cubic-bezier(.22, 1, .36, 1)' }, { transform: move(end[0], end[1]) });
        timers.push(setTimeout(() => setCount(value => value + 1), delay + TRIP * .84));
      } else {
        const reached = .22 + .56 * (gates[gate].at - IN) / (OUT - IN);
        frames.push({ transform: move(gates[gate].at - 1.1, lane), offset: reached, easing: 'cubic-bezier(.4, 0, .2, 1)' }, { transform: move(end[0], end[1]), offset: Math.min(.98, reached + .26) }, { transform: move(end[0], end[1]) });
        fades.push((node.firstChild as HTMLElement).animate([{ opacity: 1 }, { opacity: 1, offset: reached }, { opacity: 0, offset: Math.min(.98, reached + .2) }, { opacity: 0 }], { duration: TRIP, delay, fill: 'backwards' }));
      }
      return node.animate(frames, { duration: TRIP, delay, fill: 'backwards' });
    });
    return () => { timers.forEach(clearTimeout); [...runs, ...fades].forEach(run => run.cancel()); };
  }, [phase]);
  return <div className="flow" ref={ref} data-phase={phase}>
    <p className="sr-only">36 accounts go through four checks. One stops at the company check, three at the person check and two at the email check. 30 reach the list.</p>
    <div className="flow-stage" aria-hidden="true">
      <div className="flow-from">{tokens.map(({ id, start }) => <i key={id} style={{ '--sx': start[0], '--sy': start[1] }} />)}</div>
      <div className="flow-tokens" ref={items}>{tokens.map(({ id, start, end, gate }) => <i key={id} data-held={gate >= 0 || undefined} style={{ '--sx': start[0], '--sy': start[1], '--x': end[0], '--y': end[1] }}>{gate >= 0 && <b />}</i>)}</div>
      {gates.map(({ name, Icon, at }, index) => <div className="flow-gate" key={name} style={{ '--at': at, '--i': index }}><span className="flow-name">{name}</span><span className="flow-icon"><Icon weight="fill" /></span><span className="flow-passed">{passed[index]}</span></div>)}
      <p className="flow-total" style={{ '--x': .5 }}><strong>36</strong>accounts</p>
      <p className="flow-total" style={{ '--x': 85.4 }}><strong>{count}</strong>on the list</p>
    </div>
    <button type="button" className="replay" onClick={replay}><ArrowClockwise weight="bold" aria-hidden="true" />Run it again</button>
  </div>;
}
