import { chromium } from '/home/hatch/workspace/organoeste/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const out='/home/hatch/workspace/fmi-clone/reference/pages';
fs.mkdirSync(out,{recursive:true});
const only=process.argv[2]||'';
const sm=await (await fetch('https://www.fmi-industries.com/sitemap.xml')).text();
let urls=[...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1].replace('https://fmi-industries.com','https://www.fmi-industries.com'));
if(only) urls=urls.filter(u=>u.includes(only));
console.log('urls',urls.length,urls);
const pu=new URL(process.env.https_proxy||process.env.HTTPS_PROXY);
const browser=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required'],proxy:{server:`${pu.protocol}//${pu.host}`,username:decodeURIComponent(pu.username),password:decodeURIComponent(pu.password),bypass:'localhost,127.0.0.1'}});
const cache=new Map();
async function makeCtx(width,height,isMobile){
  const ctx=await browser.newContext({viewport:{width,height},isMobile,hasTouch:isMobile,deviceScaleFactor:1});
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
  return ctx;
}
const slugOf=u=>{const p=new URL(u).pathname.replace(/^\/|\/$/g,'');return p?p.replace(/\//g,'__'):'home';};
async function extract(page){
  return page.evaluate(()=>{
    const cs=el=>{const s=getComputedStyle(el),r=el.getBoundingClientRect();return{x:Math.round(r.x+scrollX),y:Math.round(r.y+scrollY),w:Math.round(r.width),h:Math.round(r.height),font:s.fontFamily,size:s.fontSize,weight:s.fontWeight,lh:s.lineHeight,ls:s.letterSpacing,color:s.color,bg:s.backgroundColor,bgImg:s.backgroundImage.slice(0,300),pad:s.padding,rad:s.borderRadius,tt:s.textTransform,align:s.textAlign,display:s.display}};
    const q=s=>[...document.querySelectorAll(s)];
    const vis=el=>{const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(el).visibility!=='hidden'};
    return{
      title:document.title,url:location.href,docH:document.documentElement.scrollHeight,bodyW:document.body.scrollWidth,
      metaDesc:document.querySelector('meta[name=description]')?.content||'',
      headings:q('h1,h2,h3,h4').filter(vis).map(e=>({tag:e.tagName,text:e.innerText.trim(),...cs(e)})),
      paras:q('p').filter(vis).map(e=>({text:e.innerText.trim(),...cs(e)})).filter(p=>p.text),
      links:q('a').map(a=>({text:(a.innerText||a.getAttribute('aria-label')||'').trim().replace(/\s+/g,' ').slice(0,140),href:a.href})).filter(x=>x.href),
      listItems:q('li').filter(vis).map(e=>({text:e.innerText.trim().replace(/\s+/g,' '),...cs(e)})).filter(p=>p.text),
      buttons:q('button,input[type=submit]').filter(vis).map(e=>({text:(e.innerText||e.value||'').trim(),...cs(e)})),
      fields:q('input,textarea,select').map(e=>({tag:e.tagName,type:e.type||'',name:e.name||'',placeholder:e.placeholder||'',label:e.getAttribute('aria-label')||'',...cs(e)})),
      labels:q('label').filter(vis).map(e=>({text:e.innerText.trim(),...cs(e)})),
      images:q('img').map(i=>({src:i.currentSrc||i.src,alt:i.alt,...cs(i),objectFit:getComputedStyle(i).objectFit})),
      videos:q('video').map(v=>({src:v.currentSrc||v.src,poster:v.poster,sources:[...v.querySelectorAll('source')].map(s=>s.src),autoplay:v.autoplay,muted:v.muted,loop:v.loop,...cs(v)})),
      bgImages:[...new Set(q('*').map(e=>getComputedStyle(e).backgroundImage).filter(x=>x&&x!=='none'))].slice(0,40),
      sections:q('main > *,main section,body > div > section,footer').filter(vis).slice(0,60).map(e=>({tag:e.tagName,cls:(e.className||'').toString().slice(0,120),text:e.innerText.trim().replace(/\s+/g,' ').slice(0,500),...cs(e)})),
      bodyText:document.body.innerText,
    };
  });
}
const inventory=[];
for(const url of urls){
  const slug=slugOf(url);
  for(const [name,w,h,mob] of [['desktop',1920,1080,false],['mobile',390,844,true]]){
    const ctx=await makeCtx(w,h,mob); const page=await ctx.newPage();
    const assets=new Set();
    page.on('response',r=>{const u=r.url(); if(/\.(mp4|webm|mov|jpg|jpeg|png|webp|avif|svg|woff2?)(\?|$)/i.test(u)) assets.add(u);});
    let status=0;
    try{ const resp=await page.goto(url,{waitUntil:'domcontentloaded',timeout:60000}); status=resp?resp.status():0; }catch(e){console.log(slug,name,'goto err',e.message.slice(0,120));}
    await page.waitForTimeout(3500);
    // scroll through to trigger reveals/lazy, then back top
    await page.evaluate(async()=>{const H=document.documentElement.scrollHeight;for(let y=0;y<H;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,160));}scrollTo(0,0);});
    await page.waitForTimeout(1200);
    const data=await extract(page); data.httpStatus=status; data.networkAssets=[...assets];
    fs.writeFileSync(`${out}/${slug}-${name}.json`,JSON.stringify(data,null,2));
    await page.screenshot({path:`${out}/${slug}-${name}-hero.png`});
    await page.screenshot({path:`${out}/${slug}-${name}-full.png`,fullPage:true});
    if(name==='desktop') inventory.push({url,slug,title:data.title,docH:data.docH,status,links:data.links});
    console.log(slug,name,'status',status,'docH',data.docH,'title',data.title.slice(0,60));
    await ctx.close();
  }
}
fs.writeFileSync(`${out}/_inventory-raw.json`,JSON.stringify(inventory,null,2));
// internal links not in sitemap
const known=new Set(urls.map(u=>new URL(u).pathname.replace(/\/$/,'')||'/'));
const extra=new Map();
for(const inv of inventory) for(const l of inv.links){
  try{const u=new URL(l.href); if(u.hostname.endsWith('fmi-industries.com')&&u.hostname!=='careers.fmi-industries.com'){const p=u.pathname.replace(/\/$/,'')||'/'; if(!known.has(p)&&!extra.has(p)) extra.set(p,{from:inv.url,text:l.text});}}catch{}
}
console.log('EXTRA internal paths not in sitemap:',[...extra.entries()]);
fs.writeFileSync(`${out}/_extra-links.json`,JSON.stringify([...extra.entries()],null,2));
await browser.close();
console.log('done',new Date().toISOString());
