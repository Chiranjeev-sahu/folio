import { projects, library } from '@/data/content';
import { PageShell } from '@/components/page-shell';
import { PageIntro, Arrow } from '@/components/primitives';
import { ProjectCard } from '@/components/project-card';
import { pageMetadata, StructuredData } from '@/lib/seo';
const title = 'GTM Engineering Projects';
const description = 'Explore GTM engineering projects across account research, outbound systems, enrichment, and inbound routing.';
export const metadata = pageMetadata('/work/', title, description);
export default function WorkPage() {
  return <><PageShell active="Work"><PageIntro label="GTM engineering projects" description="Explore account research, buying-signal intelligence, outbound systems and inbound routing. Follow the evidence, decisions and workflows behind each build.">GTM systems<br /><em>I’ve built</em></PageIntro><section className="section work-index"><h2 className="sr-only">Featured projects</h2><div className="filter-bar" aria-label="Filter projects"><button data-filter="all" aria-pressed="true">All work</button><button data-filter="research" aria-pressed="false">Research</button><button data-filter="outbound" aria-pressed="false">Outbound</button><button data-filter="inbound" aria-pressed="false">Inbound</button></div><p className="sr-only" data-filter-status aria-live="polite">Showing all {projects.length} projects</p><div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div></section><section className="section project-library"><h2>More from<br /><em>the workbench.</em></h2><p>Supporting builds and experiments, documented in Notion.</p><div className="library-grid">{library.map(([name, copy, id]) => <a href={`https://www.notion.so/${id}`} target="_blank" rel="noopener noreferrer" key={id}><h3>{name}<Arrow /></h3><p>{copy}</p><span>Open project notes</span></a>)}</div></section></PageShell><StructuredData route="/work/" title={title} description={description} /></>;
}
