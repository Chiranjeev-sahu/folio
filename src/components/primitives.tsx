import type { ReactNode } from 'react';
import type { Evidence } from '@/data/scenes';
import { Words } from './words';

export function Arrow({ out = false }: { out?: boolean }) {
  return <svg className="arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={out ? 'M4 12 12 4M5 4h7v7' : 'M2 8h12M9 3l5 5-5 5'} /></svg>;
}
export function SiteLink({ href, children, className = 'link' }: { href: string; children: ReactNode; className?: string }) {
  const out = href.startsWith('http');
  const label = <><span>{children}</span><Arrow out={out} /></>;
  return <a className={className} href={href} {...(out ? { target: '_blank', rel: 'noopener' } : {})}>{className.startsWith('button') ? <ButtonFace>{label}</ButtonFace> : label}</a>;
}
/* What sits inside a .button: its label, and the hover-coloured copy that the dithered edge uncovers. */
export function ButtonFace({ children }: { children: ReactNode }) {
  return <><span className="button-face">{children}</span><span className="button-wash" aria-hidden="true"><span className="button-face">{children}</span></span></>;
}
export function PageIntro({ children, description }: { children: string; description: string }) {
  return <section className="page-intro wrap"><h1 className="opening-words"><Words>{children}</Words></h1><p className="lede">{description}</p></section>;
}
/* The contents of a long page. app.js marks the part being read and slides the highlight to it. */
export function SideNav({ label, items }: { label: string; items: [id: string, name: string][] }) {
  return <aside className="side-nav"><nav className="panel" aria-label={label}>{items.map(([id, name]) => <a href={`#${id}`} key={id}>{name}</a>)}</nav></aside>;
}
/* Shown in the site's ink, and in full colour when someone looks closer. */
export function Proof({ item, className = '', sizes }: { item: Evidence; className?: string; sizes?: string }) {
  const source = { src: item.src, srcSet: item.small ? `${item.small} 800w, ${item.src} ${item.width}w` : undefined, sizes: item.small ? sizes ?? '(max-width: 760px) 280vw, 100vw' : undefined, width: item.width, height: item.height, loading: 'lazy', decoding: 'async' } as const;
  const image = <span className="proof-plate" data-light={item.light || undefined} data-wide={item.small ? '' : undefined}><img {...source} alt={item.alt} /><span className="proof-ink" aria-hidden="true"><img {...source} alt="" /></span></span>;
  return <figure className={`proof panel rise ${className}`}>{item.href ? <a href={item.href} aria-label={item.caption}>{image}</a> : image}<figcaption>{item.caption}</figcaption></figure>;
}
