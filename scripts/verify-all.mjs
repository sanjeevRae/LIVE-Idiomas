import { chromium } from '/home/hatch/workspace/organoeste/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const base=process.env.CLONE_BASE||'http://localhost:3210';
const out='/home/hatch/workspace/fmi-clone/verification/all-pages';
fs.mkdirSync(out,{recursive:true});
const refDir='/home/hatch/workspace/fmi-clone/reference/pages';
const slugs=fs.readdirSync(refDir).filter(f=>f.endsWith('-desktop.json')&&!f.startsWith('_')).map(f=>f.replace('-desktop.json','')).sort();
const pu=new URL(process.env.https_proxy||process.env.HTTPS_PROXY);
const browser=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required'],proxy:{server:`${pu.protocol}//${pu.host}`,username:decodeURIComponent(pu.username),password:decodeURIComponent(pu.password),bypass:'localhost,127.0.0.1'}});
const cache=new Map();
async function makeCtx(w,h,mob){
 const ctx=await browser.newContext({viewport:{width:w,height:h},isMobile:mob,hasTouch:mob});
 await ctx.route('**/*',async route=>{
  const url=route.request().url();
  if(url.startsWith('data:')||url.startsWith('blob:')||url.startsWith(base)) return route.continue();
  try{
   if(!cache.has(url)){const r=await fetch(url,{redirect:'follow'});cache.set(url,{status:r.status,contentType:r.headers.get('content-type')||'application/octet-stream',body:Buffer.from(await r.arrayBuffer())});}
   const c=cache.get(url); await route.fulfill({status:c.status,contentType:c.contentType,body:c.body});
  }catch{await route.abort();}
 });
 return ctx;
}
const rows=[];
for(const slug of slugs){
 const path=slug==='home'?'/':'/'+slug.replace(/__/g,'/');
 if(path==='/about/careers'){rows.push({path,note:'external redirect, skipped screenshot'});continue;}
 for(const [name,w,h,mob] of [['desktop',1920,1080,false],['mobile',390,844,true]]){
  const ctx=await makeCtx(w,h,mob); const page=await ctx.newPage();
  let status=0; try{const r=await page.goto(base+path,{waitUntil:'domcontentloaded',timeout:60000});status=r?r.status():0;}catch(e){console.log(slug,name,e.message.slice(0,100));}
  await page.waitForTimeout(2500);
  await page.evaluate(async()=>{const H=document.documentElement.scrollHeight;for(let y=0;y<H;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,120));}scrollTo(0,0);});
  await page.waitForTimeout(900);
  const m=await page.evaluate(()=>({docH:document.documentElement.scrollHeight,bodyW:document.body.scrollWidth,overflow:document.body.scrollWidth>innerWidth+1,title:document.title}));
  const ref=JSON.parse(fs.readFileSync(`${refDir}/${slug}-${name}.json`,'utf8'));
  await page.screenshot({path:`${out}/${slug}-${name}-hero.png`});
  await page.screenshot({path:`${out}/${slug}-${name}-full.png`,fullPage:true});
  rows.push({path,name,status,cloneH:m.docH,refH:ref.docH,diff:m.docH-ref.docH,overflow:m.overflow});
  console.log(path,name,status,'clone',m.docH,'ref',ref.docH,'diff',m.docH-ref.docH,'overflow',m.overflow);
  await ctx.close();
 }
}
const meta=`# All-pages verification\nCaptured: ${new Date().toISOString()}\nBase: ${base} (production build)\n\n| Route | View | Status | Clone height | Reference height | Diff | Overflow |\n|---|---|---:|---:|---:|---:|---|\n`+
 rows.map(r=>r.note?`| ${r.path} | - | - | - | - | - | ${r.note} |`:`| ${r.path} | ${r.name} | ${r.status} | ${r.cloneH} | ${r.refH} | ${r.diff} | ${r.overflow?'YES':'no'} |`).join('\n')+'\n';
fs.writeFileSync(`${out}/summary.md`,meta);
await browser.close();
console.log('done',new Date().toISOString());
