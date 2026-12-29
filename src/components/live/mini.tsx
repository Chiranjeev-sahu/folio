import type { ReactNode } from 'react';
import { accounts } from '@/data/engine-run';
import { deals } from '@/data/icp-deals';
import { scoreLead } from '@/data/lead-score';
import { checks } from '@/data/outbound-run';
import { decisions, type Answer } from '@/data/signal-decisions';
import type { ProjectTheme } from '@/data/types';
import { MiniPlay } from './mini-play';

/* The home page panels, small enough to sit on a project's artwork. Every number comes from the same data,
   which is read here on the server so that none of it is sent to the browser. */
const rate = (list: typeof deals) => Math.round(list.filter(deal => deal.won).length / list.length * 100);
const qualified = accounts.filter(account => !account.held).length;
const lead = scoreLead({ email: 'work', industry: 'Software', headcount: 120, title: 'VP Operations', hubspot: false, country: 'United States' });
const wins = [['Every deal', rate(deals)], ['Right signal', rate(deals.filter(deal => deal.tags.includes('break')))]] as const;
const answers: [Answer, string][] = [['talk', 'Talk'], ['later', 'Later'], ['leave', 'Leave']];
const bars = (list: readonly (readonly [string, number])[], suffix = '') => list.map(([name, value], index) => <p className="mini-bar" key={name} style={{ '--i': index, '--v': value / 100 }}><span>{name}</span><i /><b>{value}{suffix}</b></p>);

const minis: Record<ProjectTheme, { total: number; unit?: string; says: string; picture: ReactNode }> = {
  engine: { total: qualified, says: `of ${accounts.length} accounts passed`, picture: <div className="mini-cells">{accounts.map((account, index) => <i key={account.id} data-held={account.held || undefined} style={{ '--i': index }} />)}</div> },
  outbound: { total: checks.at(-1)!.left, says: `drafts, from ${checks[0].left} companies`, picture: <div className="mini-columns">{checks.map(({ label, left }, index) => <i key={label} style={{ '--i': index, '--v': left / checks[0].left }} />)}</div> },
  inbound: { total: lead.score, says: 'points for this test lead', picture: <div className="mini-steps">{Array.from({ length: 10 }, (_, index) => <i key={index} data-held={index >= lead.score / 10 || undefined} style={{ '--i': index }} />)}</div> },
  'reverse-icp': { total: wins[1][1], unit: '%', says: 'won, in simulated deals', picture: <div className="mini-bars">{bars(wins, '%')}</div> },
  'buying-signals': { total: decisions.length, says: 'companies, three answers', picture: <div className="mini-split">{answers.map(([id, name], index) => { const count = decisions.filter(item => item.answer === id).length; return <span key={id} style={{ '--i': index, '--v': count }}><i /><b>{count}</b>{name}</span>; })}</div> },
};

export function Mini({ theme }: { theme: ProjectTheme }) {
  const { total, unit, says, picture } = minis[theme];
  return <MiniPlay total={total} unit={unit} says={says}>{picture}</MiniPlay>;
}
