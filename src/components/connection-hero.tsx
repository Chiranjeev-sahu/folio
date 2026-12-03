import { Fragment } from 'react';
import { HeroMotion } from './hero-motion';

function SplitPhrase(){
  let index=0;
  const words='It needs a system.'.split(' ');
  return words.map((word,wordIndex)=><Fragment key={wordIndex}><span className="bp-split-word">{[...word].map(char=>{
    const charIndex=index++;
    return <span className="bp-split-char" key={charIndex} style={{'--char-index':charIndex}}>{char}</span>;
  })}</span>{wordIndex<words.length-1?' ':null}</Fragment>);
}

export function ConnectionHero(){
  return (
  <section className="hc-hero bp-hero bp-connections" aria-labelledby="concept-heading">
    <HeroMotion />
    <span className="bp-print-grain" aria-hidden="true">
    </span>
    <picture className="bp-original-art" aria-hidden="true">
      <source media="(max-width:640px)" srcSet="/assets/ultramarine-engraving-960.webp" />
      <img src="/assets/ultramarine-engraving-1440.webp" width="1440" height="720" alt="" fetchPriority="high" decoding="async" />
    </picture>
    <div className="bp-top">
      <p className="hc-identity">
        {"Chiranjeev Kumar Sahu "}
        <span>
          {"Independent GTM engineer"}
        </span>
      </p>
      <span>
        {"Custom GTM systems"}
        <br />
        {"Built around your work."}
      </span>
    </div>
    <div className="bp-layout">
      <div className="bp-copy">
        <h1 id="concept-heading" aria-label="Your GTM has enough tabs. It needs a system.">
          <span className="bp-title-line" aria-hidden="true">
            {"Your GTM has"}
          </span>
          <span className="bp-title-line" aria-hidden="true">
            {"enough tabs."}
          </span>
          <em className="bp-title-finish" aria-hidden="true"><SplitPhrase /></em>
        </h1>
        <p className="hc-deck">
          {"I build the research tools, outbound workflows, and custom applications that connect the dots for startup founders."}
        </p>
        <div className="bp-actions">
          <a className="bp-button" href="#work">
            {"Explore the work "}
            <span aria-hidden="true">
              {"↗"}
            </span>
          </a>
          <a className="bp-text-link" href="/contact/">
            {"Let’s talk "}
            <span aria-hidden="true">
              {"↗"}
            </span>
          </a>
        </div>
        <p className="bp-aside">
          <span aria-hidden="true">
            {"✳"}
          </span>
          {"Research. Context. A clear next step."}
        </p>
      </div>
      <figure className="bp-visual">
        <svg className="bp-map-svg" viewBox="0 0 640 570" fill="none" role="group" aria-labelledby="bp-map-title">
          <title id="bp-map-title">
            {"Research, context, and CRM records connect through one system to a reviewable next action."}
          </title>
          <defs>
            <linearGradient id="bp-glass" x1="0" y1="0" x2="1" y2="1">
              <stop stop-color="#a3b3ff" stop-opacity=".19" />
              <stop offset="1" stop-color="#8199ff" stop-opacity=".025" />
            </linearGradient>
            <linearGradient id="bp-paper" x1="0" y1="0" x2=".8" y2="1">
              <stop stop-color="#fffdf2" />
              <stop offset="1" stop-color="#dadff6" />
            </linearGradient>
            <radialGradient id="bp-halo">
              <stop stop-color="#7292ff" stop-opacity=".25" />
              <stop offset="1" stop-color="#7390ff" stop-opacity="0" />
            </radialGradient>
            <filter id="bp-shadow" x="-70%" y="-50%" width="240%" height="240%">
              <feDropShadow dx="0" dy="7" stdDeviation="6" floodColor="#040750" floodOpacity=".25" />
            </filter>
            <pattern id="bp-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M24 0H0V24" stroke="#c4d0ff" strokeOpacity=".055" fill="none" />
            </pattern>
          </defs>
          <rect width="640" height="570" fill="url(#bp-grid)" />
          <ellipse cx="331" cy="286" rx="290" ry="250" fill="url(#bp-halo)" />
          <g stroke="#becbff" strokeWidth=".65" opacity=".25">
            <circle cx="331" cy="280" r="185" />
            <circle cx="331" cy="280" r="147" stroke-dasharray="2 6" />
            <path d="M331 68v424M118 280h426" />
            <path d="M189 139l284 284M189 423l284-284" />
            <path d="M140 80h18m-9-9v18M516 480h18m-9-9v18" />
          </g>
          <g className="bp-map-paths" stroke="#dfe5ff" strokeWidth="1.1">
            <path id="bp-research-path" d="M142 140h81q20 0 20 20v62q0 20 20 20h30" />
            <path id="bp-context-path" d="M114 315h109q20 0 20-20v-14h50" />
            <path id="bp-crm-path" d="M203 456h55q23 0 23-23v-98q0-20 20-20h19" />
            <path id="bp-decision-path" d="M366 280h52q23 0 23 23v9q0 20 20 20h31" />
          </g>
          <g className="bp-static-signals" fill="#f8f6eb">
            <circle className="bp-signal" cx="243" cy="186" r="3" />
            <circle className="bp-signal" cx="187" cy="315" r="3" />
            <circle className="bp-signal" cx="281" cy="393" r="3" />
            <circle className="bp-signal" cx="441" cy="319" r="3" />
          </g>
          <g className="bp-moving-signals" aria-hidden="true" pointerEvents="none">
            <g className="bp-flow-particle" data-signal-path="bp-research-path">
              <circle r="7" fill="#f8f6eb" opacity=".14" />
              <circle r="3" fill="#f8f6eb" />
              <animateMotion begin="1.4s" dur="6.4s" repeatCount="indefinite" calcMode="linear" keyTimes="0;0.08;0.39;1" keyPoints="0;0;1;1">
                <mpath href="#bp-research-path" />
              </animateMotion>
            </g>
            <g className="bp-flow-particle" data-signal-path="bp-context-path">
              <circle r="7" fill="#f8f6eb" opacity=".14" />
              <circle r="3" fill="#f8f6eb" />
              <animateMotion begin="1.4s" dur="6.4s" repeatCount="indefinite" calcMode="linear" keyTimes="0;0.14;0.44;1" keyPoints="0;0;1;1">
                <mpath href="#bp-context-path" />
              </animateMotion>
            </g>
            <g className="bp-flow-particle" data-signal-path="bp-crm-path">
              <circle r="7" fill="#f8f6eb" opacity=".14" />
              <circle r="3" fill="#f8f6eb" />
              <animateMotion begin="1.4s" dur="6.4s" repeatCount="indefinite" calcMode="linear" keyTimes="0;0.20;0.49;1" keyPoints="0;0;1;1">
                <mpath href="#bp-crm-path" />
              </animateMotion>
            </g>
            <g className="bp-flow-particle" data-signal-path="bp-decision-path">
              <circle r="7" fill="#f8f6eb" opacity=".14" />
              <circle r="3" fill="#f8f6eb" />
              <animateMotion begin="1.4s" dur="6.4s" repeatCount="indefinite" calcMode="linear" keyTimes="0;0.56;0.88;1" keyPoints="0;0;1;1">
                <mpath href="#bp-decision-path" />
              </animateMotion>
            </g>
          </g>
          <a className="bp-map-card" href="/work/ai-gtm-engine/" aria-label="Explore the AI GTM Engine research workflow">
            <g transform="translate(43 84) rotate(-9 67 49)" filter="url(#bp-shadow)">
              <g className="bp-card-surface">
                <rect width="153" height="106" rx="6" fill="#263bc6" stroke="#a7b9ff" strokeOpacity=".7" />
                <path d="M0 25h153" stroke="#a7b9ff" strokeOpacity=".4" />
                <circle cx="13" cy="13" r="2" fill="#e8edff" />
                <path d="M23 13h41" stroke="#bacbff" strokeWidth="2" />
                <text x="15" y="49" className="bp-svg-kicker">
                  {"RESEARCH"}
                </text>
                <path d="M15 65h110m-110 10h85m-85 10h98" stroke="#a9bdff" strokeOpacity=".6" />
                <path d="M124 44v8m-4-4h8" stroke="#f4f2e6" />
              </g>
            </g>
          </a>
          <a className="bp-map-card" href="/work/ai-powered-outbound/" aria-label="Explore company context in the outbound system">
            <g transform="translate(31 279) rotate(5 60 35)" filter="url(#bp-shadow)">
              <g className="bp-card-surface">
                <rect width="138" height="78" rx="5" fill="#263bc6" stroke="#adc2ff" strokeOpacity=".6" />
                <text x="16" y="26" className="bp-svg-kicker">
                  {"COMPANY CONTEXT"}
                </text>
                <path d="M17 45h51m-51 11h80" stroke="#c5d1ff" strokeOpacity=".55" />
                <circle cx="116" cy="50" r="9" stroke="#c5d1ff" strokeOpacity=".7" />
                <path d="m112 50 3 3 5-6" stroke="#f8f6eb" />
              </g>
            </g>
          </a>
          <a className="bp-map-card" href="/work/speed-to-lead/" aria-label="Explore connected CRM records and inbound routing">
            <g transform="translate(131 417) rotate(-5 58 35)" filter="url(#bp-shadow)">
              <g className="bp-card-surface">
                <rect width="145" height="79" rx="5" fill="#263bc6" stroke="#adc2ff" strokeOpacity=".65" />
                <text x="16" y="26" className="bp-svg-kicker">
                  {"CRM RECORDS"}
                </text>
                <path d="M16 42h113m-113 13h113m-113 13h83" stroke="#bacbff" strokeOpacity=".5" />
                <path d="M47 36v36m43-36v36" stroke="#bacbff" strokeOpacity=".25" />
              </g>
            </g>
          </a>
          <g transform="translate(331 280)" filter="url(#bp-shadow)">
            <circle r="58" fill="#2334bb" stroke="#d5deff" strokeOpacity=".9" />
            <circle r="48" stroke="#c0cfff" strokeOpacity=".3" />
            <ellipse rx="44" ry="17" transform="rotate(-38)" stroke="#d9e2ff" />
            <ellipse rx="44" ry="17" transform="rotate(38)" stroke="#d9e2ff" />
            <ellipse rx="19" ry="44" stroke="#d9e2ff" />
            <circle r="6" fill="#f8f6eb" />
            <circle r="76" stroke="#c6d4ff" strokeOpacity=".22" stroke-dasharray="1 5" />
          </g>
          <a className="bp-map-card" href="/work/ai-gtm-engine/" aria-label="Explore evidence and qualification decisions">
            <g transform="translate(440 150) rotate(7 84 100)" filter="url(#bp-shadow)">
              <g className="bp-card-surface">
                <rect width="162" height="213" rx="3" fill="url(#bp-paper)" />
                <path d="M16 34h130" stroke="#aeb8ce" />
                <text x="17" y="23" className="bp-svg-paper-kicker">
                  {"ONE USEFUL NEXT STEP"}
                </text>
                <text x="17" y="70" className="bp-svg-paper-title">
                  {"Ready for"}
                </text>
                <text x="17" y="98" className="bp-svg-paper-title bp-svg-italic" style={{fontSize:20,letterSpacing:"-.7px"}}>
                  {"a real decision."}
                </text>
                <g stroke="#8994b2" strokeWidth=".7">
                  <path d="M17 123h127m-127 25h127m-127 25h127" />
                </g>
                <g className="bp-svg-paper-small">
                  <text x="17" y="139">
                    {"Context attached"}
                  </text>
                  <text x="17" y="164">
                    {"Evidence included"}
                  </text>
                  <text x="17" y="190">
                    {"Human judgment, kept."}
                  </text>
                </g>
                <path d="m135 135 3 3 5-7m-8 28 3 3 5-7" stroke="#2a3e8e" />
              </g>
            </g>
          </a>
          <g className="bp-svg-note">
            <text x="250" y="102">
              {"01 / CONNECT THE PARTS"}
            </text>
            <text x="354" y="440">
              {"02 / KEEP THE CONTEXT"}
            </text>
            <text x="354" y="457">
              {"03 / MAKE THE NEXT STEP CLEAR"}
            </text>
          </g>
          <path d="M330 506v16m-8-8h16" stroke="#b8c9ff" strokeOpacity=".6" />
          <text x="31" y="547" className="bp-svg-note">
            {"FIG. 01 — THE CONNECTION IS THE WORK."}
          </text>
        </svg>
        <figcaption className="sr-only">
          {"Explore the project behind each part of the system."}
        </figcaption>
      </figure>
    </div>
    <div className="bp-bottom">
      <p>
        {"Independent thinking. Connected systems."}
      </p>
      <div>
        <a href="/work/ai-gtm-engine/">
          {"AI research ↗"}
        </a>
        <a href="/work/ai-powered-outbound/">
          {"Outbound ↗"}
        </a>
        <a href="/work/speed-to-lead/">
          {"Inbound ↗"}
        </a>
      </div>
      <span>
        {"Explore the projects below ↓"}
      </span>
    </div>
  </section>
  );
}
