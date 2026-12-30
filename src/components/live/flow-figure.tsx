'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { AddressBook } from '@phosphor-icons/react/dist/ssr/AddressBook';
import { Briefcase } from '@phosphor-icons/react/dist/ssr/Briefcase';
import { Broadcast } from '@phosphor-icons/react/dist/ssr/Broadcast';
import { Buildings } from '@phosphor-icons/react/dist/ssr/Buildings';
import { Check } from '@phosphor-icons/react/dist/ssr/Check';
import { ClipboardText } from '@phosphor-icons/react/dist/ssr/ClipboardText';
import { Crosshair } from '@phosphor-icons/react/dist/ssr/Crosshair';
import { EnvelopeSimple } from '@phosphor-icons/react/dist/ssr/EnvelopeSimple';
import { Factory } from '@phosphor-icons/react/dist/ssr/Factory';
import { MagnifyingGlass } from '@phosphor-icons/react/dist/ssr/MagnifyingGlass';
import { MapPin } from '@phosphor-icons/react/dist/ssr/MapPin';
import { Note } from '@phosphor-icons/react/dist/ssr/Note';
import { PaperPlaneTilt } from '@phosphor-icons/react/dist/ssr/PaperPlaneTilt';
import { Prohibit } from '@phosphor-icons/react/dist/ssr/Prohibit';
import { Quotes } from '@phosphor-icons/react/dist/ssr/Quotes';
import { ShieldCheck } from '@phosphor-icons/react/dist/ssr/ShieldCheck';
import { SlackLogo } from '@phosphor-icons/react/dist/ssr/SlackLogo';
import { Stack } from '@phosphor-icons/react/dist/ssr/Stack';
import { Table } from '@phosphor-icons/react/dist/ssr/Table';
import { Tray } from '@phosphor-icons/react/dist/ssr/Tray';
import { User } from '@phosphor-icons/react/dist/ssr/User';
import { UsersThree } from '@phosphor-icons/react/dist/ssr/UsersThree';

/* One working picture for each service: labelled parts, the wires between them, and a light that keeps running
   through. Everything is placed in hundredths of the stage's width. `s` is the order things arrive in,
   `t` the second of the loop at which something lights up. */
type Tint = 'yellow' | 'clay' | 'red' | 'steel' | 'green' | 'walnut' | 'ink';
type Mark = { Icon?: typeof Check; logo?: string; tint?: Tint };
const TALL = 68;

function Chip({ Icon, logo, tint = 'yellow' }: Mark) {
  return logo ? <span className="chip-logo"><img src={`/assets/tools/${logo}`} width="20" height="20" alt="" loading="lazy" /></span> : <span className="chip-mark" data-tint={tint}>{Icon && <Icon weight="fill" />}</span>;
}
function Pill({ x, y, w = 29, s = 0, t, tab, children, ...mark }: Mark & { x: number; y: number; w?: number; s?: number; t?: number; tab?: boolean; children: ReactNode }) {
  return <div className={tab ? 'ff-part ff-pill ff-tab' : 'ff-part ff-pill'} data-hit={t === undefined ? undefined : ''} style={{ '--x': x, '--y': y, '--w': w, '--s': s, '--t': t }}><Chip {...mark} /><b>{children}</b></div>;
}
function Box({ x, y, w, h, s = 0, className, children }: { x: number; y: number; w: number; h?: number; s?: number; className: string; children: ReactNode }) {
  return <div className={`ff-part ${className}`} style={{ '--x': x, '--y': y, '--w': w, '--h': h, '--s': s }}>{children}</div>;
}
function Hub({ x, y, w, title, rows, s = 3, ...mark }: Mark & { x: number; y: number; w: number; title: string; rows: (Mark & { name: string })[]; s?: number }) {
  return <Box x={x} y={y} w={w} s={s} className="ff-hub"><p><Chip {...mark} /><b>{title}</b></p><ul>{rows.map(({ name, ...row }, index) => <li key={name} style={{ '--t': 1 + index * .3 }}><Chip {...row} />{name}</li>)}</ul></Box>;
}
function Wires({ children }: { children: ReactNode }) { return <svg viewBox={`0 0 100 ${TALL}`} fill="none">{children}</svg>; }
function Wire({ from: [x1, y1], to: [x2, y2], t = 0, tint = 'red', dead }: { from: [number, number]; to: [number, number]; t?: number; tint?: Tint; dead?: boolean }) {
  const bend = (x2 - x1) * .52, d = `M${x1} ${y1}C${x1 + bend} ${y1} ${x2 - bend} ${y2} ${x2} ${y2}`;
  return <g data-tint={tint} style={{ '--t': t }}><path className="ff-wire" d={d} data-dead={dead || undefined} />{!dead && <><path className="ff-glow" d={d} pathLength="100" /><path className="ff-light" d={d} pathLength="100" /></>}<circle className="ff-end" cx={x1} cy={y1} r=".62" /></g>;
}
const fan = (ys: number[], x1: number, to: [number, number], tint?: Tint) => ys.map((y, index) => <Wire key={y} from={[x1, y]} to={to} t={index * .16} tint={tint} />);
const Tick = ({ t }: { t: number }) => <span className="ff-tick" style={{ '--t': t }}><Check weight="bold" /></span>;

/* Accounts around a target, fixed so that the page is the same every time: angle, distance, and whether it fits. */
const field: [number, number, boolean][] = [[12, 9, true], [58, 15, true], [100, 8, true], [150, 16, true], [196, 10, true], [238, 17, true], [285, 11, true], [330, 16, true], [32, 25, false], [84, 28, false], [128, 24, false], [172, 28, false], [215, 26, false], [262, 27, false], [306, 25, false], [350, 28, false]];

const scenes: Record<string, ReactNode> = {
  'custom-applications': <><Wires>{fan([12, 27, 42, 57], 33, [46, 34])}</Wires>
    <Pill x={1} y={12} w={32} s={0} Icon={Table} tint="green">Spreadsheet</Pill><Pill x={1} y={27} w={32} s={1} Icon={AddressBook} tint="red">CRM</Pill><Pill x={1} y={42} w={32} s={2} Icon={Tray} tint="yellow">Inbox</Pill><Pill x={1} y={57} w={32} s={3} Icon={Note} tint="walnut">Notes</Pill>
    <Box x={46} y={34} w={53} s={3} className="ff-window"><header><i /><i /><i /><b>Your app</b></header>
      <ul>{['Company researched', 'Fit scored', 'Evidence attached'].map((name, index) => <li key={name}><Tick t={1.2 + index * .3} />{name}</li>)}</ul>
      <footer><span className="ff-key" data-tint="yellow">Approve</span><span className="ff-key" data-plain="">Hold</span></footer>
      <svg className="ff-cursor" viewBox="0 0 20 22"><path d="M3 2l13.5 8.2-6 1.5-3.2 5.6z" fill="#161513" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" /></svg></Box></>,
  outbound: <><Wires>{fan([15, 34, 53], 28, [35, 34])}<Wire from={[65, 34]} to={[71, 34]} t={2} tint="green" /></Wires>
    <Pill x={1} y={15} w={27} s={0} logo="apollo.svg">Apollo</Pill><Pill x={1} y={34} w={27} s={1} Icon={Crosshair} tint="red">Your ICP</Pill><Pill x={1} y={53} w={27} s={2} Icon={Broadcast} tint="green">Signals</Pill>
    <Hub x={35} y={34} w={30} title="Outbound" Icon={Stack} tint="yellow" rows={[{ name: 'Find email', logo: 'clay.png' }, { name: 'Verify it', Icon: ShieldCheck, tint: 'green' }, { name: 'Draft it', Icon: Quotes, tint: 'ink' }]} />
    <Box x={71} y={34} w={28} s={5} className="ff-sheet ff-mail"><Chip Icon={EnvelopeSimple} tint="red" /><b>Draft</b>{[92, 100, 74, 88, 46].map((width, index) => <i key={index} style={{ '--l': width, '--t': 2.1 + index * .12 }} />)}<p><Tick t={2.9} />Your review</p></Box></>,
  'ai-research': <><Wires>{[11, 26, 42, 57].map((y, index) => <Wire key={y} from={[32, y]} to={[41, 34]} t={index * .16} tint={(['yellow', 'red', 'green', 'walnut'] as const)[index]} />)}<Wire from={[53, 34]} to={[62, 34]} t={1.3} tint="red" /></Wires>
    {([['Website', Buildings, 'yellow'], ['News', Broadcast, 'red'], ['Job posts', Briefcase, 'green'], ['Filings', ClipboardText, 'walnut']] as const).map(([name, Icon, tint], index) => <Pill key={name} tab x={1} y={[11, 26, 42, 57][index]} w={31} s={index} Icon={Icon} tint={tint}>{name}</Pill>)}
    <Box x={41} y={34} w={12} h={12} s={3} className="ff-core"><MagnifyingGlass weight="bold" /></Box>
    <Box x={62} y={34} w={37} s={5} className="ff-sheet ff-answer"><b>One answer</b>{([['yellow', 88], ['red', 70], ['green', 94], ['walnut', 58]] as const).map(([tint, width], index) => <p key={tint} style={{ '--t': 1.8 + index * .25 }}><i style={{ '--l': width }} /><span data-tint={tint}>{index + 1}</span></p>)}<small>Every line has a source</small></Box></>,
  'account-sourcing': <><div className="ff-radar"><i /><i /><i /><span /></div>
    {field.map(([angle, far, fits], index) => <i key={index} className="ff-dot" data-fits={fits || undefined} style={{ '--x': (50 + Math.cos(angle * Math.PI / 180) * far).toFixed(2), '--y': (34 + Math.sin(angle * Math.PI / 180) * far).toFixed(2), '--t': (((angle + 90) % 360) / 360 * 4.8).toFixed(2) }} />)}
    <Box x={44.5} y={34} w={11} h={11} s={1} className="ff-core"><Crosshair weight="bold" /></Box>
    <Pill x={1} y={8} w={27} s={2} Icon={Factory} tint="red">Industry</Pill><Pill x={76} y={8} w={23} s={3} Icon={UsersThree} tint="green">Size</Pill><Pill x={1} y={60} w={26} s={4} Icon={MapPin} tint="yellow">Region</Pill><Pill x={73} y={60} w={26} s={5} Icon={Prohibit} tint="walnut">Exclude</Pill></>,
  enrichment: <><Wires><Wire from={[32, 13]} to={[41, 25.5]} t={0} tint="red" /><Wire from={[32, 34]} to={[41, 34.5]} t={.45} tint="yellow" /><Wire from={[32, 55]} to={[41, 43.5]} t={.9} tint="green" /></Wires>
    <Pill x={1} y={13} w={31} s={0} logo="apollo.svg">Apollo</Pill><Pill x={1} y={34} w={31} s={1} logo="clay.png">Clay</Pill><Pill x={1} y={55} w={31} s={2} Icon={ShieldCheck} tint="green">ZeroBounce</Pill>
    <Box x={41} y={34} w={57} s={3} className="ff-sheet ff-record"><header><Chip Icon={User} tint="ink" /><b>Contact record</b></header>
      <ul>{([['Company', 'Matched', .9], ['Current role', 'Checked', 1.35], ['Work email', 'Verified', 1.8]] as const).map(([name, value, t]) => <li key={name}><span>{name}</span><em>{value}<Tick t={t} /></em></li>)}<li data-gap=""><span>Phone</span><em>Missing</em></li></ul></Box></>,
  'lead-routing': <><Wires><Wire from={[27, 34]} to={[33, 34]} tint="red" />{[13, 34, 55].map((y, index) => <Wire key={y} from={[62, 34]} to={[69, y]} t={1.8 + index * .2} tint={(['red', 'yellow', 'green'] as const)[index]} />)}</Wires>
    <Pill x={1} y={34} w={26} s={0} Icon={ClipboardText} tint="red">New lead</Pill>
    <Hub x={33} y={34} w={29} s={1} title="n8n" logo="n8n.svg" rows={[{ name: 'Enrich', logo: 'apollo.svg' }, { name: 'Score', Icon: Check, tint: 'green' }, { name: 'Route', Icon: User, tint: 'ink' }]} />
    <Pill x={69} y={13} w={30} s={3} t={2.6} Icon={SlackLogo} tint="walnut">Rep decides</Pill><Pill x={69} y={34} w={30} s={4} t={2.8} logo="hubspot.svg">HubSpot</Pill><Pill x={69} y={55} w={30} s={5} t={3} Icon={PaperPlaneTilt} tint="green">Follow-up</Pill></>,
};

export function FlowFigure({ id }: { id: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current!;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) node.dataset.seen = ''; node.toggleAttribute('data-running', entry.isIntersecting); }, { threshold: .3 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [id]);
  return <div className="flow-figure" ref={ref} aria-hidden="true"><div className="ff-fit"><div className="ff-stage" key={id} data-scene={id}>{scenes[id]}</div></div></div>;
}
