import { instruments } from '@/data/scenes';
import { projectTools } from '@/data/tools';
import type { Project } from '@/data/types';
import { Dither } from '@/dither/dither';
import { Figure } from './live/rolling';
import { Mini } from './live/mini';
import { Panel } from './live/panel';
import { Arrow } from './primitives';

export function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  const href = `/work/${project.slug}/`, { scene } = instruments[project.theme];
  return <Panel className="project-card" data-category={project.group} data-tools={projectTools(project).map(tool => tool.id).join(' ')} data-wide={wide ? '' : undefined}>
    <div className="project-art field" data-morph={href} aria-hidden="true"><Dither scene={scene} cell={2} /><Mini theme={project.theme} /></div>
    <div className="project-text"><h2><a href={href}>{project.title}</a></h2><p>{project.description}</p>
      <dl className="figures">{project.facts.map(([value, label]) => <div key={label}><dt>{label}</dt><dd><Figure value={value} /></dd></div>)}</dl>
      <p className="project-stack"><span>{project.stack.join(', ')}</span><span className="key"><Arrow /></span></p></div>
  </Panel>;
}
