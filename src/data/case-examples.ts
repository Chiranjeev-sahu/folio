import type { CaseExample, ProjectTheme } from './types';

export const caseExamples = {
  engine: {
    title: 'Would this lead make the shortlist?',
    intro: 'Change the evidence and see when the research engine exports a lead, holds it or tries another contact.',
    checks: ['Company fit', 'Current decision-maker', 'Independent email check', 'Recent buying signal'],
    scenarios: [
      ['All evidence present', ['Matches the brief', 'Role confirmed', 'Verified', 'Dated source found'], 'pass', 'Ready to rank', 'All four checks pass. The lead is eligible for scoring and export.'],
      ['No recent signal', ['Matches the brief', 'Role confirmed', 'Verified', 'Missing'], 'hold', 'Hold for research', 'A verified address can’t substitute for a buying signal. Save the record and look for dated evidence.'],
      ['Invalid email', ['Matches the brief', 'Role confirmed', 'Invalid', 'Dated source found'], 'stop', 'Try another contact', 'Keep the failed check in the record and look for another eligible person at the same company.'],
    ],
  },
  outbound: {
    title: 'Should this draft reach HubSpot?',
    intro: 'Try three versions of an outbound record. Both the contact and the reason for reaching out have to hold up.',
    checks: ['Target account', 'Founder email', 'Company fact'],
    scenarios: [
      ['Verified + cited', ['Fits the ICP', 'Verified', 'Source attached'], 'pass', 'Sync the draft', 'Create the linked CRM records and keep the draft with the contact for review.'],
      ['Thin research', ['Fits the ICP', 'Verified', 'Too little evidence'], 'hold', 'Withhold the draft', 'The address passes, but there’s no defensible company fact for a personalized opener.'],
      ['Invalid address', ['Fits the ICP', 'Invalid', 'Source attached'], 'stop', 'Quarantine the contact', 'A good opener can’t fix an invalid address. Stop the record before CRM sync.'],
    ],
  },
  inbound: {
    title: 'Where should this lead go?',
    intro: 'Follow a form submission through enrichment, routing and the human decision in Slack.',
    checks: ['Company context', 'Fit assessment', 'Slack decision'],
    scenarios: [
      ['Qualified lead', ['Enriched', 'Clear fit', 'Qualify'], 'pass', 'Stage for follow-up', 'Keep the CRM records linked and stage the lead in the paused campaign after approval.'],
      ['Borderline fit', ['Form data only', 'Needs review', 'Awaiting a decision'], 'hold', 'Send to manual review', 'Keep the available form data and let a person review the missing context before deciding.'],
      ['Disqualified lead', ['Enriched', 'Outside criteria', 'Disqualify'], 'stop', 'End the follow-up path', 'Keep the CRM record for reference and skip campaign enrollment.'],
    ],
  },
} satisfies Record<ProjectTheme, CaseExample>;
