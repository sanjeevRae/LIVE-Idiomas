import {SiteHeader,SiteFooter,InnerHero,Reveal} from '../components/chrome';
import '../industry.css';

export type ListItem={n:string;title:string;desc:string;href:string};

export function Listing({title,active,items}:{title:string;active:string;items:ListItem[]}){
 return <main className="indPage listingPage">
  <SiteHeader active={active}/>
  <InnerHero title={title}/>
  <section className="listCards">
   {items.map(it=><a className="listCard" href={it.href} key={it.n}>
     <span className="listNum">{it.n}</span>
     <span><h3>{it.title}</h3><p>{it.desc}</p></span>
     <span className="listDisc">◆</span>
   </a>)}
  </section>
  <SiteFooter/>
 </main>;
}

export function DetailHero({eyebrow,eyebrowHref,title,video}:{eyebrow:string;eyebrowHref:string;title:string;video?:string}){
 return <section className="detailHero">
  {video&&<video src={video} autoPlay muted loop playsInline/>}
  {video&&<div className="detailHeroShade"/>}
  <div className="detailHeroInner">
   <a className="heroEyebrowLink" href={eyebrowHref}>{eyebrow}</a>
   <h1>{title}</h1><div className="heroRule"/>
  </div>
 </section>;
}

export function Prose({children}:{children:React.ReactNode}){
 return <section className="sec"><div className="wrap"><div className="proseCol">{children}</div></div></section>;
}
export function P({children}:{children:React.ReactNode}){return <p className="indP">{children}</p>;}
export function RevealH({text}:{text:string}){return <Reveal text={text} className="indReveal"/>;}

export function GridList({items}:{items:string[]}){
 return <ul className="gridList">{items.map(t=><li key={t}>{t}</li>)}</ul>;
}

export function Wide({title,para,items}:{title?:string;para?:string;items:string[]}){
 return <section className="sec"><div className="wrap">
  {title&&<h2 className="h2bold wideHead">{title}</h2>}
  {para&&<p className="widePara">{para}</p>}
  <GridList items={items}/>
 </div></section>;
}

export function Split({title,para,items,flip=false,gradient='light'}:
 {title?:string;para:string;items:string[];flip?:boolean;gradient?:'light'|'dark'}){
 const white=<div className={'splitWhite'+(title?'':' topOnly')}>
   {title&&<h3>{title}</h3>}<p>{para}</p></div>;
 const grad=<div className={`splitGrad ${gradient}`}><ul>{items.map(t=><li key={t}>{t}</li>)}</ul></div>;
 return <section className="splitSec"><div className="split">{flip?<>{grad}{white}</>:<>{white}{grad}</>}</div></section>;
}
