const caseKey = new URLSearchParams(window.location.search).get('case');
const extraCases = window.reverseIcpCases || {};
const selectedCase = Object.hasOwn(extraCases, caseKey) ? caseKey : 'reonic';
const report = extraCases[selectedCase] || window.reverseIcpReport;

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function downloadFile(content, type, filename) {
  const url = URL.createObjectURL(new Blob([content], {type}));
  const link = element('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function appendFields(list, fields) {
  for (const [label, value] of fields) list.append(element('dt', label), element('dd', value));
}

function render(result) {
  const byId = (id) => document.getElementById(id);
  const evidence = new Map(result.evidence.map((source) => [source.id, source]));
  const plays = new Map(result.plays.map((play) => [play.id, play]));
  const groups = {
    all: 'All accounts',
    recommended: 'Recommended',
    lead: 'Research leads',
    baseline: 'Baseline examples',
  };
  const statusLabels = {
    recommended: 'Recommended',
    lead: 'Research lead',
    baseline: 'Baseline prospect',
  };

  function sources(references) {
    const panel = element('details', null, 'sources');
    const total = references.length;
    panel.append(element('summary', `${total} ${total === 1 ? 'source' : 'sources'}`));
    const list = element('ul');
    for (const id of references) {
      const source = evidence.get(id);
      const item = element('li');
      if (source.url) {
        const link = element('a', source.label);
        link.href = source.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        item.append(link);
      } else {
        item.append(element('strong', `${source.record} · ${source.label}`));
      }
      item.append(element('p', source.claim));
      if (source.url) {
        const timing = [source.event && `Event ${source.event}`, source.published ? `Published ${source.published}` : 'Publication date unlisted', source.accessed && `Checked ${source.accessed}`];
        item.append(element('p', timing.filter(Boolean).join(' · '), 'meta'));
      }
      list.append(item);
    }
    panel.append(list);
    return panel;
  }

  const recommendations = result.accounts.filter((account) => account.status === 'recommended');
  document.querySelector(`[data-case="${selectedCase}"]`)?.setAttribute('aria-current', 'page');
  byId('case-label').textContent = `${result.business} / ${result.market} case study`;
  byId('hero-title').textContent = result.headline;
  byId('summary').textContent = result.summary;
  document.title = `Reverse ICP · ${result.business} / ${result.market}`;
  if (result.data_note) {
    byId('data-note').textContent = result.data_note;
    byId('data-note').hidden = false;
  }
  byId('comparison-note').textContent = result.comparison;
  for (const [label, value] of [['Starting ICP', result.baseline], ['Discovered ICP', result.discovered]].filter((entry) => entry[1])) {
    byId('comparison').append(element('dt', label), element('dd', value));
  }
  for (const [number, label] of [[result.plays.length, 'targeting plays'], [recommendations.length, 'recommended accounts']]) {
    const metric = element('div');
    metric.append(element('strong', String(number)), element('span', label));
    byId('metrics').append(metric);
  }

  for (const play of result.plays) {
    const card = element('article', null, 'play');
    card.append(element('h3', play.title), element('p', play.situation));
    const checklist = element('dl', null, 'play-details');
    appendFields(checklist, [['Look for', play.search], ['Verify early', play.verify], ['Historical evidence', play.basis]]);
    card.append(checklist);
    if (play.targeting) {
      const instructions = element('details', null, 'sources');
      const rules = element('dl', null, 'play-details');
      const targeting = play.targeting;
      const conversation = targeting.conversation;
      appendFields(rules, [
        ['Who to target', targeting.audience],
        ['Signals', targeting.signals.join(' · ')],
        ['To prioritise', targeting.requirements.map((rule) => rule.evidence).join(' ')],
        ['When to pass', targeting.disqualifiers.map((rule) => rule.evidence).join(' ')],
        ['Where to look', targeting.research_sources.join(' · ')],
        ['Who to ask', conversation.roles.join(' · ')],
        ['Possible pain', conversation.potential_pain],
        ['Product connection', conversation.product_value],
        ['Opening question', conversation.question],
        ['Keep open', conversation.avoid_assuming],
      ]);
      instructions.append(element('summary', 'Targeting rules and conversation'), rules);
      card.append(instructions);
    }
    card.append(sources(play.evidence));
    byId('play-list').append(card);
  }

  if (result.plays.length && result.plays.every((play) => play.targeting)) {
    const button = byId('export-plays');
    button.hidden = false;
    button.addEventListener('click', () => {
      const references = new Set(result.plays.flatMap((play) => play.evidence));
      const payload = {business: result.business, market: result.market, as_of: result.as_of, version: 1,
        data_note: result.data_note ?? null, plays: result.plays, evidence: result.evidence.filter((source) => references.has(source.id))};
      downloadFile(JSON.stringify(payload, null, 2) + '\n', 'application/json', `${selectedCase}-targeting-plays.json`);
    });
  }

  if (result.comparison_review) {
    const review = result.comparison_review;
    const accounts = new Map(result.accounts.map((account) => [account.domain, account]));
    const comparison = element('section', null, 'comparison-review');
    const picks = element('dl', null, 'play-details');
    for (const [label, domains] of [['Starting ICP picks', review.baseline_picks], ['Discovered ICP picks', review.play_picks]]) {
      picks.append(element('dt', label), element('dd', domains.map((domain) => accounts.get(domain).name).join(' · ')));
    }
    comparison.append(element('h3', 'Same companies, two shortlists'), element('p', review.method), picks,
      element('p', review.finding), element('p', review.limit, 'gap'));
    for (const audit of review.assessments) {
      const entry = element('details', null, 'sources');
      const fields = element('dl', null, 'play-details');
      appendFields(fields, [['Buying evidence', audit.buying_evidence], ['Product fit', audit.product_fit],
        ['Opening question', audit.question], ['Potential blocker', audit.blocker]]);
      entry.append(element('summary', accounts.get(audit.domain).name), fields, sources(audit.evidence));
      comparison.append(entry);
    }
    byId('comparison-review').append(comparison);
  }

  let activeFilter = 'all';
  let visibleAccounts = [];
  const search = byId('account-search');
  const playFilter = byId('play-filter');
  for (const play of result.plays) {
    const option = element('option', play.title);
    option.value = play.id;
    playFilter.append(option);
  }

  function showAccounts() {
    const query = search.value.trim().toLocaleLowerCase();
    const visible = result.accounts.filter((account) => {
      const matchesStatus = activeFilter === 'baseline' ? account.baseline_found : activeFilter === 'all' || account.status === activeFilter;
      const matchesPlay = playFilter.value === 'all' || account.play === playFilter.value;
      const searchable = [account.name, account.domain, account.reason, account.gap, plays.get(account.play)?.title].filter(Boolean).join(' ').toLocaleLowerCase();
      return matchesStatus && matchesPlay && searchable.includes(query);
    });
    visibleAccounts = visible;
    const list = byId('account-list');
    list.replaceChildren();
    byId('filter-count').textContent = `${visible.length} of ${result.accounts.length} accounts shown`;
    byId('export-accounts').disabled = visible.length === 0;
    if (!visible.length) list.append(element('p', 'No matching accounts. Try another search or clear the filters.', 'empty-state'));
    for (const account of visible) {
      const card = element('article', null, 'account');
      const title = element('div', null, 'account-title');
      title.append(element('h3', account.name), element('span', account.domain, 'meta'));
      const body = element('div');
      const path = account.baseline_found ? 'Found in the original baseline search' : 'Found by play research';
      body.append(element('p', path, 'meta'), element('p', account.reason), element('p', `Open question · ${account.gap}`, 'gap'));
      if (account.play) body.prepend(element('p', plays.get(account.play).title, 'account-play'));
      body.append(sources(account.evidence));
      const badge = element('span', statusLabels[account.status], `status ${account.status}`);
      card.append(title, body, badge);
      list.append(card);
    }
  }

  const filters = byId('filter-list');
  for (const [key, label] of Object.entries(groups)) {
    if (key === 'baseline' && !result.baseline) continue;
    const count = result.accounts.filter((account) => key === 'baseline' ? account.baseline_found : key === 'all' || account.status === key).length;
    const button = element('button', `${label} (${count})`);
    button.type = 'button';
    button.setAttribute('aria-pressed', String(key === 'all'));
    button.setAttribute('aria-controls', 'account-list');
    button.addEventListener('click', () => {
      for (const filter of filters.children) filter.setAttribute('aria-pressed', String(filter === button));
      activeFilter = key;
      showAccounts();
    });
    filters.append(button);
  }
  search.addEventListener('input', showAccounts);
  playFilter.addEventListener('change', showAccounts);
  byId('reset-filters').addEventListener('click', () => {
    search.value = '';
    playFilter.value = 'all';
    activeFilter = 'all';
    for (const [index, button] of [...filters.children].entries()) button.setAttribute('aria-pressed', String(index === 0));
    showAccounts();
    search.focus();
  });
  byId('export-accounts').addEventListener('click', () => {
    const rows = [['Name', 'Domain', 'Status', 'Buying situation', 'Qualification', 'Open question', 'Baseline found', 'Evidence IDs', 'Source URLs', 'Research checked', 'Data note']];
    for (const account of visibleAccounts) rows.push([
      account.name, account.domain, statusLabels[account.status], plays.get(account.play)?.title || '',
      account.reason, account.gap, account.baseline_found, account.evidence.join(' | '),
      account.evidence.map((id) => evidence.get(id).url).filter(Boolean).join(' | '), result.as_of, result.data_note || '',
    ]);
    const cell = (value) => {
      let text = String(value);
      if (/^\s*[=+@-]/.test(text) || /^[\t\r\n]/.test(text)) text = `'${text}`;
      return `"${text.replaceAll('"', '""')}"`;
    };
    const csv = '\uFEFF' + rows.map((row) => row.map(cell).join(',')).join('\r\n');
    downloadFile(csv, 'text/csv;charset=utf-8', `reverse-icp-accounts-${result.as_of}.csv`);
  });
  showAccounts();

  for (const decision of result.decisions) {
    const item = element('li');
    item.append(element('p', decision.role, 'eyebrow'), element('h3', decision.title), element('p', decision.detail), sources(decision.evidence));
    byId('decision-list').append(item);
  }
  const reviewed = new Intl.DateTimeFormat('en-GB', {dateStyle: 'long', timeZone: 'UTC'}).format(new Date(result.as_of));
  byId('method-list').append(element('p', `Research checked ${reviewed}.`, 'meta'));
  for (const paragraph of result.methodology) byId('method-list').append(element('p', paragraph));
}

if (report) render(report);
else document.getElementById('load-error').hidden = false;
