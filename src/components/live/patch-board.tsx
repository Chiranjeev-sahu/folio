'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { board, patches } from '@/data/patches';
import { still } from './use-play';

/* One board holds every tool, and each project is a different way of wiring it. The pictures are renders:
   a still of each finished patch, and a few frames of its cables going in, played backwards to pull them out. */
const FRAMES = 10, HOLD = 4600;
const src = (name: string) => `/assets/board/${name}.webp`;
const load = (name: string) => new Promise<HTMLImageElement | null>(done => { const image = new Image(); image.onload = () => done(image); image.onerror = () => done(null); image.src = src(name); });
const wait = (time: number) => new Promise(done => setTimeout(done, time));

const kept = new Map<string, Promise<(HTMLImageElement | null)[]>>();
function frames(id: string) {
  if (!kept.has(id)) kept.set(id, Promise.all([...Array.from({ length: FRAMES - 1 }, (_, i) => load(`${id}-${i + 1}`)), load(id)]));
  return kept.get(id)!;
}

export function PatchBoard() {
  const stage = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), run = useRef(0), shown = useRef(patches[0].id);
  const [active, setActive] = useState(patches[0].id), [settled, setSettled] = useState(false), [taken, setTaken] = useState(false);
  const draw = useCallback((image: HTMLImageElement | null) => {
    const node = canvas.current;
    if (!node || !image) return;
    const pen = node.getContext('2d')!;
    pen.clearRect(0, 0, node.width, node.height); pen.drawImage(image, 0, 0, node.width, node.height); node.dataset.live = '';
  }, []);

  const patch = useCallback(async (id: string) => {
    if (shown.current === id) return;
    const turn = ++run.current, from = shown.current;
    shown.current = id; setActive(id); setSettled(false);
    if (still()) { draw((await load(id))); return; }
    const [leaving, coming, [empty]] = await Promise.all([frames(from), frames(id), Promise.all([load('empty')])]);
    const show = async (images: (HTMLImageElement | null)[], pace: number) => { for (const image of images) { if (turn !== run.current) return; draw(image); await wait(pace); } };
    await show(leaving.slice(0, -1).reverse(), 22);
    await show([empty], 30);
    await show(coming, 46);
    if (turn === run.current) setSettled(true);
  }, [draw]);

  // Until someone picks a project, the board works through all five while it is on screen.
  useEffect(() => {
    if (still()) return;
    setSettled(true);
    if (taken) return;
    let seen = false;
    const observer = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; }, { threshold: .4 });
    observer.observe(stage.current!);
    const timer = setInterval(() => { if (seen && !document.hidden) patch(patches[(patches.findIndex(item => item.id === shown.current) + 1) % patches.length].id); }, HOLD);
    return () => { observer.disconnect(); clearInterval(timer); };
  }, [patch, taken]);

  // On a phone the board is wider than the screen, so it slides to wherever the cables are.
  useEffect(() => {
    const node = stage.current!, xs = patches.find(item => item.id === active)!.paths.flat().map(([x]) => x);
    node.tabIndex = node.scrollWidth > node.clientWidth ? 0 : -1;
    if (node.tabIndex === 0) node.scrollTo({ left: (Math.min(...xs) + Math.max(...xs)) / 2 * node.scrollWidth - node.clientWidth / 2, behavior: still() ? 'auto' : 'smooth' });
  }, [active]);

  const current = patches.find(item => item.id === active)!, choose = (id: string) => { setTaken(true); patch(id); };
  return <div className="patch hero-art">
    <div className="patch-stage" ref={stage} role="group" aria-label="Patch board"><div className="patch-board">
      <img src={src(patches[0].id)} srcSet={`${src(`${patches[0].id}-small`)} 1100w, ${src(patches[0].id)} 2200w`} sizes="(max-width: 700px) 760px, min(100vw, 1320px)" width={board.width} height={board.height} alt="A patch board. Every tool has two sockets, and blue cables join the ones a project uses." fetchPriority="high" />
      <canvas ref={canvas} width={board.width} height={board.height} aria-hidden="true" />
      {settled && <svg key={active} viewBox={`0 0 1000 ${(1000 * board.height / board.width).toFixed(1)}`} aria-hidden="true">{current.paths.map((path, i) => <path key={i} pathLength="1" style={{ '--i': i }} d={`M${path.map(([x, y]) => `${(x * 1000).toFixed(1)} ${(y * 1000 * board.height / board.width).toFixed(1)}`).join('L')}`} />)}</svg>}
    </div></div>
    <div className="patch-bar wrap"><div className="patch-picks" role="group" aria-label="Show how a project is wired">{patches.map(item => <button type="button" key={item.id} aria-pressed={item.id === active} onClick={() => choose(item.id)} onPointerEnter={event => { if (event.pointerType === 'mouse') choose(item.id); }}>{item.name}</button>)}</div>
      <p className="patch-chain">{current.chain.join(' to ')}</p></div>
  </div>;
}
