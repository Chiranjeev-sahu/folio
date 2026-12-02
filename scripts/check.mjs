import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {build} from './build.mjs';
import {publicRoutes,siteOrigin} from '../src/seo.mjs';
await build();
const dist=path.resolve('dist');
const files=await fs.readdir(dist,{recursive:true});
const htmlFiles=files.filter(s=>s.endsWith('.html'));
const errors=[];
let localLinks=0;
for(const file of htmlFiles){
  const html=await fs.readFile(path.join(dist,file),'utf8');
  if(!/<html lang="en"/.test(html))errors.push(file+': missing document language');
  if((html.match(/<h1[ >]/g)||[]).length!==1&&!file.startsWith('explore'))errors.push(file+': needs one h1');
  if(!/<meta name="description"/.test(html))errors.push(file+': missing description');
  for(const json of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)){
    try{JSON.parse(json[1]);}catch{errors.push(file+': invalid structured data');}
  }
  const contentHtml=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
  if(/\b(?:undefined|null|TODO|lorem ipsum)\b/i.test(contentHtml))errors.push(file+': unresolved content');
  for(const match of html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)){
    const url=match[1],target=path.join(dist,url,url.endsWith('/')?'index.html':'');
    try{await fs.access(target);localLinks++;}catch{errors.push(file+': missing '+url);}
  }
}
for(const route of publicRoutes){
 const html=await fs.readFile(path.join(dist,route,'index.html'),'utf8');
 assert(html.includes(`<link rel="canonical" href="${siteOrigin}${route}">`),'Missing canonical: '+route);
 assert(html.includes('Chiranjeev Kumar Sahu'),'Missing identity: '+route);
 assert(!html.includes('content="noindex'),'Public page cannot be noindex: '+route);
}
const sitemap=await fs.readFile(path.join(dist,'sitemap.xml'),'utf8');
assert.equal((sitemap.match(/<loc>/g)||[]).length,publicRoutes.length);
assert(!sitemap.includes('/explore/')&&!sitemap.includes('/colours/'),'Prototype indexed in sitemap');
assert((await fs.readFile(path.join(dist,'explore/index.html'),'utf8')).includes('noindex'),'Comparison page must not be indexed');
const social=await fs.readFile(path.join(dist,'assets/social-card.png'));
assert.equal(social.readUInt32BE(16),1200);assert.equal(social.readUInt32BE(20),630);
const css=await fs.readFile(path.join(dist,'styles.css'),'utf8');
assert(css.includes('prefers-reduced-motion'),'Reduced motion alternative required');
const totalJs=(await Promise.all(['app.js','prototype.js','theme.js','theme-init.js'].map(async f=>(await fs.stat(path.join(dist,f))).size))).reduce((a,b)=>a+b,0);
assert(totalJs<20000,'Client JavaScript exceeded the intended small budget');
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}else console.log(`${htmlFiles.length} HTML documents checked; ${localLinks} local references resolve; ${totalJs} bytes of client JavaScript across main site and explorer.`);
