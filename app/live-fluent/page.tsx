import {SiteHeader,SiteFooter,ChatBubble,InnerHero,Faq,WA} from '../components/chrome';
export const metadata={title:'LIVE Fluent | LIVE Idiomas',description:'Conversas guiadas em inglês para destravar a fluência e a confiança.'};
export default function Page(){return <main>
 <SiteHeader active="Cursos"/>
 <InnerHero eyebrow="Cursos · Conversação" title="LIVE Fluent" lead="Para quem já possui conhecimento no idioma e deseja melhorar a fluência e a clareza ao se comunicar em inglês."/>
 <div className="wrap">
  <div className="prose"><p>O LIVE Fluent é voltado para quem já possui conhecimento no idioma e deseja melhorar a fluência e a clareza ao se comunicar em inglês. Com aulas focadas em temas específicos de interesse do aluno, o curso oferece conversas direcionadas e práticas que incentivam o uso do vocabulário e das expressões adequadas ao contexto.</p><p>Em cada encontro, o aluno é orientado por um dos nossos professores experientes, que guiam a conversa de forma descontraída e dinâmica, promovendo um ambiente ideal para a prática oral.</p><p>Esse formato oferece uma excelente oportunidade para desenvolver a confiança e a habilidade de se expressar em situações reais, especialmente com falantes nativos, seja para fins pessoais, acadêmicos ou profissionais.</p></div>
  <div className="detailGrid"><div className="detailCell"><h3>Formato</h3><p>Conversas guiadas por professor experiente</p></div><div className="detailCell"><h3>Temas</h3><p>De interesse do aluno</p></div><div className="detailCell"><h3>Para quem</h3><p>Quem já sabe inglês e quer fluência e confiança</p></div></div>
  <div style={{display:'flex',gap:14,flexWrap:'wrap'}}>
    <a className="btn solid" href={WA} target="_blank" rel="noreferrer">AGENDE UMA AULA EXPERIMENTAL <span>◆</span></a>
    <a className="btn outline dark" href="/cursos">TODOS OS CURSOS <span>◆</span></a>
  </div>
  <h2 style={{fontSize:36,fontWeight:400,margin:'72px 0 28px'}}>Perguntas frequentes</h2>
  <Faq/>
 </div>
 <SiteFooter/><ChatBubble/>
</main>;}
