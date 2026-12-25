import { person } from '@/data/content';
import { PageShell } from '@/components/page-shell';
import { Dither } from '@/dither/dither';
import { ButtonFace, SiteLink } from '@/components/primitives';
import { pageMetadata, StructuredData } from '@/lib/seo';
const title = 'Let’s talk';
const description = 'Have a GTM workflow to improve? Email Chiranjeev Kumar Sahu or connect on LinkedIn.';
export const metadata = pageMetadata('/contact/', title, description);
export default function ContactPage() {
  return <><PageShell active="Contact"><section className="wrap contact-page"><div className="contact-main"><h1>What are you building?</h1><p className="lede">Have a GTM engineering project in mind? Tell me about the research, outbound, or CRM workflow you’d like to improve. A rough explanation is plenty.</p>
    <div className="contact-email"><SiteLink href={`mailto:${person.email}`} className="link email">{person.email}</SiteLink><div><button className="button" data-copy-email={person.email} aria-label="Copy email address"><ButtonFace><span data-copy-label="">Copy email</span></ButtonFace></button><SiteLink href={person.linkedin}>Find me on LinkedIn</SiteLink></div><span className="copy-feedback" data-copy-status aria-live="polite" /></div>
    <div className="contact-prompts"><h2>Not sure what to write?</h2><ul><li>What does your team do manually?</li><li>Which tools are involved?</li><li>What would a useful result look like?</li></ul></div></div>
    <div className="contact-art field"><Dither scene="bell" /></div></section></PageShell><StructuredData route="/contact/" title={title} description={description} /></>;
}
