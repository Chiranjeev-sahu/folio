/* Draws the site's icon, project avatar and link preview images from the site itself, so they
   always share its lettering and dithered art.

   Run a preview of the site first, then:  node scripts/brand-images.mjs
   Name icons, cards, demos or video to draw just those. The video, the homepage share animation, is only
   drawn when named and needs FFmpeg. PREVIEW_URL sets the address. */
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs/promises';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const base = process.env.PREVIEW_URL ?? 'http://127.0.0.1:4323', assets = 'public/assets/', ink = '#1515c9';
const cards = {
  'share-ai-gtm-engine.jpg': ['/work/ai-gtm-engine/', 'Evidence before export', '4em'],
  'share-ai-powered-outbound.jpg': ['/work/ai-powered-outbound/', 'From account list to verified drafts'],
  'share-speed-to-lead.jpg': ['/work/speed-to-lead/', 'From form submission to Slack review', '4em'],
  'share-reverse-icp.jpg': ['/work/reverse-icp/', 'From deal history to targeting plays'],
  'share-buying-signal-engine.jpg': ['/work/buying-signal-engine/', 'Find signals and follow the evidence'],
  'social-card.png': ['/', 'Chiranjeev Kumar Sahu, freelance GTM engineer'],
};
const layout = `
  html { scrollbar-width: none; }
  nextjs-portal, #main-nav, .header-controls, .hero .actions, .case-stack, .skip-link { display: none !important; }
  .wrap { padding-inline: 44px !important; }
  .site-header > .wrap { height: 104px; } .wordmark { width: 156px; }
  .case-hero, .hero { height: 420px !important; min-height: 0 !important; }
  .case-hero .case-art { right: -60px; }
  .case-hero > .wrap, .hero-copy { padding: 0 44px 38px !important; }
  .case-hero h1 { font-size: 76px !important; line-height: .95; } .hero h1 { font-size: 68px !important; }
  .case-hero .case-deck, .hero-foot p { max-width: none !important; margin: 18px 0 0 !important; font-size: 23px !important; line-height: 1.3 !important; letter-spacing: -.01em; color: #fff !important; }
  .hero-foot { margin: 0 !important; }`;

const browser = await chromium.launch({ executablePath: process.env.CHROME });

/* The mark: the C of the handwritten logo. Small sizes stay flat, because dither needs room. */
const artwork = JSON.parse((await fs.readFile('src/components/wordmark.tsx', 'utf8')).match(/^const artwork = (".*");$/m)[1]);
const letter = artwork.match(/id="signature-lettering" d="(M[^M]+)/)[1];
const mark = weight => `<path transform="translate(48 48) scale(.5) translate(-81.5 -144.9)" d="${letter}" fill="#fff" stroke="#fff" stroke-width="${weight}" stroke-linejoin="round"/>`;
const svg = (body, size = 96) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 96 96">${body}</svg>`;
const flat = weight => svg(`<rect width="96" height="96" fill="${ink}"/>${mark(weight)}`);

async function icons() {
  await fs.writeFile(`${assets}favicon.svg`, flat(9).replace(' width="96" height="96" viewBox', ' viewBox'));
  const field = async (cells, size) => {
    const tones = [[0x15, 0x15, 0xc9], [0x31, 0x38, 0xe8], [0x8f, 0x98, 0xfc]], pixels = Buffer.alloc(cells * cells * 3);
    const bayer2 = (x, y) => { x = Math.floor(x); y = Math.floor(y); return (x * .5 + y * y * .75) % 1; };
    const bayer8 = (x, y) => (bayer2(x / 4, y / 4) * .25 + bayer2(x / 2, y / 2)) * .25 + bayer2(x, y);
    for (let y = 0; y < cells; y++) for (let x = 0; x < cells; x++) {
      const light = .5 * Math.max(0, 1.22 - Math.hypot((x + .5) / cells - .95, (y + .5) / cells - 1.05) * 1.2);
      pixels.set(tones[Math.min(2, Math.floor(light * 3 + bayer8(x, y) * .984 + .008))], (y * cells + x) * 3);
    }
    const art = await sharp(pixels, { raw: { width: cells, height: cells, channels: 3 } }).resize(size, size, { kernel: 'nearest' }).png().toBuffer();
    return sharp(art).composite([{ input: Buffer.from(svg(mark(3), size)) }]).png({ compressionLevel: 9 });
  };
  await (await field(64, 1024)).toFile(`${assets}avatar.png`);
  await (await field(45, 180)).toFile(`${assets}apple-touch-icon.png`);
  /* An .ico is a short index followed by the PNGs themselves. */
  const sizes = [16, 32, 48, 256], images = await Promise.all(sizes.map(size => sharp(Buffer.from(flat(size < 32 ? 11 : 7)), { density: 72 * Math.max(1, size / 96) }).resize(size, size).png().toBuffer()));
  const index = Buffer.alloc(6 + 16 * sizes.length); index.writeUInt16LE(1, 2); index.writeUInt16LE(sizes.length, 4);
  let offset = index.length;
  images.forEach((image, i) => {
    const at = 6 + i * 16; index[at] = index[at + 1] = sizes[i] % 256;
    index.writeUInt16LE(1, at + 4); index.writeUInt16LE(32, at + 6); index.writeUInt32LE(image.length, at + 8); index.writeUInt32LE(offset, at + 12);
    offset += image.length;
  });
  await fs.writeFile('public/favicon.ico', Buffer.concat([index, ...images]));
}

async function open([route, line, width]) {
  /* 800 × 420 at 1.5 gives the 1200 × 630 that link previews expect. */
  const context = await browser.newContext({ viewport: { width: 800, height: 420 }, deviceScaleFactor: 1.5, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto(base + route, { waitUntil: 'load' });
  await page.addStyleTag({ content: layout + (width ? `.case-hero h1 { max-width: ${width}; }` : '') });
  await page.waitForFunction(() => document.querySelector('.field [data-live], .field[data-live]'));
  await page.evaluate(async text => {
    document.querySelector('.case-deck, .hero-foot p').textContent = text;
    await document.fonts.ready; scrollTo(0, 0);
  }, line);
  await page.waitForTimeout(900); // the art redraws once at the card's size
  return page;
}

async function card([file, details]) {
  const page = await open(details), image = sharp(await page.screenshot());
  await (file.endsWith('.png') ? image.png({ palette: true, colours: 64, dither: 0 }) : image.jpeg({ quality: 88, chromaSubsampling: '4:4:4', mozjpeg: true })).toFile(assets + file);
  await page.context().close();
}

/* The demo pages are plain HTML, so they carry a still of their project's scene at one pixel per
   dither cell, which CSS enlarges, and the logo as a file. */
async function demos() {
  const lettering = artwork.match(/id="signature-lettering" d="([^"]+)"/)[1];
  await fs.writeFile(`${assets}signature.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="17 72 766 209"><path d="${lettering}" fill="#fff" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`);
  await Promise.all([['hourglass', '/work/reverse-icp/'], ['dish', '/work/buying-signal-engine/']].map(async ([name, route]) => {
    const page = await browser.newPage({ viewport: { width: 1920, height: 900 }, reducedMotion: 'reduce' });
    await page.goto(base + route, { waitUntil: 'load' });
    await page.addStyleTag({ content: '.case-hero { height: 720px !important; min-height: 0 !important; }' });
    await page.waitForFunction(() => { const canvas = document.querySelector('.case-art canvas'); return canvas?.parentElement.hasAttribute('data-live') && canvas.height === 240; });
    await page.waitForTimeout(400);
    const image = await page.evaluate(() => document.querySelector('.case-art canvas').toDataURL());
    await sharp(Buffer.from(image.split(',')[1], 'base64')).png({ palette: true, colours: 4, dither: 0, compressionLevel: 9 }).toFile(`${assets}scene-${name}.png`);
    await page.close();
  }));
}

/* The homepage card again, with the logo writing itself as it does in the header. */
async function video() {
  const page = await open(cards['social-card.png']), fps = 30;
  await page.addStyleTag({ content: `.signature-stroke { stroke-dashoffset: 1; animation: signature-write var(--ink-duration) linear var(--ink-delay) forwards !important; }
    .signature-complete { opacity: 0; animation: signature-finish .1s linear var(--ink-finish) forwards !important; }` });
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
  if (wants('demos')) await demos();
  if (wants('video')) await video();
} finally { await browser.close(); }
console.log(`Drawn: ${parts.join(', ') || 'icons, cards, demos'}.`);
