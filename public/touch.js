/* Phones and tablets only: app.js loads this when the main pointer is a finger and motion is welcome.
   Everything a swipe does here can also be done with a tap. */
const drags=[];
let live,swallow=0;
const width=el=>el.offsetWidth||1,clamp=(value,low,high)=>Math.min(high,Math.max(low,value));
const settled=()=>new Promise(done=>setTimeout(done));

/* One finger, one direction: a sideways drag belongs to the page's own part, anything else stays a scroll. */
document.addEventListener('pointerdown',event=>{
  if(event.pointerType!=='touch'||!event.isPrimary){live?.stop();return;}
  // The outer edges belong to the browser's own back and forward swipes.
  if(event.clientX<22||event.clientX>innerWidth-22)return;
  for(const drag of drags){
    const el=event.target.closest?.(drag.on);
    if(!el||el.dataset.busy!==undefined)continue;
    const seen=[[event.timeStamp,event.clientX]];
    live={id:event.pointerId,el,drag,x:event.clientX,y:event.clientY,seen,going:false,stop(){if(this.going)drag.end(el,0,0,this.kept,true);live=undefined;}};
    return;
  }
},{passive:true});
document.addEventListener('pointermove',event=>{
  if(!live||event.pointerId!==live.id)return;
  const dx=event.clientX-live.x,dy=event.clientY-live.y;
  if(!live.going){
    const across=live.drag.up?Math.abs(dy):Math.abs(dx),along=live.drag.up?Math.abs(dx):Math.abs(dy);
    if(across<9&&along<9)return;
    if(across<=along||(live.kept=live.drag.start(live.el,dx,dy,event))===false){live=undefined;return;}
    live.going=true;press();
    try{live.el.setPointerCapture(live.id);}catch{}
  }
  live.seen.push([event.timeStamp,live.drag.up?event.clientY:event.clientX]);
  if(live.seen.length>6)live.seen.shift();
  live.drag.move(live.el,live.drag.up?dy:dx,live.kept,event);
},{passive:true});
document.addEventListener('pointerup',event=>{
  if(!live||event.pointerId!==live.id)return;
  const {el,drag,going,kept,seen,x,y}=live,[then,from]=seen[0],now=drag.up?event.clientY:event.clientX;
  live=undefined;
  if(!going)return;
  swallow=event.timeStamp+350;
  drag.end(el,now-(drag.up?y:x),(now-from)/Math.max(16,event.timeStamp-then),kept,false);
},{passive:true});
document.addEventListener('pointercancel',event=>{if(live?.id===event.pointerId)live.stop();press();},{passive:true});
// The end of a drag is not a tap.
document.addEventListener('click',event=>{if(event.isTrusted&&event.timeStamp<swallow){event.preventDefault();event.stopImmediatePropagation();}},true);

/* A finger resting on something answers at once, but not when it is only passing by on its way to scroll. */
const answers='.folders a,.service-row,.button,.case-player-cover,.link,.next-project,.service-proof,.link-rows a,.job-rows a,.library-grid a';
let pressed,waiting,timer,since=0;
function show(){clearTimeout(timer);if(!waiting)return;pressed=waiting;waiting=undefined;since=performance.now();pressed.setAttribute('data-press','');}
function press(el){
  clearTimeout(timer);waiting=undefined;
  if(pressed){const last=pressed;pressed=undefined;setTimeout(()=>{if(last!==pressed)last.removeAttribute('data-press');},Math.max(0,190-(performance.now()-since)));}
  if(el){waiting=el;timer=setTimeout(show,55);}
}
document.addEventListener('pointerdown',event=>{if(event.pointerType==='touch')press(event.target.closest?.(answers));},{passive:true});
// A tap too quick to have been noticed still shows.
document.addEventListener('pointerup',event=>{if(event.pointerType==='touch'){show();press();}},{passive:true});

/* The company cards: flick the front one away, and the next is already coming up. */
const front=stack=>stack.querySelector('[data-depth="0"]');
drags.push({on:'.signals-stack',
  start(stack){if(stack.closest('[data-phase=wait]'))return false;front(stack).getAnimations().forEach(a=>{if(!(a instanceof CSSTransition))a.finish();});stack.setAttribute('data-drag','');return front(stack);},
  move(stack,dx,card){card.style.translate=`${dx}px`;card.style.rotate=`${clamp(dx*.045,-14,14)}deg`;stack.style.setProperty('--pull',Math.min(1,Math.abs(dx)/(width(stack)*.6)));},
  async end(stack,dx,speed,card,stopped){
    stack.setAttribute('data-drag','settling');
    const away=!stopped&&(Math.abs(dx)>width(stack)*.28||(Math.abs(speed)>.45&&Math.abs(dx)>24&&speed*dx>0));
    if(!away){card.style.translate=card.style.rotate='';stack.style.setProperty('--pull',0);setTimeout(()=>{if(stack.dataset.drag==='settling'){stack.removeAttribute('data-drag');stack.style.removeProperty('--pull');}},420);return;}
    stack.dataset.busy='';stack.style.setProperty('--pull',1);
    const side=Math.sign(dx)*(width(stack)+90);
    await card.animate([{translate:`${dx}px`,rotate:card.style.rotate},{translate:`${side}px`,rotate:`${Math.sign(dx)*16}deg`}],{duration:clamp((Math.abs(side)-Math.abs(dx))/Math.max(1.1,Math.abs(speed)),130,260),easing:'cubic-bezier(.3,.4,.6,1)',fill:'forwards'}).finished.catch(()=>{});
    stack.closest('.signals').querySelector('.replay').click();
    await Promise.resolve();
    card.getAnimations().forEach(a=>a.cancel());
    card.style.translate=card.style.rotate='';stack.removeAttribute('data-drag');stack.style.removeProperty('--pull');delete stack.dataset.busy;
    card.animate([{opacity:0},{opacity:1}],{duration:320,easing:'ease-out'});
  }});

/* Switches with a sliding thumb: the thumb goes where the finger goes. */
/* Moves a thumb by hand, and lights the label it is over. */
const slide=(bar,thumb,buttons,at,by)=>{
  bar.setAttribute('data-drag','');thumb.style.translate=`${by}px`;
  const over=clamp(Math.round(at+by/width(thumb)),0,buttons.length-1);
  buttons.forEach((el,index)=>el.toggleAttribute('data-under',index===over));
};
const letGo=(bar,thumb,buttons)=>{bar.removeAttribute('data-drag');thumb.style.translate='';buttons.forEach(el=>el.removeAttribute('data-under'));};
const chosen=options=>options.findIndex(el=>el.checked||el.getAttribute('aria-pressed')==='true');
drags.push({on:'.segments',
  start(bar){const buttons=[...bar.querySelectorAll('button')],thumb=bar.querySelector('.segments-thumb');return{buttons,thumb,at:chosen(buttons),step:width(thumb)};},
  move(bar,dx,{buttons,thumb,at,step}){slide(bar,thumb,buttons,at,clamp(dx,-at*step,(buttons.length-1-at)*step));},
  end(bar,dx,speed,{buttons,thumb,at,step},stopped){
    letGo(bar,thumb,buttons);
    const to=stopped?at:clamp(Math.round(at+(dx+speed*90)/step),0,buttons.length-1);
    if(to!==at)buttons[to].click();
  }});

/* Views that sit behind a row of choices: swipe the view itself to move to the next choice. */
const views=(on,options,part)=>drags.push({on,
  start(area,dx){const all=[...area.closest('.panel').querySelectorAll(options)],at=chosen(all),el=area.querySelector(part);return el?{all,at,el,thumb:area.querySelector('.segments-thumb')}:false;},
  move(area,dx,{all,at,el,thumb}){
    const open=all[at-Math.sign(dx)],pull=open?dx*.3:dx*.1;
    el.style.translate=`${pull}px`;el.style.opacity=open?1-Math.min(.55,Math.abs(dx)/420):1;
    if(thumb)slide(thumb.parentNode,thumb,all,at,open?clamp(-dx/width(area),-1,1)*width(thumb):0);
  },
  async end(area,dx,speed,{all,at,el,thumb},stopped){
    if(thumb)letGo(thumb.parentNode,thumb,all);
    const next=all[at-Math.sign(dx)],from=el.style.translate,fade=el.style.opacity;
    el.style.translate=el.style.opacity='';
    if(stopped||!next||!(Math.abs(dx)>width(area)*.22||(Math.abs(speed)>.4&&speed*dx>0))){el.animate([{translate:from,opacity:fade},{translate:'0px',opacity:1}],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)'});return;}
    next.click();await settled();
    area.querySelector(part)?.animate([{translate:`${-Math.sign(dx)*64}px`,opacity:0},{translate:'0px',opacity:1}],{duration:340,easing:'cubic-bezier(.16,1,.3,1)'});
  }});
views('.winrate','.winrate .segments button','.winrate-answer');
views('.timeline-board','.timeline-answers input','.timeline-rows');

/* Service rows: the dotted edge follows the finger, and far enough across opens the row. */
drags.push({on:'.service-row',
  start(row,dx){if(dx<0)return false;row.setAttribute('data-drag','');},
  move(row,dx,kept,event){row.style.setProperty('--at',clamp((event.clientX-row.getBoundingClientRect().left)/width(row),0,1)*(dx>0?1:0));},
  end(row,dx,speed,kept,stopped){
    row.removeAttribute('data-drag');
    if(stopped||!(dx>width(row)*.42||(speed>.55&&dx>50))){row.style.removeProperty('--at');return;}
    row.style.setProperty('--at',1);setTimeout(()=>row.click(),200);
  }});

/* The next project: pull it to the left, as if turning a page. */
drags.push({on:'.next-project',
  start(card,dx){if(dx>0)return false;card.setAttribute('data-drag','');},
  move(card,dx){card.style.translate=`${Math.min(0,dx)*.5}px`;card.style.setProperty('--pull',clamp(-dx/130,0,1));},
  end(card,dx,speed,kept,stopped){
    const go=!stopped&&(dx<-110||(speed<-.5&&dx<-40));
    card.removeAttribute('data-drag');card.style.translate='';
    if(go)card.click();
    card.style.removeProperty('--pull');
  }});

/* The menu is a curtain: push it back up to close it. */
drags.push({on:'.menu-open #main-nav',up:true,
  start(menu,dx,dy){if(dy>0)return false;menu.setAttribute('data-drag','');},
  move(menu,dy){menu.style.setProperty('--lift-by',`${Math.min(0,dy)}px`);},
  end(menu,dy,speed,kept,stopped){
    menu.removeAttribute('data-drag');
    if(!stopped&&(dy<-110||(speed<-.45&&dy<-30)))document.querySelector('.menu-toggle').click();
    menu.style.removeProperty('--lift-by');
  }});

/* Seen once each: the top card leans aside, and the dots run a little way into each service row. */
const seen=new IntersectionObserver(entries=>{
  let place=0;
  for(const {target,isIntersecting} of entries){
    if(!isIntersecting)continue;
    seen.unobserve(target);
    if(target.matches('.service-row')){target.style.setProperty('--wait',`${place++*90}ms`);target.classList.add('peek');target.addEventListener('animationend',()=>target.classList.remove('peek'),{once:true});}
    else setTimeout(()=>{
      const card=!live&&target.isConnected&&!target.dataset.drag&&front(target);
      card?.animate?.([{translate:'0px',rotate:'0deg'},{translate:'-26px',rotate:'-2.4deg',offset:.4,easing:'cubic-bezier(.3,0,.2,1)'},{translate:'0px',rotate:'0deg'}],{duration:760,easing:'cubic-bezier(.2,.7,.3,1)'});
    },1100);
  }
},{threshold:.9});
document.querySelectorAll('.service-row,.signals-stack').forEach(el=>seen.observe(el));
// Coming back with the browser's back button finds everything at rest.
addEventListener('pageshow',event=>{if(event.persisted)document.querySelectorAll('.service-row').forEach(row=>{row.style.removeProperty('--at');row.removeAttribute('data-press');});});
