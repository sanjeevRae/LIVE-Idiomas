'use client';
import {createContext,useContext,useEffect,useState} from 'react';
import {NextIntlClientProvider} from 'next-intl';
import en from '../messages/en.json';
const dict=(en as any).ui as Record<string,string>;
const ORIGINALS=new WeakMap<Text,string>();
const Ctx=createContext<{locale:string,setLocale:(l:string)=>void}>({locale:'pt',setLocale:()=>{}});
export const useLocale=()=>useContext(Ctx);
export function I18nProvider({children}:{children:React.ReactNode}){
 const [locale,setLocaleState]=useState('pt');
 useEffect(()=>{const saved=localStorage.getItem('live-locale');if(saved)setLocaleState(saved);},[]);
 const setLocale=(l:string)=>{localStorage.setItem('live-locale',l);setLocaleState(l);};
 useEffect(()=>{
  document.documentElement.lang=locale==='en'?'en':'pt-BR';
  const originals=ORIGINALS;
  const translate=()=>{
   const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
   let node:Node|null;
   while(node=walker.nextNode()){
    const text=node as Text;
    if(!originals.has(text))originals.set(text,text.nodeValue||'');
    const orig=originals.get(text)||'';
    const trimmed=orig.trim();
    if(locale==='en'&&dict[trimmed])text.nodeValue=orig.replace(trimmed,dict[trimmed]);
    else if(locale==='pt')text.nodeValue=orig;
   }
   document.querySelectorAll('input[placeholder]').forEach(el=>{
    const input=el as HTMLInputElement;
    if(!input.dataset.ptPlaceholder)input.dataset.ptPlaceholder=input.placeholder;
    input.placeholder=locale==='en'?(dict[input.dataset.ptPlaceholder]||input.placeholder):input.dataset.ptPlaceholder;
   });
  };
  translate();
  const obs=new MutationObserver(()=>translate());
  obs.observe(document.body,{childList:true,subtree:true});
  return ()=>obs.disconnect();
 },[locale]);
 return <Ctx.Provider value={{locale,setLocale}}>
  <NextIntlClientProvider locale={locale} messages={locale==='en'?en:{}}>{children}</NextIntlClientProvider>
 </Ctx.Provider>;
}
