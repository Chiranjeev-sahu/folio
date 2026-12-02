'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { useAnimate } from 'motion/react-mini';
import type { CaseExample } from '@/data/types';

export function CaseExamplePanel({ definition }: { definition: CaseExample }) {
  const [selected, setSelected] = useState(0);
  const [announced, setAnnounced] = useState(false);
  const [ready, setReady] = useState(false);
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const indicator = useRef<HTMLSpanElement>(null);
  const positioned = useRef(false);
  const lastTarget = useRef('');
  const answer = definition.scenarios[selected];

  useLayoutEffect(() => {
    const lab = scope.current;
    if (!lab || !indicator.current) return;
    const position = () => {
      const choices = lab.querySelector('.scenario-choices');
      const input = lab.querySelector<HTMLInputElement>('input:checked');
      const label = input?.closest('label');
      if (!choices || !input || !label || !indicator.current) return;
      setSelected(Number(input.value));
      const origin = choices.getBoundingClientRect(), rect = label.getBoundingClientRect();
      const target = `${rect.left - origin.left},${rect.top - origin.top},${rect.width},${rect.height}`;
      if (target === lastTarget.current) return;
      lastTarget.current = target;
      const duration = positioned.current && !matchMedia('(prefers-reduced-motion: reduce)').matches ? .3 : 0;
      animate(indicator.current, { transform: `translate(${rect.left - origin.left}px, ${rect.top - origin.top}px)`, width: `${rect.width}px`, height: `${rect.height}px` }, { duration, ease: [.23, 1, .32, 1] });
      positioned.current = true;
      setReady(true);
    };
    position();
    addEventListener('pageshow', position);
    const observer = new ResizeObserver(position);
    const choices = lab.querySelector('.scenario-choices');
    if (choices) { observer.observe(choices); choices.querySelectorAll('label').forEach(label => observer.observe(label)); }
    return () => { observer.disconnect(); removeEventListener('pageshow', position); };
  }, [animate, scope, selected]);

  return <div className="scenario-lab" ref={scope}>
    <div className="scenario-intro"><p className="page-label">Try the workflow</p><h2>{definition.title}</h2><p>{definition.intro}</p>
      <fieldset className="scenario-options"><legend>Choose a sample</legend><div className={`scenario-choices${ready ? ' has-indicator' : ''}`}>
        <span className="scenario-indicator" aria-hidden="true" ref={indicator} style={{ transition: 'none', visibility: ready ? 'visible' : 'hidden' }} />
        {definition.scenarios.map(([label], index) => <label key={label}><input className="sr-only" type="radio" name="case-scenario" value={index} defaultChecked={index === 0} onChange={() => { setSelected(index); setAnnounced(true); }} /><span>{label}</span></label>)}
      </div></fieldset><p className="scenario-disclosure">Illustrative scenarios using sample data.</p>
    </div>
    <div className="scenario-panels"><dl className="scenario-checks">{definition.checks.map((check, column) => {
      const samples = new Map<string, number[]>();
      definition.scenarios.forEach(([, values], index) => { const value = values[column]; samples.set(value, [...(samples.get(value) || []), index]); });
      return <div key={check}><dt>{check}</dt><dd className="scenario-stack">{[...samples].map(([value, indices]) => <span key={value} data-samples={indices.join(' ')} aria-hidden={ready ? !indices.includes(selected) : undefined}>{value}</span>)}</dd></div>;
    })}</dl><div className="scenario-outcome"><div className="scenario-stack" aria-hidden="true">{definition.scenarios.map(([, , state], index) => <span key={index} className="scenario-symbol" data-state={state} data-samples={index} aria-hidden={ready ? selected !== index : undefined}>{{ pass: '✓', hold: '…', stop: '↳' }[state]}</span>)}</div><div className="scenario-stack">{definition.scenarios.map(([, , , decision, explanation], index) => <div key={index} className="scenario-answer" data-samples={index} aria-hidden={ready ? selected !== index : undefined}><h3>{decision}</h3><p>{explanation}</p></div>)}</div></div></div>
    <p className="sr-only" aria-live="polite" data-scenario-status>{announced ? `${answer[3]}. ${answer[4]}` : ''}</p>
  </div>;
}
