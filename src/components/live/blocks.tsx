'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { figures } from '@/data/figures';
import { still } from './use-play';

/* The same seven blocks, rebuilt for each project. The pictures are renders: a still of every figure, the frames
   of it being built from the plain cube (played backwards to take it down), and one fall for the first visit. */
const STEPS = 11, FALL = 13, HOLD = 4200;
const src = (name: string) => `/assets/blocks/${name}.webp`;
const wait = (time: number) => new Promise(done => setTimeout(done, time));
const range = (count: number) => Array.from({ length: count }, (_, i) => i + 1);

// Files are kept, but each picture is decoded off the page's thread just before it is drawn and dropped straight after.
const kept = new Map<string, Promise<Blob | null>>();
function load(name: string) {
  if (!kept.has(name)) kept.set(name, fetch(src(name)).then(answer => answer.ok ? answer.blob() : null, () => null));
  return kept.get(name)!;
}
const building = (id: string) => Promise.all(range(STEPS).map(step => load(`${id}-${step}`)));
const decode = (file: Blob | null | undefined) => file ? createImageBitmap(file).catch(() => null) : Promise.resolve(null);

export function Blocks() {
  const stage = useRef<HTMLButtonElement>(null), canvas = useRef<HTMLCanvasElement>(null), run = useRef(0), shown = useRef(figures[0].id);
  const [active, setActive] = useState(figures[0].id), [taken, setTaken] = useState(false);
  const draw = useCallback((image: ImageBitmap | null) => {
    const node = canvas.current;
    if (!node || !image) return;
    // No larger than the space it fills, so a phone never paints more than it can show.
    const size = Math.min(1440, Math.round(node.clientWidth * devicePixelRatio)) || 800;
    if (node.width !== size) node.width = node.height = size;
    const pen = node.getContext('2d')!;
    pen.clearRect(0, 0, size, size); pen.drawImage(image, 0, 0, size, size); image.close(); node.dataset.live = '';
  }, []);
  const play = useCallback(async (files: (Blob | null)[], pace: number, turn: number) => {
    let next = decode(files[0]);
    for (let i = 0; i < files.length; i++) {
      const image = await next;
      if (turn !== run.current) { image?.close(); return; }
      next = decode(files[i + 1]); draw(image); await wait(pace);
    }
  }, [draw]);

  const build = useCallback(async (id: string) => {
    if (shown.current === id) return;
    const turn = ++run.current, from = shown.current;
    shown.current = id; setActive(id);
    if (still()) { draw(await decode(await load(id))); return; }
    const [down, up, cube, end] = await Promise.all([building(from), building(id), load('cube'), load(id)]);
    await play([...down].reverse(), 26, turn);
    await play([cube], 90, turn);
    await play(up, 38, turn);
    await play([end], 0, turn);
  }, [draw, play]);

  // The first visit opens with the blocks falling into place, once the signature has been written.
  useEffect(() => {
    if (still() || !document.documentElement.classList.contains('intro')) return;
    const turn = ++run.current, node = canvas.current!;
    node.dataset.live = '';
    const falling = Promise.all([...range(FALL).map(step => load(`fall-${step}`)), load(figures[0].id)]);
    Promise.all([falling, wait(1500)]).then(([images]) => play(images, 48, turn));
  }, [play]);

  // Until someone picks one, the blocks work through all five while they are on screen.
  useEffect(() => {
    if (still() || taken) return;
    let seen = false;
    const observer = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; }, { threshold: .4 });
    observer.observe(stage.current!);
    const timer = setInterval(() => { if (seen && !document.hidden) build(after(shown.current)); }, HOLD);
    return () => { observer.disconnect(); clearInterval(timer); };
  }, [build, taken]);

  const after = (id: string) => figures[(figures.findIndex(item => item.id === id) + 1) % figures.length].id;
  const current = figures.find(item => item.id === active)!, choose = (id: string) => { setTaken(true); build(id); };
  return <div className="blocks hero-art">
    <button type="button" className="blocks-stage" ref={stage} onClick={() => choose(after(active))} aria-label="Rebuild the blocks">
      <img src={src(figures[0].id)} srcSet={`${src(`${figures[0].id}-small`)} 800w, ${src(figures[0].id)} 1440w`} sizes="(max-width: 900px) 92vw, 700px" width="1440" height="1440" alt="" fetchPriority="high" />
      <canvas ref={canvas} width="800" height="800" aria-hidden="true" />
    </button>
    <div className="blocks-bar"><div className="blocks-picks" role="group" aria-label="See the shape each project makes">{figures.map(item => <button type="button" key={item.id} aria-label={item.name} aria-pressed={item.id === active} onClick={() => choose(item.id)} onPointerEnter={event => { if (event.pointerType === 'mouse') choose(item.id); }}><img src={src(`${item.id}-thumb`)} width="176" height="176" alt="" /></button>)}</div>
      <p className="blocks-says"><a href={`/work/${current.slug}/`}>{current.name}</a>{current.says}</p></div>
  </div>;
}
