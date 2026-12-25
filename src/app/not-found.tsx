import { PageShell } from '@/components/page-shell';
import { SiteLink } from '@/components/primitives';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata('/404.html', 'Returning home', 'Return to Chiranjeev’s portfolio.');
export default function NotFound() {
  return <>
    <script dangerouslySetInnerHTML={{ __html: "if (window.location.pathname !== '/') window.location.replace('/' + window.location.search + window.location.hash);" }} />
    <noscript><meta httpEquiv="refresh" content="0;url=/" /></noscript>
    <PageShell><section className="page-intro wrap"><h1>Taking you home.</h1><p className="lede">You’ll be at the portfolio in a moment.</p><SiteLink href="/" className="button">Go to homepage</SiteLink></section></PageShell>
  </>;
}
