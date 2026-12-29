'use client';

import { useEffect, useState } from 'react';
import { deals, type Deal } from '@/data/icp-deals';
import { useCount, usePlay } from './use-play';

const views: { name: string; test: (deal: Deal) => boolean; says: string }[] = [
  { name: 'Every deal', test: () => true, says: 'won across all 28 deals. That’s the number to beat.' },
  { name: 'Expanding', test: deal => deal.tags.includes('expanding'), says: 'won when the company was expanding. Barely better.' },
  { name: 'Losing job details', test: deal => deal.tags.includes('break'), says: 'won when job details got lost between teams. That’s who to call.' },
];
const results = views.map(({ test }) => {
  const caught = deals.filter(test);
  /* In each column the deals this view keeps come first, so they close ranks when the view changes. */
  const place = new Map([true, false].flatMap(won => {
    const side = deals.filter(deal => deal.won === won);
    return [...side.filter(test), ...side.filter(deal => !test(deal))].map((deal, rank) => [deal.id, rank] as const);
  }));
  return { rate: Math.round(caught.filter(deal => deal.won).length / caught.length * 100), kept: new Set(caught.map(deal => deal.id)), place };
});

export function WinRate() {
  const { ref, phase } = usePlay<HTMLDivElement>(.6), [active, setActive] = useState(2), [touched, setTouched] = useState(false);
  useEffect(() => {
    if (touched) return;
    if (phase === 'wait') setActive(0);
    if (phase === 'play') { const timers = [1, 2].map(view => setTimeout(() => setActive(view), view * 1100)); return () => timers.forEach(clearTimeout); }
  }, [phase, touched]);
  const { rate, kept, place } = results[active], number = useCount(rate);
  return <div className="winrate" ref={ref}>
    <div className="segments" role="group" aria-label="Which deals to count"><span className="segments-thumb" aria-hidden="true" style={{ transform: `translateX(${active * 100}%)` }} />
      {views.map(({ name }, index) => <button type="button" key={name} aria-pressed={index === active} onClick={() => { setTouched(true); setActive(index); }}>{name}</button>)}</div>
    <p className="winrate-answer"><span className="sr-only" aria-live={touched ? 'polite' : 'off'}>{rate}% {views[active].says}</span>
      <strong aria-hidden="true"><span ref={number}>{results[2].rate}</span>%</strong><span aria-hidden="true" className="winrate-says" key={active}>{views[active].says}</span></p>
    <div className="winrate-deals" aria-hidden="true"><div>{deals.map(({ id, won }) => {
      const rank = place.get(id)!;
      return <i key={id} data-won={won || undefined} data-out={!kept.has(id) || undefined} style={{ '--x': (won ? 0 : 53) + rank % 5 * 9.6, '--y': Math.floor(rank / 5) * 9.6, '--i': rank }} />;
    })}</div><p><span>Won</span><span>Lost</span></p></div>
    <p className="panel-note">The deals are simulated.</p>
  </div>;
}
