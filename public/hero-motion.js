// Let the self-hosted type settle before playing the headline and illustration.
const hero=document.querySelector('.bp-hero');
if(hero&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const entrances=hero.getAnimations({subtree:true}).filter(animation=>
    ['bp-line-enter','bp-char-enter','bp-map-enter'].includes(animation.animationName));
  entrances.forEach(animation=>{animation.pause();animation.currentTime=0;});
  const play=()=>entrances.forEach(animation=>animation.play());
  Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,2000))]).then(play);
}

const map=hero?.querySelector('.bp-map-svg');
if(map){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=false;
  const sync=()=>{
    if(reduced.matches||!visible||document.hidden)map.pauseAnimations();
    else map.unpauseAnimations();
  };
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(map);
  reduced.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
  sync();
}
