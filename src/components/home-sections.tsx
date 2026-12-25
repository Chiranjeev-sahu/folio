import { featuredProjects, projects } from '@/data/content';
import { serviceOfferings } from '@/data/services';
import { instruments } from '@/data/scenes';
import { Engraving } from '@/dither/dither';
import { Arrow, SiteLink } from './primitives';
import { WorkStage } from './work-stage';

export { Hero } from './hero';

export function SelectedWork() {
  return <section className="selected-work" id="work"><div className="wrap section-head"><h2>Selected work</h2><SiteLink href="/work/">{`All ${projects.length} projects`}</SiteLink></div>
    <WorkStage items={featuredProjects.map(({ slug, title, short, description, facts, theme }) => ({ slug, title, short, description, facts, ...instruments[theme] }))} />
  </section>;
}
function ServiceLine({ problem, title }: { problem: string; title: string }) {
  return <span className="wrap service-line"><span className="service-problem">{problem}</span><span className="service-name">{title}<Arrow /></span></span>;
}
export function HomeServices() {
  return <section className="services-home"><div className="wrap rise"><h2>What’s the bottleneck?</h2><p className="lede">Pick the part that’s slowing you down.</p></div>
    <div className="service-rows">{serviceOfferings.map(service => <a className="service-row" href={`/services/#${service.id}`} key={service.id}><ServiceLine {...service} />
      <span className="service-wash" aria-hidden="true"><span><ServiceLine {...service} /></span></span></a>)}</div>
  </section>;
}
export function AboutStrip() {
  return <section className="about-strip"><div className="about-art field"><Engraving focus={[.955, .3]} zoom={2.5} cell={3} /></div>
    <div className="about-copy rise"><h2>A builder, from problem to handoff.</h2><p>I’m Chiranjeev Kumar Sahu, a freelance go-to-market (GTM) engineer. I build research tools, outbound systems, and custom applications around the work your team needs to get done.</p><p>Mostly with Claude Code, Clay, n8n, HubSpot, Apollo and Python. The stack follows the problem.</p><SiteLink href="/about/">A bit about me</SiteLink></div></section>;
}
