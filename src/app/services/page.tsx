import { Check } from '@phosphor-icons/react/dist/ssr/Check';
import { projects } from '@/data/content';
import { serviceOfferings } from '@/data/services';
import { Panel } from '@/components/live/panel';
import { ProcessLine } from '@/components/live/process-line';
import { ServiceFigure } from '@/components/live/service-figure';
import { PageShell } from '@/components/page-shell';
import { Arrow, PageIntro, SideNav, SiteLink } from '@/components/primitives';
import { Heading, Words } from '@/components/words';
import { pageMetadata, StructuredData } from '@/lib/seo';
const title = 'GTM engineering and automation services';
const description = 'Custom GTM applications, outbound, AI research, account sourcing, data enrichment, and inbound CRM workflows for startup founders.';
export const metadata = pageMetadata('/services/', title, description);
export default function ServicesPage() {
  return <><PageShell active="Services"><PageIntro description="I’m an independent GTM engineer. I build custom GTM applications, outbound automation and AI research tools for startup founders. Pick the workflow you need to improve, then look at a related build.">GTM systems, built around your work.</PageIntro>
    <div className="wrap with-nav service-layout"><SideNav label="Services" items={serviceOfferings.map(service => [service.id, service.title])} />
      <div className="service-catalog">{serviceOfferings.map(service => {
        const build = projects.find(project => service.proof === `/work/${project.slug}/`)!, [figure, label] = build.facts[service.fact];
        return <Panel as="section" className="service-detail" id={service.id} key={service.id}>
          <div className="service-lead"><h2 data-words=""><Words>{service.title}</Words></h2><p className="service-problem-line">{service.problem}</p><p>{service.copy}</p><ul className="ticks">{service.items.map(item => <li key={item}><span className="lead-tick" aria-hidden="true"><Check weight="bold" /></span>{item}</li>)}</ul></div>
          <ServiceFigure id={service.id} />
          <a className="service-proof" href={service.proof}><strong aria-hidden="true">{figure}</strong><span><b>{service.proofLabel}</b><span>{build.title}: {figure} {label}</span></span><span className="key"><Arrow /></span></a>
        </Panel>;
      })}</div></div>
    <section className="wrap process-wrap"><div className="panel process rise"><Heading>Start small. Make it useful.</Heading><ProcessLine />
      <ol><li><h3>Map the workflow</h3><p>Walk through the task, the tools you use, and where the work gets stuck.</p></li><li><h3>Make the useful part</h3><p>Agree on a focused scope and make the core workflow tangible.</p></li><li><h3>Make it dependable</h3><p>Test the failure cases and document how to run and maintain the system.</p></li></ol>
      <SiteLink href="/contact/" className="button">Tell me about your workflow</SiteLink></div></section>
  </PageShell><StructuredData route="/services/" title={title} description={description} /></>;
}
