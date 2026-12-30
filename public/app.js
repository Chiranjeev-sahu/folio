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
// Work page: a kind of work and a tool narrow the list together. The choice is kept in the address.
const projectGrid=document.querySelector('[data-project-grid]');
if(projectGrid){
  const cards=[...projectGrid.children],kinds=[...document.querySelectorAll('[data-filter]')],tools=[...document.querySelectorAll('[data-tool]')];
  const thumb=document.querySelector('.filter-bar .segments-thumb'),status=document.querySelector('[data-filter-status]'),empty=document.querySelector('[data-filter-empty]');
  const asked=new URLSearchParams(location.search),known=(list,key,value)=>list.some(el=>el.dataset[key]===value);
  let kind=known(kinds,'filter',asked.get('type'))?asked.get('type'):'all',tool=known(tools,'tool',asked.get('tool'))?asked.get('tool'):'';
  // Panels take 12, 7 or 5 columns. When the filter leaves a gap in a row, what remains widens to fill it.
  const fill=shown=>{
    const rows=[];
    shown.forEach(card=>{const span=card.classList.contains('panel-wide')?12:card.classList.contains('panel-large')?7:5,row=rows.at(-1);if(row&&row.span+span<=12){row.span+=span;row.cards.push(card);}else rows.push({span,cards:[card]});});
    rows.filter(row=>row.span<12).forEach(row=>row.cards.forEach(card=>card.setAttribute('data-fit',row.cards.length>1?'half':'row')));
  };
  const show=()=>{
    const shown=cards.filter(card=>(kind==='all'||card.dataset.category===kind)&&(!tool||card.dataset.tools.split(' ').includes(tool)));
    cards.forEach(card=>{card.hidden=!shown.includes(card);card.removeAttribute('data-fit');if(!card.hidden)card.classList.add('is-visible');});
    fill(shown);
    kinds.forEach((el,index)=>{const on=el.dataset.filter===kind;el.setAttribute('aria-pressed',String(on));if(on)thumb.style.transform=`translateX(${index*100}%)`;});
    tools.forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.tool===tool)));
    const toolName=tools.find(el=>el.dataset.tool===tool)?.textContent;
    empty.hidden=shown.length>0;
    if(!shown.length)empty.querySelector('[data-filter-reason]').textContent=`No ${kind==='all'?'':kind+' '}project with ${toolName} yet.`;
    status.textContent=shown.length?`Showing ${shown.length} ${shown.length===1?'project':'projects'}`:'No projects match';
  };
  const change=(nextKind,nextTool)=>{
    if(nextKind===kind&&nextTool===tool)return;
    kind=nextKind;tool=nextTool;
    const query=new URLSearchParams();if(kind!=='all')query.set('type',kind);if(tool)query.set('tool',tool);
    history.replaceState(history.state,'',location.pathname+(query.size?`?${query}`:'')+location.hash);
    // Cards that stay glide to their new place. The names exist only while they move, so the theme change is unaffected.
    if(!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.hasAttribute('data-theme-transition')){show();return;}
    document.documentElement.setAttribute('data-filtering','');
    cards.forEach((card,index)=>{card.style.viewTransitionName=`card-${index}`;});
    const moving=document.startViewTransition(show);
    show.latest=moving;
    moving.finished.finally(()=>{if(show.latest!==moving)return;document.documentElement.removeAttribute('data-filtering');cards.forEach(card=>{card.style.viewTransitionName='';});});
  };
  kinds.forEach(el=>el.addEventListener('click',()=>change(el.dataset.filter,tool)));
  tools.forEach(el=>el.addEventListener('click',()=>change(kind,el.dataset.tool===tool?'':el.dataset.tool)));
  document.querySelector('[data-filter-reset]').addEventListener('click',()=>{change('all','');kinds[0].focus();});
  if(kind!=='all'||tool)show();
}
// The address is copied, the icon turns into a tick, and on the contact page the picture nudges towards its socket.
document.querySelectorAll('[data-copy-email]').forEach(button=>{
  const contact=button.closest('.contact-main,.footer-contact'),status=contact.querySelector('[data-copy-status],[data-copy-live]'),plug=document.querySelector('[data-plug]');
  let timer;
  const label=text=>button.querySelectorAll('[data-copy-label]').forEach(node=>{node.textContent=text;});
  button.addEventListener('click',async()=>{
    clearTimeout(timer);
    try{
      await navigator.clipboard.writeText(button.dataset.copyEmail);
      status.textContent='Email copied';label('Copied');button.setAttribute('data-copied','');
      if(contact.matches('.contact-main')&&plug){plug.classList.remove('plugging');void plug.offsetWidth;plug.classList.add('plugging');}
      timer=setTimeout(()=>{label('Copy email');button.removeAttribute('data-copied');},2200);
    }catch{
      status.textContent='Copy unavailable. Use the email link to open your mail app.';status.classList.remove('sr-only');
    }
  });
});
// The edge of a raised surface catches the light nearest the pointer.
if(matchMedia('(hover: hover) and (pointer: fine)').matches){
  let lit,frame,x,y;
  document.addEventListener('pointermove',event=>{
    lit=event.target.closest?.('.panel');x=event.clientX;y=event.clientY;
    if(!lit||frame)return;
    frame=requestAnimationFrame(()=>{
      frame=undefined;if(!lit)return;
      const box=lit.getBoundingClientRect();
      lit.style.setProperty('--mx',`${x-box.left}px`);lit.style.setProperty('--my',`${y-box.top}px`);
    });
  },{passive:true});
}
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
  // Grids and charts inside a visual fill in once, the first time they are reached.
  const grids=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries)if(isIntersecting){target.classList.replace('enter-wait','enter-in');grids.unobserve(target);}
  },{threshold:.2});
  document.querySelectorAll('[data-enter]').forEach(el=>{
    if(el.getBoundingClientRect().top<innerHeight)return;
    el.classList.add('enter-wait');grids.observe(el);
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
    cover.closest('.case-player').classList.add('playing');
    cover.replaceWith(player);
    player.focus();
  });
}

// Mark the part of a long page being read, and slide the highlight to it.
const sideNav = document.querySelector('.side-nav nav');
if (sideNav) {
  const sections = [...sideNav.querySelectorAll('a')].map(link => ({
    link, section: document.getElementById(link.hash.slice(1)),
  }));
  let activeLink, spyFrame;
  function updateLocation() {
    spyFrame = undefined;
    const guide = Math.max(140, Math.min(260, innerHeight * 0.3));
    // The last section can be too short to reach the guide, so the end of the page counts as reaching it.
    const current = (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2 ? sections.at(-1) : sections.findLast(({section}) => section.getBoundingClientRect().top <= guide))?.link;
    if (current === activeLink) return;
    activeLink?.removeAttribute('aria-current');
    activeLink = current;
    sideNav.toggleAttribute('data-active', Boolean(current));
    if (!current) return;
    current.setAttribute('aria-current', 'location');
    sideNav.style.setProperty('--y', `${current.offsetTop}px`);
    sideNav.style.setProperty('--h', `${current.offsetHeight}px`);
  }
  const scheduleSpy = () => {
    if (spyFrame === undefined) spyFrame = requestAnimationFrame(updateLocation);
  };
  addEventListener('scroll', scheduleSpy, {passive: true});
  addEventListener('resize', scheduleSpy);
  addEventListener('pageshow', scheduleSpy);
  updateLocation();
}

// Phones and tablets get their own swipes and presses.
if (matchMedia('(hover: none) and (pointer: coarse) and (prefers-reduced-motion: no-preference)').matches) import('/touch.js');
