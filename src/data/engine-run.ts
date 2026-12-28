/* The engine's saved run of 2 November 2026, reduced to what can be published: no names, countries or segments.
   Each row is the best signal found, its age in days on that date, and what kept the account off the list. */
export type Held = 'email' | 'person' | 'excluded';
export type SignalKind = 'news' | 'hiring' | 'approval' | 'deal';

const rows: [SignalKind, number, Held?][] = [
  ['news', 18],
  ['hiring', 4],
  ['hiring', 4],
  ['hiring', 6],
  ['hiring', 7],
  ['hiring', 10],
  ['hiring', 11],
  ['hiring', 14],
  ['hiring', 14],
  ['hiring', 14],
  ['hiring', 16],
  ['hiring', 18],
  ['hiring', 18],
  ['hiring', 24],
  ['hiring', 25],
  ['hiring', 31],
  ['hiring', 31],
  ['hiring', 40],
  ['hiring', 56],
  ['hiring', 59],
  ['hiring', 60],
  ['hiring', 66],
  ['hiring', 70],
  ['hiring', 82],
  ['hiring', 87],
  ['hiring', 89],
  ['approval', 42],
  ['approval', 74],
  ['deal', 42],
  ['deal', 83],
  ['hiring', 14, 'email'],
  ['approval', 89, 'email'],
  ['hiring', 8, 'person'],
  ['hiring', 69, 'person'],
  ['approval', 45, 'person'],
  ['hiring', 85, 'excluded'],
];

export const signalKinds: Record<SignalKind, { name: string; score: number; tier: string }> = {
  news: { name: 'Drug-safety news', score: 95, tier: 'A' },
  hiring: { name: 'Drug-safety job post', score: 75, tier: 'B' },
  approval: { name: 'EU product approval', score: 70, tier: 'B' },
  deal: { name: 'Acquisition deal', score: 60, tier: 'C' },
};

/* The company, person, email and signal checks, in the order the engine reports them. */
export const accounts = rows.map(([kind, age, held], index) => ({
  id: index + 1, kind, age, held,
  passed: [held !== 'excluded', held !== 'person' && held !== 'excluded', !held, true],
}));
