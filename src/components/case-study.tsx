import type { Project } from '@/data/types';
import { caseExamples } from '@/data/case-examples';
import { evidence, instruments, slackCard } from '@/data/scenes';
import { serviceOfferings } from '@/data/services';
import { Dither } from '@/dither/dither';
import { Arrow, ButtonFace, Proof, SiteLink } from './primitives';
import { CaseExamplePanel } from './case-example';

function Walkthrough({ project }: { project: Project }) {
  const recording = project.video.match(/^https:\/\/www\.loom\.com\/share\/([a-f0-9]{32})$/);
  if (!recording) return null;
  return <section className="case-walkthrough" id="walkthrough"><h2>Watch the walkthrough</h2>
    <div className="case-player field"><Dither scene={instruments[project.theme].scene} cell={2} /><a className="case-player-cover" href={project.video} data-loom-id={recording[1]} data-video-title={`${project.title} walkthrough`} aria-label={`Play video: ${project.title} walkthrough`}><span className="button"><ButtonFace><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1.5v13L14 8Z" fill="currentColor" /></svg>Play video</ButtonFace></span></a></div>
    <SiteLink href={project.video}>{`Open ${project.title} video on Loom`}</SiteLink></section>;
}
const sections = [['walkthrough', 'Walkthrough'], ['problem', 'The problem'], ['approach', 'How I built it'], ['results', 'What it demonstrates'], ['boundaries', 'Scope & boundaries']];
export function CaseStudy({ project, next }: { project: Project; next: Project }) {
  const relatedServices = serviceOfferings.filter(service => service.id === project.relatedService || service.proof === `/work/${project.slug}/`);
  const example = caseExamples[project.theme], proof = evidence[project.theme], { demos } = project;
  return <article className="case-study">
    <header className="case-hero field" data-field-top=""><Dither scene={instruments[project.theme].scene} className="case-art" /><div className="wrap"><h1>{project.title}</h1><p className="case-deck">{project.short}</p><p className="case-scope">{project.scope}</p></div></header>
    <div className="wrap case-opening"><p className="case-lead">{project.intro}</p><dl className="figures">{project.facts.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>
    {proof && <div className="wrap case-proof"><Proof item={proof} />{demos && <div className="case-demos"><h2>{demos.title}</h2><ul>{demos.links.map(({ label, href }) => <li key={href}><SiteLink href={href}>{label}</SiteLink></li>)}</ul></div>}</div>}
    {example && <section className="wrap case-example" aria-label={`${project.title} interactive example`}><CaseExamplePanel definition={example} /></section>}
    <div className="wrap case-layout"><aside className="case-toc"><nav aria-label="Case study sections">{sections.filter(([id]) => id !== 'walkthrough' || project.video).map(([id, label]) => <a href={`#${id}`} key={id}>{label}</a>)}</nav></aside><div className="case-body prose"><Walkthrough project={project} />
      <section id="problem"><h2>The problem</h2><p>{project.problem}</p></section>
      <section id="approach"><h2>How I built it</h2><ol className="flow" aria-label={`${project.title} workflow`}>{project.steps.map(step => <li key={step}>{step}</li>)}</ol>{project.approach.map(([title, copy]) => <div className="approach-step" key={title}><h3>{title}</h3><p>{copy}</p></div>)}
        {project.theme === 'inbound' && <Proof item={slackCard} className="proof-small" />}</section>
      <section id="results"><h2>What it demonstrates</h2><p>{project.result}</p><h3>Design decisions</h3><ul>{project.decisions.map(text => <li key={text}>{text}</li>)}</ul></section>
      <section id="boundaries"><h2>Scope &amp; boundaries</h2><p>{project.limits}</p>{project.source ? <SiteLink href={project.source}>Read the full project notes</SiteLink> : null}</section>
      <section className="case-next-step"><h2>Build a workflow like this</h2><p>Explore the related services, or tell me which part of your workflow needs to change.</p><ul>{relatedServices.map(service => <li key={service.id}><a href={`/services/#${service.id}`}>{service.title}</a></li>)}</ul><SiteLink href="/contact/" className="button">Discuss your GTM workflow</SiteLink></section>
    </div></div>
    <a className="next-project" href={`/work/${next.slug}/`}><span className="next-art field"><Dither scene={instruments[next.theme].scene} /></span><span className="next-copy"><span>Next project</span><strong>{next.title}</strong><Arrow /></span></a>
  </article>;
}
