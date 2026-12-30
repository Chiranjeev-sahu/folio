import type { ProjectTheme } from './types';

/* How each system is wired, from its own case study. Positions are in hundredths of the diagram's width. */
export type Glyph = 'buildings' | 'user' | 'robot' | 'shield' | 'database' | 'copy' | 'eye' | 'quote' | 'form' | 'chat' | 'plane' | 'repeat' | 'search' | 'target' | 'briefcase' | 'pen' | 'file' | 'gavel' | 'brief' | 'scales';
export interface CircuitNode { id: string; x: number; y: number; w?: number; name: string; note?: string; glyph?: Glyph; logo?: string; figure?: string; look?: 'core' | 'quiet' }
export interface CircuitWire { from: string; to: string; stage: number; bend?: 'across' | 'down'; back?: boolean }
export interface Circuit { says: string; caption: string; nodes: CircuitNode[]; wires: CircuitWire[] }

export const HEIGHT = 86;
export const circuits: Record<ProjectTheme, Circuit> = {
  engine: {
    caption: 'How an account gets onto the list.',
    says: 'Company and contact sources feed an AI agent. Python rules run four checks on what it finds. 30 leads qualify and 6 are held with a reason. SQLite keeps every source, and a snapshot lets the next session resume.',
    nodes: [
      { id: 'companies', x: 14, y: 12, name: 'Company sources', glyph: 'buildings' },
      { id: 'contacts', x: 14, y: 31, name: 'Contact sources', glyph: 'user' },
      { id: 'agent', x: 50, y: 14, name: 'AI agent', note: 'finds the evidence', glyph: 'robot' },
      { id: 'rules', x: 50, y: 42, w: 29, name: 'Python rules', note: 'four checks', glyph: 'shield', look: 'core' },
      { id: 'leads', x: 87, y: 31, w: 21, figure: '30', name: 'leads qualified' },
      { id: 'held', x: 87, y: 56, w: 21, figure: '6', name: 'held, with a reason', look: 'quiet' },
      { id: 'record', x: 50, y: 72, name: 'SQLite', note: 'keeps every source', glyph: 'database' },
      { id: 'snapshot', x: 14, y: 72, name: 'Snapshot', note: 'the next run resumes', glyph: 'copy' },
    ],
    wires: [
      { from: 'companies', to: 'agent', stage: 0 }, { from: 'contacts', to: 'agent', stage: 0 },
      { from: 'agent', to: 'rules', stage: 1, bend: 'down' },
      { from: 'rules', to: 'leads', stage: 2 }, { from: 'rules', to: 'held', stage: 2 }, { from: 'rules', to: 'record', stage: 2, bend: 'down' },
      { from: 'record', to: 'snapshot', stage: 3 }, { from: 'snapshot', to: 'contacts', stage: 4, bend: 'down', back: true },
    ],
  },
  outbound: {
    caption: 'From a saved list to a draft in the CRM.',
    says: 'Apollo holds 50 saved companies. An audit leaves 46. Clay finds founder emails for 35. ZeroBounce clears 34. The writer drafts from a cited fact, holds 2 and syncs 32 to HubSpot, linked to a company, a contact and a deal.',
    nodes: [
      { id: 'apollo', x: 13, y: 14, w: 23, figure: '50', name: 'saved in Apollo', logo: 'apollo.svg' },
      { id: 'audit', x: 50, y: 14, figure: '46', name: 'pass my audit', glyph: 'eye' },
      { id: 'clay', x: 87, y: 14, w: 23, figure: '35', name: 'emails, via Clay', logo: 'clay.png' },
      { id: 'verify', x: 87, y: 43, w: 23, figure: '34', name: 'valid addresses', glyph: 'shield' },
      { id: 'writer', x: 50, y: 43, w: 29, name: 'AI writer', note: 'one cited fact each', glyph: 'quote', look: 'core' },
      { id: 'hubspot', x: 13, y: 43, w: 23, figure: '32', name: 'drafts in HubSpot', logo: 'hubspot.svg' },
      { id: 'company', x: 13, y: 73, w: 23, name: 'Company', glyph: 'buildings' },
      { id: 'contact', x: 38, y: 73, w: 22, name: 'Contact', glyph: 'user' },
      { id: 'deal', x: 62, y: 73, w: 19, name: 'Deal', glyph: 'briefcase' },
      { id: 'held', x: 87, y: 73, w: 23, figure: '2', name: 'held for research', look: 'quiet' },
    ],
    wires: [
      { from: 'apollo', to: 'audit', stage: 0 }, { from: 'audit', to: 'clay', stage: 1 }, { from: 'clay', to: 'verify', stage: 2, bend: 'down' },
      { from: 'verify', to: 'writer', stage: 3 }, { from: 'writer', to: 'hubspot', stage: 4 }, { from: 'writer', to: 'held', stage: 4, bend: 'down', back: true },
      { from: 'hubspot', to: 'company', stage: 5, bend: 'down' }, { from: 'hubspot', to: 'contact', stage: 5, bend: 'down' }, { from: 'hubspot', to: 'deal', stage: 5, bend: 'down' },
    ],
  },
  inbound: {
    caption: 'The rep’s decision travels back to the deal.',
    says: 'A Tally form and Apollo company data feed an n8n workflow that scores and routes the lead. It writes to HubSpot and sends a card to Slack. The rep’s decision goes back to the HubSpot deal, and an approved lead goes to Smartlead. Repeat leads match the same record.',
    nodes: [
      { id: 'form', x: 13, y: 14, w: 23, name: 'Tally form', note: 'a new lead', glyph: 'form' },
      { id: 'data', x: 13, y: 42, w: 23, name: 'Apollo', note: 'company data', logo: 'apollo.svg' },
      { id: 'flow', x: 50, y: 28, w: 29, name: 'n8n workflow', note: 'scores and routes', logo: 'n8n.svg', look: 'core' },
      { id: 'slack', x: 87, y: 28, w: 23, name: 'Slack card', note: 'a rep decides', glyph: 'chat' },
      { id: 'crm', x: 50, y: 70, w: 29, name: 'HubSpot', note: 'company, contact, deal', logo: 'hubspot.svg' },
      { id: 'repeat', x: 13, y: 70, w: 23, name: 'Repeat lead', note: 'same record', glyph: 'repeat', look: 'quiet' },
      { id: 'campaign', x: 87, y: 70, w: 23, name: 'Smartlead', note: 'if approved', glyph: 'plane' },
    ],
    wires: [
      { from: 'form', to: 'flow', stage: 0 }, { from: 'data', to: 'flow', stage: 0 },
      { from: 'flow', to: 'crm', stage: 1, bend: 'down' }, { from: 'flow', to: 'slack', stage: 1 }, { from: 'repeat', to: 'crm', stage: 1 },
      { from: 'slack', to: 'crm', stage: 2, bend: 'down', back: true }, { from: 'slack', to: 'campaign', stage: 2, bend: 'down' },
    ],
  },
  'reverse-icp': {
    caption: 'The deals are simulated. The 11 installers are real.',
    says: 'Notes from 13 won and 15 lost simulated deals go to a research agent. A reviewer agent tries to break each theory and sends it back. What survives becomes a targeting play, which ranks 11 real installers and leaves 3 to call first.',
    nodes: [
      { id: 'won', x: 13, y: 17, w: 22, figure: '13', name: 'simulated wins' },
      { id: 'lost', x: 13, y: 46, w: 22, figure: '15', name: 'simulated losses' },
      { id: 'researcher', x: 49, y: 17, name: 'Researcher', note: 'reads every note', glyph: 'search' },
      { id: 'reviewer', x: 49, y: 46, w: 29, name: 'Reviewer', note: 'tries to break it', glyph: 'scales', look: 'core' },
      { id: 'play', x: 49, y: 73, name: 'Targeting play', note: 'what to look for', glyph: 'target' },
      { id: 'market', x: 87, y: 60, w: 22, figure: '11', name: 'real installers' },
      { id: 'call', x: 87, y: 26, w: 22, figure: '3', name: 'to call first' },
    ],
    wires: [
      { from: 'won', to: 'researcher', stage: 0 }, { from: 'lost', to: 'researcher', stage: 0 },
      { from: 'researcher', to: 'reviewer', stage: 1, bend: 'down' }, { from: 'reviewer', to: 'play', stage: 2, bend: 'down' },
      { from: 'play', to: 'market', stage: 3 }, { from: 'market', to: 'call', stage: 4, bend: 'down' },
    ],
  },
  'buying-signals': {
    caption: 'A decision today, and a question for next time.',
    says: 'Hiring posts, engineering posts, disclosures and procurement notices are checked against a product brief by a reviewing agent. A Python ledger saves each decision: 11 to talk to now, 8 to check later and 11 to leave alone. The later ones come back for another review.',
    nodes: [
      { id: 'hiring', x: 13, y: 12, w: 23, name: 'Hiring', glyph: 'user' },
      { id: 'posts', x: 13, y: 29, w: 23, name: 'Engineering posts', glyph: 'pen' },
      { id: 'filings', x: 13, y: 46, w: 23, name: 'Disclosures', glyph: 'file' },
      { id: 'tenders', x: 13, y: 63, w: 23, name: 'Procurement', glyph: 'gavel' },
      { id: 'brief', x: 50, y: 10, name: 'Product brief', glyph: 'brief' },
      { id: 'review', x: 50, y: 38, w: 29, name: 'Reviewing agent', note: 'does it matter here?', glyph: 'scales', look: 'core' },
      { id: 'ledger', x: 50, y: 71, name: 'Python ledger', note: 'saves the decision', logo: 'python.svg' },
      { id: 'talk', x: 87, y: 73, w: 22, figure: '11', name: 'talk now' },
      { id: 'later', x: 87, y: 44, w: 22, figure: '8', name: 'check later' },
      { id: 'leave', x: 87, y: 15, w: 22, figure: '11', name: 'leave alone', look: 'quiet' },
    ],
    wires: [
      { from: 'hiring', to: 'review', stage: 0 }, { from: 'posts', to: 'review', stage: 0 }, { from: 'filings', to: 'review', stage: 0 }, { from: 'tenders', to: 'review', stage: 0 },
      { from: 'brief', to: 'review', stage: 0, bend: 'down' }, { from: 'review', to: 'ledger', stage: 1, bend: 'down' },
      { from: 'ledger', to: 'talk', stage: 2 }, { from: 'ledger', to: 'later', stage: 2 }, { from: 'ledger', to: 'leave', stage: 2 },
      { from: 'later', to: 'review', stage: 3, back: true },
    ],
  },
};
