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
  if(shouldWrite)navSignature.classList.add('signature-writing');
}

document.querySelectorAll('.project-card .study-outbound,.project-card .study-inbound').forEach(preview=>{
  const angle=(1.1+Math.random()*.9)*(Math.random()<.5?-1:1);
  preview.style.setProperty('--preview-tilt',`${angle.toFixed(2)}deg`);
});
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
    const focusables=[menu,...navigation.querySelectorAll('a')];
    const first=focusables[0],last=focusables.at(-1);
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  }
});
document.querySelector('[data-menu-dismiss]')?.addEventListener('click',()=>setMenu(false,true));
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
  const button=event.currentTarget,status=document.querySelector('[data-copy-status]');
  try{await navigator.clipboard.writeText(button.dataset.copyEmail);status.textContent='Email copied';button.textContent='Copied';setTimeout(()=>{button.textContent='Copy email';},2200);}
  catch{status.textContent='Copy unavailable. Use the email link to open your mail app.';}
});
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const groups=new WeakMap(),nextReveal=new WeakMap();
  const listGroups=[
    ['.project-grid','article'],['.service-rows','a'],['.tools-list','li'],
    ['.library-grid','a'],['.process-grid','div'],['.principles>div','article'],
    ['.service-detail ul','li']
  ];
  for(const [selector,itemSelector] of listGroups){
    document.querySelectorAll(selector).forEach(group=>{
      [...group.children].filter(el=>el.matches(itemSelector)).forEach((el,i)=>{
        el.classList.add('reveal');el.setAttribute('data-reveal-list','');
        el.dataset.revealOrder=String(i);groups.set(el,group);
      });
    });
  }
  const observer=new IntersectionObserver(entries=>{
    const now=performance.now();
    const arriving=entries.filter(entry=>entry.isIntersecting)
      .sort((a,b)=>Number(a.target.dataset.revealOrder||0)-Number(b.target.dataset.revealOrder||0));
    for(const {target} of arriving){
      const group=groups.get(target);
      if(group){
        const delay=Math.min(1440,Math.max(0,(nextReveal.get(group)||now)-now));
        target.style.setProperty('--reveal-delay',`${Math.round(delay)}ms`);
        nextReveal.set(group,now+delay+160);
      }
      target.classList.add('is-visible');observer.unobserve(target);
    }
  },{threshold:.08,rootMargin:'0px 0px -48px 0px'});
  document.querySelectorAll('.reveal').forEach(el=>{
    el.setAttribute('data-reveal-ready','');observer.observe(el);
    el.addEventListener('focusin',()=>{
      el.style.setProperty('--reveal-delay','0ms');el.classList.add('is-visible');observer.unobserve(el);
    },{once:true});
  });
}
const footer=document.querySelector('[data-footer]');
const footerArtwork=footer?.querySelector('.footer-art');
const footerSignature=footer?.querySelector('.footer-signature');
const footerMotion=matchMedia('(prefers-reduced-motion: reduce)');
let disposeFooterMotion=()=>{};
function setupFooterMotion(){
  disposeFooterMotion();
  if(!footer||footerMotion.matches||!('IntersectionObserver'in window))return;
  let frame=0,tracking=false;
  const reveal=()=>footer.setAttribute('data-footer-entered','');
  const update=()=>{
    frame=0;
    const rect=footer.getBoundingClientRect();
    const progress=Math.max(0,Math.min(1,(innerHeight-rect.top)/Math.min(innerHeight,rect.height)));
    const distance=innerWidth<600?12:24;
    if(footerArtwork)footerArtwork.style.transform=`translate3d(0,${distance*(1-2*progress)}px,0)`;
    if(footerSignature)footerSignature.style.transform=`translate3d(0,${20*(1-progress)}px,0)`;
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
  const track=active=>{
    if(active===tracking)return;
    tracking=active;
    footer.toggleAttribute('data-footer-tracking',active);
    if(active){addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);schedule();}
    else{removeEventListener('scroll',schedule);removeEventListener('resize',schedule);cancelAnimationFrame(frame);frame=0;}
  };
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){track(entry.isIntersecting);if(entry.isIntersecting)reveal();}
  },{threshold:0.08});
  observer.observe(footer);
  footer.setAttribute('data-footer-motion','');
  footer.addEventListener('focusin',reveal);
  disposeFooterMotion=()=>{
    observer.disconnect();track(false);cancelAnimationFrame(frame);
    footer.removeAttribute('data-footer-motion');footer.removeAttribute('data-footer-tracking');
    footerArtwork?.style.removeProperty('transform');footerSignature?.style.removeProperty('transform');
    footer.removeEventListener('focusin',reveal);
  };
}
setupFooterMotion();
footerMotion.addEventListener('change',setupFooterMotion);

const heroArtwork=document.querySelector('.print-art img');
let disposeHeroParallax=()=>{};
function setupHeroParallax(){
  disposeHeroParallax();
  if(!heroArtwork||footerMotion.matches||!('IntersectionObserver'in window))return;
  const hero=heroArtwork.closest('.hero-print');
  let frame=0,tracking=false;
  const update=()=>{
    frame=0;
    const rect=hero.getBoundingClientRect();
    const progress=Math.max(0,Math.min(1,(innerHeight-rect.top)/(innerHeight+rect.height)));
    const mobile=innerWidth<600,overscan=mobile?48:72,strength=mobile?10:20;
    heroArtwork.style.transform=`translate3d(0,${-overscan/2+(progress*2-1)*strength}px,0)`;
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
  const track=active=>{
    if(active===tracking)return;tracking=active;
    if(active){addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);schedule();}
    else{removeEventListener('scroll',schedule);removeEventListener('resize',schedule);cancelAnimationFrame(frame);frame=0;}
  };
  const observer=new IntersectionObserver(entries=>track(entries[0].isIntersecting));
  observer.observe(hero);
  disposeHeroParallax=()=>{observer.disconnect();track(false);heroArtwork.style.removeProperty('transform');};
}
setupHeroParallax();
footerMotion.addEventListener('change',setupHeroParallax);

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
  const lab = caseStudy.querySelector('.scenario-lab');
  lab.addEventListener('change', ({target}) => {
    if (!target.matches('input[name="case-scenario"]')) return;
    const panel = lab.querySelector(`[data-case-panel="${target.value}"] .scenario-outcome`);
    const decision = panel.querySelector('h3').textContent;
    const explanation = panel.querySelector('p').textContent;
    lab.querySelector('[data-scenario-status]').textContent = `${decision}. ${explanation}`;
  });

  if (!footerMotion.matches && 'IntersectionObserver' in window) {
    const reveal = element => {
      element.classList.add('case-fade-in');
      fadeObserver.unobserve(element);
    };
    const fadeObserver = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (isIntersecting) reveal(target);
      }
    }, {threshold: 0.08});
    for (const element of caseStudy.querySelectorAll('[data-case-fade]')) {
      element.setAttribute('data-case-fade-ready', '');
      element.addEventListener('focusin', () => reveal(element), {once: true});
      fadeObserver.observe(element);
    }
  }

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
    const navBounds = caseNav.getBoundingClientRect();
    const linkBounds = current.getBoundingClientRect();
    if (linkBounds.left < navBounds.left || linkBounds.right > navBounds.right) {
      caseNav.scrollLeft += linkBounds.left - navBounds.left - (navBounds.width - linkBounds.width) / 2;
    }
  }
  const scheduleSpy = () => {
    if (spyFrame === undefined) spyFrame = requestAnimationFrame(updateCaseLocation);
  };
  addEventListener('scroll', scheduleSpy, {passive: true});
  addEventListener('resize', scheduleSpy);
  addEventListener('pageshow', scheduleSpy);
  updateCaseLocation();
}

if (footerSignature) {
  let pressure = 0;
  let stretch = 0;
  let velocity = 0;
  let frame = 0;
  let lastTime = 0;
  let wheelRelease;
  let fingerY;
  const atBottom = () => {
    const page = document.scrollingElement;
    return page.scrollHeight - page.clientHeight - page.scrollTop <= 2;
  };
  function tick(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.032);
    lastTime = now;
    const target = 0.23 * (1 - Math.exp(-pressure / 75));
    velocity += ((target - stretch) * 180 - velocity * 17) * dt;
    stretch += velocity * dt;
    if (Math.abs(stretch - target) < 0.001 && Math.abs(velocity) < 0.01) {
      stretch = target;
      velocity = 0;
      frame = 0;
    } else {
      frame = requestAnimationFrame(tick);
    }
    footerSignature.style.setProperty('--footer-stretch', (1 + stretch).toFixed(4));
  }
  function moveSpring(amount) {
    pressure = amount;
    if (frame) return;
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
  }
  addEventListener('wheel', event => {
    if (footerMotion.matches || event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    if (event.deltaY <= 0 || !atBottom()) {
      if (pressure) moveSpring(0);
      return;
    }
    const pixels = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
    moveSpring(Math.min(220, pressure + Math.min(pixels, 40)));
    clearTimeout(wheelRelease);
    wheelRelease = setTimeout(() => moveSpring(0), 95);
  }, {passive: true});
  addEventListener('touchstart', event => {
    fingerY = event.touches.length === 1 ? event.touches[0].clientY : undefined;
  }, {passive: true});
  addEventListener('touchmove', event => {
    if (footerMotion.matches || fingerY === undefined || event.touches.length !== 1) return;
    const y = event.touches[0].clientY;
    if (atBottom() && (pressure || fingerY > y)) {
      moveSpring(Math.max(0, Math.min(220, pressure + fingerY - y)));
    }
    fingerY = y;
  }, {passive: true});
  for (const event of ['touchend', 'touchcancel']) {
    addEventListener(event, () => {
      fingerY = undefined;
      if (pressure) moveSpring(0);
    }, {passive: true});
  }
  footerMotion.addEventListener('change', () => {
    clearTimeout(wheelRelease);
    cancelAnimationFrame(frame);
    frame = pressure = velocity = stretch = 0;
    footerSignature.style.removeProperty('--footer-stretch');
  });
}
