'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
export default function ScrollReveal(){
 const path=usePathname();
 useEffect(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const sel='section:not(.hero):not(.innerHero), .blogCard, .tCard, .courseCard, .faqItem, .igTile, .pillar, .stepCard';
  const els=[...document.querySelectorAll<HTMLElement>(sel)].filter(el=>!el.closest('footer'));
  els.forEach((el,i)=>{el.classList.add('aos');el.style.transitionDelay=`${Math.min((i%4)*70,280)}ms`;});
  const obs=new IntersectionObserver(entries=>{
   entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('aos-in');obs.unobserve(e.target);}});
  },{threshold:0.12,rootMargin:'0px 0px -40px 0px'});
  els.forEach(el=>obs.observe(el));
  return ()=>obs.disconnect();
 },[path]);
 return null;
}
