import type { SceneName } from '@/dither/shaders';
import type { ProjectTheme } from './types';

/* Each project has one instrument, chosen for what the system does. */
export const instruments: Record<ProjectTheme, { scene: SceneName; caption: string }> = {
  engine: { scene: 'gates', caption: 'Four checks before a lead makes the list.' },
  outbound: { scene: 'envelope', caption: 'Nothing is drafted without a verified address.' },
  'reverse-icp': { scene: 'hourglass', caption: 'Turn the pipeline over and start from the outcome.' },
  'buying-signals': { scene: 'dish', caption: 'Listening for the change that matters.' },
  inbound: { scene: 'bell', caption: 'Someone rings. Someone who knows why answers.' },
};

/* `light` screens are inverted when printed in ink, so every plate is the same blue. */
export interface Evidence { light?: boolean; src: string; small?: string; width: number; height: number; alt: string; caption: string; href?: string }
/* Screenshots of the working builds, not mock-ups. */
export const evidence: Partial<Record<ProjectTheme, Evidence>> = {
  'reverse-icp': { light: true, src: '/assets/evidence-reonic-investigation.webp', width: 1600, height: 1075, alt: 'The Reonic investigation: which UK installers to target next, with the starting and discovered ICP side by side.', caption: 'The Reonic investigation, as published.', href: '/demos/reverse-icp/index.html' },
  'buying-signals': { light: true, src: '/assets/evidence-signal-feed.webp', width: 1600, height: 1075, alt: 'The North.cloud signal feed: 11 organizations worth approaching, 8 to investigate further and 11 dismissed.', caption: 'The North.cloud signal feed, 7 December 2026.', href: '/demos/buying-signal-engine/live.html' },
  inbound: { src: '/assets/inbound-workflow.webp', small: '/assets/inbound-workflow-800.webp', width: 1761, height: 552, alt: 'The n8n workflow, from form intake to the Slack decision handler.', caption: 'The n8n workflow, from intake to handoff.' },
};
export const slackCard: Evidence = { src: '/assets/slack-handoff.webp', width: 586, height: 657, alt: 'The Slack lead decision card, with company, ICP score, territory and the two decision buttons.', caption: 'The decision card a rep sees in Slack.' };
