import { PageShell } from '@/components/page-shell';
import { SiteLink } from '@/components/primitives';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata('/404.html', 'Page not found', 'Find your way back to Chiranjeev’s portfolio.');
export default function NotFound() {
  return <PageShell><section className="page-intro"><p className="page-label">404</p><h1>A small<br /><em>wrong turn.</em></h1><p>This page isn’t here. The projects are.</p><SiteLink href="/work/" className="button primary">Explore the work</SiteLink></section></PageShell>;
}
