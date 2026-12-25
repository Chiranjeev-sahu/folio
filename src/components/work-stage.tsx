'use client';

import { useEffect, useRef, useState } from 'react';
import { Dither, type SceneName } from '@/dither/dither';
import { SiteLink } from './primitives';

export interface StageItem { slug: string; title: string; short: string; description: string; facts: [string, string][]; scene: SceneName; caption: string }

/* One instrument stays in place while the projects scroll past, and dissolves into the next. */
export function WorkStage({ items }: { items: StageItem[] }) {
  const [active, setActive] = useState(0), list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
    }, { rootMargin: '-50% 0px -50% 0px' });
    list.current?.querySelectorAll('article').forEach(article => observer.observe(article));
    return () => observer.disconnect();
  }, []);
  return <div className="stage">
    <div className="stage-art field"><Dither scene={items[active].scene} /><p className="stage-caption" key={active} aria-hidden="true">{items[active].caption}</p></div>
    <div className="stage-list" ref={list}>{items.map((item, index) => <article key={item.slug} data-index={index} data-active={index === active || undefined}>
      <a className="stage-inline field" href={`/work/${item.slug}/`} tabIndex={-1} aria-hidden="true"><Dither scene={item.scene} cell={2} /></a>
      <h3><a href={`/work/${item.slug}/`}>{item.title}</a></h3>
      <p className="stage-copy">{item.description}</p>
      <dl className="figures">{item.facts.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <SiteLink href={`/work/${item.slug}/`}>Read the case study</SiteLink>
    </article>)}</div>
  </div>;
}
