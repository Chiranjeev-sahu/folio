import fs from 'node:fs/promises';
import {createRequire} from 'node:module';
import lighthouse from 'lighthouse';
import {launch} from 'chrome-launcher';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const origin=process.env.PREVIEW_URL||'http://127.0.0.1:4325';
const chrome=await launch({chromePath:chromium.executablePath(),chromeFlags:['--headless','--no-sandbox']});
try{
 const result=await lighthouse(origin,{port:chrome.port,output:'html',logLevel:'error',onlyCategories:['performance','accessibility','best-practices','seo']});
 if(!result||result.lhr.runtimeError)throw new Error(result?.lhr.runtimeError?.message||'No lab report');
 const {categories,audits}=result.lhr;
 const summary={url:origin,kind:'One local mobile lab diagnostic; not field Core Web Vitals or a ranking prediction',scores:Object.fromEntries(Object.entries(categories).map(([key,value])=>[key,Math.round((value.score||0)*100)])),lcpMs:audits['largest-contentful-paint'].numericValue,cls:audits['cumulative-layout-shift'].numericValue,tbtMs:audits['total-blocking-time'].numericValue,findings:Object.entries(audits).filter(([,audit])=>audit.score!==null&&audit.score<1&&['binary','numeric'].includes(audit.scoreDisplayMode)).map(([id,audit])=>({id,title:audit.title,score:audit.score,detail:audit.displayValue}))};
 await fs.mkdir('output/seo-review',{recursive:true});
 await fs.writeFile('output/seo-review/lighthouse.html',result.report);
 await fs.writeFile('output/seo-review/lighthouse.json',JSON.stringify(summary,null,2));
 console.log(JSON.stringify(summary));
}finally{await chrome.kill();}
