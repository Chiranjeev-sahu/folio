import type { ReactNode } from 'react';
import { projects } from '@/data/content';
import { serviceOfferings } from '@/data/services';
import { Engraving } from '@/dither/dither';
import { EngineFlow } from './live/engine-flow';
import { LeadCard } from './live/lead-card';
import { OutboundThreads } from './live/outbound-threads';
import { Panel } from './live/panel';
import { SignalStack } from './live/signal-stack';
import { WinRate } from './live/win-rate';
import { Arrow, SiteLink } from './primitives';
import { Words } from './words';

export { Hero } from './hero';

/* Every project, each shown doing its job with the numbers from its own run. */
const panels: { slug: string; look: string; visual: ReactNode }[] = [
  { slug: 'ai-gtm-engine', look: 'panel-wide field', visual: <EngineFlow /> },
  { slug: 'ai-powered-outbound', look: 'panel-large', visual: <OutboundThreads /> },
  { slug: 'reverse-icp', look: 'panel-small', visual: <WinRate /> },
  { slug: 'speed-to-lead', look: 'panel-small', visual: <LeadCard /> },
  { slug: 'buying-signal-engine', look: 'panel-large field', visual: <SignalStack /> },
];
export function SelectedWork() {
  return <section className="selected-work" id="work"><div className="wrap section-head"><h2 data-words=""><Words>Selected work</Words></h2><SiteLink href="/work/">{`All ${projects.length} projects`}</SiteLink></div>
    <div className="wrap panels">{panels.map(({ slug, look, visual }) => {
      const { title, short, description } = projects.find(project => project.slug === slug)!;
      return <Panel key={slug} className={look}><div className="panel-text"><h3><a href={`/work/${slug}/`}>{title}</a></h3><p>{slug === 'buying-signal-engine' ? description : short}</p><SiteLink href={`/work/${slug}/`}>Read the case study</SiteLink></div>{visual}</Panel>;
    })}</div>
  </section>;
}
function ServiceLine({ problem, title }: { problem: string; title: string }) {
  return <span className="wrap service-line"><span className="service-problem">{problem}</span><span className="service-name">{title}<Arrow /></span></span>;
}
export function HomeServices() {
  return <section className="services-home"><div className="wrap rise"><h2 data-words=""><Words>What’s the bottleneck?</Words></h2><p className="lede">Pick the part that’s slowing you down.</p></div>
    <div className="service-rows">{serviceOfferings.map(service => <a className="service-row" href={`/services/#${service.id}`} key={service.id}><ServiceLine {...service} />
      <span className="service-wash" aria-hidden="true"><span><ServiceLine {...service} /></span></span></a>)}</div>
  </section>;
}
const tools = ['claude.svg', 'clay.png', 'n8n.svg', 'hubspot.svg', 'apollo.svg', 'python.svg'];
export function ToolRow() {
  return <ul className="tool-row" aria-hidden="true">{tools.map(file => <li className="tool-tile" key={file}><img src={`/assets/tools/${file}`} width="26" height="26" alt="" loading="lazy" /></li>)}</ul>;
}
export function AboutStrip() {
  return <section className="about-strip"><div className="about-art field"><Engraving focus={[.955, .3]} zoom={2.5} cell={3} /></div>
    <div className="about-copy rise"><h2 data-words=""><Words>A builder, from problem to handoff.</Words></h2><p>I’m Chiranjeev Kumar Sahu, a freelance go-to-market (GTM) engineer. I build research tools, outbound systems, and custom applications around the work your team needs to get done.</p><p>Mostly with Claude Code, Clay, n8n, HubSpot, Apollo and Python. The stack follows the problem.</p><ToolRow /><SiteLink href="/about/">A bit about me</SiteLink></div></section>;
}
