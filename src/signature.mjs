// Handwriting typography with a sequential ink reveal; no drawn signature artwork.
export function handwrittenWordmark(){
 return `<span class="nav-signature" aria-hidden="true">${[...'Chiranjeev.'].map((letter,i)=>`<span class="signature-letter" style="--ink-delay:${120+i*95}ms">${letter}</span>`).join('')}</span>`;
}
