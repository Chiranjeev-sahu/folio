/* The same eleven real companies, ranked two ways. Findings are condensed from the published Reonic report. */
const lists = [
  { title: 'Ranked by the broad profile', score: '0 of 3', label: 'had a dated reason to call', picks: [
    ['Boxergy', 'One older job where the advice changed between survey and installation. Nothing current found.', 'https://greenhomesnetwork.energysavingtrust.org.uk/CaseStudy.aspx?cid=1705&cindex=12'],
    ['DMH Electrical & Renewables', 'Advertised a design coordinator role. Whether the work has changed is unconfirmed.', 'https://dmhelectricalandrenewables.co.uk/new-vacancy-renewable-energy-sales-design-coordinator/'],
    ['Eco Providers', 'Advertised a coordinator to check installation evidence. No current multi-home rollout confirmed.', 'https://www.ecoproviders.co.uk/news/careers/project-coordinator-electrical-installations/'],
  ] },
  { title: 'Ranked by the deal pattern', score: '3 of 3', label: 'had a dated reason to call', picks: [
    ['UPOWA', 'Won a three-year Winchester contract in October that includes certification and handover.', 'https://www.upowa.co.uk/news/2026/10/27/upowa-secures-three-year-solar-battery-contract-winchester-city-council'],
    ['Westville Group', 'Started a Broxtowe programme in January, with staff collecting photos and guarantees for each property.', 'https://www.westvillegroup.co.uk/project/broxtowe-borough-efficiency/'],
    ['Spirit Energy', 'Uses local technicians for surveys and installs outside its home area, while design stays central.', 'https://blog.spiritenergy.co.uk/homeowner/quality-of-solar-and-battery-install'],
  ] },
];

export function Shortlists() {
  return <div className="shortlists">{lists.map((list, index) => <section className={index ? 'panel rise shortlist-best' : 'panel rise'} key={list.title}><h3>{list.title}</h3><p className="shortlist-score"><strong>{list.score}</strong> {list.label}</p>
    <ol>{list.picks.map(([name, finding, source]) => <li key={name}><a href={source} target="_blank" rel="noreferrer">{name}</a><p>{finding}</p></li>)}</ol></section>)}</div>;
}
