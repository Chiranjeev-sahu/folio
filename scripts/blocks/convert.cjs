const sharp=require('sharp'),fs=require('fs'),D=process.argv[2],O=require('path').join(__dirname,'../../public/assets/blocks/');fs.mkdirSync(O,{recursive:true});
async function one(src,out,{w,q=80,feather=.1,crop}={}){if(!fs.existsSync(src))return;const {data:d,info:{width:W,height:H}}=await sharp(src).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 // shadows only: warm them, drop the faintest part, and fade them before the frame ends
 for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i+=4){const a=d[i+3]/255;if(a<.98&&d[i]+d[i+1]+d[i+2]<200){let e=feather?Math.min(1,y/(H*feather),(H-1-y)/(H*feather),x/(W*feather),(W-1-x)/(W*feather)):1;e=e*e*(3-2*e);d[i]=40;d[i+1]=36;d[i+2]=30;d[i+3]=Math.max(0,(a-.03)/.97)*e*230}}
 let o=sharp(d,{raw:{width:W,height:H,channels:4}});if(crop)o=o.extract(crop);if(w)o=o.resize(w);await o.webp({quality:q,alphaQuality:w===176||q<75?80:100,effort:5}).toFile(O+out)}
(async()=>{const N={stairs:'stairs',zig2:'pyramid',arch:'arch',chair:'chair',tower2:'tower'},j=[];const hi=f=>fs.existsSync(`${D}/hi/${f}.png`)?`${D}/hi/${f}.png`:`${D}/lo/${f}.png`;
for(const [f,n] of Object.entries(N)){j.push(one(hi(f),n+'.webp',{q:84}),one(`${D}/lo/${f}.png`,n+'-thumb.webp',{w:176,q:82}));for(let i=1;i<12;i++)j.push(one(`${D}/lo/${f}-${i}.png`,`${n}-${i}.webp`,{q:72}))}
for(let i=1;i<14;i++)j.push(one(`${D}/lo/drop-${i}.png`,`fall-${i}.webp`,{q:72}));
j.push(one(`${D}/lo/stairs.png`,'stairs-small.webp',{q:82}),one(hi('cube'),'cube.webp',{q:80}),one(`${D}/hi/your.png`,'your-piece.webp',{q:84}),one(`${D}/hi/loose.png`,'loose-piece.webp',{q:84}),one(`${D}/hi/close/cube.png`,'close.webp',{q:84,feather:0}));await Promise.all(j);const l=fs.readdirSync(O);console.log(l.length,(l.reduce((a,f)=>a+fs.statSync(O+f).size,0)/1e6).toFixed(2)+'MB')})()
