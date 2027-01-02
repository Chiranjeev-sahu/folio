/* Draws the site's icon, project avatar and link previews from its own signature, type and folders.

   Build the site first (the fonts and tool logos are read from public/), then:  node scripts/brand-images.mjs
   Name icons, cards, banner or video to draw just those. The video, the homepage share animation, is only
   drawn when named and needs FFmpeg. */
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs/promises';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const assets = 'public/assets/', ink = '#161513', field = '#0d4a35', onField = '#ffffff';
/* Every preview is a folder from the homepage. The homepage has the whole stack; any other page is the folder at the front of its set. */
const projectTabs = [['Research', 'green'], ['Outbound', 'clay'], ['Inbound', 'red'], ['Targeting', 'steel'], ['Timing', 'yellow']];
const pageTabs = [['Work', 'clay'], ['Services', 'green'], ['About', 'yellow'], ['Hire', 'red'], ['Contact', 'steel']];
const tools = [['Claude Code', 'claude.svg'], ['Clay', 'clay.png'], ['n8n', 'n8n.svg'], ['HubSpot', 'hubspot.svg'], ['Apollo', 'apollo.svg'], ['Python', 'python.svg']];
const role = 'Freelance GTM engineer';
const study = (at, title, line, facts) => ({ tabs: projectTabs, at, note: 'Case study', title, line, facts });
const cards = {
  'social-card.png': { tabs: projectTabs, note: role, title: 'Your GTM has enough tabs.<br>It needs a system.' },
  'share-work.jpg': { tabs: pageTabs, at: 0, note: role, title: 'Systems with something to show.', chips: projectTabs.map(([name]) => [name]) },
  'share-services.jpg': { tabs: pageTabs, at: 1, note: role, title: 'GTM systems, built around your work.', chips: [['Custom GTM applications'], ['Outbound systems'], ['AI research tools']] },
  'share-about.jpg': { tabs: pageTabs, at: 2, note: role, title: 'I like making the pieces work.', chips: tools },
  'share-hire.jpg': { tabs: pageTabs, at: 3, note: role, title: 'Hire a freelance GTM engineer.', chips: tools },
  'share-contact.jpg': { tabs: pageTabs, at: 4, note: role, title: 'What are<br>you building?', size: 148 },
  'share-ai-gtm-engine.jpg': study(0, 'AI GTM Engine', 'Who to contact, and why now', [['36', 'accounts researched'], ['30', 'leads qualified'], ['10', 'account briefs prepared']]),
  'share-ai-powered-outbound.jpg': study(1, 'AI-Powered Outbound', 'From a list to emails worth sending', [['46', 'target companies'], ['34', 'valid founder emails'], ['32', 'drafts synced to HubSpot']]),
  'share-speed-to-lead.jpg': study(2, 'Speed-to-Lead', 'New leads scored and sent to the right rep', [['49', 'workflow nodes'], ['7', 'scoring test cases'], ['2', 'decision paths tested']]),
  'share-reverse-icp.jpg': study(3, 'Reverse ICP', 'Who to sell to, learned from closed deals', [['28', 'simulated deals, wins and losses'], ['81%', 'won with the right signal, up from 46%'], ['3/11', 'real companies worth calling first']]),
  'share-buying-signal-engine.jpg': study(4, 'Buying Signal Engine', 'Which companies to contact, and when', [['30', 'organizations reviewed'], ['11', 'worth an initial conversation'], ['8', 'under investigation']]),
};
const artwork = JSON.parse((await fs.readFile('src/components/wordmark.tsx', 'utf8')).match(/^const artwork = (".*");$/m)[1]);
const data = async (file, type) => `data:${type};base64,${(await fs.readFile(file)).toString('base64')}`;
const fonts = { Mona: await data('public/fonts/mona-sans.woff2', 'font/woff2'), Pixel: await data('public/fonts/departure-mono.woff2', 'font/woff2') };
const browser = await chromium.launch({ executablePath: process.env.CHROME });

/* The mark: the signature's own C, in white on the site's green. */
const letter = artwork.match(/ d="(M[^Z]*Z)/)[1];
const mark = radius => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${radius}" fill="${field}"/><path transform="translate(-1.2 -21.4) scale(.363)" fill="${onField}" stroke="${onField}" stroke-width="7" stroke-linejoin="round" d="${letter}"/></svg>`;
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

const style = `${Object.entries(fonts).map(([name, url]) => `@font-face { font-family: ${name}; src: url(${url}); font-weight: 200 900; }`).join('')}
  * { box-sizing: border-box; } body { margin: 0; overflow: hidden; position: relative; background: #fff; color: ${ink}; font-family: Mona; letter-spacing: -.02em; } body > svg { position: absolute; overflow: visible; }
  h1, p, dl, dd { margin: 0; } h1 { font-weight: 540; line-height: .98; letter-spacing: -.05em; }
  .folder { --paint: #fff; --on: ${ink}; --edge: rgb(255 255 255 / .55); --lip: 54px; position: absolute; inset: var(--top) 0 0; color: var(--on); }
  .green { --paint: ${field}; --on: #fff; --edge: rgb(255 255 255 / .34); } .clay { --paint: #f3c9b2; } .red { --paint: #f0563a; } .steel { --paint: #d9d8d5; } .yellow { --paint: #f9c22e; }
  .tab { position: absolute; z-index: 1; top: 0; left: calc(var(--from) + var(--i) * (100% - var(--from) - 56px - var(--wide)) / 4); width: var(--wide); height: calc(var(--lip) + 3px); display: grid; place-items: center; padding-top: 3px; border-radius: 18px 18px 0 0; background: var(--paint); box-shadow: inset 0 2px .5px var(--edge), 0 -1px 3px rgb(45 28 8 / .13), 0 -9px 20px -10px rgb(45 28 8 / .5); clip-path: inset(-60px -60px 0); font-size: 26px; font-weight: 500; }
  .tab::before, .tab::after { --at: 0; content: ''; position: absolute; bottom: 0; right: calc(100% - 1px); width: 18.5px; height: 21px; background: radial-gradient(17.3px 18px at var(--at) 2px, var(--edge) 97%, transparent 102%) var(--paint); mask: radial-gradient(circle at var(--at) 0, transparent 17.5px, #000 18px); } .tab::after { --at: 100%; right: auto; left: calc(100% - 1px); }
  .body { position: absolute; inset: var(--lip) 0 0; background: var(--paint); box-shadow: inset 0 2px .5px var(--edge); } .body::before { content: ''; position: absolute; bottom: 100%; left: 0; right: 0; height: 20px; background: linear-gradient(to top, rgb(45 28 8 / .26), rgb(45 28 8 / .09) 35%, transparent); }
  .note { position: absolute; top: 50px; right: 56px; font-size: 30px; font-weight: 500; }
  .words { position: absolute; left: 56px; right: 56px; top: 40px; } .words h1 { font-size: 96px; text-wrap: balance; } .words > p { margin-top: 14px; font-size: 36px; line-height: 1.2; }
  dl { position: absolute; left: 56px; right: 40px; bottom: 36px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; } dd { font: 400 82px/1 Pixel; letter-spacing: -.06em; } dt { margin-top: 10px; max-width: 12em; text-wrap: balance; font-size: 26px; font-weight: 500; line-height: 1.15; } dl div { display: flex; flex-direction: column; }
  ul { position: absolute; left: 56px; bottom: 50px; display: flex; gap: 14px; margin: 0; padding: 0; list-style: none; } li { display: flex; align-items: center; gap: 12px; height: 66px; padding: 0 24px; border-radius: 17px; background: linear-gradient(#fff, #f3f1ec 60%, #e6e3db); box-shadow: inset 0 1px 0 #fff, 0 1px 3px rgb(30 15 0 / .3), 0 18px 28px -14px rgb(30 15 0 / .6); color: ${ink}; font-size: 27px; font-weight: 500; white-space: nowrap; } li.tile { width: 92px; height: 92px; padding: 0; justify-content: center; border-radius: 23px; } li img { width: 48px; height: 48px; }`;
const folder = ([name, tint], i, top, inside = '') => `<section class="folder ${tint}" style="--i:${i};--top:${top}px"><span class="tab">${name}</span><div class="body">${inside}</div></section>`;
const signature = (left, top, width) => `<svg viewBox="17 72 766 209" style="left:${left}px;top:${top}px;width:${width}px">${artwork}</svg>`;

async function draw(width, height, html) {
  /* Drawn at twice the size and then reduced, which keeps small type and curves smooth. */
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2 }), page = await context.newPage();
  await page.setContent(`<style>${style} body { height: ${height}px; }</style>${html}`);
  await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(image => image.decode())]));
  return page;
}
async function open({ tabs, at, note, title, line, facts, chips, size = 96 }) {
  const head = `${signature(56, 36, 236)}${note ? `<p class="note">${note}</p>` : ''}`;
  if (at === undefined) return draw(1200, 630, `<style>body { --from: 56px; --wide: 176px; } h1 { position: absolute; left: 52px; top: 122px; width: 1120px; font-size: 90px; } .folder { --lip: 48px; } .tab { font-size: 25px; }</style>${head}<h1>${title}</h1>${tabs.map((tab, i) => folder(tab, i, 332 + i * 52)).join('')}`);
  const list = chips && (await Promise.all(chips.map(async ([name, logo]) => logo ? `<li class="tile"><img src="${await data(`${assets}tools/${logo}`, logo.endsWith('svg') ? 'image/svg+xml' : 'image/png')}"></li>` : `<li>${name}</li>`))).join('');
  const inside = `<div class="words"><h1 style="font-size:${size}px">${title}</h1>${line ? `<p>${line}</p>` : ''}</div>${facts ? `<dl>${facts.map(([value, label]) => `<div><dd>${value}</dd><dt>${label}</dt></div>`).join('')}</dl>` : ''}${list ? `<ul>${list}</ul>` : ''}`;
  const behind = tabs.map((tab, i) => [tab, i]).filter(([, i]) => i !== at);
  return draw(1200, 630, `<style>body { --from: 56px; --wide: 176px; }</style>${head}${behind.map(([tab, i], n) => folder(tab, i, 122 + n * 10)).join('')}${folder(tabs[at], at, 166, inside)}`);
}

async function save(page, file, width) {
  const image = sharp(await page.screenshot()).resize(width);
  await (file.endsWith('.png') ? image.png({ compressionLevel: 9 }) : image.jpeg({ quality: 90, chromaSubsampling: '4:4:4', mozjpeg: true })).toFile(assets + file);
  await page.context().close();
}
const card = async ([file, details]) => save(await open(details), file, 1200);

/* The picture across the top of a LinkedIn profile. The profile photo covers the bottom left, so nothing needed sits there. */
async function banner() {
  const page = await draw(1584, 396, `<style>body { --from: 470px; --wide: 176px; } h1 { position: absolute; left: 466px; top: 36px; width: 1100px; font-size: 82px; } .folder { --lip: 48px; } .tab { font-size: 25px; }</style><h1>${cards['social-card.png'].title}</h1>${projectTabs.map((tab, i) => folder(tab, i, 226 + i * 18)).join('')}`);
  await save(page, 'linkedin-banner.png', 3168);
}

/* The homepage card again. The logo writes itself as it does on the homepage, then a wave runs through the folders.
   Nothing else is missing from the first frame, because some apps show that as a still. */
async function video() {
  const page = await open(cards['social-card.png']), fps = 30;
  await page.addStyleTag({ content: `.writing .signature-complete { opacity: 0; } .writing .signature-stroke { stroke-dasharray: 1; stroke-dashoffset: 1; animation: write var(--ink-duration) linear var(--ink-delay) forwards; } @keyframes write { to { stroke-dashoffset: 0; } }
    .folder { animation: wave .62s calc(1.9s + var(--i) * 90ms) cubic-bezier(.3, 0, .3, 1); } @keyframes wave { 42% { transform: translateY(-16px); } }` });
  await page.evaluate(() => document.querySelector('svg').classList.add('writing'));
  const encoder = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-r', `${fps}`, '-c:v', 'png', '-i', '-', '-an', '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${assets}social-signature-v1.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = once(encoder, 'close');
  let shot;
  for (let frame = 0; frame < 4 * fps; frame++) {
    const time = frame * 1000 / fps;
    if (time < 2850) {
      await page.evaluate(at => { for (const motion of document.getAnimations()) { motion.pause(); motion.currentTime = at; } }, time);
      shot = await page.screenshot({ animations: 'allow', scale: 'css' });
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
  if (wants('banner')) await banner();
  if (wants('video')) await video();
} finally { await browser.close(); }
console.log(`Drawn: ${parts.join(', ') || 'icons, cards, banner'}.`);
