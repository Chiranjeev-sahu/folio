(window.reverseIcpCases ??= Object.create(null))["gorgias"] = {
  "business": "Gorgias",
  "market": "US",
  "as_of": "2026-12-07",
  "data_note": "Independent demonstration using 12 simulated opportunities. The research sources are public. Purchase intent and measured sales impact are unknown.",
  "headline": "Which stores have order changes their support team must act on?",
  "summary": "Agents tested what happens when customers ask to edit a live order or switch support channels, then looked for real brands with those workflows.",
  "baseline": "US brands selling physical products online directly to consumers.",
  "discovered": "Online brands where customer care must handle edits or cancellations before shipment, or manage the same order workflow across multiple channels.",
  "comparison": "An independent baseline search found examples of US direct-to-consumer stores. Play research looked for brand-owned tasks tied to a particular order. These example lists are exploratory.",
  "plays": [
    {
      "id": "order-cutoff",
      "title": "Order changes before fulfilment",
      "situation": "Customer care has to help with address changes, skips or cancellations before a direct order ships or a scheduled charge is placed.",
      "search": "Pair a live presale, refill or timed shipment with a support policy that names an edit, skip or cancellation deadline and a brand-owned action.",
      "verify": "Confirm the steps handled by self-service, customer care and fulfilment, and the order states each team is allowed to change.",
      "basis": "G03 linked address edits to a warehouse cutoff. G05 and G12 show variants involving refills or drops. G06 announced its subscription after the lost sale. G08 assigned exchange work to a partner.",
      "evidence": [
        "g03",
        "g05",
        "g06",
        "g08",
        "g12",
        "gorgias-glamnetic",
        "gorgias-shopify"
      ],
      "targeting": {
        "audience": "US direct-to-consumer brands with a live store offer such as pre-orders, drops or scheduled refills and control of a support step for those orders.",
        "signals": [
          "A live pre-order or scheduled refill with a deadline to edit or cancel",
          "A help policy directs customers to staff for cases the portal cannot handle",
          "A current shipment or launch window makes order state relevant to a support request"
        ],
        "requirements": [
          {
            "id": "live-order-flow",
            "evidence": "A live offer or rolling policy identifies a particular order flow and a meaningful cutoff before shipping, charging or warehouse processing."
          },
          {
            "id": "brand-owned-exception",
            "evidence": "An official policy or operational source says brand staff handle a named edit, skip, cancellation or other order exception under that flow. A self-service link alone is insufficient."
          }
        ],
        "disqualifiers": [
          {
            "id": "self-serve-covers-scope",
            "evidence": "The existing workflow is confirmed to resolve all of the in-scope changes without a brand-team exception."
          },
          {
            "id": "external-order-control",
            "evidence": "A marketplace, agency or fulfilment partner owns the complete exception and the brand has no separate action to take."
          }
        ],
        "research_sources": [
          "Current storefront offers and launch pages",
          "Official order-edit, subscription and fulfilment policies",
          "First-party support documentation and platform case studies"
        ],
        "conversation": {
          "roles": [
            "customer experience lead",
            "ecommerce operations lead"
          ],
          "potential_pain": "Staff may need to look up order status in another system or pass a change to fulfilment before a deadline.",
          "product_value": "Gorgias can bring supported store order context and permitted order or subscription actions into a support conversation.",
          "question": "What happens when a customer asks your team to edit or cancel a live order before the cut-off, and where does the agent check whether the change is still allowed?",
          "avoid_assuming": "Leave request frequency, delays, tool switching and support for a particular payment or fulfilment setup open."
        }
      }
    },
    {
      "id": "order-channels",
      "title": "The same order across support channels",
      "situation": "A brand-owned support team handles a named order issue with more than one channel or team involved, such as warranty escalation or a return that moves between email and chat.",
      "search": "Find first-party instructions or role responsibilities tying two channels to a particular order flow. Verify what information follows the customer.",
      "verify": "Find out whether the same order and conversation history are already visible in both channels, and which cases are handled by a partner.",
      "basis": "G01, G07 and G10 connect order context to support across channels. G02, G08 and G09 show retailer ownership, a partner portal or working incumbent coverage. Public account research left this play as a direction to investigate further.",
      "evidence": [
        "g01",
        "g02",
        "g07",
        "g08",
        "g09",
        "g10",
        "gorgias-one-block"
      ],
      "targeting": {
        "audience": "US online brands whose own support team handles order-specific questions through more than one named channel or team.",
        "signals": [
          "A warranty or return flow explicitly moving between chat, email, phone or staff teams",
          "A new channel for the same order support work",
          "A role responsible for carrying order status and previous replies across channels"
        ],
        "requirements": [
          {
            "id": "named-shared-order-flow",
            "evidence": "A public first-party account connects two named support channels or teams to the same order, return or warranty flow. Generic contact listings are leads."
          },
          {
            "id": "brand-owned-support",
            "evidence": "The brand's team controls an in-scope support step or manages the transfer itself."
          }
        ],
        "disqualifiers": [
          {
            "id": "context-already-shared",
            "evidence": "Current tooling is confirmed to share order details and conversation history across this flow and no separate gap is identified."
          },
          {
            "id": "partner-owns-flow",
            "evidence": "Retailer or fulfilment partner owns the in-scope order conversations end to end."
          }
        ],
        "research_sources": [
          "Official help centres and returns instructions",
          "Live support job descriptions",
          "First-party customer operations updates and incumbent vendor stories"
        ],
        "conversation": {
          "roles": [
            "customer support lead",
            "customer experience director"
          ],
          "potential_pain": "A second channel may lack the order or conversation history the first agent worked from.",
          "product_value": "Gorgias can bring eligible channels and supported ecommerce order data into one team workspace.",
          "question": "When a customer follows up about the same order in another channel, what can the next agent see about the order and the first reply?",
          "avoid_assuming": "Leave actual duplicate contacts, integration support and whether the current inbox already shares context open."
        }
      }
    }
  ],
  "accounts": [
    {
      "name": "Splendid Spoon",
      "domain": "splendidspoon.com",
      "status": "recommended",
      "baseline_found": false,
      "play": "order-cutoff",
      "reason": "Its meal-delivery account shows an order-specific edit deadline. The brand asks customers to contact its support team after a missed deadline and says the team coordinates with fulfilment and delivery partners.",
      "gap": "What status can a support agent see before accepting a late edit, and which changes can the team make without involving a partner?",
      "evidence": [
        "spoon-offer",
        "spoon-cutoffs"
      ]
    },
    {
      "name": "Raw Dog Food & Co.",
      "domain": "rawdogfoodandco.com",
      "status": "recommended",
      "baseline_found": false,
      "play": "order-cutoff",
      "reason": "The Colorado retailer tells customers to contact its staff with an order number to change or cancel a pending order. Staff can also change delivery method before the shipment releases.",
      "gap": "How do agents see shipment status and confirm a customer change before the delivery method locks? Which current tools already handle that?",
      "evidence": [
        "raw-order-help",
        "raw-delivery"
      ]
    },
    {
      "name": "CannonKeys",
      "domain": "cannonkeys.com",
      "status": "recommended",
      "baseline_found": false,
      "play": "order-cutoff",
      "reason": "It lists a live keyboard preorder with a Q1 2027 arrival estimate. Its published policy accepts assisted preorder cancellations before a shipping label is created, alongside a self-service option.",
      "gap": "Which preorders still reach staff through the contact widget, and can the team see label status when deciding whether a cancellation is still possible?",
      "evidence": [
        "cannon-touchstone",
        "cannon-policy",
        "cannon-faq"
      ]
    },
    {
      "name": "NovelKeys",
      "domain": "novelkeys.com",
      "status": "lead",
      "baseline_found": false,
      "play": "order-cutoff",
      "reason": "The retailer documents brand-owned support for product orders and different rules for standard and extras preorders. Its customer help site uses Help Scout.",
      "gap": "Which live products permit staff-assisted cancellation and which already have sufficient coverage in existing tools?",
      "evidence": [
        "novelkeys-help",
        "novelkeys-catalog"
      ]
    },
    {
      "name": "Purple",
      "domain": "purple.com",
      "status": "baseline",
      "baseline_found": true,
      "play": null,
      "reason": "The US mattress brand sells physical goods in a direct online store and through other channels.",
      "gap": "The baseline search left the current order support workflow and vendor relationships unassessed.",
      "evidence": [
        "purple-filing",
        "purple-store"
      ]
    },
    {
      "name": "Rothy\u2019s",
      "domain": "rothys.com",
      "status": "baseline",
      "baseline_found": true,
      "play": null,
      "reason": "The US footwear brand sells physical goods through its own online storefront and stores.",
      "gap": "The baseline search left specific order-change or support signals unassessed.",
      "evidence": [
        "rothys-privacy",
        "rothys-store"
      ]
    }
  ],
  "evidence": [
    {
      "id": "g01",
      "record": "G01",
      "label": "Duplicate replies after an added channel",
      "claim": "Agents handled the same delivery issue separately and could not see the other reply and order together."
    },
    {
      "id": "g02",
      "record": "G02",
      "label": "Retail partner handles its own orders",
      "claim": "The retailer owned its own orders and staff at the brand already saw orders and replies in the same tool."
    },
    {
      "id": "g03",
      "record": "G03",
      "label": "Presale changes before warehouse cutoff",
      "claim": "Support checked fulfilment records separately and some address changes arrived after the deadline."
    },
    {
      "id": "g05",
      "record": "G05",
      "label": "Subscription changes across teams",
      "claim": "Two teams handled skips, cancellations, refunds and edits, with the order and subscription state brought together in a trial."
    },
    {
      "id": "g06",
      "record": "G06",
      "label": "June promotion after a May loss",
      "claim": "The public promotion followed close. Earlier notes describe stable volumes and an email marketing evaluation."
    },
    {
      "id": "g07",
      "record": "G07",
      "label": "Warranty chat and prior email context",
      "claim": "Agents added chat and had to pull order and serial details separately."
    },
    {
      "id": "g08",
      "record": "G08",
      "label": "Partner owns exchanges",
      "claim": "The fulfilment partner owned exchanges in a mandated system the brand could not change."
    },
    {
      "id": "g09",
      "record": "G09",
      "label": "Incumbent already sees the order",
      "claim": "Repeat contacts existed and the current tool handled them across email and chat. The company kept it."
    },
    {
      "id": "g10",
      "record": "G10",
      "label": "Return state copied across channels",
      "claim": "Support staff copied tracking and refund status across chat, email and returns during a seasonal promotion."
    },
    {
      "id": "g12",
      "record": "G12",
      "label": "Drops and scheduled refills",
      "claim": "Staff reconciled order changes and cancellations around scheduled shipments."
    },
    {
      "id": "gorgias-one-block",
      "label": "Gorgias customer story \u00b7 One Block Down",
      "url": "https://www.gorgias.com/customers/one-block-down",
      "accessed": "2026-12-07",
      "claim": "The vendor describes support inquiries across several channels and using Shopify order context in one inbox."
    },
    {
      "id": "gorgias-glamnetic",
      "label": "Gorgias customer story \u00b7 Glamnetic",
      "url": "https://www.gorgias.com/customers/glamnetic-support",
      "accessed": "2026-12-07",
      "claim": "The vendor describes address and item edits ahead of a fulfilment handoff and an integration to check shipment state."
    },
    {
      "id": "gorgias-shopify",
      "label": "Gorgias help centre \u00b7 Shopify integration",
      "url": "https://helpcenter.gorgias.com/en-US/shopify-101-81814",
      "accessed": "2026-12-07",
      "claim": "Gorgias documents viewing orders and performing supported edits, cancellations and refunds subject to Shopify status and permissions."
    },
    {
      "id": "spoon-offer",
      "account": "splendidspoon.com",
      "label": "Splendid Spoon \u00b7 Current meal plans",
      "url": "https://splendidspoon.com/pages/how-it-works",
      "accessed": "2026-12-07",
      "claim": "The store offers ongoing meal plans and lets customers change deliveries."
    },
    {
      "id": "spoon-cutoffs",
      "account": "splendidspoon.com",
      "play": "order-cutoff",
      "label": "Splendid Spoon \u00b7 Order cutoffs",
      "url": "https://faqs.splendidspoon.com/ordering/what-are-the-order-cut-off-times-hjrer47k",
      "accessed": "2026-12-07",
      "claim": "The account shows an order-specific edit date. After it passes, customers can contact brand staff who coordinate with fulfilment partners. A change is not guaranteed."
    },
    {
      "id": "raw-order-help",
      "account": "rawdogfoodandco.com",
      "play": "order-cutoff",
      "label": "Raw Dog Food & Co. \u00b7 Order help",
      "url": "https://rawdogfoodandco.com/pages/customer-service",
      "accessed": "2026-12-07",
      "claim": "For a pending order the retailer asks customers to send their order number and request to staff. Modification and cancellation close at shipment."
    },
    {
      "id": "raw-delivery",
      "account": "rawdogfoodandco.com",
      "play": "order-cutoff",
      "label": "Raw Dog Food & Co. \u00b7 Delivery policy",
      "url": "https://rawdogfoodandco.com/pages/raw-dog-food-delivery",
      "accessed": "2026-12-07",
      "claim": "The retailer describes staff changing delivery method before shipment and asks for the order number by text for delayed deliveries."
    },
    {
      "id": "cannon-touchstone",
      "account": "cannonkeys.com",
      "label": "CannonKeys \u00b7 Touchstone preorder",
      "url": "https://cannonkeys.com/products/touchstone",
      "accessed": "2026-12-07",
      "claim": "The store lists a limited preorder with a Q1 2027 arrival estimate. It says the keyboards have already been ordered."
    },
    {
      "id": "cannon-policy",
      "account": "cannonkeys.com",
      "play": "order-cutoff",
      "label": "CannonKeys \u00b7 Cancellation and edit policy",
      "url": "https://cannonkeys.com/pages/policies",
      "accessed": "2026-12-07",
      "claim": "Cancellation is available before label creation through the portal or support widget. The fee table explicitly includes preorders. The policy identifies the brand's Rhode Island warehouse."
    },
    {
      "id": "cannon-faq",
      "account": "cannonkeys.com",
      "label": "CannonKeys \u00b7 Group buy policy",
      "url": "https://cannonkeys.com/pages/faqs",
      "accessed": "2026-12-07",
      "claim": "Brand support accepts group-buy enquiries through its ticket system and uses different cancellation terms depending on the group-buy stage."
    },
    {
      "id": "darwin-incumbent",
      "label": "Darwin\u2019s \u00b7 Support form",
      "url": "https://support.darwinspet.com/en-US/contact",
      "accessed": "2026-12-07",
      "claim": "The live support form links to the Gorgias privacy policy, evidence of an existing Gorgias-powered support surface."
    },
    {
      "id": "mosaic-incumbent",
      "label": "Mosaic Foods \u00b7 Support form",
      "url": "https://faqs.mosaicfoods.com/en-US/contact",
      "accessed": "2026-12-07",
      "claim": "The live support form links to the Gorgias privacy policy, evidence of an existing Gorgias-powered support surface."
    },
    {
      "id": "novelkeys-help",
      "account": "novelkeys.com",
      "label": "NovelKeys \u00b7 Standard preorder cancellation",
      "url": "https://novelkeys-llc.helpscoutdocs.com/article/88-can-i-cancel-a-preorder",
      "accessed": "2026-12-07",
      "claim": "The Help Scout-hosted article describes staff-assisted cancellation before shipment for standard preorders."
    },
    {
      "id": "novelkeys-catalog",
      "account": "novelkeys.com",
      "label": "NovelKeys \u00b7 Preorder catalogue",
      "url": "https://novelkeys.com/collections/preorders",
      "accessed": "2026-12-07",
      "claim": "The store lists preorder items including limited extras with exclusions. Confirm terms for the current product before attributing the general policy."
    },
    {
      "id": "purple-filing",
      "account": "purple.com",
      "label": "Purple \u00b7 Annual filing",
      "url": "https://www.sec.gov/Archives/edgar/data/1643953/000121390026036974/ea0274767-10k_purple.htm",
      "accessed": "2026-12-07",
      "claim": "Purple's filing gives Utah offices and a direct-to-consumer ecommerce channel."
    },
    {
      "id": "purple-store",
      "account": "purple.com",
      "label": "Purple \u00b7 Mattress store",
      "url": "https://purple.com/mattresses",
      "accessed": "2026-12-07",
      "claim": "The company sells mattresses on its direct online store."
    },
    {
      "id": "rothys-privacy",
      "account": "rothys.com",
      "label": "Rothy\u2019s \u00b7 Company address",
      "url": "https://rothys.com/policies/privacy-policy",
      "accessed": "2026-12-07",
      "claim": "The company identifies its San Francisco address."
    },
    {
      "id": "rothys-store",
      "account": "rothys.com",
      "label": "Rothy\u2019s \u00b7 Online footwear",
      "url": "https://rothys.com/collections/womens-flats",
      "accessed": "2026-12-07",
      "claim": "The direct online store sells physical footwear to consumers."
    }
  ],
  "decisions": [
    {
      "role": "Historical research",
      "title": "Separate order work from generic growth",
      "detail": "The simulated wins involved changes or missing context attached to specific orders. In the losses, ownership sometimes sat elsewhere or an existing inbox worked.",
      "evidence": [
        "g01",
        "g03",
        "g08",
        "g09",
        "gorgias-one-block"
      ]
    },
    {
      "role": "Independent challenge",
      "title": "Verify who acts before an order is released",
      "detail": "The challenger moved the search to live policy, cutoff and a concrete brand duty. A promotion after close was excluded, and subscription edits were grouped with time-sensitive order changes to avoid counting the same work twice.",
      "evidence": [
        "g05",
        "g06",
        "g08",
        "g12"
      ]
    },
    {
      "role": "Public research and qualification",
      "title": "Check the help desk as well as the policy",
      "detail": "Darwin\u2019s and Mosaic Foods match the work but show Gorgias on their support forms. CannonKeys moved from an ambiguous group-buy lead to a discovery pick for preorder cancellation once we confirmed a separate label cutoff and staff contact path. The shortlisted sources support time-sensitive order work. Cross-channel support remains a research direction.",
      "evidence": [
        "spoon-cutoffs",
        "raw-order-help",
        "darwin-incumbent",
        "mosaic-incumbent",
        "cannon-touchstone",
        "cannon-policy"
      ]
    }
  ],
  "methodology": [
    "Independent Codex case study using 12 simulated opportunities and real public sources. The Gorgias customer stories are vendor-published examples. They informed research questions and were kept out of the prospect list.",
    "The same workflow compared wins and losses, challenged the explanation, and searched customer policies and operational sources. An advertised policy can establish the work and its deadline. Internal friction and purchase intent need discovery."
  ]
};
