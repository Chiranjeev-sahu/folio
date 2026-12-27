import type { Project } from '@/data/types';
import { instruments } from '@/data/scenes';
import { Dither } from '@/dither/dither';

export function ProjectCard({ project }: { project: Project }) {
  const href = `/work/${project.slug}/`, { scene } = instruments[project.theme];
  return <article className="project-card" data-category={project.group}>
    <a className="project-art field" href={href} tabIndex={-1} aria-hidden="true"><Dither scene={scene} cell={2} /></a>
    <div className="project-text"><h2><a href={href}>{project.title}</a></h2><p>{project.description}</p><dl className="figures">{project.facts.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><p className="meta">{project.stack.join(', ')}</p></div>
  </article>;
}
