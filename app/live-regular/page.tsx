import {SiteHeader,SiteFooter,ChatBubble,InnerHero,Faq,WA} from '../components/chrome';
export const metadata={title:'LIVE Regular | LIVE Idiomas',description:'Aulas de inglês online ao vivo em turmas, pelo Google Meet. 1x2h ou 2x1h por semana.'};
export default function Page(){return <main>
 <SiteHeader active="Cursos"/>
 <InnerHero eyebrow="Cursos · Inglês em grupo" title="LIVE Regular" lead="Consistência e flexibilidade no aprendizado de inglês, com foco em conversação desde o início."/>
 <div className="wrap">
  <div className="prose"><p>O curso LIVE Regular é ideal para quem busca consistência e flexibilidade no aprendizado de inglês. As aulas são online e ao vivo, conduzidas pela plataforma Google Meet, garantindo interação direta entre alunos e professor.</p><p>Com turmas dinâmicas e ambiente de suporte, o curso permite escolher entre dois formatos: uma aula semanal de 2 horas ou duas aulas semanais de 1 hora. Essa estrutura flexível se adapta à rotina dos alunos, oferecendo uma abordagem gradual e completa ao idioma.</p><p>A metodologia promove a prática de conversação desde o início, permitindo que cada participante desenvolva habilidades linguísticas em um ambiente colaborativo e acolhedor, com foco na comunicação e compreensão.</p></div>
  <div className="detailGrid"><div className="detailCell"><h3>Formato</h3><p>Turmas online ao vivo, pelo Google Meet</p></div><div className="detailCell"><h3>Carga horária</h3><p>1 aula de 2 horas/semana ou 2 aulas de 1 hora/semana</p></div><div className="detailCell"><h3>Para quem</h3><p>Quem quer evoluir com qualidade, compromisso e rotina</p></div></div>
  <div style={{display:'flex',gap:14,flexWrap:'wrap'}}>
    <a className="btn solid" href={WA} target="_blank" rel="noreferrer">AGENDE UMA AULA EXPERIMENTAL <span>◆</span></a>
    <a className="btn outline dark" href="/cursos">TODOS OS CURSOS <span>◆</span></a>
  </div>
  <h2 style={{fontSize:36,fontWeight:400,margin:'72px 0 28px'}}>Perguntas frequentes</h2>
  <Faq/>
 </div>
 <SiteFooter/><ChatBubble/>
</main>;}
