import http from 'node:http';
import fs from 'node:fs/promises';
import {watch} from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
const root=process.cwd(),dist=path.join(root,'dist');
const port=Number(process.env.PORT||4321);
async function rebuild(){const mod=await import(pathToFileURL(path.join(root,'scripts/build.mjs')).href+'?t='+Date.now());await mod.build();}
await rebuild();
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.wav':'audio/wav','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8'};
http.createServer(async(req,res)=>{
  try{
    const requested=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    let file=path.resolve(dist,'.'+requested);
    if(file!==dist&&!file.startsWith(dist+path.sep)){res.writeHead(403);return res.end('Forbidden');}
    let st;try{st=await fs.stat(file);}catch{}
    if(st?.isDirectory()){if(!requested.endsWith('/')){res.writeHead(302,{Location:requested+'/'});return res.end();}file=path.join(file,'index.html');}
    let data;try{data=await fs.readFile(file);}catch{res.writeHead(404,{'Content-Type':mime['.html']});return res.end(await fs.readFile(path.join(dist,'404.html')));}
    const type=mime[path.extname(file)]||'application/octet-stream';
    const compressed=data.length>512&&/^(text\/|application\/(javascript|json))/.test(type)&&/\bgzip\b/.test(req.headers['accept-encoding']||'');
    res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-cache','Vary':'Accept-Encoding','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin',...(compressed?{'Content-Encoding':'gzip'}:{})});res.end(compressed?gzipSync(data):data);
  }catch{res.writeHead(400);res.end('Bad request');}
}).listen(port,'127.0.0.1',()=>console.log(`Portfolio: http://127.0.0.1:${port}\nCompare: http://127.0.0.1:${port}/explore/`));
let timer;for(const folder of ['src','public','scripts'])watch(path.join(root,folder),{recursive:true},()=>{clearTimeout(timer);timer=setTimeout(()=>rebuild().catch(console.error),120);});
