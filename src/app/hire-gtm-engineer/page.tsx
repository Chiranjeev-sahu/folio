import { answers, options, questions, signs } from '@/data/hiring';
import { Panel } from '@/components/live/panel';
import { PageShell } from '@/components/page-shell';
import { Arrow, SiteLink } from '@/components/primitives';
import { Heading, Words } from '@/components/words';
import { pageMetadata, StructuredData } from '@/lib/seo';
const title = 'Hire a freelance GTM engineer';
const description = 'When a freelance GTM engineer makes sense, how it compares with a full-time hire or an agency, and what to ask before you choose one.';
export const metadata = pageMetadata('/hire-gtm-engineer/', title, description);
export default function HirePage() {
  return <><PageShell><section className="wrap hire-intro"><div><h1 className="opening-words"><Words>Hire a freelance GTM engineer.</Words></h1><p className="lede">I’m Chiranjeev Kumar Sahu. I build research, outbound and CRM systems for startup founders, and you can look through the builds first.</p>
      <div className="actions"><SiteLink href="/contact/" className="button">Tell me about your workflow</SiteLink><SiteLink href="/work/">See the work</SiteLink></div></div>
      <div className="hire-art"><img src="/assets/blocks/arch.webp" srcSet="/assets/blocks/arch-small.webp 720w, /assets/blocks/arch.webp 1440w" sizes="(max-width: 1000px) 94vw, 45vw" width="1440" height="1440" alt="" fetchPriority="high" /></div></section>
    <section className="wrap hire-section"><div className="rise"><Heading>When you need one</Heading><p className="lede">Look for work that repeats, runs through several tools and still needs someone’s judgment.</p></div>
      <Panel as="div" className="job-rows"><ul>{signs.map(({ sign, what, href, label }) => <li key={href}><a href={href}><h3>{sign}</h3><p>{what}</p><span className="job-build">{label}<Arrow /></span></a></li>)}</ul></Panel></section>
    <section className="wrap hire-section"><div className="rise"><Heading>Freelancer, full-time hire or agency?</Heading><p className="lede">I’m a freelancer, so I have a side in this. Here’s when I’d pick each one.</p></div>
      {/* The roles keep this a table for screen readers on phones, where the rows are stacked. */}
      <table className="hire-options rise" role="table"><thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col"><span className="sr-only">Option</span></th><th role="columnheader" scope="col">Choose it when</th><th role="columnheader" scope="col">Watch out for</th></tr></thead>
        <tbody role="rowgroup">{options.map(({ name, fits, watch }) => <tr role="row" key={name}><th role="rowheader" scope="row">{name}</th><td role="cell"><b aria-hidden="true">Choose it when</b>{fits}</td><td role="cell"><b aria-hidden="true">Watch out for</b>{watch}</td></tr>)}</tbody></table></section>
    <section className="wrap hire-section"><div className="rise"><Heading>Ask any GTM engineer these four things</Heading><p className="lede">My answers come from builds you can open. They show how I work. They aren’t client results.</p></div>
      <div className="hire-asks">{questions.map(({ ask, answer, href, label }, index) => <Panel key={href} className={index === 1 ? 'field' : ''}><h3>{ask}</h3><p>{answer}</p><SiteLink href={href}>{label}</SiteLink></Panel>)}</div></section>
    <section className="wrap hire-section hire-answers"><Heading>Quick answers</Heading><dl>{answers.map(([question, answer]) => <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>)}</dl></section>
  </PageShell><StructuredData route="/hire-gtm-engineer/" title={title} description={description} /></>;
}
