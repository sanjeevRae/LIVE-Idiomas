
import {NextRequest,NextResponse} from 'next/server';
import {dbExec} from '../../../lib/db';
import {currentAdmin,checkCsrf} from '../../../lib/auth';
import {DEFAULT_CONTENT} from '../../../lib/content';
export async function POST(req:NextRequest){
 if(!await currentAdmin())return NextResponse.redirect(new URL('/admin/login',req.url),303);
 const form=await req.formData(); if(!checkCsrf(form.get('csrf')))return new NextResponse('Bad CSRF',{status:403});
 for(const key of Object.keys(DEFAULT_CONTENT)){
  const v=form.get(key); if(v!==null)await dbExec('INSERT INTO site_content(content_key,content_value) VALUES(?,?) ON DUPLICATE KEY UPDATE content_value=VALUES(content_value)',[key,JSON.stringify(String(v))]);
 }
 return NextResponse.redirect(new URL('/admin/content?saved=1',req.url),303);
}
