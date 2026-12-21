'use client';
import {useEffect,useRef,useState} from 'react';
import {SiteHeader,SiteFooter,Reveal,Faq,WA} from './components/chrome';

// TODO (image phase): hero image and dark-panel video are temporary placeholders from the design base.
const HERO='/images/hero-desktop.png';
const VIDEO='https://res.cloudinary.com/po8ts8cv/video/upload/v1797242904/test1.mp4';
const POSTER='https://res.cloudinary.com/po8ts8cv/image/upload/v1797246295/ig-thumbffdf.png';

const COURSES=[
 {objective:'Quero consistência em grupo',name:'LIVE Regular',href:'/live-regular',points:[
  ['Aulas online ao vivo','Realizadas pelo Google Meet, em turmas, com interação direta entre alunos e professor.'],
  ['Você escolhe o ritmo','Uma aula semanal de 2 horas ou duas aulas semanais de 1 hora cada.'],
  ['Conversação desde o início','Metodologia que favorece o aprendizado gradual e interativo, com foco em conversação.']]},
 {objective:'Quero aulas só para mim',name:'LIVE Custom',href:'/live-custom',points:[
  ['Aulas particulares','Imersão completa no idioma, com atenção exclusiva e conteúdo personalizado.'],
  ['Objetivos específicos','Aprimoramento profissional, desenvolvimento acadêmico ou comunicação no dia a dia.'],
  ['Interações reais','Situações do cotidiano que tornam a prática natural e significativa.']]},
 {objective:'Quero destravar a conversação',name:'LIVE Fluent',href:'/live-fluent',points:[
  ['Conversas guiadas','Temas de interesse do aluno, com orientação de um professor experiente.'],
  ['Clareza e confiança','Ambiente descontraído e dinâmico para se expressar com mais naturalidade.'],
  ['Para falar com nativos','Prática oral focada em situações reais, pessoais, acadêmicas ou profissionais.']]},
 {objective:'I need Portuguese for life in Brazil',name:'Português para Estrangeiros',href:'/live-portugues',points:[
  ['Private lessons','Tailored to each student’s personal language goals, at your own pace.'],
  ['Complete immersion','Real-life interactions for natural communication in Portuguese.'],
  ['For expats and diplomats','Serving embassies since 2018, including Myanmar, Vietnam, Philippines and Cambodia.']]},
];
const TESTIMONIALS=[
 ['Minha jornada com a Live Idiomas começou por indicação de uma colega de trabalho. Atualmente, estou no segundo semestre do nível "Midway" (equivalente ao intermediário) e tive a oportunidade de apresentar um trabalho científico em um congresso internacional. O número reduzido de alunos por turma fez toda a diferença.','Francisco Alisson','Aluno'],
 ['Minha experiência com a Live tem sido excelente. A equipe foi sempre muito prestativa e acolhedora. A minha professora, a Mich, sempre foi um amor de pessoa, o que tornou a prática do inglês algo ainda mais leve e divertido!','Sara','Aluna'],
 ['Nunca consegui chegar a esse nível de entender e falar inglês em toda a minha vida.','Simone','Aluna'],
 ['Sempre quis aprender inglês, e tentei várias vezes. Mas só na LIVE consegui dar passos largos rumo ao inglês! Não apenas pela técnica que utilizam, mas pela amizade e cuidado que facilmente é percebido.','Fernando','Aluno'],
 ['A LIVE Idiomas me proporciona uma interação real com nativos e uma interação direta com o idioma desde o início do curso.','Daniel De Aguiar','Aluno'],
 ['Falar ingles sempre foi um dos meus sonhos e objetivos. Na live encontrei uma escola com boa didática e atenta as minhas necessidades. Obrigada Live idiomas e professora Thaís!','Isabelle','Aluna'],
];

export default function Page(){
 const [cms,setCms]=useState<any>(null);
 useEffect(()=>{fetch('/api/public/content').then(r=>r.json()).then(setCms).catch(()=>{});},[]);
 const C=cms?.content||{}; const testimonials=cms?.testimonials?.length?cms.testimonials.map((t:any)=>[t.quote,t.name,t.role]):TESTIMONIALS;
 const [active,setActive]=useState(0); const [tapped,setTapped]=useState(true); const [playing,setPlaying]=useState(false);
 const m=COURSES[active];
 const detail=(c:typeof COURSES[0])=><div className="accDetail" key={c.name}>
   {c.points.map(([t,d])=><div className="point" key={t}><span className="diamond">◆</span><div><h3>{t}</h3><p>{d}</p></div></div>)}
   <div className="accButtons" style={{marginTop:40}}>
     <a className="btn solid" href={c.href}>{c.name.toUpperCase()} <span>◆</span></a>
     <a className="btn outline dark" href="/cursos">TODOS OS CURSOS <span>◆</span></a>
   </div>
 </div>;
 return <main>
  <SiteHeader/>
  <section className="hero">
   {/* eslint-disable-next-line @next/next/no-img-element */}
   <picture><source media="(max-width:900px)" srcSet="/images/mobile.png"/><img src={C.hero_image||HERO} alt=""/></picture>
   <div className="heroShade"/>
   <div className="heroInner">
    <h1>{C.hero_title||<>Use o inglês para<br/>ampliar sua presença<br/>no mundo</>}</h1>
    <div className="heroSide">
     <p>{C.hero_text||'Na LIVE Idiomas, você desenvolve inglês para agir, se conectar e conquistar oportunidades, não apenas para estudar.'}</p>
     <div className="heroBtns">
       <a className="btn solid" href={WA} target="_blank" rel="noreferrer">AGENDE UMA AULA EXPERIMENTAL <span>◆</span></a>
       <a className="btn outline light" href="#cursos">VER CURSOS <span>◆</span></a>
     </div>
    </div>
   </div>
  </section>

  <div className="trustBar" aria-label="Prova social">
   <div><div className="trustNum">2016</div><div className="trustLabel">Fundada em Brasília</div></div>
   <div><div className="trustNum">2018</div><div className="trustLabel">Português para embaixadas</div></div>
   <div><div className="trustNum">100%</div><div className="trustLabel">Aulas ao vivo</div></div>
   <div><div className="trustNum">Turmas</div><div className="trustLabel">Foco em conversação</div></div>
  </div>

  <section className="materials" id="cursos">
   <p className="eyebrow center">NOSSOS CURSOS</p>
   <Reveal text="Qual é o seu objetivo?" className="center"/>
   <div className="panel accPanel" style={{minHeight:0}}>
    <div className={"accList "+(tapped?"tapped":"")}>
     {COURSES.map((c,i)=><div key={c.name} className="accItem">
       <button className={'accRow '+(active===i?'active':'')} onClick={()=>{setActive(i);setTapped(true)}}>
        <span>{c.objective}{c.name.startsWith('Português')&&<span className="rowTag">Português para estrangeiros</span>}</span>
        <span className="circle"><span className="deskIcon">{active===i?'−':'+'}</span><span className="mobIcon">{tapped&&active===i?'−':'+'}</span></span>
       </button>
       {tapped&&active===i&&<div className="mobileDetail">{detail(c)}</div>}
     </div>)}
     <p className="accHelp">Não sabe qual formato combina com você? Fale com a gente no <a href={WA} target="_blank" rel="noreferrer">WhatsApp</a> e a gente indica o caminho certo para o seu momento.</p>
    </div>
    <div className="deskDetail">{detail(m)}</div>
   </div>
  </section>

  <section className="secWrap" style={{paddingTop:8}}>
   <div className="secHead">
     <p className="eyebrow">COMO FUNCIONA</p>
     <Reveal text="Inglês vivido na prática, desde a primeira aula."/>
     <p>Cada aula é guiada pelos cinco pilares da nossa metodologia, garantindo aprendizado aplicado desde o primeiro dia. Aqui, o erro é parte do processo.</p>
     <div className="pillars">{['Interação real','Relevância','Segurança emocional','Consciência linguística','Consistência'].map(p=><span key={p}>{p}</span>)}</div>
   </div>
   <div className="steps">
    <div className="step"><h3>Conversação desde o início</h3><p>Imersão controlada: você aprende em situações reais e do cotidiano, seguindo as fases naturais de aprendizado, sem foco exclusivo em regras gramaticais.</p></div>
    <div className="step"><h3>Aulas ao vivo, do seu jeito</h3><p>Turmas em grupo, aulas particulares ou conversas guiadas. Cada turma respeita o seu momento, o seu ritmo e os seus objetivos.</p></div>
    <div className="step"><h3>Acompanhamento até a fluência</h3><p>Atendimento personalizado e acompanhamento contínuo para explorar o seu potencial e alcançar o próximo nível de fluência, com confiança.</p></div>
   </div>
  </section>

  <section className="industryWrap">
   <div className="industry">
    <video src={VIDEO} poster={POSTER} autoPlay muted loop playsInline/>
    <div className="industryShade"/>
    <h2>LIVE<br/>Experience</h2>
    <div className="industryRows">
     {[['Grupo gratuito de inglês no WhatsApp'],['Conteúdo gratuito e desafios semanais'],['Comunidade leve e acolhedora']].map(([t])=>
      <a key={t} href="/live-experience"><span>{t}</span><span className="disc">◆</span></a>)}
     <a href="/live-experience"><span><b>Entrar no LIVE Experience</b></span><span className="disc">◆</span></a>
    </div>
   </div>
  </section>

  <section className="secWrap igSection">
   <div className="secHead">
     <p className="eyebrow">POR QUE A LIVE</p>
     <Reveal text="Why choose LIVE Idiomas?"/>
     <p>Inglês online com foco em conversação. Fale desde a primeira aula, com pessoas de todo o mundo, do básico à fluência.</p>
   </div>
   <div className="igCard">
    <div className="igMain">
     {playing?
      <>
       <video className="igVideo" src="https://res.cloudinary.com/po8ts8cv/video/upload/v1797239085/Tudo_come%C3%A7ou_com_um_pedido_E_n%C3%A3o_n%C3%A3o_foi_o_pedido_de_casamento_Em_2016_o_Alexandre_voltou.mp4" poster="https://res.cloudinary.com/po8ts8cv/image/upload/v1797246295/ig-thumbffdf.png" autoPlay controls playsInline onClick={e=>{const v=e.currentTarget;v.paused?v.play():v.pause();}}/>
      </>:
      <button className="igThumb" onClick={()=>setPlaying(true)} aria-label="Assistir ao vídeo da LIVE Idiomas">
       {/* eslint-disable-next-line @next/next/no-img-element */}
       <img src="https://res.cloudinary.com/po8ts8cv/image/upload/v1797246295/ig-thumbffdf.png" alt="Alexandre e a equipe LIVE Idiomas"/>
       <span className="igPlayCenter">▶</span>
       <span className="igCaptionBar">Tudo começou com um pedido.</span>
      </button>}
    </div>
    <div className="igSide">
     <div className="igHead">
      <span className="igStack">
       {/* eslint-disable-next-line @next/next/no-img-element */}
       <img className="igStackBack" src="/images/ig-main.jpg" alt=""/>
       {/* eslint-disable-next-line @next/next/no-img-element */}
       <img className="igStackFront" src="/images/ig-avatar.jpg?v=2" alt="LIVE Idiomas"/>
      </span>
      <div className="igWho"><b>liveidiomas <span className="igAnd">and 2 others</span></b><span>Original audio</span></div>
      <span className="igDots">•••</span>
     </div>
     <div className="igBody igScroll">
      <div className="igCaption">
       {/* eslint-disable-next-line @next/next/no-img-element */}
       <img className="igAvatarImg" src="/images/ig-avatar.jpg?v=2" alt=""/>
       <div>
        <p><b>liveidiomas</b> <span className="igTime">5w</span></p>
        <p>Tudo começou com um pedido... 💛</p>
        <p>(E não, não foi o pedido de casamento 😅)</p>
        <p>Em 2016, o Alexandre voltou ao Brasil depois de mais de 2 anos fora. E várias pessoas pediram: “me ensina inglês?”</p>
        <p>Elas confiavam na vivência dele lá fora e na experiência com linguistas renomados.</p>
        <p>Elas já tinham percebido: fluência vai além de decorar regras. É viver o idioma, com conversação desde a primeira aula, turmas reduzidas e acompanhamento personalizado.</p>
        <p>Desde 2018, também ensinamos português para equipes de embaixadas. Do básico à fluência, com pessoas de todo o mundo.</p>
        <p className="igTags">#InglêsDeConversação #LIVEIdiomas #Fluência</p>
       </div>
      </div>
     </div>
     <div className="igActions">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 21s-7.5-4.6-9.7-9.2C.7 8.4 2.6 5 6 5c2 0 3.4 1.1 6 3.6C14.6 6.1 16 5 18 5c3.4 0 5.3 3.4 3.7 6.8C19.5 16.4 12 21 12 21Z"/></svg><span className="igCount">42</span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12Z"/></svg><span className="igCount">6</span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z"/></svg>
      <svg className="igSave" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 3h12v18l-6-4.5L6 21V3Z"/></svg>
     </div>
     <p className="igDate igDateExact">November 3</p>
     <a className="igLogin" href="https://www.instagram.com/liveidiomas" target="_blank" rel="noreferrer"><span>Log in</span> to like or comment.</a>
    </div>
   </div>
   <p className="igMore">Mais da LIVE no Instagram</p>
   <div className="igGrid igGrid4">
    {[['/images/ig-post1.png','Viver o inglês','O que mudou depois que eles começaram','https://www.instagram.com/liveidiomas/p/DaoDBq2GRDR/'],['/images/ig-post2.png','Família Bilíngue','Inglês leve, natural e diário','https://www.instagram.com/liveidiomas/p/DRmuEW4EXJw/'],['/images/ig-post3.png','Escambo de Línguas','O encontro intercultural da LIVE','https://www.instagram.com/liveidiomas/p/Dgk74wtG7BA/'],['/images/ig-post4.png','Família Bilíngue','Eu cresci na igreja do pastor americano','https://www.instagram.com/sahraamaral/reel/Df2AKX7h1F_/']].map(([src,t,d,h])=>
     <a className="igTile" key={h} href={h} target="_blank" rel="noreferrer">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={t}/><span className="igTileText"><b>{t}</b><small>{d}</small></span>
     </a>)}
   </div>
  </section>

  <section className="secWrap" style={{paddingTop:8}}>
   <div className="secHead">
     <p className="eyebrow">DEPOIMENTOS</p>
     <Reveal text="Experiências reais de quem estuda na LIVE."/><p className="secSub">Histórias de alunos de verdade compartilhando suas conquistas</p>
   </div>
   <div className="cards3">
    {testimonials.map(([q,n,r]:any)=><div className="tCard" key={n}>
      <div className="tQuote">“</div><p>"{q}"</p>
      <div className="tFoot">
       <span className="tWho"><span className="tName">{n}</span><span className="tRole">{r.toUpperCase()}</span></span>
      </div></div>)}
   </div>
  </section>

  <section className="secWrap" style={{paddingTop:8}}>
   <div className="secHead">
     <p className="eyebrow">PERGUNTAS FREQUENTES</p>
     <Reveal text="Dúvidas frequentes, respostas diretas."/>
   </div>
   <Faq/>
   <div style={{marginTop:36,display:'flex',gap:14,flexWrap:'wrap'}}>
     <a className="btn solid" href={WA} target="_blank" rel="noreferrer">FALAR NO WHATSAPP <span>◆</span></a>
     <a className="btn outline dark" href="/contato">CONTATO <span>◆</span></a>
   </div>
  </section>

  <SiteFooter/>
  
 </main>;
}
