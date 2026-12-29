'use client';

import { useState } from 'react';
import { accounts, signalKinds, type Held } from '@/data/engine-run';
import { Rolling } from './live/rolling';
import { Heading } from './words';

const gates = [
  { name: 'Company', asks: 'It fits the brief and hasn’t just bought a rival system.' },
  { name: 'Person', asks: 'A named person runs drug safety there today.' },
  { name: 'Email', asks: 'One provider found the address. A different one verified it.' },
  { name: 'Signal', asks: 'Something dated from the last 90 days gives a reason to write.' },
];
/* Each group gets through together or not at all, so the counts are fixed. */
const reasons: Record<Held, string> = {
  email: 'Two have a contact whose email failed verification.',
  person: 'Three have nobody confirmed in the job.',
  excluded: 'One bought a new safety system in the last 12 months.',
};
const words: Record<number, string> = { 2: 'Two', 5: 'Five', 6: 'Six' };

function verdict(on: boolean[], slipped: typeof accounts) {
  const off = gates.filter((_, index) => !on[index]).map(gate => gate.name);
  if (!off.length) return ['30 accounts passed all four checks.', 'Six accounts stayed off the list. Four had nobody confirmed in the job, and two had an email that failed verification. Switch a check off to see who’d get through.'];
  if (slipped.length) return [`${words[slipped.length]} more would get through.`, (['email', 'person', 'excluded'] as const).filter(held => slipped.some(item => item.held === held)).map(held => reasons[held]).join(' ')];
  if (off.length > 1) return ['Still 30. The other checks catch them.', 'The email check stops all six on its own. Switch that one off too.'];
  return {
    Company: ['Still 30, because the checks overlap.', 'The company this one rules out also had nobody confirmed in the job, so the person check stops it anyway.'],
    Person: ['Still 30. The email check catches them.', 'With nobody confirmed in the job, there’s no address to verify. Switch the email check off as well to see the difference.'],
    Signal: ['Still 30. This check stopped nobody.', 'Every account I looked at already had a dated signal. Here it decides the ranking, not who gets in.'],
  }[off[0]]!;
}

export function EvidenceGates() {
  const [on, setOn] = useState([true, true, true, true]), [picked, setPicked] = useState(31);
  const through = (passed: boolean[]) => passed.every((pass, index) => pass || !on[index]);
  const inside = accounts.filter(item => through(item.passed)), slipped = inside.filter(item => item.held);
  const [title, why] = verdict(on, slipped), account = accounts[picked - 1], signal = signalKinds[account.kind];
  const facts = [
    account.passed[0] ? 'Fits the brief' : 'Bought a new safety system in the last 12 months',
    account.passed[1] ? 'Confirmed in the job' : 'Nobody confirmed in the job',
    account.passed[2] ? 'Found and verified by two providers' : account.held === 'email' ? 'Failed verification' : 'No address to check',
    `${signal.name}, ${account.age} days old`,
  ];
  return <div className="lab gates panel rise">
    <div className="gates-intro side"><Heading>What would you let through?</Heading>
      <p className="lede">These are the 36 accounts from the saved run, looking for people who’d buy drug-safety software. Each square is one account. Each quarter is one piece of evidence.</p></div>
    <fieldset className="gate-list"><legend className="sr-only">Checks to apply</legend>{gates.map((gate, index) => <label key={gate.name}>
      <input className="sr-only" type="checkbox" autoComplete="off" checked={on[index]} onChange={() => setOn(on.map((value, item) => item === index ? !value : value))} />
      <span className="gate-key" aria-hidden="true">{gates.map((_, quarter) => <i key={quarter} data-this={quarter === index || undefined} />)}</span>
      <span><strong>{gate.name}</strong><span>{gate.asks}</span></span><span className="switch" aria-hidden="true"><i /></span></label>)}
      <p className="lab-live" aria-hidden="true"><strong>{inside.length}</strong><span>{title}</span></p></fieldset>
    <div className="gates-board board field">
      <div className="gates-answer" aria-live="polite"><p className="lab-number"><Rolling value={inside.length} /><span className="sr-only"> of 36 accounts get through.</span></p><div><h3>{title}</h3><p>{why}</p></div></div>
      <fieldset className="account-grid" data-enter=""><legend className="sr-only">Read one account’s evidence</legend>{accounts.map((item, index) => <label key={item.id} data-in={through(item.passed) || undefined} style={{ '--i': index }}>
        <input className="sr-only" type="radio" name="account" autoComplete="off" value={item.id} checked={item.id === picked} onChange={() => setPicked(item.id)} aria-label={`Account ${item.id}, ${item.held ? 'held back in the run' : 'qualified in the run'}`} />
        {item.passed.map((pass, index) => <i key={index} aria-hidden="true" data-pass={pass || undefined} data-off={!on[index] || undefined} />)}</label>)}</fieldset>
    </div>
    <div className="gates-side side"><div className="account-note" aria-live="polite"><h4>Account {account.id}, {account.held === 'excluded' ? 'ruled out' : account.held ? 'on hold' : `score ${signal.score}, tier ${signal.tier}`}</h4>
        <dl>{gates.map((gate, index) => <div key={gate.name} data-missing={!account.passed[index] || undefined}><dt>{gate.name}</dt><dd>{facts[index]}</dd></div>)}</dl></div>
    <p className="meta gates-note">Real run, 2 November 2026. Accounts are numbered because the research is confidential. In this run, 25 of the 30 signals were job posts, so the next one needs a wider mix.</p></div>
  </div>;
}
