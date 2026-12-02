import { projects } from '@/data/content';
import { serviceOfferings } from '@/data/services';
import { SiteLink, Arrow } from './primitives';
import { ProjectCard } from './project-card';

export function Hero() {
  return <section className="hero hero-print" aria-label="Introduction"><picture className="print-art" aria-hidden="true"><source media="(max-width: 640px)" srcSet="/assets/ultramarine-engraving-960.webp" /><img src="/assets/ultramarine-engraving-1440.webp" width="1440" height="720" alt="" fetchPriority="high" decoding="async" /></picture><div className="print-topline"><span>Independent GTM engineer</span><span>Research. Systems. Applications.</span></div><div className="print-copy"><h1>Chiranjeev.</h1><p>I build custom GTM applications, outbound systems, and AI research tools for startup founders.</p><div className="hero-actions"><SiteLink href="/work/" className="button primary">Explore the work</SiteLink><SiteLink href="/contact/" className="text-link">Let’s talk</SiteLink></div></div><div className="print-baseline"><p>Less busywork.<br /><em>More GTM.</em></p><a href="#work">Selected work below <span className="down-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14m-5-5 5 5 5-5" /></svg></span></a></div></section>;
}
export function ExpertiseLine() {
  return <div className="expertise-line"><span>Research that carries evidence.</span><span>Data that earns its place.</span><span>Handoffs with a next step.</span></div>;
}
export function SelectedWork() {
  return <section className="section selected-work" id="work"><div className="section-title reveal"><h2>Proof, in<br /><em>the projects.</em></h2><p>Built, tested, and documented.<br />A closer look at what I can do.</p></div><div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div><SiteLink href="/work/" className="text-link all-projects">All projects</SiteLink></section>;
}
export function HomeServices() {
  return <section className="section services-home"><div className="services-intro reveal"><div><p className="page-label">WHERE I CAN HELP</p><h2>What’s the<br /><em>bottleneck?</em></h2></div><p>From finding the right accounts to getting the next handoff right. Pick the part that’s slowing you down.</p></div><div className="service-rows">{serviceOfferings.map(service => <a className="service-row reveal" href={`/services/#${service.id}`} key={service.id}><div><h3>{service.title}</h3><p>{service.problem}</p><span className="service-summary">{service.detail}</span></div><Arrow /></a>)}</div><div className="services-footnote"><p>Not sure where the problem starts?<br />Tell me how the work gets done today.</p><SiteLink href="/contact/" className="text-link">Let’s figure it out</SiteLink></div></section>;
}
export function ToolsSection() {
  const tools = [['Claude Code','Build & iterate','claude'],['Clay','Research & enrich','clay'],['n8n','Connect workflows','n8n'],['HubSpot','Keep the context','hubspot'],['Apollo','Find the right people','apollo'],['Python','Build the missing piece','python']];
  return <section className="section tools-section" aria-labelledby="tools-title"><div className="tools-heading reveal"><p className="page-label">THE WORKBENCH</p><h2 id="tools-title">A few tools<br /><em>I build with.</em></h2><p>The stack follows the problem.</p></div><ul className="tools-list">{tools.map(([name, role, id]) => <li className="reveal" key={id}><span className="tool-icon" aria-hidden="true"><img src={`/assets/tools/${id}.${id === 'clay' ? 'png' : 'svg'}`} width="28" height="28" loading="lazy" decoding="async" alt="" /></span><span className="tool-name">{name}</span><span className="tool-role">{role}</span></li>)}</ul></section>;
}
export function AboutStrip() {
  return <section className="section about-strip reveal"><span className="large-initial" aria-hidden="true">c<span>.</span></span><div><h2>A builder, from<br /><em>problem to handoff.</em></h2><p>I’m Chiranjeev Kumar Sahu. I like finding the problem underneath the busywork, then building something useful around it.</p><SiteLink href="/about/" className="text-link">A bit about me</SiteLink></div></section>;
}
