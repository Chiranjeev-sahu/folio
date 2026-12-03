import type { Project } from '@/data/types';
import { caseExamples } from '@/data/case-examples';
import { serviceOfferings } from '@/data/services';
import { Arrow, SiteLink, Tags } from './primitives';
import { CaseExamplePanel } from './case-example';

function Walkthrough({ project }: { project: Project }) {
  const recording = project.video.match(/^https:\/\/www\.loom\.com\/share\/([a-f0-9]{32})$/);
  if (!recording) return null;
  return <section className="case-walkthrough" id="walkthrough"><h2>Watch the walkthrough</h2><div className="case-player"><a className="case-player-cover" href={project.video} data-loom-id={recording[1]} data-video-title={`${project.title} walkthrough`} aria-label={`Play ${project.title} walkthrough`}><img className="poster-light" src={`/assets/share-${project.slug}.jpg`} alt="" width="1200" height="630" loading="lazy" decoding="async" /><img className="poster-dark" src={`/assets/walkthrough-${project.slug}-dark.svg`} alt="" width="1200" height="630" loading="lazy" decoding="async" /><span className="case-play-icon" aria-hidden="true">▶</span></a></div><a className="case-player-link" href={project.video} target="_blank" rel="noopener">{`Open ${project.title} video on Loom `}<Arrow /></a></section>;
}
const sections = [['walkthrough','Walkthrough'],['problem','The problem'],['approach','How I built it'],['results','What it demonstrates'],['boundaries','Scope & boundaries']];
export function CaseStudy({ project, next }: { project: Project; next: Project }) {
  const relatedServices=serviceOfferings.filter(service=>service.proof===`/work/${project.slug}/`);
  return <article className="case-study">
    <section className="case-intro"><a className="back-link" href="/work/">← Selected work</a><p className="page-label">{project.category}</p><h1>{project.title}</h1><p className="case-deck">{project.short}</p><Tags project={project} /><p className="scope">{project.scope}</p></section>
    <section className="case-cover" aria-label={`${project.title} interactive example`}><CaseExamplePanel definition={caseExamples[project.theme]} /></section>
    <div className="case-layout"><aside className="case-toc"><span>Inside the build</span><nav aria-label="Case study sections">{sections.filter(([id]) => id !== 'walkthrough' || project.video).map(([id, label]) => <a href={`#${id}`} key={id}>{label}</a>)}</nav></aside><div className="case-body"><p className="case-lead">{project.intro}</p><dl className="case-facts">{project.facts.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><Walkthrough project={project} />
      <section id="problem"><h2>The problem</h2><p>{project.problem}</p></section>
      <section id="approach"><h2>How I built it</h2><ol className="flow" aria-label={`${project.title} workflow`}>{project.steps.map((step, index) => <li key={step}><span className="flow-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><span>{step}</span></li>)}</ol><ol className="approach-list">{project.approach.map(([title, copy], index) => <li className="approach-step" key={title}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol>
        {project.theme === 'inbound' && <><figure className="real-proof case-workflow"><img src="/assets/inbound-workflow.webp" srcSet="/assets/inbound-workflow-800.webp 800w, /assets/inbound-workflow.webp 1761w" sizes="(max-width: 760px) 90vw, 720px" alt="The n8n workflow, from form intake to the Slack decision handler" width="1761" height="552" loading="lazy" decoding="async" /><figcaption>Actual n8n workflow, from intake to handoff.</figcaption></figure><figure className="real-proof"><img src="/assets/slack-handoff.webp" alt="Actual Slack lead decision card from the sandbox demonstration" width="586" height="657" loading="lazy" decoding="async" /><figcaption>Slack decision card from the project demonstration.</figcaption></figure></>}
      </section><section id="results"><div className="case-result"><h2>What it demonstrates</h2><p>{project.result}</p></div><ul className="decision-notes" aria-label="Design decisions">{project.decisions.map(text => <li key={text}><span aria-hidden="true">↳</span>{text}</li>)}</ul></section><section id="boundaries" className="boundaries"><h2>Scope &amp; boundaries</h2><p>{project.limits}</p>{project.source ? <SiteLink href={project.source} className="text-link">Read the full project notes</SiteLink> : null}</section>
      <section className="case-next-step"><h2>Build a workflow like this.</h2><p>Explore the related GTM engineering services, or tell me which part of your workflow needs to change.</p><ul>{relatedServices.map(service=><li key={service.id}><a href={`/services/#${service.id}`}>{service.title}</a></li>)}</ul><SiteLink href="/contact/" className="text-link">Discuss your GTM workflow</SiteLink></section>
    </div></div><a className="next-project" href={`/work/${next.slug}/`}><span>Next project</span><h2>{next.title}</h2><Arrow /></a>
  </article>;
}
