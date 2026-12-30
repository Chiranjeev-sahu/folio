import { Eye } from '@phosphor-icons/react/dist/ssr/Eye';
import { HandPalm } from '@phosphor-icons/react/dist/ssr/HandPalm';
import { MagnifyingGlass } from '@phosphor-icons/react/dist/ssr/MagnifyingGlass';
import { person } from '@/data/content';
import { Panel } from '@/components/live/panel';
import { PageShell } from '@/components/page-shell';
import { ToolRow } from '@/components/home-sections';
import { Untangle } from '@/components/live/untangle';
import { Arrow, PageIntro, SiteLink } from '@/components/primitives';
import { Heading } from '@/components/words';
import { pageMetadata, StructuredData } from '@/lib/seo';
const title = 'About Chiranjeev';
const description = 'Meet Chiranjeev Kumar Sahu. A freelance GTM engineer who likes breaking messy processes into useful, dependable systems.';
export const metadata = pageMetadata('/about/', title, description);
const principles = [
  { Icon: MagnifyingGlass, name: 'Understand before building', copy: 'Get to the part that’s actually causing the problem before choosing a tool.' },
  { Icon: Eye, name: 'Keep the reasoning visible', copy: 'A useful answer should come with a source and a clear reason to trust it.' },
  { Icon: HandPalm, name: 'Leave room for judgment', copy: 'Automate the repetitive steps. Keep a person involved where the decision matters.' },
];
/* What the job covers, each with a build that shows it. */
const builds = [
  { need: 'Finding who to sell to, and why now', what: 'Research tools that check each account and keep the source beside the answer.', href: '/work/ai-gtm-engine/', label: 'AI GTM Engine' },
  { need: 'Reaching out with something true to say', what: 'Outbound systems that go from a list of companies to verified contacts and drafts a person reviews.', href: '/work/ai-powered-outbound/', label: 'AI-Powered Outbound System' },
  { need: 'Answering the people who come to you', what: 'Inbound workflows that score a new lead, update the CRM and put the decision in front of a rep.', href: '/work/speed-to-lead/', label: 'Speed-to-Lead' },
];
export default function AboutPage() {
  return <><PageShell active="About"><div className="wrap intro-split"><PageIntro description="I’m Chiranjeev Kumar Sahu, a freelance GTM engineer. I build custom applications, AI research tools and outbound workflows for startup founders.">I like making the pieces work.</PageIntro><Untangle /></div>
    <section className="wrap about-story"><Heading>Give me a messy process. That’s where I like to start.</Heading><div className="prose"><p>I enjoy taking something scattered across tabs, spreadsheets, and manual steps, and working out how the pieces could fit together. That’s what draws me to GTM: there’s usually an interesting problem hiding underneath the busywork.</p><p>I start with how the work gets done today. What takes too long? What keeps getting missed? Which decisions need a person? Then I build around those answers, whether that means a research tool, an outbound system, or a better way to handle a new lead.</p><p>I built each system here end to end. On the research engine, that meant deciding what evidence qualifies an account. On the inbound workflow, it meant tracing a rep’s Slack click all the way back to the right HubSpot deal.</p><SiteLink href="/work/">See how that shows up in the work</SiteLink></div></section>
    <section className="wrap about-job"><div className="rise"><Heading>What a GTM engineer does</Heading><p className="lede">GTM is short for go-to-market: finding the right companies, reaching them and handling the ones that reach you. I build the software behind that work.</p></div>
      <Panel as="div" className="job-rows"><ul>{builds.map(({ need, what, href, label }) => <li key={href}><a href={href}><h3>{need}</h3><p>{what}</p><span className="job-build">{label}<Arrow /></span></a></li>)}</ul></Panel></section>
    <section className="wrap principles"><Heading>How I like to work</Heading><div className="principle-grid">{principles.map(({ Icon, name, copy }) => <Panel key={name}><span className="tool-tile" aria-hidden="true"><Icon weight="fill" /></span><h3>{name}</h3><p>{copy}</p></Panel>)}</div></section>
    <section className="wrap about-tools"><Panel as="div"><div><Heading>The stack follows the problem</Heading><p>Mostly Claude Code, Clay, n8n, HubSpot, Apollo and Python.</p></div><ToolRow /></Panel>
      <p className="about-elsewhere"><SiteLink href="/services/">See what I can build for you</SiteLink><SiteLink href="/hire-gtm-engineer/">Thinking of hiring a GTM engineer?</SiteLink><SiteLink href={person.linkedin}>Find me on LinkedIn</SiteLink></p></section>
  </PageShell><StructuredData route="/about/" title={title} description={description} /></>;
}
