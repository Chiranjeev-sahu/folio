import { PageShell } from '@/components/page-shell';
import { Engraving } from '@/dither/dither';
import { PageIntro, SiteLink } from '@/components/primitives';
import { pageMetadata, StructuredData } from '@/lib/seo';
const title = 'About Chiranjeev';
const description = 'Meet Chiranjeev Kumar Sahu. A freelance GTM engineer who likes breaking messy processes into useful, dependable systems.';
export const metadata = pageMetadata('/about/', title, description);
export default function AboutPage() {
  return <><PageShell active="About"><PageIntro description="I’m Chiranjeev Kumar Sahu, a freelance GTM engineer. I build custom applications, AI research tools and outbound workflows for startup founders.">I like making the pieces work.</PageIntro>
    <section className="band field" aria-hidden="true"><Engraving focus={[.9, .28]} zoom={1.7} /></section>
    <section className="wrap about-story"><h2>Give me a messy process. That’s where I like to start.</h2><div className="prose"><p>I enjoy taking something scattered across tabs, spreadsheets, and manual steps, and working out how the pieces could fit together. That’s what draws me to GTM: there’s usually an interesting problem hiding underneath the busywork.</p><p>I start with how the work gets done today. What takes too long? What keeps getting missed? Which decisions need a person? Then I build around those answers, whether that means a research tool, an outbound system, or a better way to handle a new lead.</p><p>I built each system here end to end. On the research engine, that meant deciding what evidence qualifies an account. On the inbound workflow, it meant tracing a rep’s Slack click all the way back to the right HubSpot deal.</p><SiteLink href="/work/">See how that shows up in the work</SiteLink></div></section>
    <section className="wrap principles"><h2>How I like to work</h2><div><article><h3>Understand before building</h3><p>Get to the part that’s actually causing the problem before choosing a tool.</p></article><article><h3>Keep the reasoning visible</h3><p>A useful answer should come with a source and a clear reason to trust it.</p></article><article><h3>Leave room for judgment</h3><p>Automate the repetitive steps. Keep a person involved where the decision matters.</p></article></div></section>
  </PageShell><StructuredData route="/about/" title={title} description={description} /></>;
}
