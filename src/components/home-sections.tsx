import { projects } from '@/data/content';
import { serviceOfferings } from '@/data/services';
import { Arrow, SiteLink } from './primitives';
import { ProjectPanels } from './project-panels';
import { Words } from './words';

export { HeroTabs as Hero } from './hero-tabs';

export function SelectedWork() {
  return <section className="selected-work" id="work"><div className="wrap section-head"><h2 data-words=""><Words>Selected work</Words></h2><SiteLink href="/work/">{`All ${projects.length} projects`}</SiteLink></div>
    <ProjectPanels />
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
  return <section className="about-strip"><div className="about-art"><img src="/assets/blocks/close.webp" width="1400" height="1400" alt="" loading="lazy" /></div>
    <div className="about-copy rise"><h2 data-words=""><Words>A builder, from problem to handoff.</Words></h2><p>I’m Chiranjeev Kumar Sahu, a <a className="text-link" href="/hire-gtm-engineer/">freelance go-to-market (GTM) engineer</a>. I build research tools, outbound systems, and custom applications around the work your team needs to get done.</p><p>Mostly with Claude Code, Clay, n8n, HubSpot, Apollo and Python. The stack follows the problem.</p><ToolRow /><SiteLink href="/about/">A bit about me</SiteLink></div></section>;
}
