import { Arrow } from './primitives';
import { Wordmark } from './wordmark';

export type ActivePage = '' | 'Work' | 'Services' | 'About' | 'Contact';
const navigation = [['/work/', 'Work'], ['/services/', 'Services'], ['/about/', 'About']] satisfies [string, ActivePage][];
export function Header({ active = '' }: { active?: ActivePage }) {
  return <><a href="#main" className="skip-link">Skip to content</a><header className="site-header">
    <a className="wordmark signature-wordmark" href="/" aria-label="Chiranjeev Kumar Sahu, home"><Wordmark /></a>
    <nav id="main-nav" aria-label="Main navigation">{navigation.map(([href, label], index) => <a key={href} href={href} style={{ '--nav-order': index }} aria-current={active === label ? 'page' : undefined}><span className="nav-number" aria-hidden="true">0{index + 1}</span>{label}</a>)}<a className="nav-contact" href="/contact/" style={{ '--nav-order': 3 }} aria-current={active === 'Contact' ? 'page' : undefined}>Let’s talk <Arrow /></a></nav>
    <div className="header-controls"><button className="theme-toggle" type="button" data-theme-toggle aria-label="Dark theme" aria-pressed="false" hidden>
      <svg className="theme-sun" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>
      <svg className="theme-moon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M20.9 13a9 9 0 1 1-9.9-9.9 7 7 0 0 0 9.9 9.9Z" /></svg>
      <span className="sr-only" data-theme-label>Light</span>
    </button><button className="menu-toggle" aria-expanded="false" aria-controls="main-nav"><span className="menu-label">Menu</span><span className="menu-icon" aria-hidden="true"><i /><i /></span></button></div>
  </header><div className="nav-scrim" data-menu-dismiss aria-hidden="true" /></>;
}
