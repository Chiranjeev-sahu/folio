import { Wordmark } from './wordmark';

export type ActivePage = '' | 'Work' | 'Services' | 'About' | 'Contact';
const navigation = [['/work/', 'Work'], ['/services/', 'Services'], ['/about/', 'About']] satisfies [string, ActivePage][];
export function Header({ active = '', overField = false }: { active?: ActivePage; overField?: boolean }) {
  return <><a href="#main" className="skip-link">Skip to content</a><header className={overField ? 'site-header over-field' : 'site-header'}><div className="wrap">
    <a className="wordmark signature-wordmark" href="/" aria-label="Chiranjeev Kumar Sahu, home"><Wordmark /></a>
    <nav id="main-nav" aria-label="Main navigation">{navigation.map(([href, label]) => <a key={href} href={href} aria-current={active === label ? 'page' : undefined}>{label}</a>)}<a className="nav-contact" href="/contact/" aria-current={active === 'Contact' ? 'page' : undefined}>Let’s talk</a></nav>
    <div className="header-controls"><button className="theme-toggle" type="button" data-theme-toggle aria-label="Dark theme" aria-pressed="false" hidden>
      <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.25" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M10 2.75a7.25 7.25 0 0 1 0 14.5Z" fill="currentColor" /></svg>
      <span className="sr-only" data-theme-label>Light</span>
    </button><button className="menu-toggle" aria-expanded="false" aria-controls="main-nav"><span className="menu-label">Menu</span></button></div>
  </div></header></>;
}
