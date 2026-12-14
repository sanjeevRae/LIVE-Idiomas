import { chromium } from '/home/hatch/workspace/organoeste/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const out='/home/hatch/workspace/fmi-clone/reference';
fs.mkdirSync(out,{recursive:true});
const pu=new URL(process.env.https_proxy||process.env.HTTPS_PROXY);
const browser=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required'],proxy:{server:`${pu.protocol}//${pu.host}`,username:decodeURIComponent(pu.username),password:decodeURIComponent(pu.password),bypass:'localhost,127.0.0.1'}});
async function capture(name,width,height,isMobile=false){
  const ctx=await browser.newContext({viewport:{width,height},isMobile,hasTouch:isMobile,deviceScaleFactor:1});
  // Chromium cannot use the VM egress proxy directly; fulfil via Node fetch which can.
  const cache=new Map();
  await ctx.route('**/*',async route=>{
    const req=route.request(); const url=req.url();
    if(url.startsWith('data:')||url.startsWith('blob:')) return route.continue();
    try{
      if(!cache.has(url)){
        const r=await fetch(url,{headers:{'user-agent':'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/156 Safari/537.36','accept':req.headers()['accept']||'*/*'},redirect:'follow'});
        const buf=Buffer.from(await r.arrayBuffer());
        cache.set(url,{status:r.status,contentType:r.headers.get('content-type')||'application/octet-stream',body:buf});
      }
      const c=cache.get(url);
      await route.fulfill({status:c.status,contentType:c.contentType,body:c.body});
    }catch(e){ await route.abort(); }
  });
  const page=await ctx.newPage();
  const assets=new Set();
  page.on('response',r=>{const u=r.url(); if(/\.(mp4|webm|mov|jpg|jpeg|png|webp|avif|svg|woff2?)(\?|$)/i.test(u)) assets.add(u);});
  await page.goto('https://www.fmi-industries.com/',{waitUntil:'networkidle',timeout:90000}).catch(async e=>{console.log(name,'goto',e.message); await page.waitForTimeout(5000);});
  await page.waitForTimeout(4000);
  await page.screenshot({path:`${out}/${name}-hero.png`});
  const data=await page.evaluate(()=>{
    const cs=(el)=>{if(!el)return null;const s=getComputedStyle(el),r=el.getBoundingClientRect();return{tag:el.tagName,text:(el.innerText||'').slice(0,300),x:r.x+scrollX,y:r.y+scrollY,w:r.width,h:r.height,font:s.fontFamily,size:s.fontSize,weight:s.fontWeight,lineHeight:s.lineHeight,letterSpacing:s.letterSpacing,color:s.color,bg:s.backgroundColor,padding:s.padding,margin:s.margin,borderRadius:s.borderRadius,textTransform:s.textTransform}};
    const q=s=>[...document.querySelectorAll(s)];
    return{
      title:document.title,url:location.href,docH:document.documentElement.scrollHeight,bodyW:document.body.scrollWidth,
      headings:q('h1,h2,h3').map(cs),
      links:q('a').map(a=>({text:(a.innerText||a.getAttribute('aria-label')||'').trim().slice(0,120),href:a.href})).filter(x=>x.text||x.href),
      buttons:q('button,a').filter(e=>/CONTACT|MATERIALS|ABOUT/i.test(e.innerText||'')).slice(0,20).map(cs),
      header:cs(document.querySelector('header')),
      nav:q('header a,header button').map(cs),
      sections:q('main > *,section,footer').map(e=>({...cs(e),text:(e.innerText||'').slice(0,600)})),
      images:q('img').map(i=>({src:i.currentSrc||i.src,srcset:i.srcset,alt:i.alt,w:i.getBoundingClientRect().width,h:i.getBoundingClientRect().height,x:i.getBoundingClientRect().x+scrollX,y:i.getBoundingClientRect().y+scrollY,objectFit:getComputedStyle(i).objectFit})),
      videos:q('video').map(v=>({src:v.currentSrc||v.src,poster:v.poster,sources:[...v.querySelectorAll('source')].map(s=>s.src),w:v.getBoundingClientRect().width,h:v.getBoundingClientRect().height,x:v.getBoundingClientRect().x+scrollX,y:v.getBoundingClientRect().y+scrollY,autoplay:v.autoplay,muted:v.muted,loop:v.loop})),
      bgImages:q('*').map(e=>getComputedStyle(e).backgroundImage).filter(x=>x&&x!=='none').slice(0,80),
      bodyText:document.body.innerText.slice(0,20000),
      fonts:[...document.fonts].map(f=>({family:f.family,weight:f.weight,style:f.style,status:f.status})),
    };
  });
  data.networkAssets=[...assets];
  fs.writeFileSync(`${out}/${name}-dom.json`,JSON.stringify(data,null,2));
  // scroll captures
  const docH=data.docH;
  for(let i=0,y=0;y<docH;i++,y+=height){
    await page.evaluate(yy=>scrollTo(0,yy),y); await page.waitForTimeout(900);
    await page.screenshot({path:`${out}/${name}-scroll-${String(i).padStart(2,'0')}.png`});
  }
  await page.evaluate(()=>scrollTo(0,0)); await page.waitForTimeout(1000);
  await page.screenshot({path:`${out}/${name}-full.png`,fullPage:true});
  if(!isMobile){
    // mega menu hover
    const nav=page.getByText('Material Technologies',{exact:false}).first();
    try{await nav.hover({timeout:5000}); await page.waitForTimeout(1200); await page.screenshot({path:`${out}/desktop-megamenu.png`});}catch(e){console.log('hover fail',e.message)}
    await page.mouse.move(100,600); await page.waitForTimeout(600);
    // accordion ceramic
    try{
      const c=page.getByText('Ceramic Matrix Composites',{exact:false}).first();
      await c.scrollIntoViewIfNeeded(); await page.waitForTimeout(800); await c.click({timeout:5000}); await page.waitForTimeout(1200);
      await page.screenshot({path:`${out}/desktop-accordion-ceramic.png`});
      const txt=await page.evaluate(()=>document.body.innerText.slice(0,20000));
      fs.writeFileSync(`${out}/desktop-after-ceramic.txt`,txt);
    }catch(e){console.log('ceramic fail',e.message)}
  } else {
    // mobile menu try
    try{
      const btns=page.locator('header button'); const n=await btns.count(); console.log('mobile header buttons',n);
      for(let i=0;i<n;i++){console.log(i,await btns.nth(i).evaluate(e=>({t:e.innerText,al:e.getAttribute('aria-label'),cls:e.className})));}
    }catch(e){console.log(e.message)}
  }
  await ctx.close();
  console.log(name,'docH',docH,'assets',assets.size);
}
await capture('desktop',1920,1080,false);
await capture('mobile',390,844,true);
await browser.close();
console.log('done',new Date().toISOString());
