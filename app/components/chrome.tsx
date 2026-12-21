'use client';
import {useEffect,useRef,useState} from 'react';
import {useLocale} from '../i18n';

export const WA='https://wa.me/5561983113011';
export function Logo(){
 return <img className="logoImg" src="/logo.svg" alt="LIVE Idiomas"/>;
}
export const NAV=[
 {label:'Cursos',href:'/cursos',subs:[['LIVE Regular','/live-regular'],['LIVE Custom','/live-custom'],['LIVE Fluent','/live-fluent'],['Português para Estrangeiros','/live-portugues'],['LIVE Experience','/live-experience']]},
 {label:'Sobre nós',href:'/sobre',subs:[['Sobre a LIVE','/sobre'],['Blog','/blog']]},
 {label:'Blog',href:'/blog',subs:[]},
 {label:'Contato',href:'/contato',subs:[]},
];
const NAV_ICONS=[
 <svg key="i" width="19" height="19" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.7"/><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>,
 <svg key="i" width="19" height="19" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.7"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>,
 <svg key="i" width="19" height="19" viewBox="0 0 24 24" fill="none"><path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></svg>,
 <svg key="i" width="19" height="19" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z" stroke="currentColor" strokeWidth="1.7"/></svg>,
 <svg key="i" width="19" height="19" viewBox="0 0 24 24" fill="none"><path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>,
];
export function SiteHeader({active=''}:{active?:string}){
 const {locale,setLocale}=useLocale();
 const [expanded,setExpanded]=useState(false); const [hover,setHover]=useState(-1);
 const [menu,setMenu]=useState(false);
 const [navState,setNavState]=useState('top');
 useEffect(()=>{let last=window.scrollY;
  const on=()=>{const y=window.scrollY;
   if(y<80)setNavState('top');
   else if(y<last-4)setNavState('show');
   else if(y>last+4)setNavState('hide');
   last=y;};
  addEventListener('scroll',on,{passive:true});return()=>removeEventListener('scroll',on);},[]);
 return <>
  <header className={(expanded?'expanded ':'')+'nav-'+navState} onMouseLeave={()=>{setExpanded(false);setHover(-1)}}>
   <div className="headerInner">
    <a className="logo" href="/" aria-label="LIVE Idiomas — início"><Logo/></a>
    <nav className="deskNav" onMouseEnter={()=>setExpanded(true)}>
     {NAV.map((n,i)=><div className="navCol" key={n.label} onMouseEnter={()=>setHover(i)}>
       <a className={'navTop '+(hover===i?'hovered ':'')+(active===n.label?'activeNav':'')} href={n.href}>{n.label}{n.subs.length>0&&<svg className="navChevron" width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>}</a>
       {n.subs.length>0&&<div className="navSubs">{n.subs.map(([s,h],j)=><a key={s} href={h}>{i===0&&NAV_ICONS[j]}<span>{s}</span></a>)}</div>}
     </div>)}
     <div className="headerCta">
       <span className="langToggle" aria-label="Idioma"><button type="button" className={locale==='pt'?'langOn':''} onClick={()=>setLocale('pt')}>PT</button><button type="button" className={locale==='en'?'langOn':''} onClick={()=>setLocale('en')}>EN</button></span>
       <a className="btn solid" href={WA} target="_blank" rel="noreferrer">AULA EXPERIMENTAL <span>→</span></a>
     </div>
    </nav>
    <div className="mobBtns">
     <span className="langToggle"><b>PT</b> | EN</span>
     <button className="burger" aria-label="Open menu" onClick={()=>setMenu(true)}><span/><span/><span/></button>
    </div>
   </div>
  </header>
  {menu&&<div className="mobileMenu">
    <div className="mmHead"><span className="logo darkLogo"><Logo/></span><button aria-label="Close menu" onClick={()=>setMenu(false)}>×</button></div>
    {NAV.map(n=><div className="mmGroup" key={n.label}><a className="mmTop" href={n.href}>{n.label}</a>
      <div className="mmSubs">{n.subs.map(([s,h])=><a key={s} href={h}>{s}</a>)}</div></div>)}
    <div style={{marginTop:40}}><a className="btn solid" href={WA} target="_blank" rel="noreferrer">AGENDE UMA AULA EXPERIMENTAL <span>◆</span></a></div>
  </div>}
 </>;
}
export function SiteFooter({cta=true}:{cta?:boolean}){
 const [sub,setSub]=useState(''); const [cms,setCms]=useState<any>(null);
 useEffect(()=>{fetch('/api/public/content').then(r=>r.json()).then(d=>setCms(d.content)).catch(()=>{});},[]);
 const wa=cms?.whatsapp||WA;
 return <footer>
   {cta&&<div className="footerCta"><h2>{cms?.footer_cta||'Pronto para começar?'}</h2>
     <div className="heroBtns" style={{justifyContent:'center'}}>
       <a className="btn solid" href={WA} target="_blank" rel="noreferrer">AGENDE UMA AULA EXPERIMENTAL <span>◆</span></a>
       <a className="btn outline light" href="/cursos">VER CURSOS <span>◆</span></a>
     </div></div>}
   <div className="footerGrid">
    <div className="footerMark"><Logo/>
     <p className="newsTitle">{cms?.newsletter_title||'Assine a newsletter'}</p>
     <p className="newsText">{cms?.newsletter_text||'Dicas de inglês e novidades da LIVE, uma vez por semana.'}</p>
     {sub==='ok'?<p className="newsOk">Obrigado! Inscrição recebida.</p>:
     <form className="newsForm" onSubmit={async e=>{e.preventDefault();const email=new FormData(e.currentTarget).get('email');try{const r=await fetch('/api/newsletter',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email})});setSub(r.ok?'ok':'err');}catch{setSub('err');}}}>
      <input type="email" name="email" required placeholder="Seu e-mail" aria-label="Seu e-mail"/>
      <button type="submit">Assinar</button>
     </form>}
     {sub==='err'&&<p className="newsText">Não foi possível assinar agora. Tente novamente.</p>}
    </div>
    <div><p className="fLabel">CURSOS</p><a href="/live-regular">LIVE Regular</a><a href="/live-custom">LIVE Custom</a><a href="/live-fluent">LIVE Fluent</a><a href="/live-portugues">Português</a><a href="/live-experience">LIVE Experience</a></div>
    <div><p className="fLabel">LINKS ÚTEIS</p><a href="/">Home</a><a href="/cursos">Cursos</a><a href="/sobre">Sobre nós</a><a href="/blog">Blog</a><a href="/contato">Contato</a></div>
    <div><p className="fLabel">CONTATO</p><a href={wa} target="_blank" rel="noreferrer">{cms?.whatsapp_label||'WhatsApp: 61 9 8311.3011'}</a><a href={`mailto:${cms?.email||'contato@liveidiomas.com.br'}`}>{cms?.email||'contato@liveidiomas.com.br'}</a><a href={cms?.instagram||'https://instagram.com/liveidiomas'} target="_blank" rel="noreferrer">Instagram</a><p className="fText" style={{whiteSpace:'normal',fontSize:15}}>{cms?.footer_text||'Escola 100% online'}</p></div>
   </div>
   <div className="footerBase"><span>©2026 LIVE IDIOMAS — TODOS OS DIREITOS RESERVADOS</span><span className="baseLinks"><a href="/contato">CONTATO</a><a href="https://instagram.com/liveidiomas">INSTAGRAM</a></span></div>
  </footer>;
}
export function ChatBubble(){
 return <>
  <a className="chatBubble" href={WA} target="_blank" rel="noreferrer" aria-label="Falar no chat"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><circle cx="8.5" cy="12" r="1.1" fill="currentColor"/><circle cx="12.5" cy="12" r="1.1" fill="currentColor"/><circle cx="16.5" cy="12" r="1.1" fill="currentColor"/></svg><small/></a>
  <div className="stickyBar">
    <a className="btn outline dark" href={WA} target="_blank" rel="noreferrer">WHATSAPP</a>
    <a className="btn solid" href={WA} target="_blank" rel="noreferrer">AULA EXPERIMENTAL</a>
  </div>
 </>;
}
export function Reveal({text,className='',as='h2'}:{text:string,className?:string,as?:string}){
 const ref=useRef<any>(null); const [p,setP]=useState(0);
 useEffect(()=>{const on=()=>{const el=ref.current;if(!el)return;const r=el.getBoundingClientRect();setP(Math.min(1,Math.max(0,(innerHeight*0.92-r.top)/(innerHeight*0.55))));};on();addEventListener('scroll',on,{passive:true});addEventListener('resize',on);return()=>{removeEventListener('scroll',on);removeEventListener('resize',on)}},[]);
 const words=text.split(' '); const Tag=as as any;
 return <Tag ref={ref} className={`reveal ${className}`}>{words.map((w,i)=>{const t=Math.min(1,Math.max(0,p*words.length-i));return <span key={i} style={{color:`rgba(16,27,77,${1})`}}>{w}{i<words.length-1?' ':''}</span>})}</Tag>;
}
export function InnerHero({title,eyebrow,lead,image}:{title:string,eyebrow?:string,lead?:string,image?:string}){
 return <section className={image?'innerHero innerHeroImg':'innerHero'}>{image&&<img className="innerHeroBg" src={image} alt=""/>}
   <div className="innerHeroInner">
     {eyebrow&&<p className="heroEyebrow">{eyebrow}</p>}
     <h1>{title}</h1>
     {lead&&<p className="lead">{lead}</p>}
     <div className="heroRule"/>
   </div>
 </section>;
}
export function Btn({href,label,kind='solid'}:{href:string,label:string,kind?:string}){
 return <a className={`btn ${kind}`} href={href}>{label} <span>◆</span></a>;
}
export const FAQ=[
 ['Como a metodologia de ensino funciona?','A metodologia da LIVE Idiomas é totalmente focada em conversação e na aplicação prática do idioma desde o início. Usamos um processo de imersão controlada, onde o aluno aprende em situações reais, seguindo as fases naturais de aprendizado. Assim, o idioma é vivenciado desde a primeira aula, permitindo um aprendizado dinâmico e envolvente.'],
 ['Que diferenciais a LIVE oferece?','Na LIVE Idiomas, você é tratado como único. Nosso atendimento personalizado e metodologia focada em conversação garantem que o aprendizado seja adaptado às suas necessidades e interesses. O acompanhamento contínuo explora o potencial individual de cada aluno, ajudando-o a alcançar o próximo nível de fluência.'],
 ['Como é o atendimento ao aluno?','Nosso atendimento é feito com base em um acompanhamento personalizado. A equipe trabalha para entender seus objetivos e adaptar o aprendizado às suas necessidades específicas, desde o suporte administrativo até o conteúdo das aulas, mantendo sempre um canal aberto de comunicação.'],
 ['O que é imersão controlada?','A imersão controlada é uma abordagem onde o aluno aprende o idioma em situações reais e contextualizadas, sem a necessidade de foco exclusivo em regras gramaticais. Desde a primeira aula, o aluno participa de atividades e interações que refletem a realidade.'],
 ['A LIVE Idiomas oferece aulas de português?','Sim. O curso de Português para Estrangeiros é planejado para ajudar alunos estrangeiros a aprender português de forma prática e personalizada, com imersão completa e um professor dedicado, de acordo com os objetivos e necessidades individuais.'],
];
export function Faq(){
 const [open,setOpen]=useState(0);
 return <div className="faqList">{FAQ.map(([q,a],i)=><div className="faqItem" key={q}>
   <button className="faqQ" onClick={()=>setOpen(open===i?-1:i)} aria-expanded={open===i}><span>{q}</span><span className="circle">{open===i?'−':'+'}</span></button>
   {open===i&&<p className="faqA">{a}</p>}
 </div>)}</div>;
}
