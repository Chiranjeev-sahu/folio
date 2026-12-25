import { Engraving } from '@/dither/dither';
import { ButtonFace, SiteLink } from './primitives';

const lines = ['Your GTM has', 'enough tabs.', 'It needs a system.'];
export function Hero() {
  return <section className="hero field" data-field-top="" aria-labelledby="hero-title">
    <Engraving focus={[1, .32]} calm={.16} priority className="hero-art" />
    <div className="wrap hero-copy">
      <h1 id="hero-title" aria-label="Your GTM has enough tabs. It needs a system.">{lines.map((line, index) => <span className="hero-line" key={line} aria-hidden="true"><span style={{ '--i': index }}>{line}</span></span>)}</h1>
      <div className="hero-foot"><p>I’m Chiranjeev, an independent GTM engineer. I build the research tools, outbound workflows, and custom applications that connect the dots for startup founders.</p>
        <div className="actions"><SiteLink href="#work" className="button">See the work</SiteLink><a className="button quiet" href="/contact/"><ButtonFace>Let’s talk</ButtonFace></a></div></div>
    </div>
  </section>;
}
