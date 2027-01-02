import type { Metadata } from 'next';
import { person, projects } from '@/data/content';
import { serviceOfferings } from '@/data/services';
import { searchPages } from '@/data/search';

import { siteOrigin, publicRoutes } from '@/data/site';
export { siteOrigin, publicRoutes } from '@/data/site';
/* Apps keep a copy of a preview by its address. Raise this number when the pictures are redrawn, so they fetch the new ones. */
const drawn = '?v=2';
const shareImage = (route: string) => `/assets/${{ '/work/': 'share-work.jpg', '/services/': 'share-services.jpg', '/about/': 'share-about.jpg', '/hire-gtm-engineer/': 'share-hire.jpg', '/contact/': 'share-contact.jpg' }[route] ?? 'social-card.png'}`;
export function pageMetadata(route: string, title: string, description: string): Metadata {
  const project = projects.find(project => route === `/work/${project.slug}/`);
  const indexable = publicRoutes.includes(route);
  const image = (project ? `/assets/share-${project.slug}.jpg` : shareImage(route)) + drawn;
  const search = searchPages[route];
  const fullTitle = search?.title ?? `${title} | ${person.name}`;
  description = search?.description ?? description;
  return {
    metadataBase: new URL(siteOrigin), title: fullTitle, description, authors: [{ name: person.name }],
    alternates: indexable ? { canonical: route } : undefined,
    robots: indexable ? { index: true, follow: true, 'max-image-preview': 'large' } : { index: false, follow: true },
    openGraph: { type: 'website', url: route, title: fullTitle, description, siteName: person.name, images: [{ url: image, width: 1200, height: 630, alt: project ? `${project.title}, a case study by ${person.name}` : `${title}. ${person.name}, freelance GTM engineer` }], ...(route === '/' ? { videos: [{ url: siteOrigin + '/assets/social-signature-v1.mp4' + drawn, type: 'video/mp4', width: 1200, height: 630 }] } : {}) },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [image] },
    verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  };
}
export function StructuredData({ route, title, description }: { route: string; title: string; description: string }) {
  const project = projects.find(project => route === `/work/${project.slug}/`);
  const search = searchPages[route];
  const fullTitle = search?.title ?? `${title} | ${person.name}`;
  description = search?.description ?? description;
  const pageType = route === '/about/' ? 'ProfilePage' : route === '/contact/' ? 'ContactPage' : ['/work/','/services/'].includes(route) ? 'CollectionPage' : 'WebPage';
  const identity = { '@type': 'Person', '@id': siteOrigin + '/#person', name: person.name, alternateName: ['Chiranjeev Sahu', person.name], jobTitle: 'Freelance GTM Engineer', description: 'Independent GTM engineer building custom applications, outbound systems and AI research tools.', url: siteOrigin + '/about/', email: person.email, sameAs: [person.linkedin], knowsAbout: ['GTM engineering', ...serviceOfferings.map(service => service.title), 'Clay', 'HubSpot', 'n8n', 'Apollo', 'Python'] };
  const page = { '@type': pageType, '@id': siteOrigin + route + '#page', url: siteOrigin + route, name: fullTitle, description, ...(search ? {dateModified:search.modified} : {}), inLanguage: 'en', isPartOf: { '@id': siteOrigin + '/#website' }, about: { '@id': identity['@id'] }, ...(route === '/about/' ? { mainEntity: { '@id': identity['@id'] } } : {}) };
  const graph: Record<string,unknown>[] = [identity, { '@type': 'WebSite', '@id': siteOrigin + '/#website', name: person.name, alternateName: 'Chiranjeev Sahu', url: siteOrigin + '/', inLanguage: 'en', publisher: { '@id': identity['@id'] } }, page, ...(project ? [{ '@type': 'CreativeWork', name: title, headline: project.short, description, keywords: project.stack.join(', '), image: `${siteOrigin}/assets/share-${project.slug}.jpg`, dateModified: search.modified, author: { '@id': identity['@id'] }, url: siteOrigin + route, mainEntityOfPage: { '@id': page['@id'] } }, { '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Work', '/work/'], [title, route]].map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: siteOrigin + path })) }] : [])];
  if(route==='/work/')graph.push({'@type':'ItemList','@id':siteOrigin+'/work/#projects',name:'GTM engineering case studies',itemListElement:projects.map((item,index)=>({'@type':'ListItem',position:index+1,name:item.title,url:siteOrigin+'/work/'+item.slug+'/'}))});
  if(route==='/services/')graph.push(...serviceOfferings.map(service=>({'@type':'Service','@id':siteOrigin+'/services/#'+service.id,name:service.title,serviceType:service.title,description:service.copy,url:siteOrigin+'/services/#'+service.id,provider:{'@id':identity['@id']}})));
  if(route==='/hire-gtm-engineer/')graph.push({'@type':'Service','@id':siteOrigin+route+'#service',name:'Freelance GTM engineering',serviceType:'GTM engineering',description,url:siteOrigin+route,provider:{'@id':identity['@id']}});
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') }} />;
}
