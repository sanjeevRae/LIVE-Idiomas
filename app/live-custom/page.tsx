import {SiteHeader,SiteFooter,ChatBubble,InnerHero,Faq,WA} from '../components/chrome';
export const metadata={title:'LIVE Custom | LIVE Idiomas',description:'Aulas particulares de inglês, personalizadas para os seus objetivos.'};
export default function Page(){return <main>
 <SiteHeader active="Cursos"/>
 <InnerHero eyebrow="Cursos · Inglês particular" title="LIVE Custom" lead="Uma experiência de aprendizado personalizada para atingir objetivos específicos com o inglês."/>
 <div className="wrap">
  <div className="prose"><p>O LIVE Custom é uma experiência de aprendizado personalizada, desenvolvida para aqueles que desejam atingir objetivos específicos com o inglês. Neste curso, o aluno participa de aulas particulares que proporcionam um ambiente de imersão completa, garantindo um progresso focado e alinhado às suas metas pessoais.</p><p>Durante as aulas, a metodologia LIVE utiliza interações reais que simulam situações do cotidiano, proporcionando ao aluno uma prática natural e significativa do idioma. Cada aula é adaptada para responder aos interesses e necessidades do estudante, seja para aprimoramento profissional, desenvolvimento acadêmico ou comunicação no dia a dia.</p><p>Com o LIVE Custom, o aluno recebe atenção exclusiva e conteúdo estruturado de forma personalizada, promovendo um aprendizado prático e eficaz.</p></div>
  <div className="detailGrid"><div className="detailCell"><h3>Formato</h3><p>Aulas particulares, imersão completa</p></div><div className="detailCell"><h3>Conteúdo</h3><p>Adaptado aos seus interesses e necessidades</p></div><div className="detailCell"><h3>Para quem</h3><p>Objetivos profissionais, acadêmicos ou pessoais</p></div></div>
  <div style={{display:'flex',gap:14,flexWrap:'wrap'}}>
    <a className="btn solid" href={WA} target="_blank" rel="noreferrer">AGENDE UMA AULA EXPERIMENTAL <span>◆</span></a>
    <a className="btn outline dark" href="/cursos">TODOS OS CURSOS <span>◆</span></a>
  </div>
  <h2 style={{fontSize:36,fontWeight:400,margin:'72px 0 28px'}}>Perguntas frequentes</h2>
  <Faq/>
 </div>
 <SiteFooter/><ChatBubble/>
</main>;}
