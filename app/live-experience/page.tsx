import {SiteHeader,SiteFooter,ChatBubble,InnerHero} from '../components/chrome';
export const metadata={title:'LIVE Experience | LIVE Idiomas',description:'O grupo gratuito de inglês no WhatsApp: prática real, conteúdo semanal e desafios guiados.'};
const JOIN='https://chat.whatsapp.com/LJgaJ0PbGiy3uRQTJeXxhF';
export default function Page(){return <main>
 <SiteHeader active="Cursos"/>
 <InnerHero eyebrow="LIVE Experience" title="O grupo gratuito de inglês." lead="Um espaço para praticar inglês de forma leve e real. Contato direto com o idioma, no seu ritmo e em comunidade."/>
 <div className="wrap">
  <div className="prose"><p>Grupo no WhatsApp • Gratuito • Você pode sair quando quiser</p></div>
  <h2 style={{fontSize:34,fontWeight:400,margin:'36px 0 24px'}}>O que você encontra no LIVE Experience</h2>
  <div className="courseRows">
   {['Prática real de inglês','Conteúdo gratuito semanal','Desafios semanais guiados','Comunidade leve e acolhedora','Acesso a oportunidades LIVE','Acesso a eventos internacionais'].map((t,i)=>
    <div className="courseRow" key={t}><span className="num">0{i+1}</span><div><h2 style={{fontSize:24}}>{t}</h2></div><span className="circle">✓</span></div>)}
  </div>
  <div style={{marginTop:40}}><a className="btn solid" href={JOIN} target="_blank" rel="noreferrer">ENTRAR NO LIVE EXPERIENCE <span>◆</span></a></div>
 </div>
 <SiteFooter/><ChatBubble/>
</main>;}
