import { PageShell } from '@/components/page-shell';
import { Hero, ExpertiseLine, SelectedWork, HomeServices, ToolsSection, AboutStrip } from '@/components/home-sections';
import { pageMetadata, StructuredData } from '@/lib/seo';
const title = 'GTM systems, built around your work';
const description = 'Chiranjeev Kumar Sahu builds custom GTM applications, outbound systems, and AI research tools for startup founders.';
export const metadata = pageMetadata('/', title, description);
export default function HomePage() {
  return <><PageShell><Hero /><ExpertiseLine /><SelectedWork /><HomeServices /><ToolsSection /><AboutStrip /></PageShell><StructuredData route="/" title={title} description={description} /></>;
}
