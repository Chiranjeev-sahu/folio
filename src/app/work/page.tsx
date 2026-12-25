import { projects, library } from '@/data/content';
import { PageShell } from '@/components/page-shell';
import { PageIntro, Arrow } from '@/components/primitives';
import { ProjectCard } from '@/components/project-card';
import { pageMetadata, StructuredData } from '@/lib/seo';
const title = 'GTM Engineering Projects';
const description = 'Explore GTM engineering projects across account research, outbound systems, enrichment, and inbound routing.';
export const metadata = pageMetadata('/work/', title, description);
export default function WorkPage() {
  return <><PageShell active="Work"><PageIntro description="Explore account research, buying-signal intelligence, outbound systems and inbound routing. Follow the evidence, decisions and workflows behind each build.">Systems with something to show.</PageIntro>
    <section className="wrap work-index" aria-label="Projects"><div className="filter-bar" role="group" aria-label="Filter projects"><button data-filter="all" aria-pressed="true">All work</button><button data-filter="research" aria-pressed="false">Research</button><button data-filter="outbound" aria-pressed="false">Outbound</button><button data-filter="inbound" aria-pressed="false">Inbound</button></div><p className="sr-only" data-filter-status aria-live="polite">Showing all {projects.length} projects</p>
      <div className="project-grid">{projects.map(project => <ProjectCard key={project.slug} project={project} />)}</div></section>
    <section className="wrap project-library"><div><h2>More builds and experiments</h2><p className="lede">Smaller projects, documented in Notion.</p></div><ul className="library-grid">{library.map(([name, copy, id]) => <li key={id}><a href={`https://www.notion.so/${id}`} target="_blank" rel="noopener noreferrer"><h3>{name}<Arrow out /></h3><p>{copy}</p></a></li>)}</ul></section>
  </PageShell><StructuredData route="/work/" title={title} description={description} /></>;
}
