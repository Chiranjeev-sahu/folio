import { projects, library } from '@/data/content';
import { tools } from '@/data/tools';
import { Panel } from '@/components/live/panel';
import { PageShell } from '@/components/page-shell';
import { PageIntro, Arrow, ButtonFace, SiteLink } from '@/components/primitives';
import { ProjectCard } from '@/components/project-card';
import { Heading } from '@/components/words';
import { pageMetadata, StructuredData } from '@/lib/seo';
const title = 'GTM Engineering Projects';
const description = 'Explore GTM engineering projects across account research, outbound systems, enrichment, and inbound routing.';
export const metadata = pageMetadata('/work/', title, description);
const groups = [['all', 'All work'], ['research', 'Research'], ['outbound', 'Outbound'], ['inbound', 'Inbound']];
export default function WorkPage() {
  return <><PageShell active="Work"><PageIntro description="GTM engineering projects in account research, buying signals, outbound and inbound routing. Follow the evidence, the decisions and the workflow behind each one.">Systems with something to show.</PageIntro>
    <section className="wrap work-index" aria-label="Projects">
      <div className="filter-bar"><div className="segments" role="group" aria-label="Filter projects"><span className="segments-thumb" aria-hidden="true" />{groups.map(([id, name]) => <button type="button" data-filter={id} aria-pressed={id === 'all'} key={id}>{name}</button>)}</div>
        <div className="tool-filter" role="group" aria-label="Filter by tool">{tools.map(({ id, name, file }) => <button type="button" className="chip" data-tool={id} aria-pressed="false" key={id}><img src={`/assets/tools/${file}`} width="18" height="18" alt="" />{name}</button>)}</div>
        <p className="filter-status" data-filter-status aria-live="polite">Showing {projects.length} projects</p></div>
      <div className="project-grid" data-project-grid="">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} wide={index === 0} />)}</div>
      <div className="panel empty-state" data-filter-empty="" hidden><div className="empty-cells" aria-hidden="true">{Array.from({ length: 24 }, (_, index) => <i key={index} style={{ '--i': index }} />)}</div>
        <div><h2 data-filter-reason="">Nothing here matches yet.</h2><p>Try another combination, or tell me what you had in mind. It may be something I can build.</p><div className="actions"><button type="button" className="button" data-filter-reset=""><ButtonFace>Show all work</ButtonFace></button><SiteLink href="/contact/">Ask about your workflow</SiteLink></div></div></div>
    </section>
    <section className="wrap project-library"><div><Heading>More builds and experiments</Heading><p className="lede">Smaller projects, documented in Notion.</p></div>
      <Panel as="div" className="library-panel"><ul className="library-grid">{library.map(([name, copy, id]) => <li key={id}><a href={`https://www.notion.so/${id}`} target="_blank" rel="noopener noreferrer"><h3>{name}</h3><p>{copy}</p><Arrow out /></a></li>)}</ul></Panel></section>
  </PageShell><StructuredData route="/work/" title={title} description={description} /></>;
}
