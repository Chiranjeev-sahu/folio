// Original pen paths for the navigation signature, in writing order.
const strokes=[
 ['M61 27 C53 8 27 11 14 30 C1 50 8 76 29 72 C40 70 50 59 55 50',580],
 ['M51 63 C58 39 73 7 75 16 C77 28 52 67 58 67 C64 52 75 40 79 45 C84 52 69 70 81 63 L87 56',440],
 ['M87 53 C80 70 91 68 98 55',140],
 ['M96 65 L104 45 C109 34 113 39 107 48 C117 36 127 41 121 48 C115 53 114 63 122 62 L128 56',230],
 ['M142 47 C137 36 124 46 123 59 C121 72 135 68 142 49 L138 61 C138 71 147 63 151 57',240],
 ['M150 61 L156 45 L151 63 C159 46 172 41 169 52 L165 61 C165 69 174 62 179 56',230],
 ['M184 45 C180 64 173 91 161 91 C148 87 169 72 189 62',350],
 ['M189 61 C201 53 202 42 194 45 C182 49 183 68 196 65 C202 64 206 59 209 55',200],
 ['M209 55 C222 47 220 41 214 45 C203 51 207 69 219 64 C226 61 230 56 233 51',200],
 ['M233 49 C230 68 233 72 241 62 C246 56 250 49 251 44 C249 54 257 56 266 49 C278 38 287 38 291 42',300],
 ['M94 37 L94.4 36.5',80],
 ['M185 35 L185.4 34.5',80],
 ['M274 64 L274.4 63.5',80],
 ['M36 83 C101 70 214 79 285 64',460]
];
export function signatureSvg(){
 let delay=120;
 const paths=strokes.map(([d,time],i)=>{
  const path=`<path class="signature-stroke" pathLength="1" d="${d}" stroke-width="${i===13?1.25:2.35}" style="--ink-delay:${delay}ms;--ink-time:${time}ms"/>`;
  delay+=time;return path;
 }).join('');
 return `<svg class="nav-signature" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 310 100" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;
}
