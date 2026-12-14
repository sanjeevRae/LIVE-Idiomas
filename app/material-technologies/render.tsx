import {SiteHeader,SiteFooter} from '../components/chrome';
import {PAGES,type Block} from './data';
import '../materials.css';

function Eyebrow({sub=false}:{sub?:boolean}){
 return <p className="matEyebrow"><a href="/material-technologies">Material Technologies</a>
  {sub&&<><span className="sep">|</span><a href="/material-technologies/textile-preform-solutions">Textile &amp; Preform Solutions</a></>}</p>;
}
function Paras({paras}:{paras:string[]}){
 return <div className="matParas">{paras.map((p,i)=><p key={i}>{p}</p>)}</div>;
}
function BlockView({b}:{b:Block}){
 if(b.kind==='intro'){
  if(b.image) return <section className="matIntro"><div className="wrap"><div className="matIntroGrid">
    <div className="matIntroImg"><img src={b.image} alt=""/></div><Paras paras={b.paras}/></div></div></section>;
  return <section className="matIntro"><div className="wrap"><div className="matIntroText"><Paras paras={b.paras}/></div></div></section>;
 }
 if(b.kind==='grid') return <section className="matGridSec"><div className="wrap">
   <h2 className="h2bold">{b.title}</h2>
   {b.paras.length>0&&<Paras paras={b.paras}/>}
   <ul className="matGrid">{b.items.map((it,i)=><li key={i}>{it}</li>)}</ul></div></section>;
 if(b.kind==='centered') return <section className="matCentered"><div className="wrap"><div className="matCenteredInner">
   <h2>{b.title}</h2><Paras paras={b.paras}/></div></div></section>;
 const white=<div className="matSplitWhite" key="w"><h3>{b.title}</h3><Paras paras={b.paras}/></div>;
 const grad=<div className="matSplitGrad" key="g"><ul>{b.items.map((it,i)=><li key={i}>{it}</li>)}</ul></div>;
 return <section className="matSplitWrap"><div className="matSplit">{b.flipped?[grad,white]:[white,grad]}</div></section>;
}
export default function MatPage({slug}:{slug:string}){
 const page=PAGES[slug];
 if(page.kind==='listing'){
  return <main>
   <SiteHeader active="Material Technologies"/>
   <div className="matListingWrap">
    <section className="matHero"><div className="matHeroInner">
      {page.eyebrow&&<Eyebrow/>}<h1>{page.title}</h1><div className="matHeroRule"/>
    </div></section>
    <div className="matCards">
     {page.items.map(it=><a className="matCard" href={it.href} key={it.num}>
       <span className="matCardNum">{it.num}</span><h3>{it.name}</h3><p>{it.desc}</p>
       <span className="matCardArrow">◆</span></a>)}
    </div>
   </div>
   <SiteFooter/>
  </main>;
 }
 const sub=page.kind==='sub';
 return <main>
  <SiteHeader active="Material Technologies"/>
  <section className={'matHero '+(sub?'matHeroL3':'matHeroL2')}><div className="matHeroInner">
    <Eyebrow sub={sub}/><h1>{page.title}</h1><div className="matHeroRule"/>
  </div></section>
  {page.blocks.map((b,i)=><BlockView b={b} key={i}/>)}
  <SiteFooter/>
 </main>;
}
