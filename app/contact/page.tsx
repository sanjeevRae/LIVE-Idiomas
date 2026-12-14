'use client';
import {SiteHeader,SiteFooter} from '../components/chrome';
import '../about.css';

const FIELDS:[string,string,string,boolean][]=[
 ['FIRST NAME','firstName','text',true],['LAST NAME','lastName','text',true],
 ['EMAIL','email','email',true],['PHONE NUMBER','phone','text',false],
];
export default function Page(){return <main>
 <SiteHeader active="Contact Us"/>
 <section className="a-contactHero"><div className="wrap">
  <h1>Contact</h1><div className="a-rule"/>
  <p className="intro">Innovation drives us. For 55+ years, our US facilities have led high-temperature materials and composites for extreme environments.</p>
 </div></section>
 <section className="a-contactSec"><div className="a-contactPanel">
  <div>
   <p className="eyebrow2">SEND A MESSAGE</p>
   <h2 className="h2bold">Tell us about your project.</h2>
   <form className="a-formGrid" onSubmit={e=>e.preventDefault()}>
    {FIELDS.map(([label,name,type,req])=>
     <div className="a-f" key={name}><label htmlFor={name}>{label}{req&&<> <i>*</i></>}</label>
      <input id={name} name={name} type={type}/></div>)}
    <div className="a-f full"><label htmlFor="company">COMPANY NAME <i>*</i></label>
     <input id="company" name="company" type="text"/></div>
    <div className="a-f full"><label htmlFor="message">MESSAGE <i>*</i></label>
     <textarea id="message" name="message"/></div>
    <div className="a-f full"><label>CAPTCHA <i>*</i></label><div className="a-captchaBox"/></div>
    <div className="full"><button type="submit" className="btn solid a-formSubmit">SUBMIT <span>◆</span></button></div>
   </form>
  </div>
  <aside className="a-contactSide">
   <p className="lab">ADDRESS</p>
   <a href="https://maps.app.goo.gl/cP2Jh88iwFHkcbiDA">3380 Old Lexington Road, Winston-Salem, NC 27107</a>
   <p className="lab">EMAIL</p>
   <a href="mailto:info@fmi-industries.com">info@fmi-industries.com</a>
  </aside>
 </div></section>
 <SiteFooter/></main>}
