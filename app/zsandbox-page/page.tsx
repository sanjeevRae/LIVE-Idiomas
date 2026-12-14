'use client';
import {useState} from 'react';
import {SiteHeader,SiteFooter,Reveal,Btn} from '../components/chrome';
import '../about.css';

const POINTS:[string,string][]=[
 ['Accordion Item A Title','This is the description for an accordion item, specifically accordion item A'],
 ['Accordion Item B Title','This is the description for an accordion item, specifically accordion item B'],
];
const LIST_DESC='This is more description for the list item, because describing things is important.';
const PARA='This is the paragraph and description and paragraph. '.repeat(5).trim();

export default function Page(){
 const [acc,setAcc]=useState(0);
 return <main>
 <SiteHeader/>
 <section className="a-paleHero"><div className="wrap">
  <h1>zSandbox Page</h1><div className="a-rule"/>
  <p className="a-heroDesc">This is a description for a sandbox page</p>
 </div></section>

 <div className="a-centerHead"><p className="eyebrow2">THIS IS AN ACCORDION EYEBROW</p>
  <Reveal text="This is an accordion" className="a-reveal48"/></div>
 <div className="a-panelWrap"><div className="a-panel">
  <div className="a-accGrid">
   <div>{['This is an accordion item','This is another accordion item'].map((t,i)=>
    <button key={t} className={'a-accRow'+(acc===i?' active':'')} onClick={()=>setAcc(i)}>
     {t}<span className="circle">{acc===i?'×':'+'}</span></button>)}</div>
   <div>{POINTS.map(([t,d])=><div className="point" key={t}><span className="diamond">◆</span>
     <div><h3>{t}</h3><p>{d}</p></div></div>)}</div>
  </div>
  <div className="a-panelBtn"><Btn href="/" label="LINK?"/></div>
 </div></div>

 <section className="a-secPad"><div className="wrap">
  <p className="eyebrow2">BENEFIT CARDS EYEBROW</p>
  <h2 className="h2bold" style={{margin:'26px 0 20px',maxWidth:672}}>This is a benefit cards component</h2>
  <p className="body16" style={{fontSize:15}}>This is a description, specifically for the benefit cards component on the sandbox test page.</p>
  <div className="a-benefitGrid">
   <div className="a-benefit"><img src="https://admin.fmi-industries.com/wp-content/uploads/2026/06/add.svg" alt=""/>
    <h3>Benefit A</h3><p>This is an explanation of benefit A</p></div>
   <div className="a-benefit"><img src="https://admin.fmi-industries.com/wp-content/uploads/2026/06/percentage.svg" alt=""/>
    <h3>Benefit B</h3><p>This is an explanation of benefit B</p></div>
  </div>
 </div></section>

 <div className="a-panelWrap"><div className="a-panel a-accGrid">
  <div><p className="eyebrow2">CALL TO ACTIONEYEBROW</p>
   <Reveal text="This is a Call to Action + List" className="a-reveal48"/>
   <div style={{marginTop:40}}><Btn href="/" label="LINK?"/></div></div>
  <div>{[0,1].map(i=><div className="a-listPoint" key={i}><h3>This is a list item</h3><p>{LIST_DESC}</p></div>)}</div>
 </div></div>

 <section className="a-secPad"><div className="wrap a-split">
  <div><p className="eyebrow2">CTA + PARAGRAPH EYEBROW</p>
   <h2 className="h2bold" style={{margin:'26px 0 36px'}}>This is a call to action with a paragraph</h2>
   <Btn href="/" label="LINK?"/></div>
  <p className="body16">{PARA}</p>
 </div></section>

 <div className="a-panelWrap"><div className="a-cardList">
  <div className="a-cardListImg"><img src="https://admin.fmi-industries.com/wp-content/uploads/2026/07/pasted-image-1784041797944-e1784055055686.png" alt=""/></div>
  <div className="a-cardListBody"><h3>This is a Card with List</h3>
   <p>Here is where you say more about the card with the list and you, you guessed it, describe things.</p></div>
 </div></div>

 <div className="a-panelWrap"><a className="a-fullCard" href="/">
  <span className="num">01</span>
  <span><h3>Full Width Cards</h3><p>You can add the full width cards on any page!</p></span>
  <span className="disc">◆</span></a></div>

 <div className="a-panelWrap"><div className="a-media">
  <img src="https://admin.fmi-industries.com/wp-content/uploads/2026/07/pasted-image-1784041692748-e1784042163112.png" alt=""/>
  <div className="a-mediaShade"/>
  <div className="a-mediaInner">
   <p className="eyebrow2">MEDIA CALLOUT EYEBROW</p>
   <div><p className="desc">This is the description and body copy for a media callout. You can say whatever you want here. Describe and describe and describe or explain and explain and explain. Lorem ipsum sin dolor.</p>
   <Btn href="/" label="LINK?" kind="outline light"/></div>
  </div>
 </div></div>

 <section className="a-secPad"><div className="wrap"><div className="a-stats three">
  {[['300 Stats','WHEN YOU MAKE A STAT'],['12 Stats','TO SHOW A STAT'],['1 Stat','TO RULE THEM ALL']].map(([n,l])=>
   <div className="a-stat" key={l}><b>{n}</b><span>{l}</span></div>)}
 </div></div></section>

 <section className="a-secPad"><div className="wrap">
  <h2 className="h2bold">This is a Stylized List</h2>
  <p className="body18" style={{marginTop:20,maxWidth:672}}>This is the description for a stylized list where you describe what section this is and what the list is about while you sylize it.</p>
  <div className="a-stylized"><div>List Item A</div><div>List Item B</div><div>List Item C</div></div>
 </div></section>

 <section className="a-legal"><div className="a-legalCol">
  <p>This is just a WYSIWYG block for plain text and embeds. Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.</p>
  <p>Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere.</p>
  <p>Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.</p>
 </div></section>
 <SiteFooter/></main>}
