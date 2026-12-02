import {person,projects} from './content.mjs';
const configured=new URL(process.env.SITE_URL||'https://chiranjeev.me');
if(configured.protocol!=='https:'||configured.pathname!=='/'||configured.search||configured.hash)throw new Error('SITE_URL must be an HTTPS origin, e.g. https://chiranjeev.me');
export const siteOrigin=configured.origin;
export const publicRoutes=['/','/work/','/services/','/about/','/contact/','/work/ai-gtm-engine/','/work/ai-powered-outbound/','/work/speed-to-lead/'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function seoHead({route,title,description}){
 const project=projects.find(({slug})=>route===`/work/${slug}/`);
 const shareImage=siteOrigin+(project?`/assets/share-${project.slug}.jpg`:'/assets/social-card.png');
 const shareAlt=project?`${project.title} — case study by ${person.name}`:`${person.name} — GTM Engineer`;
 const shareVideo=route==='/'?[
  ['og:video',siteOrigin+'/assets/social-signature-v1.mp4'],
  ['og:video:type','video/mp4'],
  ['og:video:width','1200'],
  ['og:video:height','630']
 ].map(([property,value])=>`<meta property="${property}" content="${value}">`).join(''):'';
 const displayTitle=route==='/'?`${person.name} | GTM Engineer`:`${title} | ${person.name}`;
 const indexable=publicRoutes.includes(route),url=new URL(route,siteOrigin).href;
 const identity={'@type':'Person','@id':siteOrigin+'/#person',name:person.name,alternateName:['Chiranjeev Sahu','Chiranjeev Kumar Sahu'],jobTitle:'GTM Engineer',description:'Independent GTM engineer building custom applications, outbound systems and AI research tools.',url:siteOrigin+'/about/',email:person.email,sameAs:[person.linkedin]};
 const page={'@type':route==='/about/'?'ProfilePage':'WebPage','@id':url+'#page',url,name:displayTitle,description,inLanguage:'en',isPartOf:{'@id':siteOrigin+'/#website'},about:{'@id':identity['@id']}};
 if(route==='/about/')page.mainEntity={'@id':identity['@id']};
 const graph=[identity,{'@type':'WebSite','@id':siteOrigin+'/#website',name:person.name,url:siteOrigin,inLanguage:'en',publisher:{'@id':identity['@id']}},page];
 if(route.startsWith('/work/')&&route!=='/work/'){graph.push({'@type':'CreativeWork',name:title,description,author:{'@id':identity['@id']},url,mainEntityOfPage:{'@id':page['@id']}});graph.push({'@type':'BreadcrumbList',itemListElement:[['Home','/'],['Work','/work/'],[title,route]].map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:new URL(path,siteOrigin).href}))});}
 const verification=process.env.GOOGLE_SITE_VERIFICATION;
 return `<meta name="robots" content="${indexable?'index,follow,max-image-preview:large':'noindex,follow'}"><meta name="author" content="${esc(person.name)}">${indexable?`<link rel="canonical" href="${url}">`:''}<meta property="og:url" content="${url}"><meta property="og:site_name" content="${esc(person.name)}"><meta property="og:image" content="${shareImage}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(shareAlt)}">${shareVideo}<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${shareImage}">${verification?`<meta name="google-site-verification" content="${esc(verification)}">`:''}<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')}</script>`;
}
export const sitemap=()=>`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${publicRoutes.map(route=>`<url><loc>${new URL(route,siteOrigin).href}</loc></url>`).join('')}</urlset>`;
export const robots=()=>`User-agent: *\nAllow: /\nDisallow: /explore/\nDisallow: /colours/\nSitemap: ${siteOrigin}/sitemap.xml\n`;
