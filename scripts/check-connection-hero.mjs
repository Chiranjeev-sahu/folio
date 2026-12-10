import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const origin=process.env.PREVIEW_URL||'http://127.0.0.1:4324';
const selected='/';
await fs.mkdir('outputs/hero-options',{recursive:true});
const browser=await chromium.launch({headless:true});
try{
 for(const width of [320,390,768,1024,1440,1920]){
  const context=await browser.newContext({viewport:{width,height:1100},reducedMotion:'reduce'});
  const page=await context.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url()+': '+r.status());});
  for(const route of [selected]){
   await page.goto(origin+route);
   await page.evaluate(()=>document.fonts.ready);
   assert.equal(await page.locator('.hero-switcher a').count(),0);
   assert.equal(await page.locator('.hero-print').count(),0);
   assert.equal(await page.locator('h1').count(),1);
   assert.equal(await page.locator('.services-home').count(),1);
   assert.equal(await page.locator('.about-strip').count(),1);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`Overflow at ${width}: ${route}`);
   for(const theme of ['light','dark']){
    await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
    if(route===selected){
     assert.equal(await page.locator('.bp-map-card').count(),4);
     assert.equal(await page.locator('.bp-original-art img').evaluate(el=>getComputedStyle(el).transform),'matrix(-1, 0, 0, 1, 0, 0)');
     assert.equal(await page.locator('.bp-split-char').first().evaluate(el=>getComputedStyle(el).opacity),'1');
     assert.equal(await page.locator('.bp-title-line').first().evaluate(el=>getComputedStyle(el).animationName),'none');
     if([390,1440].includes(width))await page.locator('.bp-hero').screenshot({path:`outputs/hero-options/connection-${width}-${theme}.png`,style:'.viewport-blur{display:none!important}'});
    }
   }
  }
  assert.deepEqual(errors,[]);
  await context.close();
  console.log(`Approved hero, full homepage, themes, responsive bounds, and reduced motion pass at ${width}px.`);
 }
 const page=await browser.newPage({viewport:{width:1440,height:1100},reducedMotion:'no-preference'});
 await page.goto(origin+selected);
 await page.evaluate(()=>document.fonts.ready);
 const at=async time=>page.evaluate(time=>{
  const animations=document.querySelector('.bp-hero').getAnimations({subtree:true});
  animations.forEach(a=>{a.pause();a.currentTime=time;});
  return {lines:[...document.querySelectorAll('.bp-title-line')].map(el=>Number(getComputedStyle(el).opacity)),chars:[...document.querySelectorAll('.bp-split-char')].map(el=>Number(getComputedStyle(el).opacity))};
 },time);
 const first=await at(1050);
 assert(first.lines.every(value=>value===1),'Both opening lines must settle first');
 assert(first.chars.every(value=>value===0),'Italic phrase must wait for the first two lines');
 const middle=await at(1400);
 assert(middle.chars[0]>0&&middle.chars.at(-1)===0,'Italic characters must reveal in sequence');
 assert((await at(3000)).chars.every(value=>value===1),'Headline must finish fully visible');
 const signalErrors=await page.evaluate(async()=>{
  const svg=document.querySelector('.bp-map-svg');
  const phases=[[.08,.39],[.14,.44],[.20,.49],[.56,.88]];
  svg.pauseAnimations();
  const errors=[];
  for(const phase of [.25,.52,.72]){
   svg.pauseAnimations();
   svg.setCurrentTime(1.4+6.4*phase);
   await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
   if(!svg.animationsPaused()){svg.pauseAnimations();svg.setCurrentTime(1.4+6.4*phase);await new Promise(resolve=>requestAnimationFrame(resolve));}
   [...document.querySelectorAll('.bp-flow-particle')].forEach((particle,i)=>{
    const path=document.getElementById(particle.dataset.signalPath);
    const [start,end]=phases[i];
    const progress=Math.max(0,Math.min(1,(phase-start)/(end-start)));
    const expected=path.getPointAtLength(path.getTotalLength()*progress);
    const actual=svg.getScreenCTM().inverse().multiply(particle.getScreenCTM());
    let nearest=Infinity,nearestProgress=0;
    for(let sample=0;sample<=500;sample++){
     const point=path.getPointAtLength(path.getTotalLength()*sample/500);
     const distance=Math.hypot(point.x-actual.e,point.y-actual.f);
     if(distance<nearest){nearest=distance;nearestProgress=sample/500;}
    }
    if(nearest>.75||Math.abs(nearestProgress-progress)>.03)errors.push({phase,i,nearest,nearestProgress,progress});
   });
  }
  svg.unpauseAnimations();
  return errors;
 });
 assert.deepEqual(signalErrors,[],'Signals must follow the actual connection paths into the center, then out to the decision card');
 await page.locator('.services-home').scrollIntoViewIfNeeded();
 await page.waitForFunction(()=>document.querySelector('.bp-map-svg').animationsPaused());
 await page.locator('.bp-visual').scrollIntoViewIfNeeded();
 await page.waitForFunction(()=>!document.querySelector('.bp-map-svg').animationsPaused());
 await page.emulateMedia({reducedMotion:'reduce'});
 assert.equal(await page.locator('.bp-moving-signals').isVisible(),false);
 assert.equal(await page.locator('.bp-static-signals').isVisible(),true);
 await page.waitForFunction(()=>document.querySelector('.bp-map-svg').animationsPaused());
 await page.emulateMedia({reducedMotion:'no-preference'});
 const card=page.locator('.bp-map-card').first();
 const surface=card.locator('.bp-card-surface');
 assert.equal(await surface.evaluate(el=>getComputedStyle(el).transform),'none');
 await card.hover();
 await page.waitForTimeout(350);
 assert.notEqual(await surface.evaluate(el=>getComputedStyle(el).transform),'none','Hover should lift the card');
 await page.mouse.move(10,10);
 await page.waitForTimeout(350);
 assert.equal(await surface.evaluate(el=>getComputedStyle(el).transform),'none','The card must settle after leaving');
 await card.focus();
 assert(await card.evaluate(el=>el.matches(':focus-visible')),'Map links need keyboard focus');
 await Promise.all([page.waitForURL('**/work/ai-gtm-engine/'),page.keyboard.press('Enter')]);
 for(const removed of ['desk','atlas','workbench','blueprint/flow','blueprint/workspace','blueprint/connections/swapped']){
  assert.equal((await page.request.get(origin+'/hero-concepts/'+removed+'/')).status(),404,`Discarded concept still exists: ${removed}`);
 }
 const noScript=await browser.newContext({javaScriptEnabled:false,reducedMotion:'reduce'});
 const staticPage=await noScript.newPage();
 await staticPage.goto(origin+selected);
 assert.equal(await staticPage.locator('.bp-split-char').first().evaluate(el=>getComputedStyle(el).opacity),'1');
 assert.equal(await staticPage.locator('.hero-switcher a').count(),0);
 await noScript.close();
 console.log('Headline sequencing, signal paths and direction, offscreen pausing, card hover/reset, keyboard links, discarded-route cleanup, and no-JavaScript rendering pass.');
}finally{await browser.close();}
