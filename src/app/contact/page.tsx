import { person } from '@/data/content';
import { PageShell } from '@/components/page-shell';
import { SiteLink } from '@/components/primitives';
import { pageMetadata, StructuredData } from '@/lib/seo';
const title = 'Let’s talk';
const description = 'Have a GTM workflow to improve? Email Chiranjeev Kumar Sahu or connect on LinkedIn.';
export const metadata = pageMetadata('/contact/', title, description);
export default function ContactPage() {
  return <><PageShell active="Contact"><section className="contact-page"><p className="page-label">A good place to start</p><h1>What are<br /><em>you building?</em></h1><p className="contact-intro">Have a GTM engineering project in mind? Tell me about the research, outbound, or CRM workflow you’d like to improve. A rough explanation is plenty.</p><div className="contact-email"><SiteLink href={`mailto:${person.email}`}>{person.email}</SiteLink><button className="copy-email" data-copy-email={person.email} aria-label="Copy email address">Copy email</button><span className="copy-feedback" data-copy-status aria-live="polite" /></div><div className="contact-bottom"><div><h2>Not sure what to write?</h2><p>What does your team do manually?<br />Which tools are involved?<br />What would a useful result look like?</p></div><SiteLink href={person.linkedin} className="text-link">Find me on LinkedIn</SiteLink></div></section></PageShell><StructuredData route="/contact/" title={title} description={description} /></>;
}
