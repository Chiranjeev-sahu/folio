import type { ReactNode } from 'react';
import { projects } from '@/data/content';
import { projectTools } from '@/data/tools';
import { EngineFlow } from './live/engine-flow';
import { LeadCard } from './live/lead-card';
import { OutboundThreads } from './live/outbound-threads';
import { Panel } from './live/panel';
import { SignalStack } from './live/signal-stack';
import { WinRate } from './live/win-rate';
import { SiteLink } from './primitives';

/* Every project, each shown doing its job with the numbers from its own run. The home page and the work page
   both use these, so a project looks the same wherever it is previewed. */
const panels: { slug: string; look: string; visual: ReactNode }[] = [
  { slug: 'ai-gtm-engine', look: 'panel-wide field', visual: <EngineFlow /> },
  { slug: 'ai-powered-outbound', look: 'panel-large', visual: <OutboundThreads /> },
  { slug: 'reverse-icp', look: 'panel-small', visual: <WinRate /> },
  { slug: 'speed-to-lead', look: 'panel-small', visual: <LeadCard /> },
  { slug: 'buying-signal-engine', look: 'panel-large field', visual: <SignalStack /> },
];
export function ProjectPanels({ filterable = false }: { filterable?: boolean }) {
  const Title = filterable ? 'h2' : 'h3';
  return <div className={filterable ? 'panels' : 'wrap panels'} data-project-grid={filterable ? '' : undefined}>{panels.map(({ slug, look, visual }) => {
    const project = projects.find(item => item.slug === slug)!, { title, short, description } = project, href = `/work/${slug}/`;
    const filter = filterable ? { 'data-category': project.group, 'data-tools': projectTools(project).map(tool => tool.id).join(' ') } : {};
    return <Panel key={slug} className={filterable ? `${look} project-card` : look} {...filter}><div className="panel-text"><Title><a href={href}>{title}</a></Title><p>{slug === 'buying-signal-engine' ? description : short}</p><SiteLink href={href}>Read the case study</SiteLink></div>{visual}</Panel>;
  })}</div>;
}
