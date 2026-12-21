
import {SiteHeader,SiteFooter,InnerHero,WA} from '../../components/chrome';
import {getBlogPost} from '../../lib/content';
import {notFound} from 'next/navigation';
export const dynamic='force-dynamic';
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const post=await getBlogPost(slug);
 return {title:post?`${post.title} | LIVE Idiomas`:'Blog | LIVE Idiomas',description:post?.excerpt||''};
}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const post=await getBlogPost(slug);
 if(!post) notFound();
 const blocks=post.body.split(/\n\s*\n/).filter(Boolean);
 return <main>
  <SiteHeader active="Blog"/>
  <InnerHero eyebrow={`Blog · ${post.author}${post.date?` · ${post.date}`:''}`} title={post.title}/>
  <div className="wrap">
   {post.image&&<img className="articleImg" src={post.image} alt=""/>}<div className="prose">{blocks.map((b,i)=><p key={i}>{b}</p>)}</div>
   <div style={{marginTop:48,display:'flex',gap:14,flexWrap:'wrap',maxWidth:860,marginLeft:'auto',marginRight:'auto'}}>
     <a className="btn solid" href={WA} target="_blank" rel="noreferrer">AGENDE UMA AULA EXPERIMENTAL <span>◆</span></a>
     <a className="btn outline dark" href="/blog">TODOS OS ARTIGOS <span>◆</span></a>
   </div>
  </div>
  <SiteFooter/>
 </main>;
}
