/* The scoring and routing rules from the Speed-to-Lead workflow, unchanged. The country list is cut to the choices on the page. */
export interface Lead { email: 'work' | 'personal'; industry: string; headcount: number | null; title: string; hubspot: boolean; country: string }

const senior = /\b(c(eo|to|fo|oo)|chief|vp|vice president|director|head of|founder|co-?founder|owner|president|partner)\b/i;
const software = /\b(software|saas|information technology|computer|it services|cloud|internet)\b/i;
const territories: Record<string, string> = { 'United States': 'AMER', Germany: 'EMEA', Singapore: 'APAC' };

export function scoreLead(lead: Lead) {
  const parts = [
    { name: 'Software company', points: 30, earned: software.test(lead.industry) },
    { name: '50 to 500 people', points: 25, earned: lead.headcount !== null && lead.headcount >= 50 && lead.headcount <= 500 },
    { name: 'Senior title', points: 25, earned: senior.test(lead.title) },
    { name: 'Uses HubSpot', points: 20, earned: lead.hubspot },
  ];
  const score = parts.reduce((sum, part) => sum + (part.earned ? part.points : 0), 0);
  const noData = !lead.industry && lead.headcount === null && !lead.hubspot && !lead.country;
  const action = lead.email === 'personal' ? 'personal' : noData ? 'no-data' : score >= 70 ? 'enroll' : score >= 40 ? 'review' : 'disqualify';
  return { parts, score, action, territory: territories[lead.country] ?? 'AMER', unknownCountry: !territories[lead.country] } as const;
}

/* The seven cases in the workflow's scoring test. */
const lead = (email: Lead['email'], industry: string, headcount: number | null, title: string, hubspot: boolean, country: string): Lead => ({ email, industry, headcount, title, hubspot, country });
export const testLeads: [string, Lead][] = [
  ['Strong fit', lead('work', 'Software', 220, 'VP RevOps', true, 'United States')],
  ['Borderline', lead('work', 'Software', 120, 'Marketing Manager', false, 'Germany')],
  ['Poor fit', lead('work', 'Construction', 8, 'Intern', false, 'United States')],
  ['Gmail address', lead('personal', 'Software', 220, 'VP RevOps', true, 'United States')],
  ['Unknown country', lead('work', 'Software', 120, 'VP RevOps', false, '')],
  ['No company data', lead('work', '', null, 'VP RevOps', false, '')],
  ['Singapore', lead('work', 'Software', 220, 'VP RevOps', true, 'Singapore')],
];
