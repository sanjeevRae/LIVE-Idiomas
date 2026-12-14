import {SiteHeader,SiteFooter,InnerHero,WA} from '../../components/chrome';
import {POSTS,POST_IMAGES} from '../../blog-data';
import {notFound} from 'next/navigation';
export function generateStaticParams(){return POSTS.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const post=POSTS.find(p=>p.slug===slug);
 return {title:post?`${post.title} | LIVE Idiomas`:'Blog | LIVE Idiomas',description:post?.excerpt||''};
}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const post=POSTS.find(p=>p.slug===slug);
 if(!post) notFound();
 return <main>
  <SiteHeader active="Blog"/>
  <InnerHero eyebrow={`Blog · ${post.author}${post.date?` · ${post.date}`:''}`} title={post.title}/>
  <div className="wrap">
   <img className="articleImg" src={POST_IMAGES[post.slug]} alt=""/><div className="prose">{post.blocks.map((b,i)=><p key={i}>{b}</p>)}</div>
   <div style={{marginTop:48,display:'flex',gap:14,flexWrap:'wrap',maxWidth:860,marginLeft:'auto',marginRight:'auto'}}>
     <a className="btn solid" href={WA} target="_blank" rel="noreferrer">AGENDE UMA AULA EXPERIMENTAL <span>◆</span></a>
     <a className="btn outline dark" href="/blog">TODOS OS ARTIGOS <span>◆</span></a>
   </div>
  </div>
  <SiteFooter/>
 </main>;
}
