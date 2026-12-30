import type { Project } from '@/data/types';
import { figures } from '@/data/figures';
import { evidence, slackCard } from '@/data/scenes';
import { serviceOfferings } from '@/data/services';
import { tools } from '@/data/tools';
import { Play } from '@phosphor-icons/react/dist/ssr/Play';
import { Circuit } from './live/circuit';
import { Arrow, ButtonFace, Proof, SideNav, SiteLink } from './primitives';
import { DropOff } from './drop-off';
import { EvidenceGates } from './evidence-gates';
import { LeadScorer } from './lead-scorer';
import { Shortlists } from './shortlists';
import { SignalTest } from './signal-test';
import { SignalTimeline } from './signal-timeline';
import { Figure } from './live/rolling';
import { Panel } from './live/panel';
import { Heading, Words } from './words';

const logos = new Map(tools.map(tool => [tool.name, tool.file]));
const visuals = { engine: EvidenceGates, outbound: DropOff, inbound: LeadScorer, 'reverse-icp': SignalTest, 'buying-signals': SignalTimeline };

function Walkthrough({ project }: { project: Project }) {
  const recording = project.video.match(/^https:\/\/www\.loom\.com\/share\/([a-f0-9]{32})$/);
  if (!recording) return null;
  return <section className="case-walkthrough" id="walkthrough"><Heading>Watch the walkthrough</Heading>
    <Panel as="div" className="media"><div className="case-player"><img className="case-player-art" src={`/assets/blocks/${figures.find(item => item.slug === project.slug)!.id}.webp`} width="1440" height="1440" alt="" loading="lazy" /><a className="case-player-cover" href={project.video} data-loom-id={recording[1]} data-video-title={`${project.title} walkthrough`} aria-label={`Play video: ${project.title} walkthrough`}><span className="button"><ButtonFace><Play weight="fill" aria-hidden="true" />Play video</ButtonFace></span></a></div>
      <p className="media-foot"><SiteLink href={project.video}>{`Open ${project.title} video on Loom`}</SiteLink></p></Panel></section>;
}
export function CaseStudy({ project, next }: { project: Project; next: Project }) {
  const sections = ([['walkthrough', 'Walkthrough'], ['approach', 'How I built it'], ['playbook', project.playbook?.title ?? ''], ['results', project.resultTitle], ['next-step', 'For your workflow']] as [string, string][])
    .filter(([id]) => id === 'walkthrough' ? project.video : id === 'playbook' ? project.playbook : true);
  const relatedServices = serviceOfferings.filter(service => service.id === project.relatedService || service.proof === `/work/${project.slug}/`);
  const Visual = visuals[project.theme], proof = evidence[project.theme], { demos } = project;
  return <article className="case-study">
    <header className="wrap case-hero"><div className="case-words">
      <nav className="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/work/">Work</a></li><li aria-current="page">{project.title}</li></ol></nav>
      <h1 className="opening-words"><Words>{project.title}</Words></h1><p className="case-deck">{project.short}</p><ul className="case-stack" aria-label="Built with">{project.stack.map(tool => <li className="chip" key={tool}>{logos.get(tool) && <img src={`/assets/tools/${logos.get(tool)}`} width="18" height="18" alt="" />}{tool}</li>)}</ul></div>
      <Circuit theme={project.theme} /></header>
    <div className="wrap case-opening"><p className="case-lead">{project.intro}</p><Panel as="div" className="case-facts"><dl className="figures">{project.facts.map(([value, label]) => <div key={label}><dt>{label}</dt><dd><Figure value={value} /></dd></div>)}</dl></Panel></div>
    <section className="wrap case-example" aria-label={`${project.title}, interactive`}><Visual /></section>
    {proof && <div className="wrap case-proof"><Proof item={proof} />{demos && <div className="case-demos"><Heading>{demos.title}</Heading><ul className="panel rise link-rows">{demos.links.map(({ label, href }) => <li key={href}><a href={href}>{label}<Arrow /></a></li>)}</ul></div>}</div>}
    <div className="wrap with-nav case-layout"><SideNav label="Case study sections" items={sections} /><div className="case-body prose"><Walkthrough project={project} />
      <section id="approach"><Heading>How I built it</Heading><Panel as="div" className="steps">{project.approach.map(([title, copy]) => <div className="approach-step" key={title}><h3>{title}</h3><p>{copy}</p></div>)}</Panel>
        {project.theme === 'inbound' && <Proof item={slackCard} className="proof-small" />}</section>
      {project.playbook && <section id="playbook"><Heading>{project.playbook.title}</Heading><dl className="playbook">{project.playbook.items.map(([term, copy]) => <div className="panel rise" key={term}><dt>{term}</dt><dd>{copy}</dd></div>)}</dl></section>}
      <section id="results"><Heading>{project.resultTitle}</Heading><p>{project.result}</p>{project.theme === 'reverse-icp' && <Shortlists />}{project.source ? <SiteLink href={project.source}>{`Read the ${project.title} build notes`}</SiteLink> : null}</section>
      <section id="next-step" className="case-next-step panel rise"><Heading>{project.nextStep[0]}</Heading><p>{project.nextStep[1]}</p><SiteLink href="/contact/" className="button">{project.contactLabel}</SiteLink>
        <p className="related" id="related-services">Related services</p><ul aria-labelledby="related-services">{relatedServices.map(service => <li key={service.id}><a className="chip" href={`/services/#${service.id}`}>{service.title}</a></li>)}</ul></section>
    </div></div>
    <div className="wrap next-wrap"><a className="next-project panel rise" href={`/work/${next.slug}/`}><div className="next-art" data-morph={`/work/${next.slug}/`}><Circuit theme={next.theme} bare /></div><span className="next-copy"><span>Next project</span><strong>{next.title}</strong><span className="next-short">{next.short}</span><span className="key"><Arrow /></span></span></a></div>
  </article>;
}
