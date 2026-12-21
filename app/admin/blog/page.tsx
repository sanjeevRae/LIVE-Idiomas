
import {redirect} from 'next/navigation';
import {currentAdmin,csrfToken} from '../../lib/auth';
import {dbQuery} from '../../lib/db';
export const dynamic='force-dynamic';
export default async function BlogAdmin({searchParams}:{searchParams:Promise<any>}){
 if(!await currentAdmin())redirect('/admin/login');
 const sp=await searchParams;
 const posts=await dbQuery<any>("SELECT id,slug,title,excerpt,body,image,author,DATE_FORMAT(published_at,'%Y-%m-%d') published_at,is_published FROM blog_posts ORDER BY id DESC")||[];
 const edit=posts.find((p:any)=>String(p.id)===String(sp.edit));
 const f=edit||{slug:'',title:'',excerpt:'',body:'',image:'',author:'Alexandre',published_at:'',is_published:1};
 return <div className="admWrap"><h1>Blog posts</h1>{sp.saved&&<div className="admMsg">Saved.</div>}
 <div className="admCard"><h2 style={{marginTop:0}}>{edit?'Edit post':'New post'}</h2>
 <form method="post" action="/api/admin/blog"><input type="hidden" name="csrf" value={csrfToken()}/>{edit&&<input type="hidden" name="id" value={edit.id}/>}
  <label>Title</label><input type="text" name="title" required defaultValue={f.title}/>
  <label>Slug (url)</label><input type="text" name="slug" required defaultValue={f.slug}/>
  <label>Excerpt</label><textarea name="excerpt" defaultValue={f.excerpt||''}/>
  <label>Body (blank line = new paragraph)</label><textarea className="big" name="body" defaultValue={f.body||''}/>
  <label>Image URL or path</label><input type="text" name="image" defaultValue={f.image||''}/>
  <label>Author</label><input type="text" name="author" defaultValue={f.author||''}/>
  <label>Published date</label><input type="text" name="published_at" placeholder="2026-12-21" defaultValue={f.published_at||''}/>
  <label><input type="checkbox" name="is_published" defaultChecked={!!f.is_published}/> Published</label>
  <div className="admRow" style={{marginTop:16}}><button className="admBtn" type="submit">Save post</button>{edit&&<a className="admBtn ghost" href="/admin/blog">Cancel</a>}</div>
 </form></div>
 {posts.map((p:any)=><div className="admCard" key={p.id}><b>{p.title}</b><p style={{color:'#667'}}>/blog/{p.slug} · {p.is_published?'Published':'Draft'}</p>
  <div className="admRow"><a className="admBtn blue" href={`/admin/blog?edit=${p.id}`}>Edit</a>
  <form method="post" action="/api/admin/blog"><input type="hidden" name="csrf" value={csrfToken()}/><input type="hidden" name="id" value={p.id}/><button className="admBtn ghost" name="action" value="toggle">{p.is_published?'Unpublish':'Publish'}</button></form>
  <form method="post" action="/api/admin/blog"><input type="hidden" name="csrf" value={csrfToken()}/><input type="hidden" name="id" value={p.id}/><button className="admBtn danger" name="action" value="delete">Delete</button></form></div></div>)}
 </div>;
}
