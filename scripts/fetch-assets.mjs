import fs from 'node:fs/promises';
import path from 'node:path';
const root = process.cwd();
await fs.mkdir('public/fonts', {recursive:true});
await fs.mkdir('public/assets', {recursive:true});
const manifest = JSON.parse(await fs.readFile('output/asset-downloads.json','utf8'));
for (const item of manifest) {
  const r = await fetch(item.url);
  if (!r.ok) throw new Error(`${item.name}: HTTP ${r.status}`);
  const bytes = new Uint8Array(await r.arrayBuffer());
  await fs.writeFile(path.join(root,'public/assets',item.name),bytes);
  console.log(`${item.name}: ${bytes.length} bytes`);
}
const families = [
  ['caslon', 'Libre+Caslon+Text:ital,wght@0,400;1,400'],
  ['jakarta', 'Plus+Jakarta+Sans:wght@400;500;600;700']
];
let fontCss='';
for (const [name,query] of families) {
  const res=await fetch(`https://fonts.googleapis.com/css2?family=${query}&display=swap`,{headers:{'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'}});
  if(!res.ok)throw new Error('Font CSS '+res.status);
  const css=await res.text();
  const blocks=css.match(/\/\* latin \*\/[\s\S]*?\}/g);
  if(!blocks?.length)throw new Error('No latin font face found for '+name);
  let i=0;
  for(const block of blocks){
    const url=block.match(/url\(([^)]+)\)/)?.[1];
    if(!url)continue;
    const file=`${name}-${i++}.woff2`;
    const response=await fetch(url);
    if(!response.ok)throw new Error('Font file '+response.status);
    await fs.writeFile('public/fonts/'+file,new Uint8Array(await response.arrayBuffer()));
    fontCss+=block.replace(url,'/fonts/'+file)+'\n';
  }
}
await fs.writeFile('public/fonts/fonts.css',fontCss);
console.log('Self-hosted font faces saved.');
