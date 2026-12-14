'use client';
import {useState} from 'react';
import {SiteHeader,SiteFooter,InnerHero} from '../components/chrome';
import '../about.css';

const POSTS=[
 {cat:'VIDEOS',date:'AUGUST 5, 2026',ts:Date.parse('2026-08-05'),title:'FMI, Your Partner in Hypersonic Success',href:'/insight/fmi-your-partner-in-hypersonic-success',thumb:'dark',ex:''},
 {cat:'VIDEOS',date:'JULY 15, 2026',ts:Date.parse('2026-07-15'),title:'Why Work for FMI',href:'/insight/why-work-for-fmi',thumb:'light',ex:''},
 {cat:'VIDEOS',date:'JULY 15, 2026',ts:Date.parse('2026-07-15'),title:'Why Partner with FMI',href:'/insight/why-partner-with-fmi',thumb:'dark',ex:''},
 {cat:'PRESS RELEASE',date:'JANUARY 2, 2026',ts:Date.parse('2026-01-02'),title:'Arlington Capital Partners Enters into Definitive Agreement to Sell Tex-Tech Industries to Michelin',href:'/insight/arlington-capital-partners-enters-into-definitive-agreement-to-sell-tex-tech-industries-to-michelin',thumb:'light',ex:'Transaction will establish FMI Industries, Inc, to be spun out of Tex-Tech, as a new Arlington platform.'},
];

export default function Page(){
 const [cat,setCat]=useState('All Categories'); const [sort,setSort]=useState('Newest to Oldest');
 const [applied,setApplied]=useState({cat:'All Categories',sort:'Newest to Oldest'});
 const posts=POSTS.filter(p=>applied.cat==='All Categories'||p.cat===applied.cat.toUpperCase())
  .slice().sort((a,b)=>applied.sort==='Newest to Oldest'?b.ts-a.ts:a.ts-b.ts);
 return <main>
 <SiteHeader active="About Us"/>
 <InnerHero title="Insights"/>
 <section className="a-secPad"><div className="wrap">
  <form className="a-filters" onSubmit={e=>{e.preventDefault();setApplied({cat,sort})}}>
   <div className="a-field"><label htmlFor="cat">CATEGORY</label>
    <select id="cat" value={cat} onChange={e=>setCat(e.target.value)}>
     <option>All Categories</option><option>Press Release</option><option>Videos</option></select></div>
   <div className="a-field"><label htmlFor="sort">SORT BY</label>
    <select id="sort" value={sort} onChange={e=>setSort(e.target.value)}>
     <option>Newest to Oldest</option><option>Oldest to Newest</option></select></div>
   <button type="submit" className="btn solid a-submitBtn">SUBMIT <span>◆</span></button>
  </form>
  <div className="a-cards">{posts.map(p=>
   <a className="a-card" href={p.href} key={p.href}>
    <div className={`a-thumb ${p.thumb}`}/>
    <p className="a-meta"><b>{p.cat}</b><span>{p.date}</span></p>
    <h3>{p.title}</h3>{p.ex&&<p className="ex">{p.ex}</p>}
   </a>)}
  </div>
 </div></section>
 <SiteFooter/></main>}
