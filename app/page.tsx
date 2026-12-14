'use client';
import {useEffect,useRef,useState} from 'react';

const BASE='https://www.fmi-industries.com';
const HERO='https://admin.fmi-industries.com/wp-content/uploads/2026/06/7202cc474d26613f7e76999a560d47fba0d9b335-scaled.jpg';
const VIDEO='https://admin.fmi-industries.com/wp-content/uploads/2026/06/SMALL_Cosmic-Perspective-rocket-launch-and-space-collection-740531-filmsupply.mp4';
const POSTER='https://admin.fmi-industries.com/wp-content/uploads/2026/06/Footer.png';

function Logo({markOnly=false}:{markOnly?:boolean}){
 return <svg viewBox={markOnly?'0 0 44 44':'0 0 163 44'} fill="none" aria-hidden="true" className="logoSvg">
  {!markOnly&&<><path d="M147.041 1.62045V40.6944H137.068V13.9676L129.247 40.6944H115.886L108.216 14.4961V40.6944H98.2433V1.62045H114.411L122.52 30.4631H122.614L130.722 1.62045H147.041Z" fill="currentColor"/><path d="M54.8423 1.68424H92.5988V12.1703H64.8152V18.0261H91.7314V27.1655H64.8152V40.7589H54.8423V1.68424Z" fill="currentColor"/><path d="M152.686 40.7593H162.659V1.68424H152.686V40.7593Z" fill="currentColor"/></>}
  <path d="M42.1883 13.2966L37.673 21.1182C37.5398 21.35 37.5398 21.6351 37.673 21.8673L42.1883 29.6888C42.3223 29.9206 42.3223 30.2057 42.1883 30.4379L37.3722 38.7797C37.0842 39.2787 36.3636 39.2787 36.0748 38.7797L27.9809 24.7588C26.8139 22.7383 26.8139 20.2472 27.9809 18.2262L36.0748 4.20538C36.3636 3.70635 37.0842 3.70635 37.3722 4.20538L42.1883 12.5479C42.3223 12.7797 42.3223 13.0652 42.1883 13.2966Z" fill="currentColor"/>
  <path d="M4.91976 8.94483L0.101821 17.287C-0.186934 17.7864 0.173371 18.4106 0.750151 18.4106H16.942C19.2765 18.4106 21.4321 17.1647 22.5992 15.1445L30.6931 1.12289C30.9811 0.62387 30.6211 0 30.0447 0H20.4118C20.1442 0 19.8974 0.142735 19.7634 0.374542L15.2481 8.19611C15.1149 8.42792 14.8678 8.57066 14.5998 8.57066H5.56809C5.30051 8.57066 5.05373 8.71339 4.91976 8.94483Z" fill="currentColor"/>
  <path d="M20.4119 43.0469H30.0448C30.6212 43.0469 30.9812 42.423 30.6931 41.924L22.5992 27.9028C21.4322 25.8822 19.2762 24.6366 16.9417 24.6366H0.749861C0.173447 24.6366 -0.186858 25.2605 0.101531 25.7599L4.91983 34.1024C5.05344 34.3342 5.30058 34.4766 5.56816 34.4766H14.5999C14.8675 34.4766 15.115 34.6193 15.2482 34.8508L19.7635 42.6723C19.8975 42.9041 20.1443 43.0469 20.4119 43.0469Z" fill="currentColor"/>
 </svg>;
}
const NAV=[
 {label:'About Us',href:'/about',subs:[['Insights','/insights']]},
 {label:'Material Technologies',href:'/material-technologies',subs:[['Carbon-Carbon Composites','/material-technologies/carbon-carbon-composites'],['Ceramic Matrix Composites','/material-technologies/ceramic-matrix-composites'],['Ablative Composites','/material-technologies/ablative-composites'],['RF Transparent Composites','/material-technologies/rf-transparent-composites'],['Refrasil® Silica Materials','/material-technologies/refrasil-silica-materials'],['Rayon-Based Carbon Phenolic Composites','/material-technologies/rayon-based-carbon-fabric'],['Textile and Preform Solutions','/material-technologies/textile-preform-solutions']]},
 {label:'Industry Applications',href:'/industry-applications',subs:[['Defense','/industry-applications/defense'],['Space','/industry-applications/space'],['Aerospace','/industry-applications/aerospace']]},
 {label:'Testing Services',href:'/testing-services',subs:[['Custom Testing','/testing-services/custom-testing'],['Mechanical Property Testing','/testing-services/mechanical-property-testing'],['Thermal Property Testing','/testing-services/thermal-property-testing']]},
 {label:'Careers',href:'https://careers.fmi-industries.com/',subs:[]},
 {label:'Contact Us',href:'/contact',subs:[]},
];
const MATERIALS=[
 {name:'Carbon-Carbon Composites',href:'/material-technologies/carbon-carbon-composites',points:[['High-Temperature Strength','Exceptional mechanical stability and performance in extreme thermal environments.'],['Predictable & Uniform Ablation','Designed for consistent erosion and reliable performance in rocket motors and aerospace components.'],['Customizable & Flight-Proven','Flexible fiber architectures and densification control deliver tailored solutions trusted for over 50 years.']]},
 {name:'Ceramic Matrix Composites',href:'/material-technologies/ceramic-matrix-composites',points:[['High-Temperature & Structural Performance','Excellent resistance to thermal shock with reliable form in demanding environments.'],['Lightweight & Efficient','Lower density and thermal conductivity than refractory metals, enabling significant weight savings.'],['Durable & Customizable','Non-ablating performance with optional environmental barrier coatings for tailored high-temperature applications.']]},
 {name:'Ablative Composites',href:'/material-technologies/ablative-composites',points:[['Extreme Thermal Protection','Ablative composites engineered for atmospheric re-entry and high-heat missions, proven in NASA programs like Mars 2020 and OSIRIS-REx.'],['Customizable & Versatile','Materials available in various forms, thicknesses, and geometries to meet diverse spacecraft and TPS design requirements.'],['Advanced Manufacturing & Testing','Precise material manufacturing including weaving, molding, CNC machining and in-house high temperature testing.']]},
 {name:'RF Transparent Composites',href:'/material-technologies/rf-transparent-composites',points:[['Custom & High-Performance','Engineered for antenna windows, heat shields, and defense systems to withstand extreme heat, pressure, and re-entry conditions.'],['Advanced Manufacturing','Precise material manufacturing including weaving, casting, CNC machining from concept to delivery.'],['Tested & Reliable','Rigorously tested to ASTM/NIST standards, with high purity, transparency, and adaptability for complex designs.']]},
 {name:'Refrasil® Silica Materials',href:'/material-technologies/refrasil-silica-materials',points:[['High‑Temperature Protection','High‑purity silica engineered for insulation and ablative performance in extreme environments.'],['Versatile Material Options','Woven fabrics, felts, yarns, and fibers tailored to mission‑specific requirements.'],['Proven, Reliable Performance','More than 50 years of trusted results across aerospace, defense, and industrial applications.']]},
 {name:'Rayon-Based Carbon Phenolic Composites',href:'/material-technologies/rayon-based-carbon-fabric',points:[['High‑Performance Thermal Stability','Rayon-Based Carbon Phenolic Composites deliver exceptional physical stability and insulation at extreme temperatures, making it ideal for demanding aerospace and industrial environments.'],['Optimized Ablative Performance','Designed for carbon phenolic composites, this material provides enhanced fiber‑to‑resin interaction and reliable performance across a wide range of thermal conditions.'],['Proven Aerospace Reliability','Backed by more than 50 years of use in rocket motor nozzle and re-entry applications, FMI’s Rayon-Based Carbon Phenolic Composites offer versatile precursor and woven architecture options tailored to your needs.']]},
 {name:'Textile and Preform Solutions',href:'/material-technologies/textile-preform-solutions',points:[['Advanced Woven & Braided Fabrics','2D and 3D woven fabrics, billets, and braided preforms engineered for high-performance composite applications.'],['Custom Preforms & Fiber Processing','Tailored preforms and fiber architectures designed to meet unique geometry, mechanical, and thermal requirements.'],['Comprehensive Textile Solutions','Complete suite of complimentary materials and processes, supporting prototype to production-scale composite development.']]},
];
function Reveal({text,className=''}:{text:string,className?:string}){
 const ref=useRef<HTMLHeadingElement>(null); const [p,setP]=useState(0);
 useEffect(()=>{const on=()=>{const el=ref.current;if(!el)return;const r=el.getBoundingClientRect();const v=Math.min(1,Math.max(0,(innerHeight*0.92-r.top)/(innerHeight*0.55)));setP(v);};on();addEventListener('scroll',on,{passive:true});addEventListener('resize',on);return()=>{removeEventListener('scroll',on);removeEventListener('resize',on)}},[]);
 const words=text.split(' ');
 return <h2 ref={ref} className={`reveal ${className}`}>{words.map((w,i)=>{const t=Math.min(1,Math.max(0,p*words.length-i));const hue=w==='of'?'233,135,79':'35,72,94';return <span key={i} style={{color:`rgba(${hue},${0.28+0.72*t})`}}>{w}{i<words.length-1?' ':''}</span>})}</h2>;
}
function Detail({m}:{m:typeof MATERIALS[0]}){
 return <div className="accDetail" key={m.name}>
  {m.points.map(([t,d])=><div className="point" key={t}><span className="diamond">◆</span><div><h3>{t}</h3><p>{d}</p></div></div>)}
  <div className="accButtons"><a className="btn solid" href={m.href}>{m.name.toUpperCase()} <span>◆</span></a><a className="btn outline dark" href='/material-technologies'>ALL MATERIALS <span>◆</span></a></div>
 </div>;
}
export default function Page(){
 const [expanded,setExpanded]=useState(false); const [hover,setHover]=useState(-1);
 const [menu,setMenu]=useState(false); const [search,setSearch]=useState(false);
 const [active,setActive]=useState(0); const [tapped,setTapped]=useState(false);
 return <main>
  <header className={expanded?'expanded':''} onMouseLeave={()=>{setExpanded(false);setHover(-1)}}>
   <div className="headerInner">
    <a className="logo" href='/' aria-label="FMI — home"><Logo/></a>
    <nav className="deskNav" onMouseEnter={()=>setExpanded(true)}>
     {NAV.map((n,i)=><div className="navCol" key={n.label} onMouseEnter={()=>setHover(i)}>
       <a className={'navTop '+(hover===i?'hovered':'')} href={n.href}>{n.label}{hover===i&&<span className="arrowNE"> ↗</span>}</a>
       <div className="navSubs">{n.subs.map(([s,h])=><a key={s} href={h}>{s}</a>)}</div>
     </div>)}
     <button className="iconBtn" aria-label="Search" onClick={()=>setSearch(!search)}><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4"/><path d="M12.5 12.5L16 16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg></button>
    </nav>
    <div className="mobBtns">
     <button className="burger" aria-label="Open menu" onClick={()=>setMenu(true)}><span/><span/><span/></button>
    </div>
   </div>
   {search&&<div className="searchBar"><label>SEARCH</label><div className="searchBox"><input placeholder="Enter Search Term" autoFocus/><span>⌕</span></div></div>}
  </header>
  {menu&&<div className="mobileMenu">
    <div className="mmHead"><span className="logo darkLogo"><Logo/></span><button aria-label="Close menu" onClick={()=>setMenu(false)}>×</button></div>
    <label className="mmSearchLabel">SEARCH</label>
    <div className="searchBox"><input placeholder="Enter Search Term"/><span>⌕</span></div>
    {NAV.map(n=><div className="mmGroup" key={n.label}><a className="mmTop" href={n.href}>{n.label}</a>
      <div className="mmSubs">{n.subs.map(([s,h])=><a key={s} href={h}>{s}</a>)}</div></div>)}
  </div>}

  <section className="hero">
   {/* eslint-disable-next-line @next/next/no-img-element */}
   <img src={HERO} alt=""/>
   <div className="heroShade"/>
   <div className="heroInner">
    <h1>Quality proven in<br/>extreme<br/>environments.</h1>
    <div className="heroSide">
     <p>For over 55 years, we’ve been the silent partner in the impossible. We don’t just manufacture materials; we manufacture certainty. While others are still simulating the stress, we’re busy surviving it.</p>
     <a className="btn outline light" href='/material-technologies'>OUR MATERIALS <span>◆</span></a>
    </div>
   </div>
  </section>

  <section className="materials">
   <p className="eyebrow center">OUR MATERIALS</p>
   <Reveal text="Our materials are a part of something bigger." className="center"/>
   <div className="panel accPanel">
    <div className={"accList "+(tapped?"tapped":"")}>
     {MATERIALS.map((m,i)=><div key={m.name} className="accItem">
       <button className={'accRow '+(active===i?'active':'')} onClick={()=>{setActive(i);setTapped(true)}}>
        <span>{m.name}</span><span className="circle"><span className="deskIcon">{active===i?'×':'+'}</span><span className="mobIcon">{tapped&&active===i?'×':'+'}</span></span>
       </button>
       {tapped&&active===i&&<div className="mobileDetail"><Detail m={m}/></div>}
     </div>)}
    </div>
    <a className="btn outline dark mobileAll" href='/material-technologies'>ALL MATERIALS <span>◆</span></a>
    <div className="deskDetail"><Detail m={MATERIALS[active]}/></div>
   </div>
  </section>

  <section className="industryWrap">
   <div className="industry">
    <video src={VIDEO} poster={POSTER} autoPlay muted loop playsInline/>
    <div className="industryShade"/>
    <h2>Industry<br/>Applications</h2>
    <div className="industryRows">
     {[['The Space Industry','/industry-applications/space'],['The Defense Industry','/industry-applications/defense'],['The Aerospace Industry','/industry-applications/aerospace']].map(([t,h])=>
      <a key={t} href={h}><span>{t}</span><span className="disc">◆</span></a>)}
    </div>
   </div>
  </section>

  <section className="aboutWrap">
   <div className="panel aboutPanel">
    <div className="aboutLeft">
     <p className="eyebrow">ABOUT US</p>
     <Reveal text="Innovation is at the core of what we do."/>
     <div className="aboutBtns"><a className="btn solid" href='/about'>ABOUT US <span>◆</span></a><a className="btn outline dark" href="https://careers.fmi-industries.com/">CAREERS <span>◆</span></a></div>
    </div>
    <div className="aboutRight">
     {[['Over 55 Years of Experience','For more than 55 years, FMI has stood on the front lines of material innovation, supporting and protecting America through high‑temperature composites built for the most extreme missions.'],
       ['Proven in Extreme Environments','No one else offers the same level of innovation and purpose‑driven design. From enabling hypersonic speeds and planetary re‑entry to advancing rocket motors, our materials are built to endure.'],
       ['Production at Scale','Across our U.S. operations, each facility plays a specialized role in advancing high‑temperature composite technologies.']].map(([t,d])=>
       <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
    </div>
   </div>
  </section>

  <footer>
   <div className="footerCta">
    <h2>Ready to Get Started?</h2>
    <a className="btn white" href='/contact'>CONTACT US <span>◆</span></a>
   </div>
   <div className="footerGrid">
    <div className="footerMark"><Logo markOnly/></div>
    <div><p className="fLabel">LOCATION</p><p className="fText">FMI Headquarters<br/>3380 Old Lexington Road<br/>Winston-Salem, NC 27107</p></div>
    <div><p className="fLabel">WEBSITE</p><a href='/about'>About Us</a><a href='/insights'>Insights</a></div>
    <div><p className="fLabel">SOCIAL</p><a href="https://www.linkedin.com/company/fiber-materials-inc">Linkedin</a><a href="https://www.youtube.com/@fmiindustries.1969">Youtube</a></div>
   </div>
   <div className="footerBase"><span>©2026 FMI, ALL RIGHTS RESERVED</span><span className="baseLinks"><a href='/terms-of-service'>TERMS OF SERVICE</a><a href='/privacy-policy'>PRIVACY POLICY</a></span></div>
  </footer>
 </main>;
}
