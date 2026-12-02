import type { Project } from '@/data/types';
import { SiteLink, Tags } from './primitives';
import { ProjectPreview } from './project-preview';

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const href = `/work/${project.slug}/`;
  return <article className={`project-card reveal ${index === 0 ? 'project-feature' : ''}`} data-category={project.theme}><SiteLink href={href} className="project-image-link"><ProjectPreview theme={project.theme} /></SiteLink><div className="project-card-copy"><span className="project-category">{project.category}</span><h3><SiteLink href={href}>{project.title}</SiteLink></h3><p>{project.description}</p><Tags project={project} /></div></article>;
}
