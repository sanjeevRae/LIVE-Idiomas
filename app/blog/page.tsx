
import {SiteHeader,SiteFooter,InnerHero} from '../components/chrome';
import {getBlogPosts} from '../lib/content';
export const dynamic='force-dynamic';
export const metadata={title:'Blog | LIVE Idiomas',description:'Artigos sobre aprendizado de idiomas, imersão controlada e português para estrangeiros.'};
export default async function Page(){const posts=await getBlogPosts();return <main>
 <SiteHeader active="Blog"/>
 <InnerHero eyebrow="Blog" title="Aprender um idioma é muito mais que estudar." lead="Artigos sobre metodologia, imersão controlada, o papel do professor e português para estrangeiros." image="/images/blog-hero.png"/>
 <div className="wrap"><div className="blogGrid">
  {posts.map(p=><a className="blogCard" key={p.slug} href={`/blog/${p.slug}`}>
    {p.image&&<img className="blogImg" src={p.image} alt=""/>}<span className="blogMeta">{p.author}{p.date?` · ${p.date}`:''}</span>
    <h2>{p.title}</h2><p>{p.excerpt}</p>
    <span className="blogMeta" style={{marginTop:20,color:'var(--orange)'}}>LER ARTIGO ↗</span>
  </a>)}
 </div></div>
 <SiteFooter/>
</main>;}
