import type { Metadata } from 'next';
import { person, projects } from '@/data/content';

import { siteOrigin, publicRoutes } from '@/data/site';
export { siteOrigin, publicRoutes } from '@/data/site';
export function pageMetadata(route: string, title: string, description: string): Metadata {
  const project = projects.find(project => route === `/work/${project.slug}/`);
  const indexable = publicRoutes.includes(route);
  const image = project ? `/assets/share-${project.slug}.jpg` : '/assets/social-card.png';
  const fullTitle = route === '/' ? `${person.name} | GTM Engineer` : `${title} | ${person.name}`;
  return {
    metadataBase: new URL(siteOrigin), title: fullTitle, description, authors: [{ name: person.name }],
    alternates: indexable ? { canonical: route } : undefined,
    robots: indexable ? { index: true, follow: true, 'max-image-preview': 'large' } : { index: false, follow: true },
    openGraph: { type: 'website', url: route, title: fullTitle, description, siteName: person.name, images: [{ url: image, width: 1200, height: 630, alt: project ? `${project.title} — case study by ${person.name}` : `${person.name} — GTM Engineer` }], ...(route === '/' ? { videos: [{ url: '/assets/social-signature-v1.mp4', type: 'video/mp4', width: 1200, height: 630 }] } : {}) },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  };
}
export function StructuredData({ route, title, description }: { route: string; title: string; description: string }) {
  const project = projects.find(project => route === `/work/${project.slug}/`);
  const identity = { '@type': 'Person', '@id': siteOrigin + '/#person', name: person.name, alternateName: ['Chiranjeev Sahu', person.name], jobTitle: 'GTM Engineer', description: 'Independent GTM engineer building custom applications, outbound systems and AI research tools.', url: siteOrigin + '/about/', email: person.email, sameAs: [person.linkedin] };
  const page = { '@type': route === '/about/' ? 'ProfilePage' : 'WebPage', '@id': siteOrigin + route + '#page', url: siteOrigin + route, name: route === '/' ? `${person.name} | GTM Engineer` : `${title} | ${person.name}`, description, inLanguage: 'en', isPartOf: { '@id': siteOrigin + '/#website' }, about: { '@id': identity['@id'] }, ...(route === '/about/' ? { mainEntity: { '@id': identity['@id'] } } : {}) };
  const graph = [identity, { '@type': 'WebSite', '@id': siteOrigin + '/#website', name: person.name, url: siteOrigin, inLanguage: 'en', publisher: { '@id': identity['@id'] } }, page, ...(project ? [{ '@type': 'CreativeWork', name: title, description, author: { '@id': identity['@id'] }, url: siteOrigin + route, mainEntityOfPage: { '@id': page['@id'] } }, { '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Work', '/work/'], [title, route]].map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: siteOrigin + path })) }] : [])];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') }} />;
}
