import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import fs from 'node:fs';
import path from 'node:path';
import type { ReactNode } from 'react';
import './globals.css';

const themeInit = fs.readFileSync(path.join(process.cwd(), 'public/theme-init.js'), 'utf8');
export const metadata: Metadata = { icons: { icon: [{ url: '/assets/favicon.svg', type: 'image/svg+xml' }, { url: '/favicon.ico', sizes: 'any' }], apple: '/assets/apple-touch-icon.png' } };
export const viewport: Viewport = { width: 'device-width', initialScale: 1, colorScheme: 'light dark' };
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" id="top" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeInit }} /><link rel="preload" href="/fonts/caslon-1.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /><link rel="preload" href="/fonts/jakarta-0.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /></head><body>{children}<Script src="/app.js" type="module" strategy="afterInteractive" /><Script src="/theme.js" type="module" strategy="afterInteractive" /><Script src="/hero-motion.js" type="module" strategy="afterInteractive" /><Script src="/analytics.js" strategy="lazyOnload" /></body></html>;
}
