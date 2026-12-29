const outcomes={
  qualified:{email:'Verified',signal:'Found',state:'pass',outcome:'Ready for export',reason:'All four checks pass. Scoring can now rank this account.'},
  missing:{email:'Verified',signal:'Missing',state:'hold',outcome:'Hold for more research',reason:'A good company and contact are not enough. Find a dated, sourced signal before export.'},
  invalid:{email:'Invalid',signal:'Found',state:'fail',outcome:'Try another contact',reason:'Do not export an invalid email. Keep the failed result and research another eligible person.'}
};
document.addEventListener('change',event=>{
  if(!event.target.matches('[data-scenario]'))return;
  const component=event.target.closest('[data-qualification]');
  const selected=outcomes[event.target.value];
  if(!component||!selected)return;
  component.dataset.state=selected.state;
  for(const key of ['email','signal']){
    const el=component.querySelector(`[data-check="${key}"]`);
    el.textContent=selected[key];el.dataset.state=(key==='email'&&selected.state==='fail')?'fail':(key==='signal'&&selected.state==='hold')?'hold':'pass';
  }
  component.querySelector('[data-outcome]').textContent=selected.outcome;
  component.querySelector('[data-outcome-icon]').textContent=selected.state==='pass'?'↗':selected.state==='hold'?'…':'↻';
  component.querySelector('[data-reason]').textContent=selected.reason;
});
const header=document.querySelector('.site-header');
const navSignature=document.querySelector('.nav-signature');
if(navSignature&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  let shouldWrite=true;
  try{
    const reloaded=performance.getEntriesByType('navigation')[0]?.type==='reload';
    shouldWrite=reloaded||!sessionStorage.getItem('portfolio-wordmark-written-v5');
    sessionStorage.setItem('portfolio-wordmark-written-v5','1');
  }catch{}
  if(shouldWrite&&!document.documentElement.classList.contains('intro'))navSignature.classList.add('signature-writing');
}

// Pages that open on a blue field start with a transparent header, which turns solid once the field has scrolled away.
const fieldTop=document.querySelector('[data-field-top]');
if(header&&fieldTop&&'IntersectionObserver'in window){
  new IntersectionObserver(([entry])=>header.classList.toggle('over-field',entry.isIntersecting),{rootMargin:`-${header.offsetHeight}px 0px 0px`}).observe(fieldTop);
}
// If the live engraving has not drawn itself by now, show the original image instead.
setTimeout(()=>document.querySelectorAll('[data-engraving]:not([data-live])').forEach(el=>{
  const box=el.getBoundingClientRect();
  if(box.top<innerHeight&&box.bottom>0)el.setAttribute('data-flat','');
}),3500);
const menu=document.querySelector('.menu-toggle');
const navigation=document.querySelector('#main-nav');
const mobileNavigation=matchMedia('(max-width:760px)');
function setMenu(open,restoreFocus=false){
  open=Boolean(open&&mobileNavigation.matches);
  header?.classList.toggle('menu-open',open);
  document.body.classList.toggle('menu-is-open',open);
  menu?.setAttribute('aria-expanded',String(open));
  if(menu?.querySelector('.menu-label'))menu.querySelector('.menu-label').textContent=open?'Close':'Menu';
  if(navigation)navigation.inert=mobileNavigation.matches&&!open;
  for(const region of document.querySelectorAll('main,.site-footer'))region.inert=open;
  if(restoreFocus)menu?.focus();
}
function closeMenu(){setMenu(false);}
menu?.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
document.addEventListener('keydown',event=>{
  if(!header?.classList.contains('menu-open'))return;
  if(event.key==='Escape'){event.preventDefault();setMenu(false,true);}
  if(event.key==='Tab'){
    const focusables=[...header.querySelectorAll('a[href],button:not([hidden])')];
    const first=focusables[0],last=focusables.at(-1);
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  }
});
document.addEventListener('click',event=>{if(header?.classList.contains('menu-open')&&!header.contains(event.target))closeMenu();});
document.querySelectorAll('#main-nav a').forEach(link=>link.addEventListener('click',closeMenu));
mobileNavigation.addEventListener('change',closeMenu);
addEventListener('pageshow',closeMenu);
setMenu(false);
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
  const selected=button.dataset.filter;let count=0;
  document.querySelectorAll('[data-filter]').forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
  document.querySelectorAll('[data-category]').forEach(card=>{card.hidden=selected!=='all'&&card.dataset.category!==selected;if(!card.hidden)count++;});
  document.querySelector('[data-filter-status]').textContent=`Showing ${count} ${count===1?'project':'projects'}`;
}));
document.querySelector('[data-copy-email]')?.addEventListener('click',async event=>{
  const button=event.currentTarget,status=document.querySelector('[data-copy-status]'),label=text=>button.querySelectorAll('[data-copy-label]').forEach(node=>{node.textContent=text;});
  try{await navigator.clipboard.writeText(button.dataset.copyEmail);status.textContent='Email copied';label('Copied');setTimeout(()=>label('Copy email'),2200);}
  catch{status.textContent='Copy unavailable. Use the email link to open your mail app.';}
});
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries)if(isIntersecting){target.classList.add('is-visible');observer.unobserve(target);}
  },{rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.rise').forEach(el=>{
    // Anything already on screen stays put; only what is still below the fold rises.
    if(el.getBoundingClientRect().top<innerHeight)return;
    el.classList.add('reveal');observer.observe(el);
    el.addEventListener('focusin',()=>el.classList.add('is-visible'),{once:true});
  });
  // Headings below the fold come into focus word by word when they arrive.
  const words=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries)if(isIntersecting){target.classList.replace('words-wait','words-in');words.unobserve(target);}
  },{rootMargin:'0px 0px -12% 0px'});
  document.querySelectorAll('[data-words]').forEach(el=>{
    if(el.getBoundingClientRect().top<innerHeight)return;
    el.classList.add('words-wait');words.observe(el);
  });
}

for (const cover of document.querySelectorAll('.case-player-cover')) {
  cover.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const player = document.createElement('iframe');
    player.src = `https://www.loom.com/embed/${cover.dataset.loomId}?autoplay=1`;
    player.title = cover.dataset.videoTitle;
    player.allow = 'autoplay; fullscreen; picture-in-picture';
    player.allowFullscreen = true;
    cover.replaceWith(player);
    player.focus();
  });
}

const caseStudy = document.querySelector('.case-study');
if (caseStudy) {
  const toc = caseStudy.querySelector('.case-toc');
  const caseNav = toc.querySelector('nav');
  const sections = [...caseNav.querySelectorAll('a')].map(link => ({
    link, section: document.getElementById(link.hash.slice(1)),
  }));
  let activeLink, spyFrame;
  function updateCaseLocation() {
    spyFrame = undefined;
    const guide = Math.max(104, Math.min(200, innerHeight * 0.23));
    const current = sections.findLast(({section}) => section.getBoundingClientRect().top <= guide)?.link;
    if (current === activeLink) return;
    activeLink?.removeAttribute('aria-current');
    activeLink = current;
    if (!current) return;
    current.setAttribute('aria-current', 'location');
  }
  const scheduleSpy = () => {
    if (spyFrame === undefined) spyFrame = requestAnimationFrame(updateCaseLocation);
  };
  addEventListener('scroll', scheduleSpy, {passive: true});
  addEventListener('resize', scheduleSpy);
  addEventListener('pageshow', scheduleSpy);
  updateCaseLocation();
}
