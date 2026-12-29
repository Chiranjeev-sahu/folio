'use client';

import { useState } from 'react';
import { deals, type Deal } from '@/data/icp-deals';
import { Rolling } from './live/rolling';
import { Heading } from './words';

interface Signal { id: string; name: string; test: (deal: Deal) => boolean; example: string; verdict: string; why: string }
const has = (tag: Deal['tags'][number]) => (deal: Deal) => deal.tags.includes(tag);

const signals: Signal[] = [
  { id: 'all', name: 'Every deal', test: () => true, example: 'D01', verdict: 'This is the number to beat.', why: 'A signal is only worth a rep’s time if its deals win more often than the average deal.' },
  { id: 'segment', name: 'Residential solar installer', test: deal => deal.segment === 'Residential solar installer', example: 'D06', verdict: 'The lookalike answer is a coin toss.', why: 'It’s the most common customer among the wins. It’s also the most common among the losses, with four of each.' },
  { id: 'hired', name: 'Just hired', test: has('hired'), example: 'D19', verdict: 'Five deals, one win.', why: 'That’s too few to call hiring a bad signal, and nothing here makes it a good one.' },
  { id: 'expanding', name: 'New service or area', test: has('expanding'), example: 'D02', verdict: 'My first theory. It was wrong.', why: 'Five wins were expanding, and so were five losses. The other eight wins weren’t expanding at all.' },
  { id: 'programme', name: 'Won a multi-property contract', test: has('programme'), example: 'D18', verdict: 'Better, but it misses nine wins.', why: 'In all three losses, a client or partner already controlled the property records.' },
  { id: 'break', name: 'Job details lost between teams', test: has('break'), example: 'D05', verdict: 'Every win had this problem.', why: 'Surveys, drawings or records were being retyped, lost or kept in separate places. Three losses had it too, but each of those buyers was tied to a system they couldn’t drop.' },
  { id: 'free', name: 'Same problem, free to switch', test: deal => has('break')(deal) && !has('locked')(deal), example: 'D25', verdict: 'A perfect score, so I don’t trust it yet.', why: 'I wrote this rule after reading these 28 deals, so it was always going to fit them. On your CRM I’d hold back the latest quarter and test it on deals it hasn’t seen.' },
];

/* Wilson score interval: honest about how little a handful of deals can prove. */
function range(won: number, total: number) {
  const z = 1.96, p = won / total, scale = 1 + z * z / total;
  const middle = (p + z * z / 2 / total) / scale, half = z / scale * Math.sqrt(p * (1 - p) / total + z * z / 4 / total / total);
  return [middle - half, Math.min(1, middle + half)].map(value => Math.round(value * 1000) / 10);
}
const results = signals.map(signal => {
  const caught = deals.filter(signal.test), won = caught.filter(deal => deal.won).length;
  return { ...signal, total: caught.length, won, rate: Math.round(won / caught.length * 100), range: range(won, caught.length) };
});
const average = results[0], groups = [true, false].map(won => ({ won, deals: deals.filter(deal => deal.won === won) }));

export function SignalTest() {
  const [active, setActive] = useState(5), [picked, setPicked] = useState(results[5].example);
  const signal = results[active], deal = deals.find(item => item.id === picked)!;
  return <div className="lab signal-test panel rise">
    <div className="signal-intro side"><Heading>Which signal tells a win from a loss?</Heading>
      <p className="lede">Here are 28 closed deals, coded from their sales notes, and the signals people usually prospect on. Pick a signal to see which deals it catches. The deals are simulated. The method is the one I’d run on your CRM.</p></div>
    <fieldset className="signal-list" data-enter=""><legend className="sr-only">Signal to test</legend>
      <p className="signal-axis" aria-hidden="true"><span>Signal</span><span className="signal-plot"><span style={{ left: `${average.rate}%` }}>average</span></span><span>Won</span></p>
      {results.map((item, index) => <label key={item.id} style={{ '--i': index }}>
        <input className="sr-only" type="radio" name="signal" value={item.id} checked={index === active} onChange={() => { setActive(index); setPicked(item.example); }} />
        <span className="signal-name">{item.name}</span>
        <span className="signal-plot" aria-hidden="true"><i className="signal-average" style={{ left: `${average.rate}%` }} /><i className="signal-range" style={{ left: `${item.range[0]}%`, right: `${100 - item.range[1]}%` }} /><i className="signal-point" style={{ left: `${item.rate}%` }} /></span>
        <span className="signal-score"><strong>{item.rate}%</strong><span>{item.won} of {item.total}</span></span>
      </label>)}
      <p className="meta signal-note">Squares are win rates. The lines show the 95% range, which is wide because the samples are small. Only the last two signals clear the average.</p>
    </fieldset>
    <div className="signal-result board field">
      <div className="signal-answer" aria-live="polite"><p className="signal-rate"><Rolling value={signal.rate} />%</p><h3>{signal.verdict}</h3><p>{signal.why}</p></div>
      <fieldset className="deal-map"><legend className="sr-only">Read the notes on a deal</legend>
        {groups.map(group => <div key={String(group.won)}><p><strong>{group.won ? 'Won' : 'Lost'}</strong> {group.deals.filter(signal.test).length} of {group.deals.length} caught</p>
          <div className="deal-squares" data-enter="">{group.deals.map((item, index) => <label key={item.id} style={{ '--i': index }} data-won={item.won || undefined} data-caught={signal.test(item) || undefined}>
            <input className="sr-only" type="radio" name="deal" value={item.id} checked={item.id === picked} onChange={() => setPicked(item.id)} aria-label={`Deal ${item.id}, ${item.won ? 'won' : 'lost'}, ${signal.test(item) ? 'caught' : 'not caught'} by this signal`} /><span aria-hidden="true">{item.id.slice(1)}</span></label>)}</div></div>)}
      </fieldset>
      <div className="deal-note"><h4>Deal {deal.id.slice(1)}, {deal.won ? 'won' : 'lost'} in {deal.days} days</h4><p className="deal-segment">{deal.segment}</p><p>{deal.note}</p></div>
    </div>
    <p className="signal-source side"><a href="/demos/reverse-icp/deals-coded.csv" download>Download the 28 deals and how each was coded (CSV)</a></p>
  </div>;
}
