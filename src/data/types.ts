export type ProjectTheme = 'engine' | 'outbound' | 'inbound' | 'reverse-icp' | 'buying-signals';
export type ProjectGroup = 'research' | 'outbound' | 'inbound';
export type TextPair = [string, string];

export interface Project {
  slug: string;
  title: string;
  short: string;
  category: string;
  theme: ProjectTheme;
  group: ProjectGroup;
  description: string;
  stack: string[];
  facts: TextPair[];
  scope: string;
  intro: string;
  problem: string;
  approach: TextPair[];
  result: string;
  limits: string;
  decisions: string[];
  source: string;
  video: string;
  steps: string[];
  demos?: { title: string; links: { label: string; href: string }[] };
  relatedService?: string;
}

export type CaseScenario = [label: string, checks: string[], state: 'pass' | 'hold' | 'stop', decision: string, explanation: string];
export interface CaseExample {
  title: string;
  intro: string;
  checks: string[];
  scenarios: CaseScenario[];
}
