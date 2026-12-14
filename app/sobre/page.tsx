import {SiteHeader,SiteFooter,ChatBubble,InnerHero,WA} from '../components/chrome';
export const metadata={title:'Sobre | LIVE Idiomas',description:'Fundada em 2016, em Brasília. Ensino de idiomas inovador, com participação ativa do aluno desde a primeira aula.'};
export default function Page(){return <main>
 <SiteHeader active="Sobre nós"/>
 <InnerHero eyebrow="Sobre nós" title="Aprender uma língua é experimentar o idioma na prática." lead="A LIVE Idiomas foi fundada em 2016, em Brasília, com o propósito de oferecer um ensino de idiomas inovador, promovendo a participação ativa do aluno desde a primeira aula."/>
 <div className="wrap">
  <div className="trustBar" style={{margin:0,marginBottom:64}}>
   <div><div className="trustNum">2016</div><div className="trustLabel">Fundada em Brasília</div></div>
   <div><div className="trustNum">2018</div><div className="trustLabel">Português para embaixadas</div></div>
   <div><div className="trustNum">100%</div><div className="trustLabel">Online, aulas ao vivo</div></div>
   <div><div className="trustNum">5</div><div className="trustLabel">Pilares da metodologia</div></div>
  </div>
  <div className="prose">
   <p>Acreditamos que aprender uma nova língua é muito mais do que estudar suas regras; é experimentar o idioma na prática e vivenciar a cultura que ele representa.</p>
   <p>Em 2018, nosso curso de português para estrangeiros ganhou grande expressão, passando a atender embaixadas como as de Mianmar, Vietnã, Filipinas e Camboja. Essa expansão reforçou nosso compromisso em oferecer uma metodologia de ensino imersiva e significativa, que facilita a comunicação e aproxima o aluno da língua de maneira natural e dinâmica.</p>
   <p>Na LIVE Idiomas, o aprendizado é uma jornada de descoberta e interação. Nossos alunos têm a oportunidade de conhecer o idioma a partir dos próprios falantes nativos, enriquecendo a compreensão linguística e cultural. Mais do que um curso, proporcionamos uma experiência única que transforma o aprendizado em uma ponte para novas conexões e vivências.</p>
   <h2>Nossa metodologia</h2>
   <p>A metodologia da LIVE Idiomas é focada na conversação e no uso prático do idioma desde o primeiro dia. Com um processo de imersão controlada, o aluno aprende através de interações reais e situações do cotidiano, seguindo as fases naturais de aprendizado.</p>
   <p>Cada aula é guiada pelos cinco pilares da nossa metodologia — interação real, relevância, segurança emocional, consciência linguística e consistência — garantindo aprendizado aplicado desde o primeiro dia.</p>
   <h2>Personalização</h2>
   <p>A LIVE proporciona um acompanhamento personalizado, explorando o potencial individual e direcionando cada aluno ao próximo nível de fluência. Aqui, você não é apenas mais um; seu desenvolvimento é prioridade, com temas que fazem sentido para você.</p>
  </div>
  <div style={{marginTop:40,display:'flex',gap:14,flexWrap:'wrap'}}>
    <a className="btn solid" href={WA} target="_blank" rel="noreferrer">AGENDE UMA AULA EXPERIMENTAL <span>◆</span></a>
    <a className="btn outline dark" href="/cursos">VER CURSOS <span>◆</span></a>
  </div>
 </div>
 <SiteFooter/><ChatBubble/>
</main>;}
