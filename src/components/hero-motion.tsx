'use client';

import { useEffect } from 'react';

export function HeroMotion(){
  useEffect(()=>{
    const hero=document.querySelector<HTMLElement>('.bp-hero');
    if(!hero)return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const entrances=reduced.matches?[]:hero.getAnimations({subtree:true}).filter(animation=>
      animation instanceof CSSAnimation&&['bp-line-enter','bp-char-enter','bp-map-enter'].includes(animation.animationName));
    entrances.forEach(animation=>{animation.pause();animation.currentTime=0;});
    let disposed=false,started=false;
    const play=()=>{
      if(disposed||started)return;
      started=true;
      entrances.forEach(animation=>animation.play());
    };
    const fallback=setTimeout(play,2000);
    document.fonts.ready.then(()=>{clearTimeout(fallback);play();});

    const map=hero.querySelector<SVGSVGElement>('.bp-map-svg');
    let visible=false;
    const sync=()=>{
      if(!map)return;
      if(reduced.matches||!visible||document.hidden)map.pauseAnimations();
      else map.unpauseAnimations();
    };
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();});
    if(map)observer.observe(map);
    reduced.addEventListener('change',sync);
    document.addEventListener('visibilitychange',sync);
    sync();
    return ()=>{
      disposed=true;
      clearTimeout(fallback);
      observer.disconnect();
      reduced.removeEventListener('change',sync);
      document.removeEventListener('visibilitychange',sync);
      map?.pauseAnimations();
    };
  },[]);
  return null;
}
