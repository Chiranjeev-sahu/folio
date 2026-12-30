'use client';

import { span, spline, type Point } from '@/lib/spline';
import { usePlay } from './use-play';

/* One line through all three steps: tangled while the workflow is mapped, straight once it is built, then checked. */
const route = Array.from({ length: 141 }, (_, step): Point => { const t = step / 140, swing = 42 * Math.max(0, 1 - t / .62) ** .7 * Math.min(1, t * 12), turn = 2.2 + t * 52; return [8 + t * 884 + Math.cos(turn) * swing * 1.5, 52 + Math.sin(turn) * swing]; });
const line = spline(route), checks = [668, 758, 848];
export function ProcessLine() {
  const { ref, phase } = usePlay<HTMLDivElement>(.8);
  return <div className="process-line" ref={ref} data-phase={phase}><svg viewBox="0 0 900 104" fill="none" aria-hidden="true" style={{ '--l': span(route) + 30 }}><path className="process-path" d={line} /><path className="process-packet" d={line} />
    {checks.map((x, index) => <g key={x} style={{ '--s': index }}><rect x={x - 15} y="37" width="30" height="30" rx="8.5" /><path d={`M${x - 6.5} 52.5l4.5 4.5 9-9.5`} /></g>)}</svg></div>;
}
