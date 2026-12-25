(window.reverseIcpCases ??= Object.create(null))["vanta"] = {
  "business": "Vanta",
  "market": "US",
  "as_of": "2026-12-07",
  "data_note": "Independent demonstration using 12 simulated opportunities. The research sources are public. Purchase intent and measured sales impact are unknown.",
  "headline": "Which software companies have new assurance work to do?",
  "summary": "The agents compared compliance deals and looked for companies that own an active audit or a newly covered product, service or framework.",
  "baseline": "US software companies selling to enterprise or regulated organisations.",
  "discovered": "Software companies with a current assurance milestone and responsibility for assembling the evidence for it.",
  "comparison": "An independent search found examples of software companies serving enterprise or regulated buyers. The play search looked for a current assurance workstream with a defined scope and a company-owned evidence task. These example lists are exploratory.",
  "plays": [
    {
      "id": "assurance-scope",
      "title": "Active audit or expanded assurance scope",
      "situation": "A US software company owns a first audit or has added a product, service or framework and needs to show how that scope is covered.",
      "search": "Look for an active audit window, a dated roadmap or an implemented product change with an explicit assurance milestone.",
      "verify": "Confirm which service is in scope, who maintains the evidence, and what the provider and auditor already cover.",
      "basis": "V01, V03, V05 and V10 connect assurance work to evidence collection. V02 and V04 show that an enterprise launch or partnership can leave that workflow unchanged or elsewhere. A public Vanta story illustrates the association for an established customer.",
      "evidence": [
        "v01",
        "v03",
        "v05",
        "v10",
        "v02",
        "v04",
        "vanta-granola",
        "vanta-assemblyai"
      ],
      "targeting": {
        "audience": "US B2B software companies that own assurance for their product and sell to businesses with security review or compliance requirements.",
        "signals": [
          "A first audit with an active observation period or future milestone",
          "A dated addition of a service, report criterion or framework to an existing assurance programme",
          "An internal role explicitly accountable for a first or expanded audit"
        ],
        "requirements": [
          {
            "id": "active-assurance-scope",
            "evidence": "A company-specific public source identifies an active or upcoming audit or additional assurance scope and gives a named milestone or observation period. A generic trust page or replacement vacancy alone is a lead."
          },
          {
            "id": "owned-evidence-work",
            "evidence": "Public material makes clear the company owns assurance for the scoped product and has a documented evidence, review or reporting responsibility."
          }
        ],
        "disqualifiers": [
          {
            "id": "already-covered",
            "evidence": "Public evidence shows the current audit or buyer assurance scope is already addressed by a platform or managed provider, with no separate workstream in evidence."
          },
          {
            "id": "third-party-control",
            "evidence": "A parent or prime provider owns the full relevant evidence process and the company has no separately owned remit to change it."
          }
        ],
        "research_sources": [
          "Company trust centres with dates and scope",
          "Company announcements for new product or framework coverage",
          "Company job postings and incumbent software case studies"
        ],
        "conversation": {
          "roles": [
            "security or compliance lead",
            "head of engineering",
            "audit programme owner"
          ],
          "potential_pain": "Evidence owners may collect the same control proof in several places as the audit or customer review changes scope.",
          "product_value": "Vanta connects supported systems for evidence collection and helps teams organise controls and buyer-facing assurance.",
          "question": "Which team owns the evidence for the new scope, and what proof still has to be collected or reworked before the next audit milestone?",
          "avoid_assuming": "Leave audit readiness, existing vendor coverage, switching authority and a buyer-imposed deadline open unless the account sources establish them."
        }
      }
    }
  ],
  "accounts": [
    {
      "name": "Copient AI",
      "domain": "copient.ai",
      "status": "recommended",
      "baseline_found": false,
      "play": "assurance-scope",
      "reason": "The Atlanta training-software company says its own SOC 2 audit is underway with a report expected in Q1 2027. It names internal security accountability and makes documentation available to enterprise reviewers.",
      "gap": "Which tools and people collect the evidence for the platform audit, and which documents are updated separately for customers?",
      "evidence": [
        "copient-security",
        "copient-us"
      ]
    },
    {
      "name": "Paraga",
      "domain": "paraga.ai",
      "status": "recommended",
      "baseline_found": false,
      "play": "assurance-scope",
      "reason": "Paraga's December 6 security update describes an active SOC 2 readiness programme with a Q1 2027 observation target. It says its own team handles buyer questionnaires and provides a system description.",
      "gap": "Who maintains the evidence for the proposed observation period, and is there any work the audit or questionnaire system already handles?",
      "evidence": [
        "paraga-readiness",
        "paraga-us"
      ]
    },
    {
      "name": "Strkr",
      "domain": "strkr.io",
      "status": "lead",
      "baseline_found": false,
      "play": "assurance-scope",
      "reason": "Its compliance page describes an active audit, while its security page gives a different target quarter. It also sells its own compliance workflows.",
      "gap": "Confirm the current audit milestone and whether it uses its own evidence software before prioritising.",
      "evidence": [
        "strkr-compliance",
        "strkr-security",
        "strkr-platform",
        "strkr-us"
      ]
    },
    {
      "name": "Abridge",
      "domain": "abridge.com",
      "status": "baseline",
      "baseline_found": true,
      "play": null,
      "reason": "A US software company serving healthcare systems with clinical documentation software.",
      "gap": "The baseline search checked market and segment. A current independent assurance project and tooling were unassessed.",
      "evidence": [
        "abridge-about",
        "abridge-us"
      ]
    },
    {
      "name": "Datadog",
      "domain": "datadoghq.com",
      "status": "baseline",
      "baseline_found": true,
      "play": null,
      "reason": "Its annual filing describes a New York-based observability and security software company with large enterprise customers.",
      "gap": "The baseline search left any current assurance scope changes and provider relationships unassessed.",
      "evidence": [
        "datadog-10k"
      ]
    }
  ],
  "evidence": [
    {
      "id": "v01",
      "record": "V01",
      "label": "First enterprise customer and evidence collection",
      "claim": "A buyer asked for a SOC 2 report and the team trialled a way to keep evidence current under a named owner."
    },
    {
      "id": "v02",
      "record": "V02",
      "label": "Enterprise tier with an established process",
      "claim": "The enterprise tier launched while the existing system already covered assurance and no additional report was requested."
    },
    {
      "id": "v03",
      "record": "V03",
      "label": "New service in audit scope",
      "claim": "A hospital asked for a report for a newly deployed service and the compliance team could not reuse the older product evidence."
    },
    {
      "id": "v04",
      "record": "V04",
      "label": "Prime owns the audit record",
      "claim": "A hospital partnership went ahead through a prime vendor which owned the evidence work."
    },
    {
      "id": "v05",
      "record": "V05",
      "label": "Same controls across two frameworks",
      "claim": "A second framework brought duplicate evidence work and the security lead trialled shared controls."
    },
    {
      "id": "v08",
      "record": "V08",
      "label": "Parent-mandated tool",
      "claim": "Questionnaires slowed reviews but the local team could not change the parent company's required software."
    },
    {
      "id": "v09",
      "record": "V09",
      "label": "Launch announcement after the loss",
      "claim": "The regulated-customer launch was first announced publicly after the opportunity closed."
    },
    {
      "id": "v10",
      "record": "V10",
      "label": "First assurance hire and named audit remit",
      "claim": "A dedicated owner coordinated a first SOC 2 audit and questionnaires while engineers owned the controls."
    },
    {
      "id": "vanta-granola",
      "label": "Vanta customer story \u00b7 Granola",
      "url": "https://www.vanta.com/customers/granola",
      "accessed": "2026-12-07",
      "claim": "The vendor case reports preparing for SOC 2 and resuming enterprise conversations with assurance available."
    },
    {
      "id": "vanta-assemblyai",
      "label": "Vanta customer story \u00b7 AssemblyAI",
      "url": "https://www.vanta.com/customers/assemblyai",
      "accessed": "2026-12-07",
      "claim": "The vendor describes added compliance requirements and using evidence automation and a trust centre for customer reviews."
    },
    {
      "id": "copient-security",
      "account": "copient.ai",
      "play": "assurance-scope",
      "label": "Copient AI \u00b7 Security and documentation",
      "url": "https://www.copient.ai/security",
      "accessed": "2026-12-07",
      "claim": "Copient reports its platform audit is underway, separate from the hosting provider's assurance, with Q1 2027 expected. It describes security and privacy officer accountability and offers a documentation set to customers."
    },
    {
      "id": "copient-us",
      "account": "copient.ai",
      "label": "Copient AI \u00b7 Company support",
      "url": "https://www.copient.ai/support",
      "accessed": "2026-12-07",
      "claim": "The company identifies its US address in Atlanta, Georgia."
    },
    {
      "id": "paraga-readiness",
      "account": "paraga.ai",
      "play": "assurance-scope",
      "label": "Paraga \u00b7 December 6 security update",
      "url": "https://paraga.ai/",
      "accessed": "2026-12-07",
      "claim": "The security update describes work toward SOC 2 Security and Confidentiality, a planned Q1 2027 observation period, and buyer questionnaires handled by Paraga."
    },
    {
      "id": "paraga-us",
      "account": "paraga.ai",
      "label": "Paraga \u00b7 Terms of service",
      "url": "https://paraga.ai/terms",
      "accessed": "2026-12-07",
      "claim": "Paraga identifies itself as a Delaware corporation and describes its software for financial advisory firms."
    },
    {
      "id": "strkr-compliance",
      "account": "strkr.io",
      "label": "Strkr \u00b7 Compliance",
      "url": "https://strkr.io/compliance",
      "accessed": "2026-12-07",
      "claim": "Strkr says it is in an active Type II observation period and gives a Q4 2026 report target."
    },
    {
      "id": "strkr-security",
      "account": "strkr.io",
      "label": "Strkr \u00b7 Security",
      "url": "https://strkr.io/security",
      "accessed": "2026-12-07",
      "claim": "The separate security page gives a Q3 2026 SOC 2 target. The dates need resolving."
    },
    {
      "id": "strkr-platform",
      "account": "strkr.io",
      "label": "Strkr \u00b7 Compliance workflows",
      "url": "https://strkr.io/for/compliance-crm",
      "accessed": "2026-12-07",
      "claim": "Strkr markets its own cross-framework compliance evidence workflows. Its internal use remains unverified."
    },
    {
      "id": "strkr-us",
      "account": "strkr.io",
      "label": "Strkr \u00b7 Company operations",
      "url": "https://strkr.io/contact",
      "accessed": "2026-12-07",
      "claim": "The company describes the US Mountain time zone as the team's base."
    },
    {
      "id": "timeliner-provider",
      "label": "Timeliner \u00b7 Audit progress",
      "url": "https://timeliner.io/security/soc-2",
      "accessed": "2026-12-07",
      "claim": "Timeliner directly names Scytale as the platform for its ongoing audit."
    },
    {
      "id": "abridge-about",
      "account": "abridge.com",
      "label": "Abridge \u00b7 Company description",
      "url": "https://www.abridge.com/about",
      "accessed": "2026-12-07",
      "claim": "Abridge describes software for clinical documentation used at health systems."
    },
    {
      "id": "abridge-us",
      "account": "abridge.com",
      "label": "Abridge \u00b7 US offices",
      "url": "https://www.abridge.com/life-at-abridge",
      "accessed": "2026-12-07",
      "claim": "Abridge lists US hubs including San Francisco and New York."
    },
    {
      "id": "datadog-10k",
      "account": "datadoghq.com",
      "label": "Datadog \u00b7 Annual filing",
      "url": "https://www.sec.gov/Archives/edgar/data/1561550/000162828026008819/ddog-20251231.htm",
      "accessed": "2026-12-07",
      "claim": "Datadog lists a New York headquarters and describes software for observability and security and enterprise sales to large businesses."
    }
  ],
  "decisions": [
    {
      "role": "Historical research",
      "title": "Ask what changed in the assurance work",
      "detail": "New buyer requirements and service scopes looked promising. Existing systems and prime-owned review work explained some otherwise similar losses.",
      "evidence": [
        "v01",
        "v02",
        "v03",
        "v04",
        "vanta-granola"
      ]
    },
    {
      "role": "Independent challenge",
      "title": "Search for active scope and evidence ownership",
      "detail": "A first audit and an added framework use a similar evidence workflow. The launch after V09 closed was unusable, and the questionnaire work in V08 did not create local tool authority. The scout looked for current assurance milestones and supported ownership.",
      "evidence": [
        "v05",
        "v08",
        "v09",
        "vanta-assemblyai"
      ]
    },
    {
      "role": "Public research and qualification",
      "title": "Check the audit and who already covers it",
      "detail": "Copient and Paraga published current milestones and company-owned assurance work. Strkr gave conflicting dates, and Timeliner named Scytale for that audit. The prospects support scoped audit work. Repeat buyer reviews remain a question to test, without a separate play in this run.",
      "evidence": [
        "copient-security",
        "paraga-readiness",
        "strkr-compliance",
        "strkr-security",
        "timeliner-provider"
      ]
    }
  ],
  "methodology": [
    "Independent Codex case study using 12 simulated opportunities and real public sources. Published Vanta customer stories illustrate workflows for existing customers. They are not part of the prospect shortlist.",
    "The same roles investigated deal comparisons, challenged a proposed buying situation, and researched named accounts. Reported milestones are company disclosures. Internal workflow gaps and purchase intentions require discovery."
  ]
};
