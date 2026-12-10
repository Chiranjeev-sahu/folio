import type { CaseExample } from './types';

export const caseExamples = {
  "engine": {
    "title": "Which leads qualify for ranking?",
    "checks": [
      "Company fit",
      "Decision-maker",
      "Email check",
      "Buying signal"
    ],
    "scenarios": [
      [
        "Complete evidence",
        [
          "Matches brief",
          "Role confirmed",
          "Independently verified",
          "Dated source"
        ],
        "pass",
        "Rank the account.",
        "All four requirements are met."
      ],
      [
        "Missing signal",
        [
          "Matches brief",
          "Role confirmed",
          "Independently verified",
          "Still needed"
        ],
        "hold",
        "Resume signal research.",
        "The existing contact checks carry forward."
      ],
      [
        "Invalid email",
        [
          "Matches brief",
          "Role confirmed",
          "Invalid address",
          "Dated source"
        ],
        "stop",
        "Find another contact.",
        "Keep the company research and record the failed address."
      ]
    ]
  },
  "outbound": {
    "title": "Which contacts sync to HubSpot?",
    "checks": [
      "Account",
      "Founder email",
      "Company fact"
    ],
    "scenarios": [
      [
        "Sourced draft",
        [
          "Fits target",
          "Verified",
          "Source attached"
        ],
        "pass",
        "Sync to HubSpot.",
        "Link the records and save the email draft on the contact."
      ],
      [
        "Thin research",
        [
          "Fits target",
          "Verified",
          "More detail needed"
        ],
        "hold",
        "Hold for research.",
        "Keep the verified address and find a specific fact for the opener."
      ],
      [
        "Invalid address",
        [
          "Fits target",
          "Invalid",
          "Source attached"
        ],
        "stop",
        "Isolate the address.",
        "The contact stays out of the CRM sync."
      ]
    ]
  },
  "inbound": {
    "title": "What happens after a lead is scored?",
    "checks": [
      "Company data",
      "Fit",
      "Rep decision"
    ],
    "scenarios": [
      [
        "Approved",
        [
          "Enriched",
          "Meets criteria",
          "Qualify"
        ],
        "pass",
        "Stage follow-up.",
        "Apply the approval to the linked deal."
      ],
      [
        "Borderline",
        [
          "Form details",
          "Needs review",
          "Pending"
        ],
        "hold",
        "Route to review.",
        "A rep can assess the lead using the submitted details."
      ],
      [
        "Declined",
        [
          "Enriched",
          "Outside criteria",
          "Disqualify"
        ],
        "stop",
        "Close the follow-up path.",
        "Record the decision on the deal and skip enrollment."
      ]
    ]
  }
} satisfies Record<'engine' | 'outbound' | 'inbound', CaseExample>;
