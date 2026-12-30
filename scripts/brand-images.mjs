/* Draws the site's icon, project avatar and link previews from its own signature, type and patch board.

   Build the site first (the pictures are read from public/), then:  node scripts/brand-images.mjs
   Name icons, cards or video to draw just those. The video, the homepage share animation, is only
   drawn when named and needs FFmpeg. */
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs/promises';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const assets = 'public/assets/', blue = '#1a66ff';
/* File: title, line under it, picture. */
const cards = {
  'social-card.png': ['Your GTM has enough tabs. It needs a system.', 'Chiranjeev Kumar Sahu, freelance GTM engineer', 'outbound'],
  'share-work.jpg': ['Systems with something to show.', 'GTM engineering projects', 'inbound'],
  'share-services.jpg': ['GTM systems, built around your work.', 'Freelance GTM engineering services', 'engine'],
  'share-about.jpg': ['I like making the pieces work.', 'About Chiranjeev Kumar Sahu', 'signals'],
  'share-contact.jpg': ['What are you building?', 'Contact Chiranjeev Kumar Sahu', 'your-stack'],
  'share-ai-gtm-engine.jpg': ['AI GTM Engine', 'A case study by Chiranjeev Kumar Sahu', 'engine'],
  'share-ai-powered-outbound.jpg': ['AI-Powered Outbound System', 'A case study by Chiranjeev Kumar Sahu', 'outbound'],
  'share-speed-to-lead.jpg': ['Speed-to-Lead', 'A case study by Chiranjeev Kumar Sahu', 'inbound'],
  'share-reverse-icp.jpg': ['Reverse ICP', 'A case study by Chiranjeev Kumar Sahu', 'reverse'],
  'share-buying-signal-engine.jpg': ['Buying Signal Intelligence Engine', 'A case study by Chiranjeev Kumar Sahu', 'signals'],
};
const artwork = JSON.parse((await fs.readFile('src/components/wordmark.tsx', 'utf8')).match(/^const artwork = (".*");$/m)[1]);
const data = async (file, type) => `data:${type};base64,${(await fs.readFile(file)).toString('base64')}`;
const font = await data('public/fonts/mona-sans.woff2', 'font/woff2');
const browser = await chromium.launch({ executablePath: process.env.CHROME });

/* The mark: the signature's own C, in white on the site's blue. */
const letter = artwork.match(/ d="(M[^Z]*Z)/)[1];
const mark = radius => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${radius}" fill="${blue}"/><path transform="translate(-1.2 -21.4) scale(.363)" fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round" d="${letter}"/></svg>`;
async function icons() {
  const png = (size, radius) => sharp(Buffer.from(mark(radius)), { density: 72 * size / 64 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();
  await fs.writeFile(`${assets}favicon.svg`, mark(15));
  await fs.writeFile(`${assets}avatar.png`, await png(960, 0));
  await fs.writeFile(`${assets}apple-touch-icon.png`, await png(180, 0));
  /* An .ico is a short index followed by the PNGs themselves. */
  const sizes = [16, 32, 48, 256], images = await Promise.all(sizes.map(size => png(size, 15)));
  const index = Buffer.alloc(6 + 16 * sizes.length); index.writeUInt16LE(1, 2); index.writeUInt16LE(sizes.length, 4);
  let offset = index.length;
  images.forEach((image, i) => {
    const at = 6 + i * 16; index[at] = index[at + 1] = sizes[i] % 256;
    index.writeUInt16LE(1, at + 4); index.writeUInt16LE(32, at + 6); index.writeUInt32LE(image.length, at + 8); index.writeUInt32LE(offset, at + 12);
    offset += image.length;
  });
  await fs.writeFile('public/favicon.ico', Buffer.concat([index, ...images]));
}

async function open([title, line, picture]) {
  /* 800 × 420 at 1.5 gives the 1200 × 630 that link previews expect. */
  const context = await browser.newContext({ viewport: { width: 800, height: 420 }, deviceScaleFactor: 1.5 });
  const page = await context.newPage(), close = picture === 'your-stack';
  await page.setContent(`<style>@font-face { font-family: Mona; src: url(${font}); font-weight: 200 900; }
    body { margin: 0; height: 420px; overflow: hidden; background: radial-gradient(90% 100% at 30% 10%, #fff, #e6eefa); color: #0d1118; font-family: Mona; }
    svg { position: absolute; left: 44px; top: 38px; width: 172px; overflow: visible; color: ${blue}; }
    img { position: absolute; ${close ? 'right: 0; top: 0; height: 420px; width: 400px; object-fit: cover; object-position: 80% 50%' : 'left: 352px; top: 34px; width: 760px'}; }
    div { position: absolute; left: 44px; bottom: 38px; width: 330px; } h1 { margin: 0; font-size: ${title.length > 34 ? 41 : 46}px; font-weight: 560; line-height: 1; letter-spacing: -.045em; text-wrap: balance; } p { margin: 16px 0 0; font-size: 17px; line-height: 1.3; color: #525966; }
    .writing .signature-complete { opacity: 0; } .writing .signature-stroke { stroke-dasharray: 1; stroke-dashoffset: 1; animation: write var(--ink-duration) linear var(--ink-delay) forwards; } @keyframes write { to { stroke-dashoffset: 0; } }</style>
    <img src="${await data(`${assets}board/${picture}.webp`, 'image/webp')}"><svg viewBox="17 72 766 209">${artwork}</svg><div><h1>${title}</h1><p>${line}</p></div>`);
  await page.evaluate(() => Promise.all([document.fonts.ready, document.images[0].decode()]));
  return page;
}

async function card([file, details]) {
  const page = await open(details), image = sharp(await page.screenshot());
  await (file.endsWith('.png') ? image.png({ palette: true, quality: 90 }) : image.jpeg({ quality: 86, chromaSubsampling: '4:4:4', mozjpeg: true })).toFile(assets + file);
  await page.context().close();
}

/* The homepage card again, with the logo writing itself as it does on the homepage. */
async function video() {
  const page = await open(cards['social-card.png']), fps = 30;
  await page.evaluate(() => document.querySelector('svg').classList.add('writing'));
  const encoder = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-r', `${fps}`, '-c:v', 'png', '-i', '-', '-an', '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${assets}social-signature-v1.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = once(encoder, 'close');
  let shot;
  for (let frame = 0; frame < 4 * fps; frame++) {
    const time = frame * 1000 / fps;
    if (time < 2850) {
      await page.evaluate(at => { for (const motion of document.getAnimations()) { motion.pause(); motion.currentTime = at; } }, time);
      shot = await page.screenshot({ animations: 'allow' });
    }
    if (!encoder.stdin.write(shot)) await once(encoder.stdin, 'drain');
  }
  encoder.stdin.end();
  if ((await done)[0]) throw new Error('FFmpeg could not render the share animation.');
  await page.context().close();
}

const parts = process.argv.slice(2), wants = part => parts.includes(part) || (!parts.length && part !== 'video');
try {
  if (wants('icons')) await icons();
  if (wants('cards')) await Promise.all(Object.entries(cards).map(card));
  if (wants('video')) await video();
} finally { await browser.close(); }
console.log(`Drawn: ${parts.join(', ') || 'icons, cards'}.`);
