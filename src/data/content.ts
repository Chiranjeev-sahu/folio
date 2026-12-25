import type { Project } from './types';

export const person = {
  name: 'Chiranjeev Kumar Sahu', email: 'chiranjeevsahu1904@gmail.com',
  linkedin: 'https://www.linkedin.com/in/chiranjeev-sahu/'
};

export const projects: Project[] = [
  {
    slug: 'ai-gtm-engine', title: 'AI GTM Engine', short: 'A little less guesswork. A lot more evidence.',
    category: 'Research & qualification', theme: 'engine', group: 'research',
    description: 'From a company and a buying signal to a qualified contact, with the evidence to back it up.',
    stack: ['Python', 'SQLite', 'AI research', 'Data APIs'],
    facts: [['36', 'accounts examined'], ['30', 'leads exported'], ['10', 'outreach packages']],
    scope: 'Assessment project · November 2026 · Drafts only',
    intro: 'A lead is only useful when you can explain why it belongs on the list. I built an agent-operated research workflow and a Python evidence system to make that explanation part of every record.',
    problem: 'Account research tends to end in a spreadsheet that hides all the difficult decisions. Is this company eligible? Does the person still work there? Is the email independently verified? Is the signal actually recent? I wanted those questions answered before a lead could make the export.',
    approach: [
      ['Research with context', 'The research agent discovers dated account signals, screens company fit, and confirms a current decision-maker. Sources and uncertainties are saved as the work happens.'],
      ['Find, then independently verify', 'Finding an address and verifying it are separate steps. The verifier must differ from the finder. Failed addresses lead to another eligible contact; conflicting verdicts remain visible.'],
      ['Keep a durable evidence record', 'A small Python and SQLite bookkeeper stores append-only observations, explains missing evidence, and saves portable research snapshots. Research can resume from files rather than chat memory.'],
      ['Qualify before ranking', 'Company fit, a current contact, an independently verified exact email, and a recent sourced signal are required. Scoring then ranks the eligible accounts, rather than compensating for missing evidence.']
    ],
    result: 'The frozen 2 November sample examined 36 accounts and exported 30 leads. The highest-ranked ten received an account brief, three email drafts, a LinkedIn note, and a call opener. The output also preserves accounts that were pending or excluded, with reasons.',
    limits: 'This was an assessment build, not a paid client deployment. Research is agent-operated; Python alone does not discover prospects. Outreach was not sent. The 100-lead monthly capacity and cost figures in the original planning model were projections, not measured production results.',
    decisions: ['Keep missing evidence as an explicit gap.', 'Preserve failed attempts and conflicting verdicts.', 'Export reproducibly from a fixed record and date.'],
    source: '', video: 'https://www.loom.com/share/14e7b4919c004608b7c2f4c739772b7b',
    steps: ['Discover signals', 'Screen accounts', 'Confirm people', 'Verify email', 'Qualify & export']
  },
  {
    slug: 'ai-powered-outbound', title: 'AI-Powered Outbound System', short: 'Better outbound starts before the first email.',
    category: 'Outbound systems', theme: 'outbound', group: 'outbound',
    description: 'A focused pipeline from ICP sourcing to verified founder contacts and fact-based email drafts.',
    stack: ['Apollo', 'Clay', 'AI personalisation', 'HubSpot'],
    facts: [['46', 'target companies'], ['34/35', 'emails verified valid'], ['32', 'contacts & drafts synced']],
    scope: 'Self-directed project · CRM sandbox · No emails sent',
    intro: 'I connected account selection, company context, founder discovery, email verification, and personalisation. The important part was deciding which records should never reach the CRM.',
    problem: 'A broad company filter is not an ICP. A found email is not a verified contact. And a personalised opener is not useful if it cannot point to a real company fact. This project joins those separate quality checks into one inspectable outbound workflow.',
    approach: [
      ['Start with the list', 'Apollo surfaced the initial companies. I audited the websites and removed non-software businesses, acquired companies, and stale founder targets. Fifty saved companies became 46 relevant accounts.'],
      ['Enrich the company and person', 'Clay gathered product context for all 46 companies, found founders for 38, and returned 35 email addresses through its waterfall. Each stage retained a visible output.'],
      ['Give personalisation a factual anchor', 'Structured output requires a company fact, its source, and an opener. Thirty-two of 34 verified rows generated a usable draft. The other two were withheld because the evidence was too thin.'],
      ['Carry the context into HubSpot', 'The final 32 records became Companies, Contacts, associations, and sandbox Deals. Verification status and the full email draft were stored with the contact.']
    ],
    result: 'The finished sample contains 32 verified founder contacts with fact-based openers and full email drafts, connected to 32 companies in HubSpot. One invalid address was quarantined and two thin-evidence drafts were withheld.',
    limits: 'The 34/35 verification result belongs to this sample. This build prepared drafts and CRM records; it did not run a live campaign or measure replies or revenue. Sandbox Deal amounts are test values.',
    decisions: ['Audit source data before enrichment spend.', 'Require a company fact before writing an opener.', 'Withhold weak records instead of lowering the bar.'],
    source: 'https://lake-afternoon-ad1.notion.site/3eee6193e43981a4bee4fe5904419b8c',
    video: 'https://www.loom.com/share/b126349cd29a4f8187c9ae0c4026efe0',
    steps: ['Source ICP', 'Enrich context', 'Find founders', 'Verify email', 'Draft & sync']
  },
  {
    slug: 'reverse-icp', title: 'Reverse ICP', short: 'Which buying situations should sales look for?',
    category: 'Targeting strategy', theme: 'reverse-icp', group: 'research',
    description: 'Work backward from wins and losses to uncover buying situations, then research accounts that match them.',
    stack: ['Codex', 'Multi-agent research', 'Python'],
    facts: [['3', 'case investigations'], ['11', 'accounts in the Reonic comparison'], ['2', 'Reonic targeting plays']],
    scope: 'GTM research workflow · December 2026',
    intro: 'I built a Codex workflow that reads deal history, asks what was happening when customers decided to buy or stay put, and turns the strongest explanations into targeting plays a sales team can use.',
    problem: 'An ideal customer profile can tell you which companies fit your market and still leave you with an undifferentiated list. I wanted the shortlist to explain what had changed at each company, how it related to the product, and what sales could ask in a first conversation.',
    approach: [
      ['Compare wins and losses', 'The historical researcher reads deal notes for operating changes, timing, objections, and reasons people stayed with an existing tool.'],
      ['Challenge the first explanation', 'An independent reviewer checks counterexamples and dates. In the Reonic investigation, launching a new service was too broad. Two more useful situations were changes in survey-to-quote handoffs and retrofit programmes that required records for each property.'],
      ['Take the plays into the market', 'Scouts look for dated examples and documented responsibilities. Each account gets source links, a discovery question, and any unresolved blocker such as a mandated portal or an existing tool.'],
      ['Make the work reusable', 'The case viewer exposes the decisions and evidence. Targeting plays can be exported as JSON and passed into a later buying-signal investigation.']
    ],
    result: 'In the Reonic comparison, both shortlists drew from the same 11 companies. All three picks from the targeting plays had a dated operating situation relevant to Reonic. The three picks from the broad profile gave the researcher leads to investigate further. The same workflow also produced separate investigations for Vanta and Gorgias.',
    limits: 'The Reonic comparison measures evidence available for a discovery conversation within one account pool. Public sources can establish an operating change. Workflow friction, purchasing authority, and buying intent still need to be confirmed with the account.',
    decisions: ['Ask a separate reviewer to test the buying hypothesis.', 'Check when a change happened and who owns the work.', 'Carry blockers and open questions into the account export.'],
    source: '', video: '',
    steps: ['Read deal history', 'Challenge patterns', 'Write targeting plays', 'Research accounts', 'Export findings'],
    demos: {
      title: 'Explore the targeting plays and account evidence',
      links: [
        { label: 'Open the Reonic investigation', href: '/demos/reverse-icp/index.html' },
        { label: 'Open the Vanta investigation', href: '/demos/reverse-icp/index.html?case=vanta' },
        { label: 'Open the Gorgias investigation', href: '/demos/reverse-icp/index.html?case=gorgias' }
      ]
    },
    relatedService: 'account-sourcing'
  },
  {
    slug: 'buying-signal-engine', title: 'Buying Signal Intelligence Engine', short: 'What changed, and is it time to reach out?',
    category: 'Buying-signal monitoring', theme: 'buying-signals', group: 'research',
    description: 'Find account changes that matter to a product, save open questions, and revisit outreach decisions as evidence changes.',
    stack: ['Codex', 'Python', 'Public-source research'],
    facts: [['30', 'organizations reviewed'], ['11', 'worth an initial conversation'], ['8', 'under investigation']],
    scope: 'Account research and monitoring · December 2026',
    intro: 'I built an agent-operated research workflow and a Python ledger that carry account decisions from one run to the next. Each recommendation records what changed, how it connects to the product, and what to ask before going further.',
    problem: 'A job posting, expansion announcement, or technology change can be worth investigating. The hard part is knowing what the event means for this seller and remembering what still needs to be checked when the next update arrives.',
    approach: [
      ['Start from the product', 'Give the agent a website, product brief, or Reverse ICP targeting play. It uses that context to decide which changes at potential buyers are worth investigating.'],
      ['Investigate the account', 'Codex scouts look for dated evidence in hiring, engineering posts, disclosures, and procurement. The reviewing agent checks how the change relates to the product and looks for evidence that weakens the case.'],
      ['Save the decision and next question', 'The Python ledger validates and stores the evidence, the outreach decision, and the question a later check should answer. The feed shows why cases moved forward, stayed open, or were dismissed.'],
      ['Reopen cases when evidence changes', 'A new run picks up saved questions and records the evidence behind any decision change. The Stream replay makes that change visible across two dated runs.']
    ],
    result: 'The North.cloud case reviewed 30 organizations and identified 11 worth an initial conversation. In the Stream replay, an August hiring notice suggested a planned cloud migration. A December engineering post documented the migration in progress and gave the agent enough context to recommend an exploratory conversation about costs across cloud providers.',
    limits: 'Recommendations are starting points for discovery. The feed preserves source dates and unanswered questions so a reviewer can judge the recommendation and check what has changed since the saved run.',
    decisions: ['Ground each signal in a specific product connection.', 'Save one question to pursue when a case stays open.', 'Record what new evidence changed the outreach decision.'],
    source: '', video: '',
    steps: ['Read product context', 'Find candidate signals', 'Review evidence', 'Save decisions', 'Recheck open cases'],
    demos: {
      title: 'Follow a signal from first clue to outreach decision',
      links: [
        { label: 'Open the North.cloud signal feed', href: '/demos/buying-signal-engine/live.html' },
        { label: 'Read the August Stream replay', href: '/demos/buying-signal-engine/replay-august.html' },
        { label: 'Read the December Stream replay', href: '/demos/buying-signal-engine/replay-december.html' }
      ]
    },
    relatedService: 'ai-research'
  },
  {
    slug: 'speed-to-lead', title: 'Speed-to-Lead', short: 'A new lead. A clear next step.',
    category: 'Inbound operations', theme: 'inbound', group: 'inbound',
    description: 'From a form submission to enriched CRM records and a signed Slack decision, in one connected workflow.',
    stack: ['Tally', 'Apollo', 'n8n', 'HubSpot', 'Slack'],
    facts: [['49', 'workflow nodes'], ['7', 'scoring fixtures'], ['1', 'connected handoff']],
    scope: 'Self-directed project · Sandbox records · Paused sequencing',
    intro: 'Inbound routing should give a sales rep enough context to act. I connected the intake form, enrichment, deterministic scoring, associated CRM records, and a Slack approval step.',
    problem: 'A form notification leaves someone to research the company, decide fit, find an owner, update the CRM, and figure out the next action. That manual handoff is the part this workflow handles.',
    approach: [
      ['Normalize the actual form payload', 'Tally sends an array of fields rather than a flat lead object. The workflow unwraps those fields and combines them with Apollo firmographics. If enrichment misses, it can continue with the form data.'],
      ['Score with inspectable rules', 'A deterministic rubric assigns fit and territory. Borderline records can be marked for manual review. The documented scorer was checked against seven fixtures.'],
      ['Create connected CRM records', 'Company and Contact records are matched by domain and email. The workflow associates those with a Deal carrying fit, territory, and routing context.'],
      ['Let a person choose the next step', 'A Slack card shows the lead and offers qualify or disqualify actions. The button payload is signed so a modified Deal ID is rejected. Qualified leads can be staged in a paused campaign.']
    ],
    result: 'The documented sandbox run exercised intake, enrichment, scoring, CRM associations, Slack dispatch, and both decision paths. Duplicate company and contact submissions update existing records. The campaign enrollment step was demonstrated with sending paused.',
    limits: 'This is a sandbox demonstration. It does not establish an SLA or a production conversion lift. The campaign has no connected mailbox, and no outreach was sent.',
    decisions: ['Keep routing rules deterministic.', 'Sign the identifier used by Slack actions.', 'Keep CRM processing independent of Slack notification failures.'],
    source: 'https://lake-afternoon-ad1.notion.site/3d0e6193e43981bc94a5cad4bb61c7ad',
    video: 'https://www.loom.com/share/169a2f7969f341288ce2e619f10b8f09',
    steps: ['Capture form', 'Enrich company', 'Score & route', 'Write CRM', 'Decide in Slack']
  }
];

const featuredSlugs = ['ai-gtm-engine', 'ai-powered-outbound', 'reverse-icp'];
export const featuredProjects = projects.filter(project => featuredSlugs.includes(project.slug));

export const library = [
  ['Waterfall Enrichment', 'Email enrichment with a strict CRM gateway.', '3efe6193e43981e49b59d93198feec9b'],
  ['Job Posting Intent Engine', 'Turn hiring signals into sourced contact research.', '3d0e6193e43981bd8c01e52c7655931c'],
  ['CRM Hygiene', 'Audit records, normalize titles, and handle duplicates.', '3d0e6193e4398108b7e5ef3d93389238'],
  ['Closed-Won Lookalikes', 'Find similar accounts after a customer win.', '3d0e6193e43981589e56e3f4e2a6148f'],
  ['GTM Intelligence Engine', 'An account research and review workbench.', '3eee6193e4398173bb68e3727a9d86a9'],
  ['Agentic Revenue OS', 'Custom inbound routing with an audit trail.', '3eee6193e43981e58ba4dfbc730951f1'],
  ['Competitor Battlecards', 'Research competitors and track changes.', '3cfe6193e43981d99276db0e0648ffbb'],
  ['Human-in-the-Loop Sales', 'Draft, review, revise, and approve sales replies.', '3cfe6193e439813eb8dad4484fca8291'],
  ['Internship Hunter', 'Scheduled research and reviewable outreach drafts.', '3cfe6193e43981deb535e9d6a44bae65'],
  ['Maps to Sheets', 'A reusable website contact extraction demo.', '3cfe6193e4398191a559f08b9878b89c']
];
