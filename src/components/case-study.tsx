import type { Project } from '@/data/types';
import { caseExamples } from '@/data/case-examples';
import { evidence, instruments, slackCard } from '@/data/scenes';
import { serviceOfferings } from '@/data/services';
import { Dither } from '@/dither/dither';
import { Arrow, ButtonFace, Proof, SiteLink } from './primitives';
import { CaseExamplePanel } from './case-example';
import { Shortlists } from './shortlists';
import { SignalTest } from './signal-test';

function Walkthrough({ project }: { project: Project }) {
  const recording = project.video.match(/^https:\/\/www\.loom\.com\/share\/([a-f0-9]{32})$/);
  if (!recording) return null;
  return <section className="case-walkthrough" id="walkthrough"><h2>Watch the walkthrough</h2>
    <div className="case-player field"><Dither scene={instruments[project.theme].scene} cell={2} /><a className="case-player-cover" href={project.video} data-loom-id={recording[1]} data-video-title={`${project.title} walkthrough`} aria-label={`Play video: ${project.title} walkthrough`}><span className="button"><ButtonFace><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1.5v13L14 8Z" fill="currentColor" /></svg>Play video</ButtonFace></span></a></div>
    <SiteLink href={project.video}>{`Open ${project.title} video on Loom`}</SiteLink></section>;
}
export function CaseStudy({ project, next }: { project: Project; next: Project }) {
  const sections = [['walkthrough', 'Walkthrough'], ['approach', 'How I built it'], ['playbook', project.playbook?.title ?? ''], ['results', project.resultTitle], ['next-step', 'For your workflow']];
  const relatedServices = serviceOfferings.filter(service => service.id === project.relatedService || service.proof === `/work/${project.slug}/`);
  const example = project.theme === 'engine' || project.theme === 'outbound' || project.theme === 'inbound' ? caseExamples[project.theme] : null, proof = evidence[project.theme], { demos } = project;
  return <article className="case-study">
    <header className="case-hero field" data-field-top=""><Dither scene={instruments[project.theme].scene} className="case-art" /><div className="wrap"><h1>{project.title}</h1><p className="case-deck">{project.short}</p><p className="case-stack">{project.stack.join(', ')}</p></div></header>
    <div className="wrap case-opening"><p className="case-lead">{project.intro}</p><dl className="figures">{project.facts.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>
    {project.theme === 'reverse-icp' && <section className="wrap case-example" aria-label="Signal test"><SignalTest /></section>}
    {proof && <div className="wrap case-proof"><Proof item={proof} />{demos && <div className="case-demos"><h2>{demos.title}</h2><ul>{demos.links.map(({ label, href }) => <li key={href}><SiteLink href={href}>{label}</SiteLink></li>)}</ul></div>}</div>}
    {example && <section className="wrap case-example" aria-label={`${project.title} interactive example`}><CaseExamplePanel definition={example} /></section>}
    <div className="wrap case-layout"><aside className="case-toc"><nav aria-label="Case study sections">{sections.filter(([id]) => id === 'walkthrough' ? project.video : id === 'playbook' ? project.playbook : true).map(([id, label]) => <a href={`#${id}`} key={id}>{label}</a>)}</nav></aside><div className="case-body prose"><Walkthrough project={project} />
      <section id="approach"><h2>How I built it</h2>{project.approach.map(([title, copy]) => <div className="approach-step" key={title}><h3>{title}</h3><p>{copy}</p></div>)}
        {project.theme === 'inbound' && <Proof item={slackCard} className="proof-small" />}</section>
      {project.playbook && <section id="playbook"><h2>{project.playbook.title}</h2><dl className="playbook">{project.playbook.items.map(([term, copy]) => <div key={term}><dt>{term}</dt><dd>{copy}</dd></div>)}</dl></section>}
      <section id="results"><h2>{project.resultTitle}</h2><p>{project.result}</p>{project.theme === 'reverse-icp' && <Shortlists />}{project.source ? <SiteLink href={project.source}>Read the project build notes</SiteLink> : null}</section>
      <section id="next-step" className="case-next-step"><h2>{project.nextStep[0]}</h2><p>{project.nextStep[1]}</p><ul>{relatedServices.map(service => <li key={service.id}><a href={`/services/#${service.id}`}>{service.title}</a></li>)}</ul><SiteLink href="/contact/" className="button">{project.contactLabel}</SiteLink></section>
    </div></div>
    <a className="next-project" href={`/work/${next.slug}/`}><span className="next-art field"><Dither scene={instruments[next.theme].scene} /></span><span className="next-copy"><span>Next project</span><strong>{next.title}</strong><Arrow /></span></a>
  </article>;
}
