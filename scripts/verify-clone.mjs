import { chromium } from '/home/hatch/workspace/organoeste/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const out='/home/hatch/workspace/fmi-clone/verification'; fs.mkdirSync(out,{recursive:true});
const round=process.argv[2]||'r1';
const browser=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
async function run(name,width,height,isMobile=false){
 const ctx=await browser.newContext({viewport:{width,height},isMobile,hasTouch:isMobile});
 const cache=new Map();
 await ctx.route('**/*',async route=>{const req=route.request(),url=req.url();
  if(url.startsWith('http://localhost')||url.startsWith('data:')||url.startsWith('blob:'))return route.continue();
  try{if(!cache.has(url)){const r=await fetch(url,{headers:{'user-agent':'Mozilla/5.0 Chrome/156 Safari/537.36',accept:req.headers()['accept']||'*/*'}});cache.set(url,{status:r.status,ct:r.headers.get('content-type')||'application/octet-stream',body:Buffer.from(await r.arrayBuffer())});}
  const c=cache.get(url);await route.fulfill({status:c.status,contentType:c.ct,body:c.body});}catch{await route.abort();}});
 const page=await ctx.newPage();
 await page.goto('http://localhost:3210/',{waitUntil:'load',timeout:60000});
 await page.waitForTimeout(3500);
 const docH=await page.evaluate(()=>document.documentElement.scrollHeight);
 await page.screenshot({path:`${out}/${round}-${name}-hero.png`});
 for(let i=0,y=0;y<docH;i++,y+=height){await page.evaluate(yy=>scrollTo(0,yy),y);await page.waitForTimeout(800);await page.screenshot({path:`${out}/${round}-${name}-scroll-${String(i).padStart(2,'0')}.png`});}
 await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(800);
 await page.screenshot({path:`${out}/${round}-${name}-full.png`,fullPage:true});
 if(!isMobile){
  await page.mouse.move(1026,54);await page.waitForTimeout(1200);await page.screenshot({path:`${out}/${round}-desktop-megamenu.png`});
  await page.mouse.move(960,700);await page.waitForTimeout(600);
  const loc=page.locator('section').nth(1).getByText('Ceramic Matrix Composites',{exact:true}).first();
  await loc.scrollIntoViewIfNeeded();await loc.click();await page.waitForTimeout(900);
  await page.evaluate(()=>scrollTo(0,1112));await page.waitForTimeout(600);
  await page.screenshot({path:`${out}/${round}-desktop-accordion-ceramic.png`});
 }else{
  await page.getByLabel('Open menu').click();await page.waitForTimeout(1000);await page.screenshot({path:`${out}/${round}-mobile-menu.png`});
 }
 console.log(name,'docH',docH);
 await ctx.close();
}
await run('desktop',1920,1080);
await run('mobile',390,844,true);
await browser.close();
fs.writeFileSync(`${out}/${round}-meta.txt`,`round=${round} captured=${new Date().toISOString()} build=production (npm run build before this run) url=http://localhost:3210/\n`);
console.log('done');
