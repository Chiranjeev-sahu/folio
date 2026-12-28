/* How many of the 50 saved companies were still in after each check, and why the rest stopped. */
export const checks = [
  { label: 'Saved', left: 50, title: 'I saved 50 companies out of 266 matches.', why: 'The Apollo filter asked for US software companies with 11 to 50 people. It also returned companies labelled as airlines, hospitals and higher education, so I checked every website by hand.' },
  { label: 'Audited', left: 46, title: 'Four weren’t worth enriching.', why: 'evoJets charters private jets. CampusLogic, PeraHealth and Q88 had been acquired, so their founders were no longer the right people to write to. Dropping them here kept them out of every lookup that followed.' },
  { label: 'Founder', left: 38, title: 'Eight had no founder I could confirm.', why: 'Clay researched all 46 companies and found a founder at 38. This was the biggest loss in the whole run, so it’s where I’d add a second source first.' },
  { label: 'Email', left: 35, title: 'Three founders had no work email.', why: 'The waterfall tries one provider after another and stops at the first address it finds. For these three, every provider came back empty.' },
  { label: 'Valid', left: 34, title: 'One address was marked “do not mail”.', why: 'ZeroBounce cleared the other 34. The flagged address stayed in the Clay table and never reached HubSpot.' },
  { label: 'Drafted', left: 32, title: 'Two valid contacts got no draft.', why: 'The research on them was too thin to say anything specific, so I held them. The other 32 went into HubSpot with a draft built on a sourced fact. I prepared the drafts and sent none of them.' },
];
/* One entry per company: the number of checks it got through. */
export const threads = Array.from({ length: checks[0].left }, (_, index) => checks.filter(check => index < check.left).length);
