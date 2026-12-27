import type { Project } from './types';

export const person = {
  name: 'Chiranjeev Kumar Sahu', email: 'chiranjeevsahu1904@gmail.com',
  linkedin: 'https://www.linkedin.com/in/chiranjeev-sahu/'
};

export const projects = [
  {
    "slug": "ai-gtm-engine",
    "title": "AI GTM Engine",
    "short": "I built a research engine to answer two questions for each account. Who should we contact, and why now?",
    "category": "Research & qualification",
    "theme": "engine",
    "group": "research",
    "description": "An AI agent researched 36 accounts. My qualification engine exported 30 leads, each with a current decision-maker, an independently verified email and a dated buying signal.",
    "stack": [
      "Python",
      "SQLite",
      "AI research",
      "Data APIs"
    ],
    "facts": [
      [
        "36",
        "accounts researched"
      ],
      [
        "30",
        "leads qualified"
      ],
      [
        "10",
        "account briefs prepared"
      ]
    ],
    "intro": "The agent finds evidence across company and contact sources. I wrote the Python rules that decide when there’s enough evidence to put a lead on the shortlist. SQLite keeps the research behind that decision, down to the exact address each provider checked.",
    "approach": [
      [
        "Start with a reason to reach out.",
        "The agent looks for a dated buying signal, checks the company against the targeting criteria and confirms who currently holds the relevant role. It saves the source alongside each finding."
      ],
      [
        "Check the exact email twice.",
        "One provider finds an address. A different provider verifies that same address. If it fails, the agent can pursue another decision-maker at the company. Both the failed check and any conflicting verdicts stay in the record."
      ],
      [
        "Save enough to resume the work.",
        "Each observation becomes a new entry in SQLite. A portable snapshot preserves the sources, previous attempts and outstanding questions so the next research session can pick up at the missing evidence."
      ],
      [
        "Decide eligibility before priority.",
        "Only accounts that pass all four checks enter ranking. A pending or excluded account keeps its reason. Using the same saved research and evaluation date reproduces the export."
      ]
    ],
    "result": "For each of the ten highest-ranked accounts, the engine produced an account brief, three email drafts, a LinkedIn note and a call opener. A founder reviewing the shortlist can follow the buying signal back to its source and see why that particular person was selected.",
    "nextStep": [
      "Which signals matter in your market?",
      "I can turn those signals into a shortlist your team can inspect account by account."
    ],
    "source": "",
    "video": "https://www.loom.com/share/14e7b4919c004608b7c2f4c739772b7b",
    "resultTitle": "What the top ten received",
    "contactLabel": "Discuss account research"
  },
  {
    "slug": "ai-powered-outbound",
    "title": "AI-Powered Outbound System",
    "short": "From 50 companies in Apollo to 32 verified founder contacts with company-specific email drafts in HubSpot.",
    "category": "Outbound systems",
    "theme": "outbound",
    "group": "outbound",
    "description": "I connected Apollo, Clay and HubSpot to prepare founder outreach. Each of the 32 contacts delivered to the CRM had a verified address and a draft built around a sourced company fact.",
    "stack": [
      "Apollo",
      "Clay",
      "AI personalisation",
      "HubSpot"
    ],
    "facts": [
      [
        "46",
        "target companies"
      ],
      [
        "34",
        "valid founder emails"
      ],
      [
        "32",
        "drafts synced to HubSpot"
      ]
    ],
    "intro": "I designed the outbound workflow around what someone needs when they open a contact in HubSpot. They should know which company the founder runs, whether the address is valid and what makes the first email relevant. Those requirements determined what I collected in Clay and which rows I synced.",
    "approach": [
      [
        "Audit the account list.",
        "I checked websites, business type, acquisition status and founder relevance for the 50 companies saved in Apollo. That narrowed the list to 46 software companies before enrichment. The four exclusions were a jet charter business and three acquired companies whose founders were no longer the right targets."
      ],
      [
        "Find the founder and verify the address.",
        "Clay gathered product context for all 46 companies and identified founders at 38. The email waterfall returned 35 addresses. ZeroBounce cleared 34 and flagged one address to keep out of HubSpot."
      ],
      [
        "Give the writer a fact it can cite.",
        "I required the AI to return a company fact, its source and an opening line as structured data. For Ballerine, the opener referenced AI merchant-risk scoring in its business verification product. That fact anchored the full email. Two verified contacts still needed better research. The workflow held those rows and passed the other 32."
      ],
      [
        "Write the handoff into HubSpot.",
        "For each approved row, the integration linked the Company, Contact and Deal. I added custom contact properties for verification status and the full draft. Matching companies by domain and contacts by email lets the sync update them in place on a rerun."
      ]
    ],
    "result": "A rep can open a founder’s contact, read the proposed email and move directly to the associated company or deal. The Clay table retains the research behind the opener and shows which contacts need more work.",
    "nextStep": [
      "Build your outbound queue.",
      "I can connect your account sources to HubSpot and define what a contact and draft need before they sync."
    ],
    "source": "https://lake-afternoon-ad1.notion.site/3eee6193e43981a4bee4fe5904419b8c",
    "video": "https://www.loom.com/share/b126349cd29a4f8187c9ae0c4026efe0",
    "resultTitle": "Inside the CRM",
    "contactLabel": "Discuss outbound automation"
  },
  {
    "slug": "speed-to-lead",
    "title": "Speed-to-Lead",
    "short": "A rep can qualify an inbound lead in Slack. The decision updates the right HubSpot deal and moves an approved lead into follow-up.",
    "category": "Inbound operations",
    "theme": "inbound",
    "group": "inbound",
    "description": "I built a 49-node n8n workflow that scores Tally submissions, updates HubSpot and puts the qualification decision in Slack. Repeat submissions match back to the existing company and contact.",
    "stack": [
      "Tally",
      "Apollo",
      "n8n",
      "HubSpot",
      "Slack"
    ],
    "facts": [
      [
        "49",
        "workflow nodes"
      ],
      [
        "7",
        "scoring test cases"
      ],
      [
        "2",
        "decision paths tested"
      ]
    ],
    "intro": "By the time a rep sees the Slack card, the workflow has already researched the company, assessed fit and recorded the territory in HubSpot. I built the handoff in both directions so the rep’s decision travels back to the deal that prompted it.",
    "approach": [
      [
        "Turn a submission into a lead.",
        "Tally sends an array of form fields. I mapped them into one lead record and added company data from Apollo. When Apollo has no match, the workflow continues with the details the prospect supplied."
      ],
      [
        "Make routing explainable.",
        "Fixed weights produce a fit score from 0 to 100. Region and company size determine territory, which maps to a HubSpot owner. One submission scored 25 and went to manual review. All seven scoring tests passed."
      ],
      [
        "Match the CRM records before writing.",
        "The workflow matches companies by domain and people by email, updating existing records on repeat submissions. It links both to a deal carrying the fit assessment, territory and routing decision. A Slack delivery failure leaves that CRM work intact."
      ],
      [
        "Tie the Slack action to the deal.",
        "I signed the deal ID in each button with HMAC-SHA256. The handler rejects an altered ID. Approval marks the deal qualified and stages the lead in Smartlead. Disqualification moves the deal to Closed Lost."
      ]
    ],
    "result": "I took submissions from Tally through to both Slack decisions, checked the resulting deal updates and verified that a repeat submission updated the existing company and contact. On the approval path, I confirmed the lead arrived in Smartlead with its score, territory and source.",
    "nextStep": [
      "Route inbound to the right owner.",
      "I can map your territories, qualification rules and rep approvals into the workflow behind your form."
    ],
    "source": "https://lake-afternoon-ad1.notion.site/3d0e6193e43981bc94a5cad4bb61c7ad",
    "video": "https://www.loom.com/share/169a2f7969f341288ce2e619f10b8f09",
    "resultTitle": "What I tested end to end",
    "contactLabel": "Discuss inbound routing"
  },
{
  "slug": "reverse-icp",
  "title": "Reverse ICP",
  "short": "Reverse-engineer who to sell to from closed deals, with the losses left in.",
  "category": "Targeting strategy",
  "theme": "reverse-icp",
  "group": "research",
  "description": "I tested common buying signals against 28 simulated deals, wins and losses. The one that held up went to a real market of 11 UK installers and picked three to call first.",
  "stack": [
    "Codex",
    "Multi-agent research",
    "Python"
  ],
  "facts": [
    [
      "28",
      "simulated deals, wins and losses"
    ],
    [
      "81%",
      "won with the right signal, up from 46%"
    ],
    [
      "3/11",
      "real companies worth calling first"
    ]
  ],
  "intro": "The usual advice is to study your best customers and find more like them. That leaves out the deals you lost, so you never find out whether they looked the same. I built a Codex workflow that reads both.",
  "approach": [
    [
      "Compare wins and losses",
      "The historical researcher reads deal notes for operating changes, timing, objections, and reasons people stayed with an existing tool."
    ],
    [
      "Challenge the first explanation",
      "A separate reviewer agent looks for deals that break the theory. Launching a new service looked like the trigger until it turned up in five wins and five losses. One lost deal’s launch was announced 16 days after it closed, so a signal search today would have counted it by mistake."
    ],
    [
      "Take the plays into the market",
      "Scouts look for dated examples and documented responsibilities. Each account gets source links, a discovery question, and any unresolved blocker such as a mandated portal or an existing tool."
    ],
    [
      "Make the work reusable",
      "The case viewer exposes the decisions and evidence. Targeting plays can be exported as JSON and passed into a later buying-signal investigation."
    ]
  ],
  "playbook": {
    "title": "What I’d tell the sales team",
    "items": [
      [
        "Look for",
        "Installers whose survey, design and install teams have just been split up, or who now have to prove the work on every property."
      ],
      [
        "Stop chasing",
        "New services, new branches and hiring posts on their own. Five of the ten expanding installers bought, against 13 of 28 overall. That’s barely a signal."
      ],
      [
        "Ask on the first call",
        "“Who decides which system your job records live in?” Five of the 15 losses were stuck with a system or partner they couldn’t replace."
      ],
      [
        "Walk away sooner",
        "If the answer is the client’s portal, move on. Those five deals took a median of 55 days to lose. Wins took 47 to close."
      ]
    ]
  },
  "result": "I gave two research agents the same 11 real UK installers. All 11 fit the broad profile, so it couldn’t say who to call first. The deal pattern could. Some of these companies had already come up in the earlier research, so this shows how the ranking works. It doesn’t measure sales.",
  "source": "",
  "video": "",
  "demos": {
    "title": "Explore the targeting plays and account evidence",
    "links": [
      {
        "label": "Open the Reonic investigation",
        "href": "/demos/reverse-icp/index.html"
      },
      {
        "label": "Open the Vanta investigation",
        "href": "/demos/reverse-icp/index.html?case=vanta"
      },
      {
        "label": "Open the Gorgias investigation",
        "href": "/demos/reverse-icp/index.html?case=gorgias"
      }
    ]
  },
  "relatedService": "account-sourcing",
  "resultTitle": "The same 11 companies, ranked twice",
  "nextStep": [
    "Find the buying situations behind your best accounts.",
    "I can turn your deal history and product context into targeting plays, then research the accounts that match."
  ],
  "contactLabel": "Discuss account targeting"
},
{
  "slug": "buying-signal-engine",
  "title": "Buying Signal Intelligence Engine",
  "short": "What changed, and is it time to reach out?",
  "category": "Buying-signal monitoring",
  "theme": "buying-signals",
  "group": "research",
  "description": "Find account changes that matter to a product, save open questions, and revisit outreach decisions as evidence changes.",
  "stack": [
    "Codex",
    "Python",
    "Public-source research"
  ],
  "facts": [
    [
      "30",
      "organizations reviewed"
    ],
    [
      "11",
      "worth an initial conversation"
    ],
    [
      "8",
      "under investigation"
    ]
  ],
  "intro": "I built an agent-operated research workflow and a Python ledger that carry account decisions from one run to the next. Each recommendation records what changed, how it connects to the product, and what to ask before going further.",
  "approach": [
    [
      "Start from the product",
      "Give the agent a website, product brief, or Reverse ICP targeting play. It uses that context to decide which changes at potential buyers are worth investigating."
    ],
    [
      "Investigate the account",
      "Codex scouts look for dated evidence in hiring, engineering posts, disclosures, and procurement. The reviewing agent checks how the change relates to the product and looks for evidence that weakens the case."
    ],
    [
      "Save the decision and next question",
      "The Python ledger validates and stores the evidence, the outreach decision, and the question a later check should answer. The feed shows why cases moved forward, stayed open, or were dismissed."
    ],
    [
      "Reopen cases when evidence changes",
      "A new run picks up saved questions and records the evidence behind any decision change. The Stream replay makes that change visible across two dated runs."
    ]
  ],
  "result": "The North.cloud case reviewed 30 organizations and identified 11 worth an initial conversation. In the Stream replay, an August hiring notice suggested a planned cloud migration. A December engineering post documented the migration in progress and gave the agent enough context to recommend an exploratory conversation about costs across cloud providers.",
  "source": "",
  "video": "",
  "demos": {
    "title": "Follow a signal from first clue to outreach decision",
    "links": [
      {
        "label": "Open the North.cloud signal feed",
        "href": "/demos/buying-signal-engine/live.html"
      },
      {
        "label": "Read the August Stream replay",
        "href": "/demos/buying-signal-engine/replay-august.html"
      },
      {
        "label": "Read the December Stream replay",
        "href": "/demos/buying-signal-engine/replay-december.html"
      }
    ]
  },
  "relatedService": "ai-research",
  "resultTitle": "Account decisions that carry forward",
  "nextStep": [
    "Know which account changes deserve attention.",
    "I can build a research workflow that connects public signals to your product, records the reasoning and follows up when the evidence changes."
  ],
  "contactLabel": "Discuss signal research"
}
] satisfies Project[];

export const featuredProjects = projects.filter(project => ['ai-gtm-engine', 'ai-powered-outbound', 'reverse-icp'].includes(project.slug));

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
