import { projects } from './content.ts';

export const siteOrigin = new URL(process.env.SITE_URL || 'https://chiranjeev.me').origin;
export const publicRoutes = ['/', '/work/', '/services/', '/about/', '/hire-gtm-engineer/', '/contact/', ...projects.map(project => `/work/${project.slug}/`)];
