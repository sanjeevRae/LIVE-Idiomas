'use client';
import {useEffect,useState} from 'react';
import {SiteHeader,SiteFooter,InnerHero,Btn} from '../components/chrome';
import '../about.css';

const TIMELINE:[string,string,string][]=[
['1969','FMI Established','Fiber Materials Inc established in Westford, MA creating RF Transparent materials for US Navy'],
['1971','FMI Moves to Biddeford, ME','Fiber Materials Inc opens up manufacturing plant in Biddeford, ME focusing on high temperature textiles'],
['1977','EMTL Established','Energy Materials Testing Laboratory established providing high temperature thermomechanical testing'],
['1989','First Flight Qualification','C/C Composites qualified for defense re-entry vehicle programs'],
['1996','Intermat Established','Intermat facility established dedicated to US Navy C/C manufacturing and advanced development'],
['2020','Hypersonic Program Production','Scaled production award for TPS Materials for Next-Gen hypersonic platforms'],
['2022','TEAM Acquisition','Fiber Materials Inc. Acquires TEAM in Woonsocket, RI'],
['2022','Delivery of 1st MSR Preform','Delivery of 1st Mars Sample Return Preform'],
['2023','Gardena Acquisition','Arlington Capital Partners acquires SGL Carbon, formerly known as HITCO Carbon Composites.'],
['2023','Winston-Salem Groundbreaking','Ground breaking of Winston- Salem Facility'],
['2025','Biddeford Acquisition','Arlington Capital Partners acquires FMI'],
['2026','One FMI Established','FMI Industries Established which consists of our facilities in ME, RI and NC'],
];
const LOCATIONS:[string,string,string,string][]=[
['HQ & COMPOSITES MANUFACTURING CENTER','Winston-Salem','NORTH CAROLINA','Winston-Salem, North Carolina serves as our headquarters and composites manufacturing center, delivering Refrasil® silica cloth, carbonized rayon, and carbon phenolic composites for re-entry vehicle heatshields.'],
['SOLUTIONS PROVIDER','Biddeford','MAINE','Biddeford, Maine, focuses on multidirectional reinforced Carbon/Carbon (C/C) and Ceramic Matrix Composites (CMCs) used in demanding applications such as thermal protection systems, re-entry vehicle nose tips, and rocket motor nozzles.'],
['TEXTILES ENGINEERING','Woonsocket','RHODE ISLAND','Woonsocket, Rhode Island location brings deep expertise in textile engineering, producing advanced 2D woven fabrics, 3D woven preforms, and fiber-reinforced composites made from carbon, glass, Kevlar, and ceramic materials.'],
];

function Timeline(){
 const [page,setPage]=useState(0); const [per,setPer]=useState(4);
 useEffect(()=>{const on=()=>setPer(innerWidth<=900?1:4);on();addEventListener('resize',on);return()=>removeEventListener('resize',on)},[]);
 const pages=Math.ceil(TIMELINE.length/per); const cur=Math.min(page,pages-1);
 return <div className="a-carousel">
  <div className="a-carTop"><span className="a-carCount">{cur+1} / {pages}</span>
   <button aria-label="Previous" className={'a-arrow'+(cur>0?' on':'')} disabled={cur===0} onClick={()=>setPage(cur-1)}>←</button>
   <button aria-label="Next" className={'a-arrow'+(cur<pages-1?' on':'')} disabled={cur>=pages-1} onClick={()=>setPage(cur+1)}>→</button></div>
  <div className="a-trackWrap"><div className="a-track" style={{transform:`translateX(-${cur*100}%)`}}>
   {TIMELINE.map(([yr,t,d],i)=><div className="a-tl" key={i}><p className="yr">{yr}</p><h3>{t}</h3><p>{d}</p></div>)}
  </div></div></div>;
}

export default function Page(){return <main>
 <SiteHeader active="About Us"/>
 <InnerHero title="About"/>
 <section className="a-secPad"><div className="wrap a-split">
  <div><p className="eyebrow2">WHO WE ARE</p><h2 className="h2bold">Innovation is at the core of what we do.</h2></div>
  <div className="a-body">
   <p>For more than 55 years, FMI has stood on the front lines of material innovation, supporting and protecting America through high‑temperature composites built for the most extreme missions. Our manufacturing facilities have long partnered with the Department of Defense, NASA, and other critical agencies to deliver solutions that perform when it matters most.</p>
   <p>Across our U.S. operations, each facility plays a specialized role in advancing high‑temperature composite technologies. In Biddeford, Maine, our teams focus on multidirectional reinforced Carbon/Carbon (C/C) and Ceramic Matrix Composites (CMCs) used in demanding applications such as thermal protection systems, re‑entry vehicle nose tips, and rocket motor nozzles. Our Woonsocket, Rhode Island facility excels in textile engineering, producing advanced 2D woven fabrics, 3D woven preforms, braided preforms and near net shape and fiber-reinforced composites from world-leading materials like carbon, glass, aramid, and ceramic. Our Winston‑Salem, North Carolina facility serves as our composites manufacturing hub, delivering Refrasil® silica cloth, carbonized rayon, and carbon phenolic composites for re‑entry vehicle heatshields.</p>
   <p>No one else offers the same level of innovation and purpose‑driven design. From enabling hypersonic speeds and planetary re‑entry to advancing rocket motors, our materials are built to endure. Our legacy is rooted in service, and our success is grounded in partnership—when our customers succeed, we succeed.</p>
  </div></div></section>
 <section><div className="wrap"><div className="a-stats">
  {[['55+','YEARS OF INNOVATION'],['3','LOCATIONS'],['500+','TEAM MEMBERS'],['CMMC','LEVEL 2 CERTIFIED']].map(([n,l])=>
   <div className="a-stat" key={l}><b>{n}</b><span>{l}</span></div>)}
 </div></div></section>
 <section className="a-secPad"><div className="wrap">
  <div className="a-histHead"><p className="eyebrow2">OUR HISTORY</p><h2 className="h2bold">Five decades of firsts.</h2>
  <p className="body16">From the first flight-qualified carbon composites to the latest generation of hypersonic thermal protection, FMI&apos;s story is one of persistent innovation built on New England manufacturing roots.</p></div>
  <Timeline/>
 </div></section>
 <section className="a-secPad"><div className="wrap">
  <div className="a-overviewTop">
   <div><p className="eyebrow2">COMPANY OVERVIEW</p><h2 className="h2bold">A uniquely challenging, meaningful career with FMI.</h2></div>
   <div className="a-overviewSide"><p>At FMI, you’ll work with advanced materials and technology in a culture built on safety, quality, integrity, and collaboration, where people are supported to grow and succeed. Learn more about our company and career opportunities.</p>
   <Btn href="https://careers.fmi-industries.com/" label="CAREERS AT FMI"/></div>
  </div>
  <div className="a-locGrid">{LOCATIONS.map(([tag,name,st,d])=>
   <div className="a-loc" key={name}><p className="tag">{tag}</p><h3>{name}</h3><p className="st">{st}</p><p>{d}</p></div>)}
  </div>
 </div></section>
 <section className="a-videoSec"><div className="wrap">
  <video src="https://admin.fmi-industries.com/wp-content/uploads/2026/06/SMALL_Cosmic-Perspective-rocket-launch-and-space-collection-740531-filmsupply.mp4" autoPlay muted loop playsInline/>
 </div></section>
 <section className="a-secPad"><div className="wrap a-arlington">
  <div><p className="eyebrow2">PART OF THE ARLINGTON CAPITAL FAMILY</p>
   <h2 className="h2bold">FMI Industries is a portfolio company of Arlington Capital</h2>
   <p className="lead">ACP is a Washington, D.C-based private equity firm with over $14 billion of committed capital and extensive experience investing in industries that serve or are regulated by the government.</p></div>
  <Btn href="https://arlingtoncap.com/" label="LEARN MORE"/>
 </div></section>
 <section className="a-cert"><h2>Meeting the standards the mission demands.</h2></section>
 <SiteFooter/></main>}
