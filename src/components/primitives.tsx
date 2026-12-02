import type { ReactNode } from 'react';
import type { Project } from '@/data/types';

export function Arrow() {
  return <span aria-hidden="true" className="arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M6 6h12v12" /></svg></span>;
}
export function SiteLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return <a className={className} href={href}>{children}<Arrow /></a>;
}
export function Tags({ project }: { project: Project }) {
  return <div className="tags">{project.stack.map(tool => <span key={tool}>{tool}</span>)}</div>;
}
export function PageIntro({ label, children, description, className = '' }: { label: string; children: ReactNode; description: string; className?: string }) {
  return <section className={`page-intro${className ? ` ${className}` : ''}`}><p className="page-label">{label}</p><h1>{children}</h1><p>{description}</p></section>;
}
