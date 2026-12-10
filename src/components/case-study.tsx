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
export function CaseStudy({ project, next }: { project: Project; next: Project }) {
  const sections = [['walkthrough','Walkthrough'],['approach','How I built it'],['results',project.resultTitle],['next-step','For your workflow']];
  const relatedServices=serviceOfferings.filter(service=>service.id===project.relatedService || service.proof===`/work/${project.slug}/`);
  const example = project.theme === 'engine' || project.theme === 'outbound' || project.theme === 'inbound' ? caseExamples[project.theme] : null;
  const demos = project.demos;
  return <article className="case-study">
    <section className="case-intro"><a className="back-link" href="/work/">← Selected work</a><p className="page-label">{project.category}</p><h1>{project.title}</h1><p className="case-deck">{project.short}</p><Tags project={project} /></section>
    {demos && <section className="case-cover" aria-labelledby="project-demos-title"><div className="scenario-lab project-demos"><div className="scenario-intro"><h2 id="project-demos-title">{demos.title}</h2></div><ul>{demos.links.map(({label, href}) => <li key={href}><SiteLink href={href} className="text-link">{label}</SiteLink></li>)}</ul></div></section>}
    {example && <section className="case-cover" aria-label={`${project.title} interactive example`}><CaseExamplePanel definition={example} /></section>}
    <div className="case-layout"><aside className="case-toc"><span>Inside the build</span><nav aria-label="Case study sections">{sections.filter(([id]) => id !== 'walkthrough' || project.video).map(([id, label]) => <a href={`#${id}`} key={id}>{label}</a>)}</nav></aside><div className="case-body"><p className="case-lead">{project.intro}</p><dl className="case-facts">{project.facts.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><Walkthrough project={project} />
      <section id="approach"><h2>How I built it</h2><ol className="approach-list">{project.approach.map(([title, copy], index) => <li className="approach-step" key={title}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol>
        {project.theme === 'inbound' && <><figure className="real-proof case-workflow"><img src="/assets/inbound-workflow.webp" srcSet="/assets/inbound-workflow-800.webp 800w, /assets/inbound-workflow.webp 1761w" sizes="(max-width: 760px) 90vw, 720px" alt="n8n workflow with branches for form intake, scoring, HubSpot updates and Slack actions." width="1761" height="552" loading="lazy" decoding="async" /><figcaption>HubSpot records the routing decision before n8n asks the rep to act.</figcaption></figure><figure className="real-proof"><img src="/assets/slack-handoff.webp" alt="Inbound lead card in Slack with company details and approval and disqualification buttons." width="586" height="657" loading="lazy" decoding="async" /><figcaption>Both buttons act on the deal associated with this submission.</figcaption></figure></>}
      </section><section id="results"><div className="case-result"><h2>{project.resultTitle}</h2><p>{project.result}</p></div>{project.source ? <SiteLink href={project.source} className="text-link">Read the project build notes</SiteLink> : null}</section>
      <section id="next-step" className="case-next-step"><h2>{project.nextStep[0]}</h2><p>{project.nextStep[1]}</p><ul>{relatedServices.map(service=><li key={service.id}><a href={`/services/#${service.id}`}>{service.title}</a></li>)}</ul><SiteLink href="/contact/" className="text-link">{project.contactLabel}</SiteLink></section>
    </div></div><a className="next-project" href={`/work/${next.slug}/`}><span>Next project</span><h2>{next.title}</h2><Arrow /></a>
  </article>;
}
