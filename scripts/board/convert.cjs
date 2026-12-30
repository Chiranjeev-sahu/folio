const sharp=require('sharp'),fs=require('fs'),D=process.argv[2],O='public/assets/board/';
// cables a touch further from violet, soft shadow edges, small WebP
async function one(src,out,{w,h,q=80,feather=.05,cut=.05}={}){if(!fs.existsSync(src))return;let im=sharp(src);const {data:d,info:{width:W,height:H}}=await im.ensureAlpha().raw().toBuffer({resolveWithObject:true});
 for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i+=4){let r=d[i],g=d[i+1],b=d[i+2];const s=b-Math.min(r,g);if(b>r&&s>40){const k=Math.min(1,(s-40)/60);d[i+1]=Math.min(255,g+(b-r)*.085*k);d[i]=r*(1-.12*k)}
  const a=d[i+3]/255;if(a<.97){const e=feather?Math.min(1,y/(H*feather),(H-1-y)/(H*feather),x/(W*feather),(W-1-x)/(W*feather)):1;if(r+g+b<330){d[i]=24;d[i+1]=36;d[i+2]=60}d[i+3]=Math.max(0,(a-cut)/(1-cut))*e*235}}
 let o=sharp(Buffer.from(d),{raw:{width:W,height:H,channels:4}});if(w)o=o.resize(w);await o.webp({quality:q,alphaQuality:75,effort:5}).toFile(O+out)}
(async()=>{const T=['outbound','engine','inbound','reverse','signals'],j=[];for(const t of T){j.push(one(`${D}/hi2/${t}-14.png`,`${t}.webp`,{q:82}));for(let f=1;f<10;f++)j.push(one(`${D}/lo2/${t}-0${f}.png`,`${t}-${f}.webp`,{q:70}))}
 j.push(one(`${D}/hi2/outbound-14.png`,'outbound-small.webp',{w:1100,q:80}),one(`${D}/lo2/outbound-00.png`,'empty.webp',{q:74}),one(`${D}/close.png`,'your-stack.webp',{feather:0,cut:0,q:84}),one(`${D}/lost.png`,'loose.webp',{feather:0,cut:0,q:84}),one(`${D}/detail.png`,'detail.webp',{feather:0,cut:0,q:84}));await Promise.all(j);
 const l=fs.readdirSync(O);console.log(l.length,(l.reduce((a,f)=>a+fs.statSync(O+f).size,0)/1e6).toFixed(2)+'MB')})()
