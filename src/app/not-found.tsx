import { projects } from '@/data/content';
import { PageShell } from '@/components/page-shell';
import { Arrow, SiteLink } from '@/components/primitives';
import { Words } from '@/components/words';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata('/404.html', 'Page not found', 'This address doesn’t lead anywhere on Chiranjeev’s portfolio.');
export default function NotFound() {
  return <PageShell><section className="wrap case-hero lost"><div>
    <h1 className="opening-words"><Words>No signal here.</Words></h1><p className="case-deck">This address doesn’t lead anywhere. The page may have moved, or the link has a typo.</p>
    <div className="actions"><SiteLink href="/" className="button">Go to the homepage</SiteLink><SiteLink href="/work/">See the work</SiteLink></div></div><div className="lost-art"><img src="/assets/blocks/loose-piece.webp" width="1440" height="1440" alt="" /></div></section>
    <section className="wrap lost-links"><h2>Or go straight to a project</h2><ul className="panel link-rows">{projects.map(project => <li key={project.slug}><a href={`/work/${project.slug}/`}>{project.title}<Arrow /></a></li>)}</ul></section></PageShell>;
}
