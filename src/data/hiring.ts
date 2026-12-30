/* The copy for /hire-gtm-engineer/. Every number here comes from the case study it links to. */
export const signs = [
  { sign: 'Someone rebuilds the same list every week', what: 'Turn your targeting rules into a workflow that finds the accounts and shows why each one fits.', href: '/services/#account-sourcing', label: 'ICP & account sourcing' },
  { sign: 'The research is spread across twenty tabs', what: 'Bring it into one tool that keeps the source beside every answer.', href: '/services/#ai-research', label: 'AI research tools' },
  { sign: 'Your emails could have gone to anyone', what: 'Connect verified contacts to a sourced fact about their company, then to a draft someone can review.', href: '/services/#outbound', label: 'Outbound systems' },
  { sign: 'New leads wait while someone looks them up', what: 'Score the lead, update the CRM and put the decision in front of a rep.', href: '/services/#lead-routing', label: 'Inbound & CRM workflows' },
];
export const options = [
  { name: 'Freelance GTM engineer', fits: 'You have one workflow to build or fix, and someone on your team can own it afterwards.', watch: 'You depend on one person. Ask for documentation, and keep every account in your company’s name.' },
  { name: 'Full-time GTM engineer', fits: 'There’s something new to build or change every week, and you know what they’d work on first.', watch: 'It’s a hard role to interview for if nobody on the team has done the work.' },
  { name: 'Agency', fits: 'You want the campaigns run for you, with the sending and replies handled as well as the build.', watch: 'Agree who keeps the workflows and the data when the contract ends.' },
];
export const questions = [
  { ask: 'Can I trace an answer back to its source?', answer: 'My research engine saves the source with each finding. You can follow a buying signal back to where it came from and see why that person was picked.', href: '/work/ai-gtm-engine/', label: 'AI GTM Engine' },
  { ask: 'What happens to the bad records?', answer: 'They stop, and the reason is kept. My outbound build started with 50 companies and ended with 32 drafts. Each of the other 18 has a reason it was held back.', href: '/work/ai-powered-outbound/', label: 'AI-Powered Outbound System' },
  { ask: 'What happens when it runs twice?', answer: 'Speed-to-Lead matches companies by domain and people by email. A repeat submission updates the record that’s already there.', href: '/work/speed-to-lead/', label: 'Speed-to-Lead' },
  { ask: 'How do you know the signal is real?', answer: 'Check it against the losses too. Across 28 simulated deals, launching a new service looked like a buying signal until it turned up in five wins and five losses.', href: '/work/reverse-icp/', label: 'Reverse ICP' },
];
export const answers = [
  ['What does a GTM engineer do?', 'A GTM engineer builds the systems a company uses to find, reach and answer customers. That includes account research, contact data, outbound, lead routing and the CRM updates that connect them.'],
  ['Is that the same as RevOps?', 'They overlap. RevOps usually looks after the CRM, the process and the reporting. A GTM engineer builds the tools and automations that work with them.'],
  ['Which tools do you use?', 'Mostly Claude Code, Clay, n8n, HubSpot, Apollo and Python. I choose them after looking at the problem and at what your team already uses.'],
  ['Will anything be sent without us seeing it?', 'My outbound systems stop at a draft. A person on your team reads it and decides what goes out.'],
  ['What should I send you first?', 'Tell me what your team does by hand, which tools are involved and what a useful result would look like. A rough explanation is plenty.'],
];
