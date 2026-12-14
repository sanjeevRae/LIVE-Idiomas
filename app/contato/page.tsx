import {SiteHeader,SiteFooter,ChatBubble,InnerHero,WA} from '../components/chrome';
export const metadata={title:'Contato | LIVE Idiomas',description:'Escola 100% online. Nosso melhor canal de atendimento é o WhatsApp: +55 (61) 9 8311.3011.'};
export default function Page(){return <main>
 <SiteHeader active="Contato"/>
 <InnerHero eyebrow="Contato" title="Fale com a LIVE Idiomas." lead="A LIVE Idiomas é uma escola 100% online e nosso melhor canal de atendimento é o WhatsApp."/>
 <div className="wrap">
  <div className="contactGrid">
   <div className="tCard"><div className="tRole">WhatsApp</div><h2 style={{fontSize:26,margin:'14px 0'}}>+55 (61) 9 8311.3011</h2><p>Agende uma aula experimental, tire dúvidas sobre os cursos e encontre o formato ideal para o seu objetivo.</p><div style={{marginTop:24}}><a className="btn solid" href={WA} target="_blank" rel="noreferrer">CHAMAR NO WHATSAPP <span>◆</span></a></div></div>
   <div className="tCard"><div className="tRole">E-mail</div><h2 style={{fontSize:26,margin:'14px 0'}}>contato@liveidiomas.com.br</h2><p>Para propostas, parcerias e atendimento administrativo.</p><div style={{marginTop:24}}><a className="btn outline dark" href="mailto:contato@liveidiomas.com.br">ENVIAR E-MAIL <span>◆</span></a></div></div>
   <div className="tCard"><div className="tRole">Instagram</div><h2 style={{fontSize:26,margin:'14px 0'}}>@liveidiomas</h2><p>Acompanhe conteúdo, bastidores das aulas e novidades da escola.</p><div style={{marginTop:24}}><a className="btn outline dark" href="https://instagram.com/liveidiomas" target="_blank" rel="noreferrer">SEGUIR <span>◆</span></a></div></div>
  </div>
 </div>
 <SiteFooter/><ChatBubble/>
</main>;}
