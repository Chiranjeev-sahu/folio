import fs from 'node:fs/promises';
import path from 'node:path';
import { projects, person } from '../src/data/content.ts';

// Preserve the original engraved paths; translate only their ink and paper colors.
const palettes = {
  'outbound-correspondence': {
    '#2525c4': '#252c45', '#b2b6ff': '#8799c1', '#d9dbff': '#b0bddc', '#b8bdff': '#93a6ce'
  },
  'inbound-routing': {
    '#2022be': '#202c42', '#c1c6ff': '#91a6c8', '#d5d7ff': '#b5c5de', '#b9c0ff': '#99aecf'
  },
  'footer-engraving': { '#1717ba': '#161c32', '#7373fa': '#647497' }
};
for (const [name, palette] of Object.entries(palettes)) {
  const source = await fs.readFile(path.resolve('public/assets', `${name}.svg`), 'utf8');
  const artwork = source.replace(/#[a-f0-9]{6}/gi, color => palette[color.toLowerCase()] || color);
  await fs.writeFile(path.resolve('public/assets', `${name}-dark.svg`), artwork);
}
const grain = await fs.readFile(path.resolve('public/assets/print-grain.svg'), 'utf8');
await fs.writeFile(path.resolve('public/assets/print-grain-dark.svg'), grain.replace('opacity=".75"', 'opacity=".045"'));

const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[char]));
const engraving = await fs.readFile(path.resolve('public/assets/footer-engraving-dark.svg'), 'utf8');
const engravingPaths = engraving.slice(engraving.indexOf('>') + 1, engraving.lastIndexOf('</svg>'));
const titles = {
  engine: ['AI GTM', 'Engine'],
  outbound: ['AI-Powered', 'Outbound System'],
  inbound: ['Speed-to-Lead']
};
for (const project of projects) {
  const title = titles[project.theme];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><linearGradient id="shade"><stop stop-color="#101628"/><stop offset="1" stop-color="#101628" stop-opacity=".12"/></linearGradient></defs>
  <rect width="1200" height="630" fill="#161c32"/>
  <g opacity=".6" transform="scale(.8)">${engravingPaths}</g>
  <rect width="1200" height="630" fill="url(#shade)"/>
  <g fill="#b8c5ed" font-family="Arial,sans-serif"><text x="64" y="83" font-size="17" letter-spacing="2">${escape(project.category.toUpperCase())}</text><text x="64" y="571" font-size="17">${escape(person.name)}</text><text x="1136" y="571" font-size="17" text-anchor="end">PROJECT WALKTHROUGH</text></g>
  <g fill="#eeeee9" font-family="Georgia,serif" font-size="65" letter-spacing="-2">${title.map((line, i) => `<text x="64" y="${title.length === 1 ? 275 : 230 + i * 78}">${escape(line)}</text>`).join('')}</g>
  <text x="64" y="401" fill="#b8c5ed" font-family="Arial,sans-serif" font-size="22">${escape(project.short)}</text>
  <rect x="760" y="145" width="376" height="309" rx="22" fill="#1c2538" stroke="#4b5a78"/>
  ${project.facts.map(([value, label], i) => `<text x="791" y="${201 + i * 100}" fill="#a8b8ff" font-family="Georgia,serif" font-size="43">${escape(value)}</text><text x="1107" y="${199 + i * 100}" text-anchor="end" fill="#c3ccde" font-family="Arial,sans-serif" font-size="16">${escape(label)}</text>${i < 2 ? `<path d="M791 ${226 + i * 100}H1107" stroke="#394761"/>` : ''}`).join('')}
  <path d="M64 515H1136" stroke="#465473"/>
  </svg>`;
  await fs.writeFile(path.resolve('public/assets', `walkthrough-${project.slug}-dark.svg`), svg);
}
console.log('Prepared dark engravings, subtle grain, and three walkthrough covers.');
