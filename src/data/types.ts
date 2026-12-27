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
  demos?: { title: string; links: { label: string; href: string }[] };
  relatedService?: string;
  description: string;
  stack: string[];
  facts: TextPair[];
  intro: string;
  approach: TextPair[];
  playbook?: { title: string; items: TextPair[] };
  resultTitle: string;
  result: string;
  nextStep: TextPair;
  contactLabel: string;
  source: string;
  video: string;
}

export type CaseScenario = [label: string, checks: string[], state: 'pass' | 'hold' | 'stop', decision: string, explanation: string];
export interface CaseExample {
  title: string;
  checks: string[];
  scenarios: CaseScenario[];
}
