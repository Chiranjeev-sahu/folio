import { engraving, lettering, object, vertex, type SceneName } from './shaders';

/* One WebGL context draws every scene on the page, then copies it to that scene's canvas.
   Scenes only run while visible, and hold a single finished frame under reduced motion. */

export type Source =
  | { kind: 'object'; scene: SceneName }
  | { kind: 'engraving'; image: HTMLImageElement; focus: [number, number]; zoom?: number; calm?: number }
  | { kind: 'lettering'; text: string; font: string };

export interface View { setSource(source: Source): void; destroy(): void }
interface Program { handle: WebGLProgram; at: (name: string) => WebGLUniformLocation | null }
interface Entry {
  canvas: HTMLCanvasElement; context: CanvasRenderingContext2D; cell: number;
  source: Source; previous?: Source; changed: number; born: number; visible: boolean; dirty: boolean; drawn: boolean;
  palette: Float32Array; pointer: { x: number; y: number; z: number; tx: number; ty: number; tz: number };
  texture?: WebGLTexture; textureKey?: string; textureSize: [number, number]; onReady?: () => void;
}

const FRAME = 1000 / 30, DEVELOP = 1500, SWAP = 620;
let gl: WebGL2RenderingContext | null | undefined, surface: HTMLCanvasElement, parallel: { COMPLETION_STATUS_KHR: number } | null;
const programs = new Map<string, Program | WebGLProgram>();
const images = new Map<string, ImageBitmap | HTMLImageElement | null>(), waiting: Entry[] = [];
const entries = new Set<Entry>();
let raf = 0, last = 0, cost = 0;
const reduced = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;

function start() {
  if (gl !== undefined) return gl;
  surface = document.createElement('canvas');
  gl = surface.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: true, powerPreference: 'low-power' });
  if (!gl) return gl;
  parallel = gl.getExtension('KHR_parallel_shader_compile');
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  surface.addEventListener('webglcontextlost', () => { cancelAnimationFrame(raf); raf = 0; gl = null; });
  new MutationObserver(() => { for (const entry of entries) { entry.palette = readPalette(entry.canvas); entry.dirty = true; } schedule(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  /* A browser may drop the canvases of a page in the background, so a still frame is drawn again on return. */
  document.addEventListener('visibilitychange', () => { if (!document.hidden) for (const entry of entries) entry.dirty = true; schedule(); });
  return gl;
}

/* Programs compile in the background, so a page never stalls waiting for one. */
function program(source: Source): Program | null {
  const key = source.kind === 'object' ? source.scene : source.kind;
  const found = programs.get(key);
  if (found && 'handle' in found) return found as Program;
  const g = gl!;
  let handle = found as WebGLProgram | undefined;
  if (!handle) {
    handle = g.createProgram()!;
    const fragment = source.kind === 'object' ? object(source.scene) : source.kind === 'engraving' ? engraving : lettering;
    for (const [type, text] of [[g.VERTEX_SHADER, vertex], [g.FRAGMENT_SHADER, fragment]] as const) {
      const shader = g.createShader(type)!;
      g.shaderSource(shader, text); g.compileShader(shader); g.attachShader(handle, shader);
    }
    g.bindAttribLocation(handle, 0, 'p');
    g.linkProgram(handle);
    programs.set(key, handle);
  }
  if (parallel && !g.getProgramParameter(handle, parallel.COMPLETION_STATUS_KHR)) return null;
  if (!g.getProgramParameter(handle, g.LINK_STATUS)) {
    console.warn('dither', key, (g.getAttachedShaders(handle) ?? []).map(shader => g.getShaderInfoLog(shader)).join('\n'));
    programs.delete(key); gl = null; return null;
  }
  const locations = new Map<string, WebGLUniformLocation | null>(), linked = handle;
  const ready: Program = { handle, at: name => { if (!locations.has(name)) locations.set(name, g.getUniformLocation(linked, name)); return locations.get(name)!; } };
  programs.set(key, ready);
  return ready;
}

function readPalette(canvas: HTMLCanvasElement) {
  const style = getComputedStyle(canvas), values = new Float32Array(12);
  for (let i = 0; i < 4; i++) {
    const hex = style.getPropertyValue(`--d${i}`).trim().slice(1);
    for (let c = 0; c < 3; c++) values[i * 3 + c] = parseInt(hex.slice(c * 2, c * 2 + 2), 16) / 255 || 0;
  }
  return values;
}

/* Decodes an engraving away from the main thread, once for every view that shows it. */
function decoded(image: HTMLImageElement) {
  const key = image.currentSrc;
  if (!images.has(key)) {
    images.set(key, null);
    createImageBitmap(image).catch(() => image).then(pixels => { images.set(key, pixels); schedule(); });
  }
  return images.get(key);
}

/* Compiles, uploads and draws a scene once, unseen, while the page is idle, so scrolling to it never has to wait. */
const whenIdle = (work: () => void) => 'requestIdleCallback' in window ? requestIdleCallback(work, { timeout: 4000 }) : setTimeout(work, 300);
function prepare() {
  const entry = waiting[0];
  if (gl && entry && entries.has(entry) && !entry.drawn) {
    if (!program(entry.source) && gl) { setTimeout(() => whenIdle(prepare), 120); return; }
    fit(entry); paint(entry, entry.source, 0, 1);
  }
  waiting.shift();
  if (waiting.length) whenIdle(prepare);
}
function fit({ canvas: { width, height } }: Entry) {
  if (surface.width < width) surface.width = width;
  if (surface.height < height) surface.height = height;
}

/* A dither cell always covers a whole number of device pixels, at any display scale. */
function measure(entry: Entry) {
  const box = entry.canvas.parentElement!.getBoundingClientRect(), ratio = devicePixelRatio || 1;
  const step = Math.max(1, Math.round(Math.min(entry.cell, box.width < 500 ? 2 : 9) * ratio));
  const width = Math.max(1, Math.ceil(box.width * ratio / step)), height = Math.max(1, Math.ceil(box.height * ratio / step));
  if (entry.canvas.width === width && entry.canvas.height === height) return;
  entry.canvas.width = width; entry.canvas.height = height;
  entry.canvas.style.width = `${width * step / ratio}px`; entry.canvas.style.height = `${height * step / ratio}px`;
  entry.dirty = true;
}

function texture(entry: Entry, source: Source) {
  const g = gl!;
  if (source.kind === 'object') return true;
  const key = source.kind === 'engraving' ? source.image.currentSrc : `${source.text}/${entry.canvas.width}x${entry.canvas.height}`;
  const bitmap = source.kind === 'engraving' && source.image.complete && source.image.naturalWidth ? decoded(source.image) : null;
  if (source.kind === 'engraving' && !bitmap) return false;
  g.activeTexture(g.TEXTURE0);
  if (entry.textureKey === key) { g.bindTexture(g.TEXTURE_2D, entry.texture!); return true; }
  entry.texture ??= g.createTexture()!;
  g.bindTexture(g.TEXTURE_2D, entry.texture);
  let pixels: TexImageSource;
  if (source.kind === 'engraving') { pixels = bitmap!; entry.textureSize = [source.image.naturalWidth, source.image.naturalHeight]; }
  else {
    const scale = 3, sheet = document.createElement('canvas');
    sheet.width = entry.canvas.width * scale; sheet.height = entry.canvas.height * scale;
    const c = sheet.getContext('2d')!;
    c.fillStyle = '#000'; c.fillRect(0, 0, sheet.width, sheet.height); c.fillStyle = '#fff'; c.textBaseline = 'alphabetic';
    c.font = source.font.replace('SIZE', '100px'); c.letterSpacing = '-5px';
    const m = c.measureText(source.text), size = 100 * sheet.width / (m.actualBoundingBoxRight + m.actualBoundingBoxLeft) * .995;
    c.font = source.font.replace('SIZE', `${size}px`); c.letterSpacing = `${-size * .05}px`;
    const n = c.measureText(source.text);
    c.fillText(source.text, n.actualBoundingBoxLeft, n.actualBoundingBoxAscent + sheet.height * .02);
    pixels = sheet; entry.textureSize = [sheet.width, sheet.height];
  }
  g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, pixels);
  g.generateMipmap(g.TEXTURE_2D);
  g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR);
  g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
  entry.textureKey = key;
  return true;
}

function paint(entry: Entry, source: Source, now: number, mix: number) {
  const g = gl!, active = program(source);
  if (!active || !texture(entry, source)) return false;
  const { at } = active, still = reduced?.matches, { width, height } = entry.canvas, p = entry.pointer;
  g.useProgram(active.handle);
  g.viewport(0, 0, width, height);
  g.uniform2f(at('uRes'), width, height);
  g.uniform1f(at('uTime'), still ? 3.1 : (now - entry.born) / 1000 + 2.6);
  g.uniform1f(at('uDevelop'), still ? 1 : 1 - Math.pow(1 - Math.min(1, (now - entry.born) / DEVELOP), 2.2));
  g.uniform3f(at('uPointer'), p.x, p.y, p.z);
  g.uniform2f(at('uShift'), (p.x - .5) * p.z, (p.y - .5) * p.z);
  g.uniform3fv(at('uInk'), entry.palette);
  g.uniform1f(at('uMix'), mix);
  if (source.kind === 'engraving') {
    g.uniform2f(at('uImageSize'), ...entry.textureSize);
    g.uniform2f(at('uFocus'), ...source.focus);
    g.uniform1f(at('uZoom'), source.zoom ?? 1);
    g.uniform1f(at('uCalm'), source.calm ?? 1);
  }
  g.drawArrays(g.TRIANGLES, 0, 3);
  return true;
}

function frame(now: number) {
  raf = 0;
  if (!gl) return;
  /* A slow machine draws fewer frames, so the art never competes with scrolling. */
  if (now - last >= Math.max(FRAME, Math.min(400, cost * 4)) - 2) {
    last = now;
    const from = performance.now();
    for (const entry of entries) {
      if (!entry.visible || (reduced?.matches && !entry.dirty)) continue;
      const p = entry.pointer;
      p.x += (p.tx - p.x) * .14; p.y += (p.ty - p.y) * .14; p.z += (p.tz - p.z) * .09;
      const { width, height } = entry.canvas;
      fit(entry);
      if (!entry.drawn) entry.born = now;
      const t = entry.previous && !reduced?.matches ? Math.min(1, (now - entry.changed) / SWAP) : 1;
      if (t < 1 && entry.previous) paint(entry, entry.previous, now, 1);
      if (!paint(entry, entry.source, now, t)) { if (entry.previous) entry.changed = now; else continue; }
      if (t === 1) entry.previous = undefined;
      entry.context.drawImage(surface, 0, surface.height - height, width, height, 0, 0, width, height);
      entry.dirty = false;
      if (!entry.drawn) { entry.drawn = true; entry.onReady?.(); }
    }
    cost += (performance.now() - from - cost) * .2;
  }
  schedule();
}
function schedule() {
  if (raf || document.hidden || !gl) return;
  for (const entry of entries) if (entry.visible && (!reduced?.matches || entry.dirty)) { raf = requestAnimationFrame(frame); return; }
}

export function mount(canvas: HTMLCanvasElement, source: Source, options: { cell: number; pointerTarget?: HTMLElement; onReady?: () => void }): View | null {
  if (!start()) return null;
  const context = canvas.getContext('2d') /* transparent until its first frame, so the field shows through */;
  if (!context) return null;
  const entry: Entry = {
    canvas, context, cell: options.cell, source, changed: 0, born: 0, visible: false, dirty: true, drawn: false,
    palette: readPalette(canvas), pointer: { x: .5, y: .5, z: 0, tx: .5, ty: .5, tz: 0 }, textureSize: [1, 1], onReady: options.onReady,
  };
  entries.add(entry);
  measure(entry);
  if (waiting.push(entry) === 1) whenIdle(prepare);
  const sizes = new ResizeObserver(() => { measure(entry); schedule(); });
  sizes.observe(canvas.parentElement!);
  canvas.addEventListener('contextrestored', () => { entry.dirty = true; schedule(); });
  const seen = new IntersectionObserver(([item]) => { entry.visible = item.isIntersecting; schedule(); }, { rootMargin: '80px' });
  seen.observe(canvas);
  const target = options.pointerTarget ?? canvas.parentElement!;
  const move = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    const box = canvas.getBoundingClientRect(), p = entry.pointer;
    p.tx = (event.clientX - box.left) / box.width; p.ty = (event.clientY - box.top) / box.height;
    if (p.z < .02) { p.x = p.tx; p.y = p.ty; }
    p.tz = 1;
  };
  const leave = () => { entry.pointer.tz = 0; };
  target.addEventListener('pointermove', move, { passive: true });
  target.addEventListener('pointerleave', leave);
  return {
    setSource(next) {
      const same = next.kind === 'object' && entry.source.kind === 'object' && next.scene === entry.source.scene;
      if (same) return;
      entry.previous = entry.source; entry.source = next; entry.changed = performance.now(); entry.dirty = true;
      program(next); schedule();
    },
    destroy() {
      entries.delete(entry); sizes.disconnect(); seen.disconnect();
      target.removeEventListener('pointermove', move); target.removeEventListener('pointerleave', leave);
      if (entry.texture) gl?.deleteTexture(entry.texture);
    },
  };
}
