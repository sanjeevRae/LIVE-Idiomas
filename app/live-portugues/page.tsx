import {SiteHeader,SiteFooter,ChatBubble,InnerHero,Faq,WA} from '../components/chrome';
export const metadata={title:'Portuguese for Foreigners | LIVE Idiomas',description:'Private Portuguese lessons for foreigners, expats and diplomats in Brazil.'};
export default function Page(){return <main>
 <SiteHeader active="Cursos"/>
 <InnerHero eyebrow="Courses · Portuguese" title="Portuguese for Foreigners" lead="Tailored to each student’s personal language goals, with complete immersion and real-life interactions."/>
 <div className="wrap">
  <div className="prose"><p>The Portuguese for Foreigners course is tailored to meet each student’s personal language goals. Through private lessons, LIVE’s methodology provides a complete immersion experience, allowing students to develop their skills effectively with real-life interactions for natural communication in Portuguese.</p><p>The course is ideal for anyone looking to learn Portuguese with a focus on specific goals and real-life situations. Each class is carefully planned to meet the student’s unique needs, offering a personalized approach that facilitates natural language acquisition.</p><p>LIVE’s methodology provides full immersion in one-on-one sessions, allowing students to practice Portuguese through real interactions that foster authentic communication, guided by an experienced instructor at your pace and objectives.</p><p>Since 2018, our Portuguese course has served embassies including Myanmar, Vietnam, Philippines and Cambodia.</p></div>
  <div className="detailGrid"><div className="detailCell"><h3>Format</h3><p>Private one-on-one lessons</p></div><div className="detailCell"><h3>Method</h3><p>Controlled immersion, conversation from day one</p></div><div className="detailCell"><h3>For whom</h3><p>Foreigners, expats and diplomats in Brazil</p></div></div>
  <div style={{display:'flex',gap:14,flexWrap:'wrap'}}>
    <a className="btn solid" href={WA} target="_blank" rel="noreferrer">AGENDE UMA AULA EXPERIMENTAL <span>◆</span></a>
    <a className="btn outline dark" href="/cursos">TODOS OS CURSOS <span>◆</span></a>
  </div>
  <h2 style={{fontSize:36,fontWeight:400,margin:'72px 0 28px'}}>Perguntas frequentes</h2>
  <Faq/>
 </div>
 <SiteFooter/><ChatBubble/>
</main>;}
