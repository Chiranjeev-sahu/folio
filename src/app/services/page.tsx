import { serviceOfferings } from '@/data/services';
import { PageShell } from '@/components/page-shell';
import { PageIntro, SiteLink } from '@/components/primitives';
import { pageMetadata, StructuredData } from '@/lib/seo';
const title = 'GTM engineering and automation services';
const description = 'Custom GTM applications, outbound, AI research, account sourcing, data enrichment, and inbound CRM workflows for startup founders.';
export const metadata = pageMetadata('/services/', title, description);
export default function ServicesPage() {
  return <><PageShell active="Services"><PageIntro description="I build custom GTM applications, outbound automation and AI research tools for startup founders. Choose the workflow you need to improve, then explore a related build.">GTM systems, built around your work.</PageIntro>
    <nav className="wrap service-jump" aria-label="Explore services">{serviceOfferings.map(service => <a href={`#${service.id}`} key={service.id}>{service.title}</a>)}</nav>
    <div className="wrap service-catalog">{serviceOfferings.map(service => <section className="service-detail" id={service.id} key={service.id}><div><h2>{service.title}</h2><p className="service-situation">{service.problem}</p></div><div className="prose"><p>{service.copy}</p><ul>{service.items.map(item => <li key={item}>{item}</li>)}</ul><SiteLink href={service.proof}>{service.proofLabel}</SiteLink></div></section>)}</div>
    <section className="process field"><div className="wrap"><h2>Start small. Make it useful.</h2><ol><li><h3>Map the workflow</h3><p>Walk through the task, the tools you use, and where the work gets stuck.</p></li><li><h3>Make the useful part</h3><p>Agree on a focused scope and make the core workflow tangible.</p></li><li><h3>Make it dependable</h3><p>Test the failure cases and document how to run and maintain the system.</p></li></ol></div></section>
  </PageShell><StructuredData route="/services/" title={title} description={description} /></>;
}
