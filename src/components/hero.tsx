import { PatchBoard } from './live/patch-board';
import { ButtonFace, SiteLink } from './primitives';
import { Words } from './words';

/* Each line, and how many words come before it. */
const lines: [string, number][] = [['Your GTM has enough tabs.', 0], ['It needs a system.', 5]];
export function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="wrap hero-copy">
      <h1 id="hero-title" aria-label="Your GTM has enough tabs. It needs a system.">{lines.map(([line, before]) => <span className="hero-line" key={line} aria-hidden="true" style={{ '--from': before }}><Words>{line}</Words></span>)}</h1>
      <div className="hero-foot"><p>I’m Chiranjeev, an independent GTM engineer. I build the research tools, outbound workflows, and custom applications that connect the dots for startup founders.</p>
        <div className="actions"><SiteLink href="#work" className="button">See the work</SiteLink><a className="button quiet" href="/contact/"><ButtonFace>Let’s talk</ButtonFace></a></div></div>
    </div>
    <PatchBoard />
  </section>;
}
