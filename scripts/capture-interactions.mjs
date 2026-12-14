import { chromium } from '/home/hatch/workspace/organoeste/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const out='/home/hatch/workspace/fmi-clone/reference';
const browser=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
async function ctxPage(width,height,isMobile=false){
 const ctx=await browser.newContext({viewport:{width,height},isMobile,hasTouch:isMobile});
 const cache=new Map();
 await ctx.route('**/*',async route=>{const req=route.request(),url=req.url(); if(url.startsWith('data:')||url.startsWith('blob:'))return route.continue();
  try{if(!cache.has(url)){const r=await fetch(url,{headers:{'user-agent':'Mozilla/5.0 Chrome/156 Safari/537.36',accept:req.headers()['accept']||'*/*'}});cache.set(url,{status:r.status,ct:r.headers.get('content-type')||'application/octet-stream',body:Buffer.from(await r.arrayBuffer())});}
  const c=cache.get(url); await route.fulfill({status:c.status,contentType:c.ct,body:c.body});}catch{await route.abort();}});
 const page=await ctx.newPage();
 await page.goto('https://www.fmi-industries.com/',{waitUntil:'load',timeout:90000});
 await page.waitForTimeout(3500);
 return {ctx,page};
}
// desktop interactions + accordion data + detailed boxes
{
 const {ctx,page}=await ctxPage(1920,1080);
 await page.mouse.move(1026,54); await page.waitForTimeout(1400);
 await page.screenshot({path:`${out}/desktop-megamenu.png`});
 const headerBox=await page.evaluate(()=>{const h=document.querySelector('header');const r=h.getBoundingClientRect();return{w:r.width,h:r.height,bg:getComputedStyle(h).backgroundColor,html:h.innerHTML.slice(0,3000)}});
 console.log('megamenu header',headerBox.w,headerBox.h,headerBox.bg);
 await page.mouse.move(960,700); await page.waitForTimeout(800);
 // detailed element boxes
 const details=await page.evaluate(()=>{
   const els=[...document.querySelectorAll('main *,footer *')];
   const pick=(txt,tag)=>els.filter(e=>(!tag||e.tagName===tag)&&(e.innerText||'').trim().startsWith(txt)).sort((a,b)=>a.innerText.length-b.innerText.length)[0];
   const info=e=>{if(!e)return null;const r=e.getBoundingClientRect(),s=getComputedStyle(e);return{text:(e.innerText||'').slice(0,120),x:r.x+scrollX,y:r.y+scrollY,w:r.width,h:r.height,size:s.fontSize,weight:s.fontWeight,lh:s.lineHeight,ls:s.letterSpacing,color:s.color,bg:s.backgroundColor,pad:s.padding,radius:s.borderRadius,font:s.fontFamily,cls:e.className}};
   const targets=['Quality proven','For over 55 years','OUR MATERIALS','Our materials are','Carbon-Carbon Composites','High-Temperature Strength','Industry Applications','The Space Industry','ABOUT US','Innovation is','Over 55 Years','Ready to Get Started?','LOCATION','FMI Headquarters'];
   const o={}; for(const t of targets)o[t]=info(pick(t));
   o.panels=[...document.querySelectorAll('section > div, footer > div')].map(info).filter(x=>x&&x.h>80);
   o.logoSvg=document.querySelector('header svg')?.outerHTML?.slice(0,4000);
   o.searchSvg=document.querySelector('header button svg')?.outerHTML?.slice(0,2000);
   return o;
 });
 fs.writeFileSync(`${out}/desktop-details.json`,JSON.stringify(details,null,2));
 // accordion: buttons inside second section
 const materials=['Carbon-Carbon Composites','Ceramic Matrix Composites','Ablative Composites','RF Transparent Composites','Refrasil® Silica Materials','Rayon-Based Carbon Phenolic Composites','Textile and Preform Solutions'];
 const acc={};
 for(const m of materials){
   const loc=page.locator('section').nth(1).getByText(m,{exact:true}).first();
   await loc.scrollIntoViewIfNeeded(); await page.waitForTimeout(400);
   await loc.click({force:true}); await page.waitForTimeout(900);
   acc[m]=await page.locator('section').nth(1).innerText();
   if(m.startsWith('Ceramic')){await page.evaluate(()=>scrollTo(0,1112));await page.waitForTimeout(700);await page.screenshot({path:`${out}/desktop-accordion-ceramic.png`});}
 }
 fs.writeFileSync(`${out}/accordion-states.json`,JSON.stringify(acc,null,2));
 // industry hover
 await page.evaluate(()=>scrollTo(0,2295)); await page.waitForTimeout(600);
 await page.mouse.move(1400,2335+330); await page.waitForTimeout(900);
 await page.screenshot({path:`${out}/desktop-industry-hover.png`});
 // search
 await page.evaluate(()=>scrollTo(0,0)); await page.waitForTimeout(500);
 try{await page.getByLabel('Search').first().click(); await page.waitForTimeout(1200); await page.screenshot({path:`${out}/desktop-search.png`});
 fs.writeFileSync(`${out}/desktop-search.txt`,await page.evaluate(()=>document.body.innerText.slice(0,3000)));}catch(e){console.log('search',e.message)}
 await ctx.close();
}
// mobile menu + accordion tap
{
 const {ctx,page}=await ctxPage(390,844,true);
 try{await page.getByLabel('Open menu').click(); await page.waitForTimeout(1400); await page.screenshot({path:`${out}/mobile-menu.png`});
 fs.writeFileSync(`${out}/mobile-menu.txt`,await page.evaluate(()=>document.body.innerText.slice(0,4000)));}catch(e){console.log('menu',e.message)}
 await ctx.close();
 const s=await ctxPage(390,844,true); const p2=s.page;
 const loc=p2.locator('section').nth(1).getByText('Ceramic Matrix Composites',{exact:true}).first();
 await loc.scrollIntoViewIfNeeded(); await p2.waitForTimeout(500); await loc.click({force:true}); await p2.waitForTimeout(1000);
 await p2.screenshot({path:`${out}/mobile-accordion-ceramic.png`});
 fs.writeFileSync(`${out}/mobile-accordion.txt`,await p2.locator('section').nth(1).innerText());
 await s.ctx.close();
}
await browser.close(); console.log('done');
