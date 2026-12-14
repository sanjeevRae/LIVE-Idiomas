import {SiteHeader,SiteFooter,ChatBubble,InnerHero,Faq,WA} from '../components/chrome';
export const metadata={title:'Cursos | LIVE Idiomas',description:'Inglês inovador e eficiente que acelera o aprendizado. LIVE Regular, Custom, Fluent e Português para Estrangeiros.'};
const ROWS=[
 ['01','LIVE Regular','Aulas online ao vivo pelo Google Meet, em turmas. Uma aula semanal de 2 horas ou duas aulas semanais de 1 hora, com foco em conversação.','/live-regular'],
 ['02','LIVE Custom','Aulas particulares com imersão completa e conteúdo adaptado aos seus objetivos específicos.','/live-custom'],
 ['03','LIVE Fluent','Conversas guiadas em temas do seu interesse para destravar a fluência, a clareza e a confiança.','/live-fluent'],
 ['04','Português para Estrangeiros','Private Portuguese lessons with complete immersion and real-life interactions for natural communication.','/live-portugues'],
 ['05','LIVE Experience','O grupo gratuito de inglês no WhatsApp: prática real, conteúdo semanal e desafios guiados.','/live-experience'],
];
export default function Page(){return <main>
 <SiteHeader active="Cursos"/>
 <InnerHero eyebrow="Nossos cursos" title="Inglês inovador e eficiente que acelera o aprendizado." lead="Na LIVE Idiomas, as aulas LIVE são encontros que conectam pessoas ao idioma de forma real e significativa, respeitando o momento, o ritmo e os objetivos de cada aluno."/>
 <div className="wrap">
  <div className="courseRows">{ROWS.map(([n,t,d,h])=><a className="courseRow" key={n} href={h}>
    <span className="num">{n}</span><div><h2>{t}</h2><p>{d}</p></div><span className="circle">↗</span></a>)}</div>
  <div className="prose" style={{marginTop:64}}>
   <p>Desde o início, o inglês é vivido na prática. Conversação, trocas reais e situações do dia a dia fazem parte das aulas LIVE para que o aluno ganhe confiança, se solte e perceba que fluência não acontece de uma vez — ela se constrói, aos poucos, em movimento.</p>
   <p>Oferecemos diferentes formatos de aulas LIVE, como turmas em grupo, aulas particulares e programas personalizados. Assim, cada aluno encontra o espaço que mais combina com seus objetivos, seja destravar a fala, ampliar vocabulário ou se sentir mais seguro para desafios profissionais e pessoais.</p>
   <p>Mais do que aprender inglês, aqui o aluno cria uma relação com o idioma, em um ambiente acolhedor, colaborativo e humano, onde errar faz parte do processo e cada conquista é celebrada.</p>
  </div>
  <h2 style={{fontSize:36,fontWeight:400,margin:'64px 0 28px'}}>Perguntas frequentes</h2>
  <Faq/>
  <div style={{marginTop:36}}><a className="btn solid" href={WA} target="_blank" rel="noreferrer">AGENDE UMA AULA EXPERIMENTAL <span>◆</span></a></div>
 </div>
 <SiteFooter/><ChatBubble/>
</main>;}
