import { projects } from '@/data/content';
import { Dither } from '@/dither/dither';
import { PageShell } from '@/components/page-shell';
import { Arrow, ButtonFace, SiteLink } from '@/components/primitives';
import { Words } from '@/components/words';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata('/404.html', 'Page not found', 'This address doesn’t lead anywhere on Chiranjeev’s portfolio.');
export default function NotFound() {
  return <PageShell overField><section className="lost field" data-field-top=""><Dither scene="dish" className="case-art" /><div className="wrap">
    <h1 className="opening-words"><Words>No signal here.</Words></h1><p className="case-deck">This address doesn’t lead anywhere. The page may have moved, or the link has a typo.</p>
    <div className="actions"><SiteLink href="/" className="button">Go to the homepage</SiteLink><a className="button quiet" href="/work/"><ButtonFace>See the work</ButtonFace></a></div></div></section>
    <section className="wrap lost-links"><h2>Or go straight to a project</h2><ul className="panel link-rows">{projects.map(project => <li key={project.slug}><a href={`/work/${project.slug}/`}>{project.title}<Arrow /></a></li>)}</ul></section></PageShell>;
}
