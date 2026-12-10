import type { ReactNode } from 'react';
import type { ProjectTheme } from '@/data/types';

function WindowChrome({ label, children }: { label: string; children: ReactNode }) {
  return <div className="study-window"><div className="study-chrome"><span className="study-mark">c.</span><span>{label}</span><span className="study-dots" aria-hidden="true">•••</span></div>{children}</div>;
}

function ResearchArtwork() {
  return <div className="study-blueprint" aria-hidden="true"><span className="study-blueprint-frame" /><span className="study-blueprint-diagram" /></div>;
}

function TargetingPreview() {
  return <div className="project-visual study-research study-reverse-icp" role="img" aria-label="Reverse ICP turns patterns in won and lost deals into two targeting plays, then a shortlist. The Reonic investigation compared eleven accounts and recommended Spirit Energy, Westville Group and UPOWA.">
    <ResearchArtwork />
    <div className="research-composition targeting-composition" aria-hidden="true">
      <div className="research-caption"><span>REVERSE ICP</span><span>01 / FIND THE PATTERN</span></div>
      <div className="research-headline">Better targets start<br /><em>with a better question.</em></div>
      <div className="targeting-history">
        <div className="research-paper history-note"><span className="research-label">WON DEALS</span><strong>What made it urgent?</strong><span className="note-rule" /><span className="note-rule note-rule-short" /></div>
        <div className="research-paper history-note"><span className="research-label">LOST DEALS</span><strong>What kept them put?</strong><span className="note-rule" /><span className="note-rule note-rule-short" /></div>
      </div>
      <div className="research-bridge"><span>COMPARE THE BUYING SITUATIONS</span></div>
      <div className="targeting-plays">
        <div className="research-paper targeting-play"><span className="research-label">PLAY 01</span><strong>Field-to-office<br />handoffs</strong><small>Survey → quote → install</small></div>
        <div className="research-paper targeting-play"><span className="research-label">PLAY 02</span><strong>Per-home<br />evidence</strong><small>Records across a programme</small></div>
      </div>
      <div className="shortlist-connector"><span>↓</span><span>TAKE THE PLAYS INTO THE MARKET</span></div>
      <div className="research-paper targeting-shortlist"><div><span className="research-label">REONIC / ACCOUNT SHORTLIST</span><span className="research-count">3 recommended</span></div><p><span>Spirit Energy</span><span>Westville Group</span><span>UPOWA</span></p></div>
      <div className="research-footnote"><span>11 accounts compared</span><span>2 plays. A reason for every account.</span></div>
    </div>
  </div>;
}

function SignalPreview() {
  return <div className="project-visual study-research study-buying-signals" role="img" aria-label="Buying Signal Intelligence follows Stream from an August hiring signal suggesting a planned migration to December engineering evidence of the migration underway. The saved decision changes from investigate to an exploratory conversation about cloud costs.">
    <ResearchArtwork />
    <div className="research-composition signal-composition" aria-hidden="true">
      <div className="research-caption"><span>BUYING SIGNAL INTELLIGENCE</span><span>02 / FOLLOW THE CHANGE</span></div>
      <div className="research-headline">Timing changes.<br /><em>The reasoning stays.</em></div>
      <div className="signal-ledger research-paper">
        <div className="signal-ledger-heading"><span className="research-label">NORTH.CLOUD / STREAM</span><span className="signal-saved">↗ CASE REOPENED</span></div>
        <div className="signal-timeline">
          <div className="signal-event"><span className="signal-node" /><div className="signal-event-heading"><time>22 AUG</time><span className="signal-state signal-investigate">Investigate</span></div><strong>Migration planned.</strong><p>Hiring points to an AWS → GCP move.</p><small>Saved question: has the move started?</small></div>
          <div className="signal-event signal-event-current"><span className="signal-node" /><div className="signal-event-heading"><time>01 DEC</time><span className="signal-state signal-approach">Worth approaching</span></div><strong>Migration underway.</strong><p>Engineering confirms the move is in progress.</p><small>New evidence. Updated decision.</small></div>
        </div>
        <div className="signal-next"><span>↳</span><div><span className="research-label">NEXT CONVERSATION</span><strong>Explore costs across both clouds.</strong></div></div>
      </div>
      <div className="research-footnote"><span>Evidence → decision → follow-up</span><span>Context carried forward.</span></div>
    </div>
  </div>;
}

export function ProjectPreview({ theme }: { theme: ProjectTheme }) {
  if (theme === 'reverse-icp') return <TargetingPreview />;
  if (theme === 'buying-signals') return <SignalPreview />;

  if (theme === 'engine') return <div className="project-visual study-engine" role="img" aria-label="Illustration of four qualification checks and the research run’s 30 exported leads.">
    <div className="study-orbit" aria-hidden="true" />
    <div className="study-interface" aria-hidden="true"><WindowChrome label="Research workspace"><div className="study-body">
      <div className="study-heading"><strong>Account qualification</strong></div>
      <div className="study-metrics"><span><b>36</b>researched</span><span><b>30</b>exported</span><span><b>10</b>briefs</span></div>
      <div className="evidence-table">{['Company fit', 'Current role', 'Verified address', 'Dated signal'].map(title => <div key={title}><span className="evidence-check">✓</span><span>{title}</span><span className="evidence-status">Confirmed</span></div>)}</div>
      <div className="study-bottom"><span>Sources saved with lead</span></div>
    </div></WindowChrome></div>
  </div>;
  if (theme === 'outbound') return <div className="project-visual study-outbound" role="img" aria-label="Illustration of the outbound funnel from 46 target companies to 32 company-specific drafts.">
    <div className="study-float outbound-float" aria-hidden="true"><span>Founder outreach queue</span><strong>32 drafts</strong><small>Source attached</small></div>
    <div className="study-preview-mask" aria-hidden="true"><div className="study-interface"><WindowChrome label="Outbound workbench"><div className="study-body">
      <div className="study-heading"><strong>Founder outreach queue</strong></div>
      <div className="outbound-stages"><span><b>46</b>targets</span><i>→</i><span><b>34</b>valid emails</span><i>→</i><span><b>32</b>drafts</span></div>
      <div className="draft-sheet"><div><span className="draft-label">Company fact</span><span className="source-tag">Source attached</span></div><p>Company fact <span>→</span> email opener</p><div className="draft-lines"><i /><i /><i /></div><div className="draft-footer"><span>✓ Verified contact</span><span>Review draft ↗</span></div></div>
      <div className="withheld-note"><strong>2 contacts held for research</strong></div>
    </div></WindowChrome></div></div>
  </div>;
  return <div className="project-visual study-inbound" role="img" aria-label="Illustration of a Slack qualification card linked to the inbound lead’s HubSpot deal.">
    <div className="study-float inbound-float" aria-hidden="true"><span>Inbound lead review</span><strong>New inbound lead</strong><small>Decision written to HubSpot</small></div>
    <div className="study-preview-mask" aria-hidden="true"><div className="study-interface"><WindowChrome label="Inbound dispatcher"><div className="study-body">
      <div className="study-heading"><strong>Inbound lead review</strong></div>
      <div className="routing-line"><span>Tally</span><i>→</i><span>Apollo</span><i>→</i><span>HubSpot</span></div>
      <div className="handoff-sheet"><div className="handoff-title"><span className="handoff-symbol">↳</span><div><strong>New inbound lead</strong><small>Enriched · scored · associated</small></div><span className="handoff-dot" /></div><div className="handoff-fields"><span>Company context<b>Enriched</b></span><span>Fit assessment<b>Review in Slack</b></span></div><div className="handoff-actions"><span>✓ Qualify</span><span>Disqualify</span></div></div>
      <div className="withheld-note"><strong>Decision written to HubSpot</strong></div>
    </div></WindowChrome></div></div>
  </div>;
}
