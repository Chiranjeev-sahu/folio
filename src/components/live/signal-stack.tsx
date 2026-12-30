'use client';

import { useState } from 'react';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr/ArrowRight';
import { decisions, type Answer } from '@/data/signal-decisions';
import { usePlay } from './use-play';

const answers: { id: Answer; name: string; show: string[] }[] = [
  { id: 'talk', name: 'Talk now', show: ['Daylight Security', 'ACI Worldwide', 'STMN'] },
  { id: 'later', name: 'Check later', show: ['Reddit', 'Ramp', 'Supabase'] },
  { id: 'leave', name: 'Leave alone', show: ['Snowflake', 'Duolingo', 'GitLab'] },
];
const count = (answer: Answer) => decisions.filter(item => item.answer === answer).length;

export function SignalStack() {
  const { ref, phase } = usePlay<HTMLDivElement>(.5), [active, setActive] = useState(2), [front, setFront] = useState(0);
  const { id, show } = answers[active];
  return <div className="signals" ref={ref} data-phase={phase}>
    <p className="signals-lead">{decisions.length} companies showed a buying signal. Here’s what I decided.</p>
    <div className="signals-tabs" role="group" aria-label="What I decided">{answers.map(({ id: answer, name }, index) => <button type="button" key={answer} aria-pressed={index === active} onClick={() => { setActive(index); setFront(0); }}><strong>{count(answer)}</strong><span>{name}</span></button>)}</div>
    <div className="signals-stack" key={id} aria-live="polite">{show.map((name, index) => {
      const item = decisions.find(decision => decision.name === name)!, depth = (index - front + show.length) % show.length;
      return <div className="signal-card" key={name} data-depth={depth} aria-hidden={depth > 0} style={{ '--depth': depth }}><h3>{item.name}</h3><p>{item.change}</p><p>{item.why}</p></div>;
    })}</div>
    <button type="button" className="replay" onClick={() => setFront((front + 1) % show.length)}>Next company<ArrowRight weight="bold" aria-hidden="true" /></button>
  </div>;
}
