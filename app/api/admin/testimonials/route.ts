
import {NextRequest,NextResponse} from 'next/server';
import {dbExec} from '../../../lib/db';
import {currentAdmin,checkCsrf} from '../../../lib/auth';
export async function POST(req:NextRequest){
 if(!await currentAdmin())return NextResponse.redirect(new URL('/admin/login',req.url),303);
 const f=await req.formData(); if(!checkCsrf(f.get('csrf')))return new NextResponse('Bad CSRF',{status:403});
 const action=String(f.get('action')||'save');
 if(action==='delete')await dbExec('DELETE FROM testimonials WHERE id=?',[f.get('id')]);
 else if(action==='toggle')await dbExec('UPDATE testimonials SET is_published=1-is_published WHERE id=?',[f.get('id')]);
 else{
  const vals=[f.get('name'),f.get('role'),f.get('quote'),Number(f.get('sort_order')||0),f.get('is_published')?1:0];
  if(f.get('id'))await dbExec('UPDATE testimonials SET name=?,role=?,quote=?,sort_order=?,is_published=? WHERE id=?',[...vals,f.get('id')]);
  else await dbExec('INSERT INTO testimonials(name,role,quote,sort_order,is_published) VALUES(?,?,?,?,?)',vals);
 }
 return NextResponse.redirect(new URL('/admin/testimonials?saved=1',req.url),303);
}
