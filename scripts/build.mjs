import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const {person, projects, library} = await import('../src/content.mjs?t='+Date.now());
const {cardVisual,toolsSection}=await import('../src/visuals.mjs?t='+Date.now());
const {serviceOfferings}=await import('../src/services.mjs?t='+Date.now());
const {caseExamples}=await import('../src/case-examples.mjs?t='+Date.now());
const {handwrittenWordmark}=await import('../src/signature.mjs?t='+Date.now());
const {seoHead,sitemap,robots}=await import('../src/seo.mjs?t='+Date.now());
const root = process.cwd();
const themeInit = await fs.readFile(path.join(root, 'public/theme-init.js'), 'utf8');
const assetRevision=createHash('sha256').update(Buffer.concat(await Promise.all(['styles.css','print.css','polish.css','theme.css','theme.js','theme-init.js','app.js','assets/favicon.svg'].map(f=>fs.readFile(path.join(root,'public',f)))))).digest('hex').slice(0,10);
const revisionedAssets=['/styles.css','/print.css','/polish.css','/theme.css','/theme.js','/app.js','/assets/favicon.svg','/favicon.ico','/assets/apple-touch-icon.png'];
const assetUrl=file=>{const ext=path.extname(file);return file.slice(0,-ext.length)+'.'+assetRevision+ext;};
export const out = path.join(root,'dist');
const e = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arrow = '<span aria-hidden="true" class="arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18 18 6M6 6h12v12"/></svg></span>';
const link = (url,text,cls='')=>`<a class="${cls}" href="${url}">${text}${arrow}</a>`;
const email = `mailto:${person.email}`;
const stamps = p=>`<div class="tags">${p.stack.map(x=>`<span>${e(x)}</span>`).join('')}</div>`;
function caseExample(project) {
  const {title, intro, checks, scenarios} = caseExamples[project.theme];
  const checkValues = checks.map((_, column) => {
    // Share identical values so unaffected rows don't briefly fade.
    const samplesByValue = new Map();
    scenarios.forEach(([, values], index) => {
      const value = values[column];
      if (!samplesByValue.has(value)) samplesByValue.set(value, []);
      samplesByValue.get(value).push(index);
    });
    return [...samplesByValue].map(([value, samples]) =>
      `<span data-samples="${samples.join(' ')}">${e(value)}</span>`
    ).join('');
  });
  return `<section class="case-cover" aria-label="${e(project.title)} interactive example">
    <div class="scenario-lab">
      <div class="scenario-intro">
        <p class="page-label">Try the workflow</p>
        <h2>${e(title)}</h2>
        <p>${e(intro)}</p>
        <fieldset class="scenario-options">
          <legend>Choose a sample</legend>
          <div class="scenario-choices">
            ${scenarios.map(([name], index)=>`<label><input class="sr-only" type="radio" name="case-scenario" value="${index}" ${index===0?'checked':''}><span>${e(name)}</span></label>`).join('')}
          </div>
        </fieldset>
        <p class="scenario-disclosure">Illustrative scenarios using sample data.</p>
      </div>
      <div class="scenario-panels">
        <dl class="scenario-checks">${checks.map((check, i)=>`<div><dt>${e(check)}</dt><dd class="scenario-stack">${checkValues[i]}</dd></div>`).join('')}</dl>
        <div class="scenario-outcome">
          <div class="scenario-stack" aria-hidden="true">
            ${scenarios.map(([, , state], index)=>`<span class="scenario-symbol" data-state="${state}" data-samples="${index}">${{pass:'✓', hold:'…', stop:'↳'}[state]}</span>`).join('')}
          </div>
          <div class="scenario-stack">
            ${scenarios.map(([, , , decision, explanation], index)=>`<div class="scenario-answer" data-samples="${index}"><h3>${e(decision)}</h3><p>${e(explanation)}</p></div>`).join('')}
          </div>
        </div>
      </div>
      <p class="sr-only" aria-live="polite" data-scenario-status></p>
    </div>
  </section>`;
}
function walkthrough(project) {
  const recording = project.video?.match(/^https:\/\/www\.loom\.com\/share\/([a-f0-9]{32})$/);
  if (!recording) return '';
  return `<section class="case-walkthrough" id="walkthrough">
    <h2>Watch the walkthrough</h2>
    <div class="case-player">
      <a class="case-player-cover" href="${e(project.video)}" data-loom-id="${recording[1]}" data-video-title="${e(project.title)} walkthrough" aria-label="Play ${e(project.title)} walkthrough">
        <img class="poster-light" src="/assets/share-${e(project.slug)}.jpg" alt="" width="1200" height="630" loading="lazy" decoding="async">
        <img class="poster-dark" src="/assets/walkthrough-${e(project.slug)}-dark.svg" alt="" width="1200" height="630" loading="lazy" decoding="async">
        <span class="case-play-icon" aria-hidden="true">▶</span>
      </a>
    </div>
    <a class="case-player-link" href="${e(project.video)}" target="_blank" rel="noopener">Open ${e(project.title)} video on Loom ${arrow}</a>
  </section>`;
}
function nav(active='') {return `<a href="#main" class="skip-link">Skip to content</a>
  <header class="site-header">
    <a class="wordmark signature-wordmark" href="/" aria-label="Chiranjeev Kumar Sahu, home">${handwrittenWordmark()}</a>
    <nav id="main-nav" aria-label="Main navigation">${[['/work/','Work'],['/services/','Services'],['/about/','About']].map(([href,name],i)=>`<a href="${href}" style="--nav-order:${i}" ${active===name?'aria-current="page"':''}><span class="nav-number" aria-hidden="true">0${i+1}</span>${name}</a>`).join('')}<a class="nav-contact" href="/contact/" style="--nav-order:3" ${active==='Contact'?'aria-current="page"':''}>Let’s talk ${arrow}</a></nav>
    <div class="header-controls">
      <button class="theme-toggle" type="button" data-theme-toggle aria-label="Dark theme" aria-pressed="false" hidden>
        <svg class="theme-sun" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>
        <svg class="theme-moon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.9 13a9 9 0 1 1-9.9-9.9 7 7 0 0 0 9.9 9.9Z"/></svg>
        <span class="sr-only" data-theme-label>Light</span>
      </button>
      <button class="menu-toggle" aria-expanded="false" aria-controls="main-nav"><span class="menu-label">Menu</span><span class="menu-icon" aria-hidden="true"><i></i><i></i></span></button>
    </div>
  </header><div class="nav-scrim" data-menu-dismiss aria-hidden="true"></div>`;}


function footer() { return `<footer class="site-footer" data-footer><div class="footer-art" aria-hidden="true"></div><div class="footer-top"><p class="footer-question">Something in your<br>GTM <em>not quite clicking?</em></p><div class="footer-contact"><p>Tell me what you’re working on.</p>${link(email,person.email,'email-link')}<div class="footer-social">${link(person.linkedin,'LinkedIn')}<a href="/contact/">Contact details</a></div></div></div><div class="footer-bottom"><span>${person.name}</span><span>Independent GTM engineer</span><a href="#top">Back to top ↑</a></div><div class="footer-signature" aria-hidden="true">Chiranjeev.</div></footer>`; }
function shell({title,description,body,active='',explore=false,route='/'}) {const pageTitle=route==='/'?`${person.name} | GTM Engineer`:`${title} | ${person.name}`;return `<!doctype html><html lang="en" id="top"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="theme-color" content="#ffffff"><script>${themeInit}</script><title>${e(pageTitle)}</title><meta name="description" content="${e(description)}"><meta property="og:title" content="${e(pageTitle)}"><meta property="og:description" content="${e(description)}"><meta property="og:type" content="website"><link rel="icon" href="${assetUrl('/assets/favicon.svg')}" type="image/svg+xml"><link rel="icon" href="${assetUrl('/favicon.ico')}" sizes="any"><link rel="apple-touch-icon" href="${assetUrl('/assets/apple-touch-icon.png')}"><link rel="preload" href="/fonts/caslon-1.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/fonts/fonts.css"><link rel="stylesheet" href="${assetUrl('/styles.css')}"><link rel="stylesheet" href="${assetUrl('/print.css')}"><link rel="stylesheet" href="${assetUrl('/polish.css')}">${explore?'<link rel="stylesheet" href="/prototype.css">':''}<script type="module" src="${assetUrl('/app.js')}"></script><link rel="stylesheet" href="${assetUrl('/theme.css')}"><script type="module" src="${assetUrl('/theme.js')}"></script>${explore?'<script type="module" src="/prototype.js"></script>':''}${seoHead({route,title,description})}</head><body>${nav(active)}<main id="main">${body}</main>${footer()}<div class="viewport-blur" aria-hidden="true"><i></i><i></i><i></i><i></i></div></body></html>`;}

function qualification(id='hero'){return `<div class="qualification" data-qualification><div class="qual-top"><span class="app-mark" aria-hidden="true">g.</span><span>From signal to shortlist</span><span class="tiny-label">Try it</span></div><div class="qual-content"><div class="qual-heading"><span class="label">AI GTM Engine</span><h2>A lead worth<br><em>following up.</em></h2></div><label class="scenario-label" for="scenario-${id}">Choose an account scenario</label><select id="scenario-${id}" data-scenario><option value="qualified">Strong fit + verified contact</option><option value="missing">Good fit, missing signal</option><option value="invalid">Good fit, invalid email</option></select><div class="qual-checks"><div><span>Company fits the ICP</span><span data-check="company">Confirmed</span></div><div><span>Current decision-maker</span><span data-check="person">Confirmed</span></div><div><span>Independent email verification</span><span data-check="email">Verified</span></div><div><span>Recent, sourced signal</span><span data-check="signal">Found</span></div></div><div class="qual-outcome" aria-live="polite"><span data-outcome>Ready for export</span><span aria-hidden="true" data-outcome-icon>↗</span></div><p class="demo-note" data-reason>All four checks pass. Scoring can now rank this account.</p></div><div class="qual-bottom"><span>Interactive logic example</span><span>No data is sent</span></div></div>`;}

function hero(kind='editorial'){ if(kind==='workbench')return `<section class="hero hero-workbench"><div class="hero-kicker"><span>Chiranjeev Kumar Sahu</span><span>GTM engineering</span></div><h1>From first signal<br>to <em>next action.</em></h1><div class="workbench-layout"><div class="workbench-copy"><p>I build custom GTM applications, outbound systems, and AI research tools for startup founders.</p>${link('/work/','Explore the work','button primary')}<span class="workbench-aside">A system should know what to do.<br>And when to ask a person.</span></div>${qualification('workbench')}</div></section>`;
return `<section class="hero hero-editorial"><div class="hero-text"><p class="hero-eyebrow"><span class="hero-name">Chiranjeev Kumar Sahu</span>Independent GTM engineer</p><h1>Less busywork.<br><em>More GTM.</em></h1><p class="hero-description">Custom applications, outbound systems, and AI research tools. Built for the way your team actually works.</p><div class="hero-actions">${link('/work/','Explore the work','button primary')}${link('/contact/','Let’s talk','text-link')}</div></div><div class="hero-object"><div class="object-note">A little less guesswork.<br><em>A lot more evidence.</em></div>${qualification('editorial')}</div></section>`;}

function flow(p){return `<ol class="flow" aria-label="${e(p.title)} workflow">${p.steps.map((s,i)=>`<li><span class="flow-number" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><span>${e(s)}</span></li>`).join('')}</ol>`;}
function printHero(){return `<section class="hero hero-print" aria-label="Introduction"><picture class="print-art" aria-hidden="true"><source media="(max-width: 640px)" srcset="/assets/ultramarine-engraving-960.webp"><img src="/assets/ultramarine-engraving-1440.webp" width="1440" height="720" alt="" fetchpriority="high" decoding="async"></picture><div class="print-topline"><span>Independent GTM engineer</span><span>Research. Systems. Applications.</span></div><div class="print-copy"><h1>Chiranjeev.</h1><p>I build custom GTM applications, outbound systems, and AI research tools for startup founders.</p><div class="hero-actions">${link('/work/','Explore the work','button primary')}${link('/contact/','Let’s talk','text-link')}</div></div><div class="print-baseline"><p>Less busywork.<br><em>More GTM.</em></p><a href="#work">Selected work below <span class="down-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14m-5-5 5 5 5-5"/></svg></span></a></div></section>`;}
function projectCard(p,i){return `<article class="project-card reveal ${i===0?'project-feature':''}" data-category="${p.theme}">${link('/work/'+p.slug+'/',cardVisual(p),'project-image-link')}<div class="project-card-copy"><span class="project-category">${e(p.category)}</span><h3>${link('/work/'+p.slug+'/',e(p.title))}</h3><p>${e(p.description)}</p>${stamps(p)}</div></article>`;}
function selected(){return `<section class="section selected-work" id="work"><div class="section-title reveal"><h2>Proof, in<br><em>the projects.</em></h2><p>Built, tested, and documented.<br>A closer look at what I can do.</p></div><div class="project-grid">${projects.map(projectCard).join('')}</div>${link('/work/','All projects','text-link all-projects')}</section>`;}
function servicesBlock(){return `<section class="section services-home"><div class="services-intro reveal"><div><p class="page-label">WHERE I CAN HELP</p><h2>What’s the<br><em>bottleneck?</em></h2></div><p>From finding the right accounts to getting the next handoff right. Pick the part that’s slowing you down.</p></div><div class="service-rows">${serviceOfferings.map(o=>`<a class="service-row reveal" href="/services/#${o.id}"><div><h3>${o.title}</h3><p>${o.problem}</p><span class="service-summary">${o.detail}</span></div>${arrow}</a>`).join('')}</div><div class="services-footnote"><p>Not sure where the problem starts?<br>Tell me how the work gets done today.</p>${link('/contact/','Let’s figure it out','text-link')}</div></section>`;}

function aboutStrip(){return `<section class="section about-strip reveal"><span class="large-initial" aria-hidden="true">c<span>.</span></span><div><h2>A builder, from<br><em>problem to handoff.</em></h2><p>I’m Chiranjeev Kumar Sahu. I like finding the problem underneath the busywork, then building something useful around it.</p>${link('/about/','A bit about me','text-link')}</div></section>`;}
function home(){return shell({title:'GTM systems, built around your work',description:'Chiranjeev Kumar Sahu builds custom GTM applications, outbound systems, and AI research tools for startup founders.',body:printHero()+`<div class="expertise-line"><span>Research that carries evidence.</span><span>Data that earns its place.</span><span>Handoffs with a next step.</span></div>`+selected()+servicesBlock()+toolsSection()+aboutStrip()});}

function work(){return shell({route:'/work/',title:'GTM Engineering Projects',active:'Work',description:'Explore GTM engineering projects across account research, outbound systems, enrichment, and inbound routing.',body:`<section class="page-intro"><p class="page-label">Selected work</p><h1>Systems with<br><em>something to show.</em></h1><p>Three projects in depth, plus a few more things I’ve built. Each starts with a real workflow problem.</p></section><section class="section work-index"><h2 class="sr-only">Featured projects</h2><div class="filter-bar" aria-label="Filter projects"><button data-filter="all" aria-pressed="true">All work</button><button data-filter="engine" aria-pressed="false">Research</button><button data-filter="outbound" aria-pressed="false">Outbound</button><button data-filter="inbound" aria-pressed="false">Inbound</button></div><p class="sr-only" data-filter-status aria-live="polite">Showing all 3 projects</p><div class="project-grid">${projects.map(projectCard).join('')}</div></section><section class="section project-library"><h2>More from<br><em>the workbench.</em></h2><p>Supporting builds and experiments, documented in Notion.</p><div class="library-grid">${library.map(([title,copy,id])=>`<a href="https://www.notion.so/${id}" target="_blank" rel="noopener noreferrer"><h3>${e(title)}${arrow}</h3><p>${e(copy)}</p><span>Open project notes</span></a>`).join('')}</div></section>`});}

const caseSections = [['walkthrough', 'Walkthrough'], ['problem', 'The problem'], ['approach', 'How I built it'], ['results', 'What it demonstrates'], ['boundaries', 'Scope & boundaries']];

function detail(p, index) {
  const next = projects[(index + 1) % projects.length];
  const sections = caseSections.filter(([id]) => id !== 'walkthrough' || p.video);
  return shell({
    route: '/work/' + p.slug + '/', title: p.title, active: 'Work', description: p.description,
    body: `<article class="case-study">
      <section class="case-intro">
        <a class="back-link" href="/work/">← Selected work</a>
        <p class="page-label">${e(p.category)}</p><h1>${e(p.title)}</h1>
        <p class="case-deck">${e(p.short)}</p>${stamps(p)}<p class="scope">${e(p.scope)}</p>
      </section>
      ${caseExample(p)}
      <div class="case-layout">
        <aside class="case-toc"><span>Inside the build</span>
          <nav aria-label="Case study sections">${sections.map(([id, label])=>`<a href="#${id}">${label}</a>`).join('')}</nav>
        </aside>
        <div class="case-body">
          <p class="case-lead">${e(p.intro)}</p>
          <dl class="case-facts">${p.facts.map(([value,label])=>`<div><dt>${e(label)}</dt><dd>${e(value)}</dd></div>`).join('')}</dl>
          ${walkthrough(p)}
          <section id="problem"><h2>The problem</h2><p>${e(p.problem)}</p></section>
          <section id="approach">
            <h2>How I built it</h2>${flow(p)}
            <ol class="approach-list">${p.approach.map(([title,copy],i)=>`<li class="approach-step">
              <span aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><div><h3>${e(title)}</h3><p>${e(copy)}</p></div>
            </li>`).join('')}</ol>
            ${p.theme==='inbound'? `<figure class="real-proof case-workflow">
              <img src="/assets/inbound-workflow.webp" srcset="/assets/inbound-workflow-800.webp 800w, /assets/inbound-workflow.webp 1761w" sizes="(max-width: 760px) 90vw, 720px" alt="The n8n workflow, from form intake to the Slack decision handler" width="1761" height="552" loading="lazy" decoding="async">
              <figcaption>Actual n8n workflow, from intake to handoff.</figcaption>
            </figure><figure class="real-proof">
              <img src="/assets/slack-handoff.webp" alt="Actual Slack lead decision card from the sandbox demonstration" width="586" height="657" loading="lazy" decoding="async">
              <figcaption>Slack decision card from the project demonstration.</figcaption>
            </figure>` : ''}
          </section>
          <section id="results">
            <div class="case-result"><h2>What it demonstrates</h2><p>${e(p.result)}</p></div>
            <ul class="decision-notes" aria-label="Design decisions">${p.decisions.map(text=>`<li><span aria-hidden="true">↳</span>${e(text)}</li>`).join('')}</ul>
          </section>
          <section id="boundaries" class="boundaries">
            <h2>Scope & boundaries</h2><p>${e(p.limits)}</p>
            ${p.source?link(p.source,'Read the full project notes','text-link'):''}
          </section>
        </div>
      </div>
      <a class="next-project" href="/work/${next.slug}/"><span>Next project</span><h2>${e(next.title)}</h2>${arrow}</a>
    </article>`
  });
}

function services(){return shell({route:'/services/',title:'How I can help',active:'Services',description:'Custom GTM applications, outbound, AI research, account sourcing, data enrichment, and inbound CRM workflows for startup founders.',body:`<section class="page-intro"><p class="page-label">How I can help</p><h1>Bring the problem.<br><em>We’ll build from there.</em></h1><p>Research taking too long? Data you can’t trust? Handoffs that keep slipping? Here’s where I can get involved.</p></section><nav class="service-jump section" aria-label="Explore services">${serviceOfferings.map(o=>`<a href="#${o.id}">${o.title}</a>`).join('')}</nav><div class="service-catalog">${serviceOfferings.map(o=>`<section class="section service-detail reveal" id="${o.id}"><div class="service-situation"><p class="page-label">THE STARTING POINT</p><p>${o.problem}</p></div><div><h2>${o.title}</h2><p>${o.copy}</p><ul>${o.items.map(x=>`<li>${x}</li>`).join('')}</ul><p class="service-delivery">${o.detail}</p>${link(o.proof,o.proofLabel,'text-link')}</div></section>`).join('')}</div><section class="section process-section"><h2>Start small.<br><em>Make it useful.</em></h2><div class="process-grid"><div><span>Understand</span><h3>Map the workflow</h3><p>Walk through the task, the tools you use, and where the work gets stuck.</p></div><div><span>Build</span><h3>Make the useful part</h3><p>Agree on a focused scope and make the core workflow tangible.</p></div><div><span>Hand over</span><h3>Make it dependable</h3><p>Test the failure cases and document how to run and maintain the system.</p></div></div>${link('/contact/','Tell me about the problem','text-link')}</section>`});}

function about(){return shell({route:'/about/',title:'About Chiranjeev',active:'About',description:'Meet Chiranjeev Kumar Sahu. A freelance GTM engineer who likes breaking messy processes into useful, dependable systems.',body:`<section class="page-intro about-intro"><p class="page-label">A bit about me</p><h1>I like making<br><em>the pieces work.</em></h1><p>I’m Chiranjeev Kumar Sahu. A GTM engineer drawn to the messy space between a good idea and a process that actually works.</p></section><section class="section about-story"><div class="about-letter" aria-hidden="true">c.</div><div><h2>Give me a messy process.<br><em>That’s where I like to start.</em></h2><p>I enjoy taking something scattered across tabs, spreadsheets, and manual steps, and working out how the pieces could fit together. That’s what draws me to GTM: there’s usually an interesting problem hiding underneath the busywork.</p><p>I start with how the work gets done today. What takes too long? What keeps getting missed? Which decisions need a person? Then I build around those answers, whether that means a research tool, an outbound system, or a better way to handle a new lead.</p><p class="about-note">The projects here are self-directed builds and assessments. They’re a way to show you how I think, what I can build, and the choices I make along the way.</p>${link('/work/','See how that shows up in the work','text-link')}</div></section><section class="section principles"><h2>How I like<br><em>to work.</em></h2><div><article><h3>Understand before building</h3><p>Get to the part that’s actually causing the problem before choosing a tool.</p></article><article><h3>Keep the reasoning visible</h3><p>A useful answer should come with a source and a clear reason to trust it.</p></article><article><h3>Leave room for judgment</h3><p>Automate the repetitive steps. Keep a person involved where the decision matters.</p></article></div></section>`});}

function contact(){return shell({route:'/contact/',active:'Contact',title:'Let’s talk',description:'Have a GTM workflow to improve? Email Chiranjeev Kumar Sahu or connect on LinkedIn.',body:`<section class="contact-page"><p class="page-label">A good place to start</p><h1>What are<br><em>you building?</em></h1><p class="contact-intro">Tell me about the research, data, or manual workflow you’d like to improve. A rough explanation is plenty.</p><div class="contact-email">${link(email,person.email)}<button class="copy-email" data-copy-email="${person.email}" aria-label="Copy email address">Copy email</button><span class="copy-feedback" data-copy-status aria-live="polite"></span></div><div class="contact-bottom"><div><h2>Not sure what to write?</h2><p>What does your team do manually?<br>Which tools are involved?<br>What would a useful result look like?</p></div>${link(person.linkedin,'Find me on LinkedIn','text-link')}</div></section>`});}
function explore(){return shell({route:'/explore/',title:'Homepage design comparison',description:'Compare two working homepage openings for the portfolio.',explore:true,body:`<div class="explore-intro"><span>Homepage exploration</span><a href="/">Return to the website ${arrow}</a></div><div id="stage"></div><template id="editorial-template">${hero('editorial')}</template><template id="workbench-template">${hero('workbench')}</template><section class="explore-context"><p>Compare the opening, then explore the full site.</p>${link('/work/','Explore the work','text-link')}</section><nav class="proto-picker" aria-label="Prototype variants"><span class="proto-picker-highlight" aria-hidden="true"></span><button class="proto-picker-item" data-active aria-current="true">Editorial</button><button class="proto-picker-item">Workbench</button><span class="proto-picker-divider" aria-hidden="true"></span><button class="proto-picker-item proto-picker-replay" aria-label="Replay animation (R)">↻</button></nav>`});}

export async function build(){
  await fs.mkdir(out,{recursive:true});
  await fs.cp(path.join(root,'public'),out,{recursive:true});
  for(const file of revisionedAssets)await fs.copyFile(path.join(root,'public',file),path.join(out,assetUrl(file)));
  const pages={'/':home(),'/work/':work(),'/services/':services(),'/about/':about(),'/contact/':contact(),'/explore/':explore()};
  projects.forEach((p,i)=>pages['/work/'+p.slug+'/']=detail(p,i));
  for(const [route,html]of Object.entries(pages)){const folder=path.join(out,route);await fs.mkdir(folder,{recursive:true});await fs.writeFile(path.join(folder,'index.html'),html);}
  await fs.writeFile(path.join(out,'404.html'),shell({route:'/404.html',title:'Page not found',description:'Find your way back to Chiranjeev’s portfolio.',body:`<section class="page-intro"><p class="page-label">404</p><h1>A small<br><em>wrong turn.</em></h1><p>This page isn’t here. The projects are.</p>${link('/work/','Explore the work','button primary')}</section>`}));
  await fs.writeFile(path.join(out,'robots.txt'),robots());
  await fs.writeFile(path.join(out,'sitemap.xml'),sitemap());
  await fs.writeFile(path.join(out,'_headers'),'/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n');
  console.log(`Built ${Object.keys(pages).length} static pages.`);
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))await build();
