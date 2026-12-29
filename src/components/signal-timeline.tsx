'use client';

import { useState } from 'react';
import { decisions, reviewedOn, type Answer } from '@/data/signal-decisions';
import { Heading } from './words';

const day = (date: string) => Date.parse(date) / 864e5, start = day('2026-09-01'), span = day('2027-02-15') - start;
const at = (date: string) => (day(date) - start) / span * 100;
const format = (date: string) => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
const months = ['2026-09-01', '2026-10-01', '2026-11-01', '2026-12-01', '2027-01-01', '2027-02-01'];
const answers: { id: Answer; name: string; note: string; first: string }[] = [
  { id: 'talk', name: 'Start a conversation', note: 'Something changed, and it touches the problem the product solves.', first: 'Broadridge' },
  { id: 'later', name: 'Check again', note: 'It might fit, but something is missing. Each one has a saved question and a date to ask it again.', first: 'Reddit' },
  { id: 'leave', name: 'Leave alone', note: 'These looked just as promising. The evidence shows the problem is already covered.', first: 'Blackbaud' },
];

export function SignalTimeline() {
  const [answer, setAnswer] = useState(answers[0]), [picked, setPicked] = useState(answers[0].first);
  const item = decisions.find(decision => decision.name === picked)!, age = Math.round(day(reviewedOn) - day(item.on));
  return <div className="lab timeline panel rise">
    <div className="timeline-intro side"><Heading>A signal isn’t a reason to email.</Heading>
      <p className="lede">I reviewed 30 companies as if I were selling North.cloud, a tool that tracks cloud and AI costs. All of them showed a signal. Only 11 were worth a conversation.</p></div>
    <fieldset className="timeline-answers"><legend className="sr-only">Answer to show</legend>{answers.map(option => <label key={option.id}>
      <input className="sr-only" type="radio" name="answer" autoComplete="off" value={option.id} checked={option === answer} onChange={() => { setAnswer(option); setPicked(option.first); }} />
      <span className="answer-count">{decisions.filter(decision => decision.answer === option.id).length}</span><span>{option.name}</span></label>)}</fieldset>
    <div className="timeline-board board field">
      <p className="timeline-key">{answer.note}</p>
      <p className="timeline-axis" aria-hidden="true"><span /><span className="timeline-plot">{months.map(month => <span key={month} style={{ left: `${at(month)}%` }}>{new Date(month).toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' }).slice(0, 3)}</span>)}</span></p>
      <fieldset className="timeline-rows" key={answer.id}><legend className="sr-only">Company</legend>
        {decisions.filter(decision => decision.answer === answer.id).sort((a, b) => a.on.localeCompare(b.on)).map((decision, index) => <label key={decision.name} style={{ '--i': index }}>
          <input className="sr-only" type="radio" name="company" autoComplete="off" value={decision.name} checked={decision === item} onChange={() => setPicked(decision.name)} />
          <span className="timeline-name">{decision.name}</span>
          <span className="timeline-plot" aria-hidden="true"><i className="timeline-review" style={{ left: `${at(reviewedOn)}%` }} />{decision.next && <><i className="timeline-wait" style={{ left: `${at(decision.on)}%`, right: `${100 - at(decision.next)}%` }} /><i className="timeline-next" style={{ left: `${at(decision.next)}%` }} /></>}<i className="timeline-point" style={{ left: `${at(decision.on)}%` }} /></span></label>)}
      </fieldset>
      <p className="timeline-legend" aria-hidden="true"><span><i className="timeline-point" />Signal</span><span><i className="timeline-next" />Next check</span><span><i className="timeline-review" />Reviewed 7 Dec</span></p>
    </div>
    <div className="timeline-note side" aria-live="polite"><h3>{item.name}</h3>
      <p className="timeline-age">{age === 0 ? 'Seen on the day of the review' : `${age} days old at the review`}{item.next && `, next check ${format(item.next)}`}</p>
      <dl><div><dt>What changed</dt><dd>{item.change}</dd></div><div><dt>{{ talk: 'Why it’s worth a conversation', later: 'Why I’d wait', leave: 'Why I’d leave it' }[item.answer]}</dt><dd>{item.why}</dd></div>
        {item.ask && <div><dt>{item.answer === 'talk' ? 'What I’d ask' : 'What the next check looks for'}</dt><dd>{item.ask}</dd></div>}</dl>
      <p className="timeline-source"><a href={item.url}>Read the source</a></p></div>
  </div>;
}
