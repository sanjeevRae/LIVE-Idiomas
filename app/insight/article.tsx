import {SiteHeader,SiteFooter} from '../components/chrome';
import '../about.css';
export function Article({title,cat,date,blocks}:{title:string,cat:string,date:string,blocks?:{t:string,v:string|string[]}[]}){
 return <main><SiteHeader active="About Us"/>
 <section className="a-paleHero"><div className="wrap"><p className="a-heroEyebrow">INSIGHTS</p><h1>{title}</h1><div className="a-rule"/></div></section>
 <section className="a-article"><div className="a-legalCol">
  <p className="a-meta"><b>{cat}</b><span>{date}</span></p>
  {blocks?blocks.map((b,i)=>b.t==='ul'?<ul key={i}>{(b.v as string[]).map((x,j)=><li key={j}>{x}</li>)}</ul>:<p key={i} className="a-articleP">{b.v as string}</p>)
  :<div className="a-videoBox" role="img" aria-label={title}><span className="a-play">▶</span></div>}
 </div></section><SiteFooter/></main>}
