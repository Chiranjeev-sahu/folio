import { AppWindow } from '@phosphor-icons/react/dist/ssr/AppWindow';
import { Binoculars } from '@phosphor-icons/react/dist/ssr/Binoculars';
import { Check } from '@phosphor-icons/react/dist/ssr/Check';
import { Crosshair } from '@phosphor-icons/react/dist/ssr/Crosshair';
import { PaperPlaneTilt } from '@phosphor-icons/react/dist/ssr/PaperPlaneTilt';
import { SealCheck } from '@phosphor-icons/react/dist/ssr/SealCheck';
import { Tray } from '@phosphor-icons/react/dist/ssr/Tray';
import { projects } from '@/data/content';
import { serviceOfferings } from '@/data/services';
import { Engraving } from '@/dither/dither';
import { Panel } from '@/components/live/panel';
import { PageShell } from '@/components/page-shell';
import { Arrow, PageIntro, SideNav, SiteLink } from '@/components/primitives';
import { Heading, Words } from '@/components/words';
import { pageMetadata, StructuredData } from '@/lib/seo';
const title = 'GTM engineering and automation services';
const description = 'Custom GTM applications, outbound, AI research, account sourcing, data enrichment, and inbound CRM workflows for startup founders.';
export const metadata = pageMetadata('/services/', title, description);
const icons: Record<string, typeof Tray> = { 'custom-applications': AppWindow, outbound: PaperPlaneTilt, 'ai-research': Binoculars, 'account-sourcing': Crosshair, enrichment: SealCheck, 'lead-routing': Tray };
export default function ServicesPage() {
  return <><PageShell active="Services"><PageIntro description="I’m an independent GTM engineer. I build custom GTM applications, outbound automation and AI research tools for startup founders. Pick the workflow you need to improve, then look at a related build.">GTM systems, built around your work.</PageIntro>
    <div className="wrap with-nav service-layout"><SideNav label="Services" items={serviceOfferings.map(service => [service.id, service.title])} />
      <div className="service-catalog">{serviceOfferings.map(service => {
        const Icon = icons[service.id], build = projects.find(project => service.proof === `/work/${project.slug}/`)!, [figure, label] = build.facts[service.fact];
        return <Panel as="section" className="service-detail" id={service.id} key={service.id}>
          <div className="service-lead"><span className="tool-tile" aria-hidden="true"><Icon weight="fill" /></span><h2 data-words=""><Words>{service.title}</Words></h2><p>{service.problem}</p></div>
          <div className="service-copy"><p>{service.copy}</p><ul className="ticks">{service.items.map(item => <li key={item}><span className="lead-tick" aria-hidden="true"><Check weight="bold" /></span>{item}</li>)}</ul></div>
          <a className="service-proof" href={service.proof}><strong aria-hidden="true">{figure}</strong><span><b>{service.proofLabel}</b><span>{build.title}: {figure} {label}</span></span><span className="key"><Arrow /></span></a>
        </Panel>;
      })}</div></div>
    <section className="wrap process-wrap"><div className="panel field process rise"><div className="process-art"><Engraving focus={[.9, .28]} zoom={1.3} calm={.1} /></div><Heading>Start small. Make it useful.</Heading>
      <ol><li><h3>Map the workflow</h3><p>Walk through the task, the tools you use, and where the work gets stuck.</p></li><li><h3>Make the useful part</h3><p>Agree on a focused scope and make the core workflow tangible.</p></li><li><h3>Make it dependable</h3><p>Test the failure cases and document how to run and maintain the system.</p></li></ol>
      <SiteLink href="/contact/" className="button">Tell me about your workflow</SiteLink></div></section>
  </PageShell><StructuredData route="/services/" title={title} description={description} /></>;
}
