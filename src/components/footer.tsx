import { person } from '@/data/content';
import { SiteLink } from './primitives';
export function Footer() {
  return <footer className="site-footer" data-footer><div className="footer-art" aria-hidden="true" /><div className="footer-top"><p className="footer-question">Something in your<br />GTM <em>not quite clicking?</em></p><div className="footer-contact"><p>Tell me what you’re working on.</p><SiteLink href={`mailto:${person.email}`} className="email-link">{person.email}</SiteLink><div className="footer-social"><SiteLink href={person.linkedin}>LinkedIn</SiteLink><a href="/contact/">Contact details</a></div></div></div><div className="footer-bottom"><span>{person.name}</span><span>Independent GTM engineer</span><a href="#top">Back to top ↑</a></div><div className="footer-signature" aria-hidden="true">Chiranjeev.</div></footer>;
}
