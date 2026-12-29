'use client';

import { Check } from '@phosphor-icons/react/dist/ssr/Check';
import { Minus } from '@phosphor-icons/react/dist/ssr/Minus';
import { scoreLead } from '@/data/lead-score';
import { useCount, usePlay } from './use-play';

/* The test lead in the Slack card, put through the workflow's own rules. */
const result = scoreLead({ email: 'work', industry: 'Software', headcount: 120, title: 'VP Operations', hubspot: false, country: 'United States' });

export function LeadCard() {
  const { ref, phase } = usePlay<HTMLDivElement>(.5), score = useCount(phase === 'wait' ? 0 : result.score, phase === 'play' ? 1000 : 0);
  return <div className="lead" ref={ref} data-phase={phase}>
    <div className="lead-score"><p><strong><span ref={score}>{result.score}</span></strong><span>out of 100</span></p>
      <ul>{result.parts.map(({ name, points, earned }, index) => <li key={name} data-earned={earned || undefined} style={{ '--i': index }}><span className="lead-tick">{earned ? <Check weight="bold" aria-hidden="true" /> : <Minus weight="bold" aria-hidden="true" />}</span>{name}<b>{earned ? `+${points}` : '0'}</b></li>)}</ul></div>
    <div className="lead-slack"><img src="/assets/slack-handoff.webp" width="586" height="657" loading="lazy" decoding="async" alt="The Slack card for this test lead: score 80, Americas territory, with Auto-Enroll and Disqualify buttons." /></div>
  </div>;
}
