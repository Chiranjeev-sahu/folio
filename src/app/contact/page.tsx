import { person } from '@/data/content';
import { CopyEmail } from '@/components/copy-email';
import { Panel } from '@/components/live/panel';
import { PageShell } from '@/components/page-shell';
import { SiteLink } from '@/components/primitives';
import { Words } from '@/components/words';
import { pageMetadata, StructuredData } from '@/lib/seo';
const title = 'Let’s talk';
const description = 'Have a GTM workflow to improve? Email Chiranjeev Kumar Sahu or connect on LinkedIn.';
export const metadata = pageMetadata('/contact/', title, description);
const prompts = ['What does your team do manually?', 'Which tools are involved?', 'What would a useful result look like?'];
const outline = `mailto:${person.email}?subject=${encodeURIComponent('A GTM workflow to improve')}&body=${encodeURIComponent(prompts.map(prompt => `${prompt}\r\n\r\n`).join('\r\n'))}`;
export default function ContactPage() {
  return <><PageShell active="Contact"><section className="wrap contact-page"><div className="contact-main"><h1 className="opening-words"><Words>What are you building?</Words></h1><p className="lede">Have a GTM engineering project in mind? Tell me about the research, outbound, or CRM workflow you’d like to improve. A rough explanation is plenty.</p>
    <Panel as="div" className="contact-email"><SiteLink href={`mailto:${person.email}`} className="link email">{person.email}</SiteLink><div className="actions"><CopyEmail /><SiteLink href={person.linkedin}>Find me on LinkedIn</SiteLink></div><p className="copy-feedback" data-copy-status aria-live="polite" /></Panel>
    <div className="contact-prompts"><h2>Not sure what to write?</h2><ul>{prompts.map(prompt => <li key={prompt}>{prompt}</li>)}</ul><SiteLink href={outline}>Start an email with these questions</SiteLink></div></div>
    <div className="contact-art" data-plug=""><img src="/assets/blocks/your-piece.webp" width="1440" height="1440" alt="" /></div></section></PageShell><StructuredData route="/contact/" title={title} description={description} /></>;
}
