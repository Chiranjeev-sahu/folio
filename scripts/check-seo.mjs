import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {publicRoutes,siteOrigin} from '../src/data/site.ts';
import {searchPages} from '../src/data/search.ts';
import {projects} from '../src/data/content.ts';

const titles=new Set();
for(const route of publicRoutes){
  const html=await fs.readFile(path.join('out',route,'index.html'),'utf8');
  const title=html.match(/<title>(.*?)<\/title>/)?.[1];
  assert(title&&!titles.has(title),`Missing or duplicate title: ${route}`);
  titles.add(title);
  assert.equal(title,searchPages[route].title.replace(/&/g,'&amp;'));
  assert(html.includes(`<link rel="canonical" href="${siteOrigin}${route}"`));
  assert(!/<meta name="robots"[^>]*noindex/.test(html));
  const graph=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(match=>JSON.parse(match[1])['@graph']||[]);
  assert(graph.some(node=>node['@type']==='Person'&&node.name==='Chiranjeev Kumar Sahu'));
  assert(graph.some(node=>node.dateModified===searchPages[route].modified));
  assert(!graph.some(node=>['AggregateRating','Review','VideoObject','LocalBusiness'].includes(node['@type'])),'Unsupported claims or video schema');
  assert(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d[+-]\d\d:\d\d$/.test(searchPages[route].modified),`Google needs a full date, time and offset: ${route}`);
  assert(html.includes('href="/hire-gtm-engineer/"'),`Missing link to the hiring page: ${route}`);
  if(route==='/services/')assert.equal(graph.filter(node=>node['@type']==='Service').length,6);
  if(route==='/work/')assert.equal(graph.find(node=>node['@type']==='ItemList').itemListElement.length,projects.length);
  if(projects.some(project=>route===`/work/${project.slug}/`)){
    assert(/href="\/services\/#/.test(html),`Case study lacks a related-service link: ${route}`);
    const nextStep=html.match(/<section id="next-step"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert(nextStep?.includes('href="/contact/"'), `Case study lacks a project contact link: ${route}`);
  }
}
const sitemap=await fs.readFile('out/sitemap.xml','utf8');
const urls=[...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(match=>match[1]);
assert.equal(urls.length,publicRoutes.length);
for(const route of publicRoutes)assert(urls.some(url=>url.includes(`<loc>${siteOrigin}${route}</loc>`)&&url.includes(`<lastmod>${searchPages[route].modified}</lastmod>`)));
const home=await fs.readFile('out/index.html','utf8');
assert(home.includes('Your GTM has')&&home.includes('GTM engineer'));
assert(!home.includes('hero-switcher'));
console.log(`All ${publicRoutes.length} pages: unique search titles, canonicals, indexability, truthful schema/date fields, service-to-project connections, and stable sitemap dates pass.`);
