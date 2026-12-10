window.reverseIcpReport = {
  "business": "Reonic",
  "market": "UK",
  "as_of": "2026-12-07",
  "data_note": "Demonstration: the 28 historical opportunities are simulated. Account research cites public sources; purchase intent and conversion impact remain unproven.",
  "headline": "Which installers should Reonic target next?",
  "summary": "A Codex agent team reviewed past deal outcomes, challenged its first explanation, and researched UK installers showing two specific buying situations.",
  "baseline": "UK businesses that install solar, batteries or heat pumps.",
  "discovered": "Installers reorganising how jobs move from field to office, or contractors taking on per-home evidence and handover across a housing programme.",
  "comparison": "The original searches surfaced four broad examples and three priorities. In a follow-up, two scouts reviewed the same 11 companies. All 11 met the broad profile, and the two approaches picked different shortlists.",
  "comparison_review": {
    "method": "Both scouts reviewed the same 11 companies and chose three. The starting ICP scout ranked by number of confirmed installation services and broke ties alphabetically. The play scout used only the exported targeting rules and public sources. The reviewer assessed both lists against the same four questions.",
    "finding": "Three of three play-led picks had a dated operating change or live programme tied to work they owned. Zero of three starting ICP picks cleared that evidence threshold. Both lists had grounded questions to ask.",
    "limit": "Five companies tied on service breadth. The pool includes prior play candidates, and the rubric rewards documented operating circumstances. These results describe this pool and do not measure sales impact.",
    "baseline_picks": [
      "boxergy.co.uk",
      "dmhelectricalandrenewables.co.uk",
      "ecoproviders.co.uk"
    ],
    "play_picks": [
      "upowa.co.uk",
      "westvillegroup.co.uk",
      "spiritenergy.co.uk"
    ],
    "assessments": [
      {
        "domain": "boxergy.co.uk",
        "buying_evidence": "An older Dunbar case describes changed advice between planning and installation. A current change in who owns the work remains unverified.",
        "product_fit": "A job record could carry revised heating requirements from the survey through to the installer.",
        "question": "When an installer changes the pipework or radiator plan, who approves the change and updates the job record?",
        "blocker": "Whether it recurs and what the existing tools cover remain open.",
        "evidence": [
          "boxergy",
          "boxergy-dunbar"
        ]
      },
      {
        "domain": "dmhelectricalandrenewables.co.uk",
        "buying_evidence": "A coordinator vacancy shows a proposed division of work. DMH's overview shows office handover work in place and leaves the advertised change unverified.",
        "product_fit": "The job could carry site findings, proposals and handover information through that workflow.",
        "question": "Where does a field measurement that changes a solar proposal get recorded, and who updates the design?",
        "blocker": "The vacancy mentions a CRM. Staffing and how current tools connect remain open.",
        "evidence": [
          "dmh-vacancy",
          "dmh-journey"
        ]
      },
      {
        "domain": "ecoproviders.co.uk",
        "buying_evidence": "Its coordinator vacancy includes checking photos and certificates. Public project examples leave a recent transfer of work or current per-address programme remit unverified.",
        "product_fit": "Keeping records and checks with the installation could support the advertised duties.",
        "question": "How does the electrical coordinator receive and check photos and certificates before handover?",
        "blocker": "Confirm current role ownership, submission requirements and what existing tools do.",
        "evidence": [
          "eco-job",
          "eco-jones"
        ]
      },
      {
        "domain": "upowa.co.uk",
        "buying_evidence": "Its earlier Winchester phase delivered property-specific records. The new award assigns commissioning, certification and handover across more homes.",
        "product_fit": "Address-level evidence could support the resident pack and council handover as the programme grows.",
        "question": "Who checks each Winchester home's photos, commissioning records and certificates before the resident pack is sent?",
        "blocker": "The company already describes digital quality checks. Verify their scope and any required council submissions.",
        "evidence": [
          "upowa-winchester",
          "upowa-phase1",
          "upowa-quality"
        ]
      },
      {
        "domain": "westvillegroup.co.uk",
        "buying_evidence": "The live Broxtowe programme names Westville staff responsible for collecting and checking documentation for each address.",
        "product_fit": "A per-home job record could support field checks through council handback.",
        "question": "How do crews get their photos and checks to the person preparing the property record?",
        "blocker": "TrustMark submission requirements apply. Westville's choice of preparation tools remains open.",
        "evidence": [
          "westville-programme",
          "broxtowe-council",
          "grant-guidance"
        ]
      },
      {
        "domain": "spiritenergy.co.uk",
        "buying_evidence": "The July rollout and a completed Peterborough job show local partners doing fieldwork while Spirit retains design.",
        "product_fit": "A shared job record could help keep field and design teams on the same version.",
        "question": "How does central design receive a changed measurement, and how does a partner get the approved revision back?",
        "blocker": "Existing tools, partner access and any remaining gap are unverified.",
        "evidence": [
          "spirit-rollout",
          "spirit-areas"
        ]
      }
    ]
  },
  "plays": [
    {
      "id": "handoffs",
      "title": "Field-to-office handoffs",
      "situation": "Prioritise installers where field surveys, design, quoting and installation now involve different roles and the company is actively defining how those stages connect.",
      "search": "Look for a new technical or survey role with cross-stage responsibilities, an installation process brought in-house, or a recent change in how office and field crews share job information.",
      "verify": "Ask the operations or technical lead how a changed survey or design reaches the quote and installation crew, and which incumbent integrations are essential.",
      "basis": "The deal review suggests that revision and input continuity mattered. Comparable service launches with a shared record ended differently. This is an inference from the notes, also consistent with a reported public customer story.",
      "evidence": [
        "deal-01",
        "deal-02",
        "deal-05",
        "deal-22",
        "ecolo"
      ],
      "targeting": {
        "audience": "UK installers that deliver solar, battery storage, or heat pumps and involve separate field and office roles in the same job.",
        "signals": [
          "A new regional or contractor-led delivery model",
          "Survey or installation work moved in-house or to vetted local technicians",
          "A case study or vacancy describing changed responsibilities across stages"
        ],
        "requirements": [
          {
            "id": "changed-responsibilities",
            "evidence": "A company-specific source describes a change that assigns survey, design, quoting, installation or handover to different teams or organisations."
          },
          {
            "id": "implemented-change",
            "evidence": "A completed job, launched service model or dated operating account shows the change in use. A vacancy alone is evidence for a lead."
          }
        ],
        "disqualifiers": [
          {
            "id": "resolved-handoff",
            "evidence": "The existing process is confirmed to cover the changed handoff end to end and there is no remaining problem in scope."
          },
          {
            "id": "no-controlled-work",
            "evidence": "A third party owns all relevant work and the installer has no remit to adapt any part of it."
          }
        ],
        "research_sources": [
          "Company rollout and service-area announcements",
          "Completed project case studies",
          "Employer job descriptions",
          "Software vendor case studies on the current process"
        ],
        "conversation": {
          "roles": [
            "operations director",
            "technical director",
            "head of installation"
          ],
          "potential_pain": "Field changes may reach design and quoting late or without the latest measurement or drawing.",
          "product_value": "Reonic links survey details, proposals and installation records to the same job.",
          "question": "When a technician changes a measurement on site, how does it reach the design or quoting team and how does the approved revision get back to the installer?",
          "avoid_assuming": "Keep the quality of the current handoff, the tools in use and willingness to switch open."
        }
      }
    },
    {
      "id": "property-evidence",
      "title": "Per-home evidence at programme scale",
      "situation": "Prioritise contractors that are mobilising multi-property renewable or retrofit work and have responsibility for installation evidence, checks or handover for each address.",
      "search": "Find named programmes with a delivery role, a property count or geographic rollout, and explicit responsibilities for property records or handover.",
      "verify": "Ask the delivery or compliance lead who owns the record, whether the client mandates a portal, and what the contractor can standardise or connect in its own workflow.",
      "basis": "The deal notes suggest that evidence consistency mattered where the contractor owned it. A contract award alone leaves the workflow and tool authority unknown.",
      "evidence": [
        "deal-07",
        "deal-13",
        "deal-18",
        "deal-26",
        "reonic-mcs"
      ],
      "targeting": {
        "audience": "UK renewable or retrofit contractors delivering installations at multiple properties on a named housing programme.",
        "signals": [
          "A multi-property retrofit award or rollout",
          "Publicly named responsibilities for per-address checks, photos, commissioning, certification or resident handover",
          "An expansion of a completed delivery phase with similar record duties"
        ],
        "requirements": [
          {
            "id": "active-programme",
            "evidence": "A named programme with dated award, mobilisation or actual installations shows the contractor delivering renewable work across multiple properties."
          },
          {
            "id": "contractor-record-duty",
            "evidence": "A contract, company or customer source assigns the contractor a per-property evidence, checking, certification or handover duty. Scope or property counts alone leave a lead."
          }
        ],
        "disqualifiers": [
          {
            "id": "partner-owns-preparation",
            "evidence": "A client or partner is confirmed to own all preparation, checking and storage of the relevant records, leaving the contractor no part it can change."
          },
          {
            "id": "process-already-covered",
            "evidence": "Existing systems are confirmed to cover the contractor's in-scope preparation through handover and no gap is identified."
          }
        ],
        "research_sources": [
          "Council and housing-provider project notices",
          "Contractor case studies and programme role descriptions",
          "Programme submission instructions and existing software case studies"
        ],
        "conversation": {
          "roles": [
            "programme manager",
            "delivery director",
            "compliance lead"
          ],
          "potential_pain": "Several crews may collect photos and checks differently, making complete records harder to assemble per address.",
          "product_value": "Reonic can keep survey, commissioning and handover evidence together as work moves through a job.",
          "question": "How do field teams turn checks, photos and certificates into a complete record per home, and which preparation steps happen before any client portal submission?",
          "avoid_assuming": "Check both the contractor's existing tools and any client-required portal. A submission requirement may leave preparation in the contractor's hands."
        }
      }
    }
  ],
  "accounts": [
    {
      "name": "Westville Group",
      "domain": "westvillegroup.co.uk",
      "status": "recommended",
      "baseline_found": false,
      "play": "property-evidence",
      "reason": "On a three-year Broxtowe programme, Westville manages installations and property checks. Its scheme administrator collects photos, documents and guarantees for each home. Westville reports completing solar on 77 homes in year one.",
      "gap": "Who submits to the TrustMark portal, and which upstream tools can Westville choose?",
      "evidence": [
        "westville-programme",
        "broxtowe-council",
        "grant-guidance"
      ]
    },
    {
      "name": "UPOWA",
      "domain": "upowa.co.uk",
      "status": "recommended",
      "baseline_found": false,
      "play": "property-evidence",
      "reason": "UPOWA issued property-specific documentation in Winchester\u2019s 35-home first phase. It is principal contractor for a wider three-year programme that could cover up to 1,500 homes, with responsibility through certification and resident handover.",
      "gap": "Where would its existing digital quality and audit process need to change as the rollout scales?",
      "evidence": [
        "upowa-winchester",
        "upowa-phase1",
        "upowa-quality"
      ]
    },
    {
      "name": "Spirit Energy",
      "domain": "spiritenergy.co.uk",
      "status": "recommended",
      "baseline_found": false,
      "play": "handoffs",
      "reason": "Spirit Energy extended coverage using local technicians for surveys and installation beyond its Reading service area. Its team retains design, specification and the customer contract. A March installation in Peterborough demonstrates the pilot arrangement, which the company still advertises.",
      "gap": "How are survey changes and installation evidence shared with local partners, and which systems are already part of the process?",
      "evidence": [
        "spirit-rollout",
        "spirit-areas"
      ]
    },
    {
      "name": "DMH Electrical & Renewables",
      "domain": "dmhelectricalandrenewables.co.uk",
      "status": "lead",
      "baseline_found": false,
      "play": "handoffs",
      "reason": "DMH linked growing demand to a November vacancy that would connect solar and battery proposals, survey booking and technical delivery handovers.",
      "gap": "Is the vacancy new capacity or a replacement? Actual redistribution and tooling beyond the existing CRM are unknown.",
      "evidence": [
        "dmh-vacancy"
      ]
    },
    {
      "name": "Eco Providers",
      "domain": "ecoproviders.co.uk",
      "status": "lead",
      "baseline_found": false,
      "play": "handoffs",
      "reason": "An advertised role covers solar and battery installation coordination, pre-install checks and post-install evidence. The job page shows how work is split across stages.",
      "gap": "How recently did this setup change, and which parts of the installation workflow remain outside the existing CRM?",
      "evidence": [
        "eco-job",
        "eco-crm"
      ]
    },
    {
      "name": "M J Wallace",
      "domain": "mjwallace.co.uk",
      "status": "lead",
      "baseline_found": false,
      "play": "handoffs",
      "reason": "The founder describes splitting jobs across the office and field as the company grew. The same account reports that the company already adopted job management software to centralise that work.",
      "gap": "Is any workflow still unresolved, and is there a reason to review the incumbent?",
      "evidence": [
        "wallace-operations"
      ]
    },
    {
      "name": "Next Energy Solutions",
      "domain": "nextenergyuk.co.uk",
      "status": "lead",
      "baseline_found": false,
      "play": "property-evidence",
      "reason": "Plus Dane Housing named Next Energy for a five-year retrofit programme that includes solar PV across Cheshire and Merseyside.",
      "gap": "Which party owns installation evidence and handover for each home under this contract?",
      "evidence": [
        "next-energypd"
      ]
    },
    {
      "name": "Air Source Company",
      "domain": "airsourcecompany.com",
      "status": "baseline",
      "baseline_found": true,
      "play": null,
      "reason": "The Nottingham company lists heat pump installations across the Midlands.",
      "gap": "The service page leaves any operational change and current tooling unknown.",
      "evidence": [
        "air-source"
      ]
    },
    {
      "name": "Boxergy",
      "domain": "boxergy.co.uk",
      "status": "baseline",
      "baseline_found": true,
      "play": null,
      "reason": "The Livingston company installs solar, storage and heat pumps in Scotland.",
      "gap": "The services listed leave buying timing and the workflow between teams unknown.",
      "evidence": [
        "boxergy"
      ]
    },
    {
      "name": "Gower Renewables",
      "domain": "gowerrenewables.co.uk",
      "status": "baseline",
      "baseline_found": true,
      "play": null,
      "reason": "The Swansea company designs and installs solar and storage for homes and businesses in South Wales.",
      "gap": "The service page leaves any recent workflow change and buying timing unknown.",
      "evidence": [
        "gower"
      ]
    },
    {
      "name": "Solarlink Energy Systems",
      "domain": "solarlinkni.com",
      "status": "baseline",
      "baseline_found": true,
      "play": null,
      "reason": "The company designs and installs solar and storage across Northern Ireland.",
      "gap": "The service page leaves job coordination and purchase timing unknown.",
      "evidence": [
        "solarlink"
      ]
    }
  ],
  "evidence": [
    {
      "id": "deal-01",
      "record": "D01",
      "label": "Service launch with rework",
      "claim": "The installer added heat pumps and described re-entering measurements and prices. It signed after a pilot followed a live job."
    },
    {
      "id": "deal-02",
      "record": "D02",
      "label": "Service launch with a shared record",
      "claim": "This installer also added heat pumps. The incumbent already worked across teams and the installer stayed with it."
    },
    {
      "id": "deal-05",
      "record": "D05",
      "label": "New owners for survey work",
      "claim": "The founder handed surveys to field staff. Missing inputs forced repeated quoting and the buyer tested a shared workflow."
    },
    {
      "id": "deal-07",
      "record": "D07",
      "label": "Retrofit delivery and job packs",
      "claim": "A newly awarded programme required consistent records from intake through field handover. The contractor trialled a shared property workflow."
    },
    {
      "id": "deal-12",
      "record": "D12",
      "label": "Public announcement after the close",
      "claim": "A solar launch was announced on 18 June, after the loss on 2 June. Earlier notes named no new service."
    },
    {
      "id": "deal-13",
      "record": "D13",
      "label": "Evidence across different crews",
      "claim": "A landlord programme required consistent per-address evidence and the contractor had fragmented photos and sign-offs."
    },
    {
      "id": "deal-18",
      "record": "D18",
      "label": "Client portal holds the property record",
      "claim": "The customer required all job photos and forms in its portal. The contractor was already using it and had no switching authority."
    },
    {
      "id": "deal-22",
      "record": "D22",
      "label": "Rework and a required integration",
      "claim": "The prospect described survey-to-quote friction but required an integration with its work-order system and stayed with it."
    },
    {
      "id": "deal-26",
      "record": "D26",
      "label": "Rework without procurement discretion",
      "claim": "The contractor reported duplicate entry but the prime mandated which resident and field portal to use."
    },
    {
      "id": "ecolo",
      "label": "Reonic customer story \u00b7 Ecolo Green",
      "url": "https://reonic.com/fr-fr/customer-stories/ecolo-green/",
      "accessed": "2026-12-06",
      "claim": "A French photovoltaic installer described rapid team growth increasing coordination effort across measurements, calendars and sales follow-up."
    },
    {
      "id": "sunny",
      "label": "Reonic customer story \u00b7 SunnyTech",
      "url": "https://reonic.com/fr-fr/customer-stories/sunny-tech/",
      "accessed": "2026-12-06",
      "claim": "A French commercial solar installer reported using fragmented methods for studies, quoting and installation, and needing complete packs for customers and financiers."
    },
    {
      "id": "reonic-mcs",
      "label": "Reonic UK \u00b7 MCS software",
      "url": "https://reonic.com/en-gb/mcs/",
      "accessed": "2026-12-06",
      "claim": "The product describes tracking survey and commissioning records and producing handover packs from UK solar, battery and heat pump job data."
    },
    {
      "id": "westville-programme",
      "account": "westvillegroup.co.uk",
      "play": "property-evidence",
      "label": "Westville \u00b7 Broxtowe programme",
      "url": "https://www.westvillegroup.co.uk/project/broxtowe-borough-efficiency/",
      "accessed": "2026-12-06",
      "claim": "The contractor reports mobilisation in January 2026. Its manager checks installations and prepares properties for council handback. Its administrator collects photos, guarantees and documents per property."
    },
    {
      "id": "broxtowe-council",
      "account": "westvillegroup.co.uk",
      "label": "Broxtowe Borough Council \u00b7 Warm Homes Social Housing Fund",
      "url": "https://www.broxtowe.gov.uk/energysavingtips",
      "accessed": "2026-12-06",
      "claim": "The council identifies Westville as the survey contractor and lists solar and other upgrades in the programme."
    },
    {
      "id": "grant-guidance",
      "account": "westvillegroup.co.uk",
      "label": "DESNZ \u00b7 Social Housing Fund guidance",
      "url": "https://assets.publishing.service.gov.uk/media/68529d0bff16d05c5e6aa680/warm-homes-social-housing-fund-wave-3-guidance.pdf#page=34",
      "accessed": "2026-12-06",
      "claim": "Wave 3 grant guidance requires lodgement to the TrustMark Retrofit Portal. The guidance establishes a programme requirement; it leaves Westville\u2019s own preparation system and submitter open."
    },
    {
      "id": "upowa-winchester",
      "account": "upowa.co.uk",
      "play": "property-evidence",
      "label": "UPOWA \u00b7 Winchester contract announcement",
      "url": "https://www.upowa.co.uk/news/2026/10/27/upowa-secures-three-year-solar-battery-contract-winchester-city-council",
      "published": "2026-10-27",
      "accessed": "2026-12-06",
      "claim": "The principal contractor names survey, design, installation, commissioning, certification, handover and resident liaison in the scope of the three-year solar and storage programme."
    },
    {
      "id": "upowa-phase1",
      "account": "upowa.co.uk",
      "play": "property-evidence",
      "label": "UPOWA \u00b7 Winchester phase one",
      "url": "https://www.upowa.co.uk/case-studies/winchester-city-council-solar-pv-battery-retrofit-phase-1",
      "accessed": "2026-12-06",
      "claim": "In the 35-home phase UPOWA was principal contractor and issued property-specific documents and guidance to each resident."
    },
    {
      "id": "upowa-quality",
      "account": "upowa.co.uk",
      "label": "UPOWA \u00b7 Social housing delivery",
      "url": "https://www.upowa.co.uk/renewable-energy-services-for-social-housing",
      "accessed": "2026-12-06",
      "claim": "The company describes an existing digital quality, photo and audit workflow for social housing installations."
    },
    {
      "id": "spirit-rollout",
      "account": "spiritenergy.co.uk",
      "play": "handoffs",
      "label": "Spirit Energy \u00b7 National installation rollout",
      "url": "https://blog.spiritenergy.co.uk/homeowner/quality-of-solar-and-battery-install",
      "published": "2026-07-03",
      "accessed": "2026-12-06",
      "claim": "The company documents a rollout with vetted local survey and install technicians and central design and specification, tested for a year. Its Peterborough case shows work completed under the pilot arrangement."
    },
    {
      "id": "spirit-areas",
      "account": "spiritenergy.co.uk",
      "label": "Spirit Energy \u00b7 Installation areas",
      "url": "https://www.spiritenergy.co.uk/installation-areas",
      "accessed": "2026-12-06",
      "claim": "The service area page describes local technicians beyond Reading\u2019s roughly two-hour coverage area and technical designers employed by Spirit Energy on those projects."
    },
    {
      "id": "dmh-vacancy",
      "account": "dmhelectricalandrenewables.co.uk",
      "label": "DMH \u00b7 Renewable Energy Sales & Design Coordinator",
      "url": "https://dmhelectricalandrenewables.co.uk/new-vacancy-renewable-energy-sales-design-coordinator/",
      "accessed": "2026-12-06",
      "claim": "The growth-linked early November 2026 vacancy covers desktop roof checks, solar and storage proposals and booking surveys. The coordinator would maintain records in the company CRM and liaise with operations on handovers."
    },
    {
      "id": "eco-job",
      "account": "ecoproviders.co.uk",
      "label": "Eco Providers \u00b7 Project Coordinator vacancy",
      "url": "https://www.ecoproviders.co.uk/news/careers/project-coordinator-electrical-installations/",
      "accessed": "2026-12-06",
      "claim": "The office-based role coordinates residential solar and battery work, including pre-install checks, field scheduling and post-install evidence. The page does not list a date."
    },
    {
      "id": "eco-crm",
      "account": "ecoproviders.co.uk",
      "label": "Jack Wilson Consulting \u00b7 Eco Providers case study",
      "url": "https://jackwilsonconsulting.co.uk/work/eco-providers",
      "accessed": "2026-12-06",
      "claim": "A marketing implementation case study describes HubSpot for lead tracking and handoff to sales. It leaves downstream project tooling unknown."
    },
    {
      "id": "wallace-operations",
      "account": "mjwallace.co.uk",
      "label": "M J Wallace \u00b7 Beyond the Installation",
      "url": "https://mjwallace.co.uk/blog/beyond-the-installation-3/",
      "published": "2026-09-23",
      "accessed": "2026-12-06",
      "claim": "The founder reports redistributing responsibilities to office and installation staff and introducing job management software to keep job records in one place. The transition date is unspecified."
    },
    {
      "id": "next-energypd",
      "account": "nextenergyuk.co.uk",
      "label": "Plus Dane Housing \u00b7 Retrofit contract",
      "url": "https://www.plusdane.co.uk/about-plus-dane/news-unity/news/plus-dane-partners-with-next-energy/",
      "published": "2026-10-23",
      "accessed": "2026-12-06",
      "claim": "Plus Dane announces a five-year agreement with Next Energy for retrofits across hundreds of homes, including solar installations. The announcement leaves record and portal ownership open."
    },
    {
      "id": "air-source",
      "account": "airsourcecompany.com",
      "label": "Air Source Company \u00b7 Coverage and services",
      "url": "https://www.airsourcecompany.com/",
      "accessed": "2026-12-06",
      "claim": "Company describes air-source heat pump installation and Midlands coverage."
    },
    {
      "id": "boxergy",
      "account": "boxergy.co.uk",
      "label": "Boxergy \u00b7 Company homepage",
      "url": "https://boxergy.co.uk/",
      "accessed": "2026-12-06",
      "claim": "Company lists solar, battery and heat pump installation in Scotland."
    },
    {
      "id": "gower",
      "account": "gowerrenewables.co.uk",
      "label": "Gower Renewables \u00b7 Installation and coverage",
      "url": "https://www.gowerrenewables.co.uk/",
      "accessed": "2026-12-06",
      "claim": "Swansea company lists solar and battery systems and coverage across South Wales."
    },
    {
      "id": "solarlink",
      "account": "solarlinkni.com",
      "label": "Solarlink Energy Systems \u00b7 Installation and coverage",
      "url": "https://www.solarlinkni.com/",
      "accessed": "2026-12-06",
      "claim": "Company lists solar and battery installs and coverage across Northern Ireland."
    },
    {
      "id": "boxergy-dunbar",
      "account": "boxergy.co.uk",
      "label": "Energy Saving Trust \u00b7 Dunbar installation",
      "url": "https://greenhomesnetwork.energysavingtrust.org.uk/CaseStudy.aspx?cid=1705&cindex=12",
      "accessed": "2026-12-07",
      "claim": "A homeowner in Dunbar describes receiving different advice between survey and installation. The case leaves a current role change open."
    },
    {
      "id": "dmh-journey",
      "account": "dmhelectricalandrenewables.co.uk",
      "label": "DMH \u00b7 Customer journey",
      "url": "https://dmhelectricalandrenewables.co.uk/from-concept-to-completion-the-customer-journey-renewables/",
      "accessed": "2026-12-07",
      "claim": "The company describes field installations and office preparation of handover packs."
    },
    {
      "id": "eco-jones",
      "account": "ecoproviders.co.uk",
      "label": "Eco Providers \u00b7 Social housing work",
      "url": "https://www.ecoproviders.co.uk/social-housing/",
      "accessed": "2026-12-07",
      "claim": "The Jones Court solar and battery installation serves a communal space. This establishes a specific project and leaves per-home evidence duties open."
    }
  ],
  "decisions": [
    {
      "role": "Historical research",
      "title": "Service expansion raised the first question",
      "detail": "Adding services appeared in early wins. Public customer accounts pointed to a possible mechanism, the effort of sharing information between growing teams.",
      "evidence": [
        "deal-01",
        "ecolo",
        "sunny"
      ]
    },
    {
      "role": "Independent challenge",
      "title": "A similar launch ended differently",
      "detail": "D02 already had a shared job record, and D05 saw similar rework without a service expansion. D12\u2019s announcement was too late to count. The parent changed the scout assignment from launch-led search to changes in workflow ownership and handoffs.",
      "evidence": [
        "deal-01",
        "deal-02",
        "deal-05",
        "deal-12"
      ]
    },
    {
      "role": "Parent decision",
      "title": "Check who owns each record",
      "detail": "D18 and D26 showed that clients and primes can prescribe the workflow. The contractor scout looked for an explicit party responsible for evidence across properties. The deal review also moved tool discretion and incumbent integration into early discovery.",
      "evidence": [
        "deal-07",
        "deal-18",
        "deal-22",
        "deal-26"
      ]
    },
    {
      "role": "Independent qualification",
      "title": "A vacancy led to a search for work already underway",
      "detail": "The qualifier held DMH because a vacancy alone leaves actual redistribution open. The parent looked for completed work under an explicitly new arrangement and found Spirit Energy\u2019s Peterborough installation. The housing scout\u2019s two recommendations each named the contractor\u2019s per-home responsibilities.",
      "evidence": [
        "dmh-vacancy",
        "spirit-rollout",
        "westville-programme",
        "upowa-phase1"
      ]
    }
  ],
  "methodology": [
    "This independent portfolio case study used 28 simulated opportunities with anonymised account references and a sample starting ICP. Real sources include Reonic\u2019s product pages, its published customer stories, and the public pages cited for each UK account.",
    "A Codex parent agent delegated research, compared won and lost examples, commissioned an independent challenge, revised its assignments and reviewed the scouts\u2019 sources. Published customer stories supplied product and problem context. The UK account screen uses observable operating evidence for discovery and leaves purchase intent and internal tool choice as open questions.",
    "The original run took place on 6 December. On 7 December, two separate scouts applied the broad profile and the exported plays to the same 11-company pool. A reviewer assessed both shortlists. Real outcomes and an independent account sample would be needed to evaluate sales effects."
  ]
};
