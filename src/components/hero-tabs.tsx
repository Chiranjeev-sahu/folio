'use client';

import { useState } from 'react';
import { figures } from '@/data/figures';
import { Arrow, ButtonFace, SiteLink } from './primitives';
import { Words } from './words';

/* The headline, acted out: five rows of open tabs close themselves, and five folders are left.
   All of it is CSS on a timer, so without scripts or motion the page simply starts with the folders. */
const mess = [
  ['leads_v7.csv', 'Apollo', 'Inbox', 'Copy of leads_v7', 'Clay', 'Untitled sheet', 'LinkedIn', 'HubSpot', 'New tab', 'Who owns this?'],
  ['n8n', 'ICP (old)', 'ZeroBounce', 'leads_v7 (final)', 'Slack', 'Sequence draft', 'New tab', 'CRM export', 'Notes', 'Apollo'],
  ['Untitled sheet (3)', 'LinkedIn', 'Deal notes', 'New tab', 'leads_v8.csv', 'HubSpot', 'Prompt ideas', 'Clay', 'Calendar', 'ICP (new)'],
  ['Slack', 'Bounced emails', 'Company list', 'Apollo', 'New tab', 'To do', 'leads_v8 (use this)', 'n8n', 'Inbox', 'LinkedIn'],
  ['HubSpot', 'New tab', 'Follow up?', 'Territories', 'Untitled doc', 'ZeroBounce', 'Clay', 'Pipeline', 'New tab', 'leads_final'],
];
const tints = ['clay', 'yellow', 'white', 'red', 'steel', 'green', 'white', 'clay', 'walnut'];
const folders = [
  { slug: 'ai-gtm-engine', tab: 'Research', tint: 'yellow' }, { slug: 'ai-powered-outbound', tab: 'Outbound', tint: 'clay' }, { slug: 'speed-to-lead', tab: 'Inbound', tint: 'red' },
  { slug: 'reverse-icp', tab: 'Targeting', tint: 'steel' }, { slug: 'buying-signal-engine', tab: 'Timing', tint: 'green' },
];
const does: Record<string, string> = {
  'ai-gtm-engine': 'Who to contact, and why now', 'ai-powered-outbound': 'From a list to emails worth sending', 'speed-to-lead': 'New leads scored and sent to the right rep',
  'reverse-icp': 'Who to sell to, learned from closed deals', 'buying-signal-engine': 'Which companies to contact, and when',
};
export function HeroTabs() {
  const [turn, setTurn] = useState(0);
  return <section className="hero tabs-hero" aria-labelledby="hero-title">
    <div className="wrap tabs-copy">
      <h1 id="hero-title" aria-label="Your GTM has enough tabs. It needs a system."><span className="hero-line" aria-hidden="true" style={{ '--from': 0 }}><Words>Your GTM has enough tabs.</Words></span><span className="hero-line" aria-hidden="true" key={turn} style={{ '--from': 0 }}><Words>It needs a system.</Words></span></h1>
      <div className="tabs-foot"><p>I’m Chiranjeev, an independent GTM engineer. I build the research tools, outbound workflows, and custom applications that connect the dots for startup founders.</p>
        <div className="actions"><SiteLink href="#work" className="button">See the work</SiteLink><a className="button quiet" href="/contact/"><ButtonFace>Let’s talk</ButtonFace></a></div></div>
    </div>
    <div className="tabs-stage" key={turn} data-again={turn || undefined}>
      <div className="tabs-mess" aria-hidden="true">{mess.map((row, r) => <div className="tabs-row" key={r} style={{ '--r': r }}>{row.map((name, i) => <span className="tab" key={i} data-tint={tints[(r * 4 + i * 5) % tints.length]} style={{ '--n': (i * 7 + r * 3) % 10, '--i': i }}><b>{name}</b><i /></span>)}</div>)}</div>
      <ol className="folders">{folders.map((folder, i) => { const project = figures.find(item => item.slug === folder.slug)!; return <li key={folder.slug} data-tint={folder.tint} style={{ '--i': i }}>
        <a href={`/work/${folder.slug}/`}><span className="folder-tab">{folder.tab}</span><span className="folder-body wrap"><strong>{project.name}</strong><span>{does[folder.slug]}</span><Arrow /></span></a></li>; })}</ol>
    </div>
    <button type="button" className="tabs-again" onClick={() => { setTurn(turn + 1); scrollTo({ top: 0 }); }}>Open all the tabs again</button>
  </section>;
}
