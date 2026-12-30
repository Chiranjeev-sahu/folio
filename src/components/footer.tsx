import { person } from '@/data/content';
import { CopyEmail } from './copy-email';
import { SiteLink } from './primitives';
import { Words } from './words';

export function Footer() {
  return <footer className="site-footer field" data-footer><div className="wrap">
    <div className="footer-top"><p className="footer-question" data-words=""><Words>Something in your GTM not quite clicking?</Words></p>
      <div className="footer-contact"><p>Tell me what you’re working on.</p><SiteLink href={`mailto:${person.email}`} className="link email">{person.email}</SiteLink><div className="footer-actions"><CopyEmail quiet /><p className="sr-only" data-copy-live="" aria-live="polite" /></div></div></div>
    <div className="footer-bottom"><span>{person.name}, independent GTM engineer</span><nav aria-label="Footer"><a href="/work/">Work</a><a href="/services/">Services</a><a href="/about/">About</a><a href="/hire-gtm-engineer/">Hire a GTM engineer</a><a href="/contact/">Contact</a><a href={person.linkedin} target="_blank" rel="noopener">LinkedIn</a></nav><a href="#top">Back to top</a></div>
  </div><div className="footer-name" aria-hidden="true"><img src="/assets/footer-name.svg" width="976" height="151" alt="" loading="lazy" /></div></footer>;
}
