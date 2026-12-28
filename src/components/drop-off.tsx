'use client';

import { useState } from 'react';
import { checks, threads } from '@/data/outbound-run';

export function DropOff() {
  const [active, setActive] = useState(1), check = checks[active], lost = active ? checks[active - 1].left - check.left : 0;
  return <div className="drop-off">
    <div className="drop-intro"><h2>Where did the other 18 go?</h2>
      <p className="lede">Each line is one of the 50 companies I saved. It runs until something ruled it out. Pick a check to see what it stopped.</p></div>
    <div className="drop-board field">
      <fieldset className="drop-checks"><legend className="sr-only">Check to inspect</legend>{checks.map((item, index) => <label key={item.label}>
        <input className="sr-only" type="radio" name="check" autoComplete="off" value={item.label} checked={index === active} onChange={() => setActive(index)} aria-label={`${item.label}: ${item.left} companies left`} />
        <span className="drop-count" aria-hidden="true">{item.left}</span><span className="drop-label" aria-hidden="true">{item.label}</span></label>)}
        <div className="drop-threads" aria-hidden="true"><span className="drop-column" style={{ transform: `translateX(${active * 100}%)` }} />{threads.map((passed, index) => <i key={index} data-ends={passed === active && active > 0 || undefined} data-lost={passed < checks.length || undefined} style={{ width: `${Math.min(100, (passed + .5) / checks.length * 100)}%`, '--solid': `${passed / Math.min(checks.length, passed + .5) * 100}%` } as React.CSSProperties} />)}</div>
      </fieldset>
      <div className="drop-answer" aria-live="polite"><p className="lab-number">{active ? `-${lost}` : check.left}</p><div><h3>{check.title}</h3><p>{check.why}</p></div></div>
    </div>
  </div>;
}
