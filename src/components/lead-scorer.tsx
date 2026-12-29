'use client';

import { useState } from 'react';
import { scoreLead, testLeads, type Lead } from '@/data/lead-score';
import { Rolling } from './live/rolling';
import { Heading } from './words';

type Choice = [string, Lead[keyof Lead]];
const questions: { key: keyof Lead; label: string; choices: Choice[] }[] = [
  { key: 'email', label: 'Email', choices: [['Work', 'work'], ['Gmail', 'personal']] },
  { key: 'title', label: 'Job title', choices: ['VP RevOps', 'Marketing Manager', 'Intern'].map(title => [title, title]) },
  { key: 'industry', label: 'Industry', choices: [['Software', 'Software'], ['Construction', 'Construction'], ['No data', '']] },
  { key: 'headcount', label: 'Team size', choices: [['8', 8], ['120', 120], ['220', 220], ['900', 900], ['No data', null]] },
  { key: 'hubspot', label: 'HubSpot', choices: [['Uses it', true], ['Not found', false]] },
  { key: 'country', label: 'Country', choices: [['US', 'United States'], ['Germany', 'Germany'], ['Singapore', 'Singapore'], ['No data', '']] },
];
const outcomes = {
  enroll: ['Ready for outreach.', 'A rep gets the Slack card and confirms with one click. That adds the lead to a paused campaign, so nothing sends by itself.'],
  review: ['Close call. A rep decides.', 'From 40 to 69 the rules don’t pick a side. The rep gets the Slack card with the score on it.'],
  disqualify: ['Closed without bothering anyone.', 'Below 40, the deal goes straight to Closed Lost in HubSpot. No Slack card goes out.'],
  personal: ['Held, whatever the score.', 'A personal address doesn’t prove where someone works. The points still show, but a rep has to make the call.'],
  'no-data': ['No data, so no verdict.', 'Finding nothing about a company doesn’t make it a bad lead. It goes to a rep instead of being closed.'],
};
const same = (a: Lead, b: Lead) => questions.every(({ key }) => a[key] === b[key]);

export function LeadScorer() {
  const [lead, setLead] = useState(testLeads[1][1]), result = scoreLead(lead), [title, why] = outcomes[result.action];
  const cells = result.parts.flatMap((part, index) => part.earned ? Array<number>(part.points).fill(index) : []);
  return <div className="lab scorer panel rise">
    <div className="scorer-intro side"><Heading>Send it a lead.</Heading><p className="lede">These are the workflow’s real scoring rules, running on this page. Load one of its seven test cases or change any answer.</p></div>
    <div className="scorer-form side">
      <div className="scorer-tests" role="group" aria-label="Test cases">{testLeads.map(([name, test]) => <button type="button" className="chip" key={name} aria-pressed={same(lead, test)} onClick={() => setLead(test)}>{name}</button>)}</div>
      {questions.map(({ key, label, choices }) => <fieldset key={key}><legend>{label}</legend><div>{choices.map(([name, value]) => <label key={name}>
        <input className="sr-only" type="radio" name={`lead-${key}`} autoComplete="off" value={name} checked={lead[key] === value} onChange={() => setLead({ ...lead, [key]: value })} /><span>{name}</span></label>)}</div></fieldset>)}
      <p className="lab-live" aria-hidden="true"><strong>{result.score}</strong><span>{title}</span></p>
    </div>
    <div className="scorer-result board field">
      <div className="scorer-answer" aria-live="polite"><p className="lab-number"><Rolling value={result.score} /><span className="sr-only"> points out of 100.</span></p><h3>{title}</h3><p>{why}</p></div>
      <div className="scorer-gauge">
        <div className="score-cells" data-enter="" aria-hidden="true">{Array.from({ length: 100 }, (_, index) => <i key={index} data-part={cells[(9 - Math.floor(index / 10)) * 10 + index % 10]} style={{ '--i': 9 - Math.floor(index / 10) }} />)}<span style={{ bottom: '70%' }}>70</span><span style={{ bottom: '40%' }}>40</span></div>
        <ul>{result.parts.map((part, index) => <li key={part.name} data-earned={part.earned || undefined}><i data-part={index} aria-hidden="true" /><span>{part.name}</span><strong>{part.earned ? `+${part.points}` : '0'}</strong></li>)}</ul>
      </div>
      <p className="scorer-route"><strong>{result.territory} rep</strong> {result.unknownCountry ? 'The country is unknown, so it goes to the Americas with a flag on it.' : 'Assigned by country.'}</p>
    </div>
  </div>;
}
