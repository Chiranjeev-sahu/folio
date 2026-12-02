import fs from 'node:fs/promises';

// Next owns compilation and static generation. Hosting headers are emitted separately
// because output:export intentionally has no runtime headers/redirects middleware.
await fs.writeFile('out/_headers', `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
/_next/static/*
  Cache-Control: public, max-age=31536000, immutable
/fonts/*
  Cache-Control: public, max-age=86400, stale-while-revalidate=604800
/assets/*
  Cache-Control: public, max-age=3600, stale-while-revalidate=86400
`);
console.log('Export prepared with versioned asset caching and existing security headers.');
