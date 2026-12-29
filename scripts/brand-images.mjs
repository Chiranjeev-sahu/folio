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
import { object, scenes, vertex } from '../src/dither/shaders.ts';

const base = process.env.PREVIEW_URL ?? 'http://127.0.0.1:4323', assets = 'public/assets/';
/* File: page, line under the title, title width, and a title when it differs from the page's own. The plain
   pages have no blue opening, so each borrows the scene of the page named here. */
const cards = {
  'share-ai-gtm-engine.jpg': ['/work/ai-gtm-engine/', 'Evidence before export', '4em'],
  'share-ai-powered-outbound.jpg': ['/work/ai-powered-outbound/', 'From account list to verified drafts'],
  'share-speed-to-lead.jpg': ['/work/speed-to-lead/', 'From form submission to Slack review', '4em'],
  'share-reverse-icp.jpg': ['/work/reverse-icp/', 'From deal history to targeting plays'],
  'share-buying-signal-engine.jpg': ['/work/buying-signal-engine/', 'Find signals and follow the evidence'],
  'share-work.jpg': ['/work/ai-gtm-engine/', 'Five GTM engineering case studies', '6.4em', 'Systems with something to show.'],
  'share-services.jpg': ['/work/ai-powered-outbound/', 'Services from a freelance GTM engineer', '6.6em', 'GTM systems, built around your work.'],
  'share-about.jpg': ['/', 'Chiranjeev Kumar Sahu, freelance GTM engineer', '8em', 'I like making the pieces work.'],
  'share-contact.jpg': ['/work/speed-to-lead/', 'Tell me about your GTM workflow', '5.4em', 'What are you building?'],
  'social-card.png': ['/', 'Chiranjeev Kumar Sahu, freelance GTM engineer'],
};
const layout = `
  html { scrollbar-width: none; }
  nextjs-portal, #main-nav, .header-controls, .hero .actions, .case-stack, .crumbs, .skip-link { display: none !important; }
  .wrap { padding-inline: 44px !important; }
  .site-header > .wrap { height: 104px; } .wordmark { width: 156px; }
  .case-hero, .hero { height: 420px !important; min-height: 0 !important; }
  .case-hero .case-art { inset: 0 -60px 0 0 !important; mask: none !important; }
  .case-hero > .wrap, .hero-copy { padding: 0 44px 38px !important; }
  .case-hero h1 { font-size: 76px !important; line-height: .95; } .hero h1 { font-size: 68px !important; }
  .case-hero .case-deck, .hero-foot p { max-width: none !important; margin: 18px 0 0 !important; font-size: 23px !important; line-height: 1.3 !important; letter-spacing: -.01em; color: #fff !important; }
  .hero-foot { margin: 0 !important; }`;

const browser = await chromium.launch({ executablePath: process.env.CHROME });

const artwork = JSON.parse((await fs.readFile('src/components/wordmark.tsx', 'utf8')).match(/^const artwork = (".*");$/m)[1]);

/* The mark: the ring and sphere of the homepage's armillary, with the ring left open as a C. It is
   lit and dithered by the site's own scene shader, and drawn afresh on the pixel grid of each size. */
const ring = `
  vec2 map(vec3 p){
    vec3 k = p; k.xz *= rot(-.62); k.yz *= rot(1.7308);
    float d = max(abs(length(k.xz) - 1.16) - .12, abs(k.y) - .42) - .012;
    d = max(d, (.6 - abs(atan(k.z, k.x))) * .9);
    float b = length(p) - .46;
    return d < b ? vec2(d, 1.) : vec2(b, 1.12);
  }
  float backdrop(vec2 q){ return 0.; }`;
const markShader = [
  [scenes.bell, ring],
  ['uRes.x * 1.08) * 2.;', 'uRes.x * 1.08) * 1.62;'], // closer
  ['else if (rd.y < 0.)', 'else if (false)'], // no floor
  ['l *= 1.22;', 'l *= 1.45;'], // brighter
].reduce((shader, [from, to]) => {
  if (!shader.includes(from)) throw new Error(`The scene shader changed, so the mark cannot be drawn: ${from}`);
  return shader.replace(from, () => to);
}, object('bell'));

async function drawMark(page, cells) {
  const image = await page.evaluate(([vertex, fragment, cells]) => {
    const canvas = document.createElement('canvas'); canvas.width = canvas.height = cells;
    const g = canvas.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false }), program = g.createProgram();
    for (const [type, text] of [[g.VERTEX_SHADER, vertex], [g.FRAGMENT_SHADER, fragment]]) {
      const shader = g.createShader(type); g.shaderSource(shader, text); g.compileShader(shader); g.attachShader(program, shader);
    }
    g.bindAttribLocation(program, 0, 'p'); g.linkProgram(program);
    if (!g.getProgramParameter(program, g.LINK_STATUS)) throw new Error('The mark shader did not compile.');
    g.useProgram(program); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); g.viewport(0, 0, cells, cells);
    const at = name => g.getUniformLocation(program, name);
    g.uniform2f(at('uRes'), cells, cells); g.uniform1f(at('uDevelop'), 1.6); g.uniform1f(at('uMix'), 1);
    g.uniform3fv(at('uInk'), ['1515c9', '3138e8', '8f98fc', 'f0f1ff'].flatMap(hex => [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)));
    g.drawArrays(g.TRIANGLES, 0, 3);
    return canvas.toDataURL();
  }, [vertex, markShader, cells]);
  return Buffer.from(image.split(',')[1], 'base64');
}

async function icons() {
  const page = await browser.newPage();
  const png = async (cells, size) => sharp(await drawMark(page, cells)).resize(size, size, { kernel: 'nearest' }).removeAlpha().png({ compressionLevel: 9 }).toBuffer();
  await fs.writeFile(`${assets}avatar.png`, await png(48, 960));
  await fs.writeFile(`${assets}apple-touch-icon.png`, await png(45, 180));
  /* The tab icon as sixteen rows of flat pixels. */
  const cells = 16, { data } = await sharp(await drawMark(page, cells)).removeAlpha().raw().toBuffer({ resolveWithObject: true }), runs = {};
  const tone = (x, y) => '#' + data.subarray((y * cells + x) * 3, (y * cells + x) * 3 + 3).toString('hex');
  for (let y = 0; y < cells; y++) for (let x = 0, from; x < cells; x++) {
    from = x; while (x + 1 < cells && tone(x + 1, y) === tone(from, y)) x++;
    runs[tone(from, y)] = (runs[tone(from, y)] ?? '') + `M${from} ${y}h${x + 1 - from}v1H${from}z`;
  }
  const field = tone(0, 0);
  await fs.writeFile(`${assets}favicon.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="${field}" d="M0 0h16v16H0z"/>${Object.entries(runs).filter(([hex]) => hex !== field).map(([hex, d]) => `<path fill="${hex}" d="${d}"/>`).join('')}</svg>`);
  /* An .ico is a short index followed by the PNGs themselves. */
  const sizes = [16, 32, 48, 256], images = await Promise.all([[16, 16], [32, 32], [48, 48], [64, 256]].map(([grid, size]) => png(grid, size)));
  const index = Buffer.alloc(6 + 16 * sizes.length); index.writeUInt16LE(1, 2); index.writeUInt16LE(sizes.length, 4);
  let offset = index.length;
  images.forEach((image, i) => {
    const at = 6 + i * 16; index[at] = index[at + 1] = sizes[i] % 256;
    index.writeUInt16LE(1, at + 4); index.writeUInt16LE(32, at + 6); index.writeUInt32LE(image.length, at + 8); index.writeUInt32LE(offset, at + 12);
    offset += image.length;
  });
  await fs.writeFile('public/favicon.ico', Buffer.concat([index, ...images]));
  await page.close();
}

async function open([route, line, width, title]) {
  /* 800 × 420 at 1.5 gives the 1200 × 630 that link previews expect. */
  const context = await browser.newContext({ viewport: { width: 800, height: 420 }, deviceScaleFactor: 1.5, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto(base + route, { waitUntil: 'load' });
  await page.addStyleTag({ content: layout + (title ? '.case-hero h1, .hero h1 { font-size: 62px !important; line-height: 1 !important; }' : '') + (width ? `.case-hero h1, .hero h1 { max-width: ${width} !important; }` : '') });
  await page.waitForFunction(() => document.querySelector('.field [data-live], .field[data-live]'));
  await page.evaluate(async ([text, title]) => {
    if (title) document.querySelector('h1').textContent = title;
    document.querySelector('.case-deck, .hero-foot p').textContent = text;
    await document.fonts.ready; scrollTo(0, 0);
  }, [line, title]);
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
