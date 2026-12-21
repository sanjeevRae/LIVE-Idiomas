
import {NextRequest,NextResponse} from 'next/server';
import {dbExec} from '../../../lib/db';
import {currentAdmin,checkCsrf} from '../../../lib/auth';
export async function POST(req:NextRequest){
 if(!await currentAdmin())return NextResponse.redirect(new URL('/admin/login',req.url),303);
 const f=await req.formData(); if(!checkCsrf(f.get('csrf')))return new NextResponse('Bad CSRF',{status:403});
 const action=String(f.get('action')||'save');
 if(action==='delete')await dbExec('DELETE FROM blog_posts WHERE id=?',[f.get('id')]);
 else if(action==='toggle')await dbExec('UPDATE blog_posts SET is_published=1-is_published WHERE id=?',[f.get('id')]);
 else{
  const slug=String(f.get('slug')||'').trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const vals=[slug,f.get('title'),f.get('excerpt'),f.get('body'),f.get('image'),f.get('author')||'Alexandre',f.get('published_at')||null,f.get('is_published')?1:0];
  if(f.get('id'))await dbExec('UPDATE blog_posts SET slug=?,title=?,excerpt=?,body=?,image=?,author=?,published_at=?,is_published=? WHERE id=?',[...vals,f.get('id')]);
  else await dbExec('INSERT INTO blog_posts(slug,title,excerpt,body,image,author,published_at,is_published) VALUES(?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE title=VALUES(title),excerpt=VALUES(excerpt),body=VALUES(body),image=VALUES(image),author=VALUES(author),published_at=VALUES(published_at),is_published=VALUES(is_published)',vals);
 }
 return NextResponse.redirect(new URL('/admin/blog?saved=1',req.url),303);
}
