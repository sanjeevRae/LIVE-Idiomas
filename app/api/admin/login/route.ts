
import {NextRequest,NextResponse} from 'next/server';
import {dbQuery,isDbConfigured} from '../../../lib/db';
import {verifyPassword,signSession,isAuthConfigured,rateLimited,recordFail,clearFails,checkCsrf} from '../../../lib/auth';
export async function POST(req:NextRequest){
 const form=await req.formData();
 const ip=req.headers.get('x-forwarded-for')||'local';
 const back=(e:string)=>NextResponse.redirect(new URL('/admin/login?error='+e,req.url),303);
 if(!isDbConfigured()||!isAuthConfigured())return back('setup');
 if(!checkCsrf(form.get('csrf')))return back('csrf');
 if(rateLimited(ip))return back('rate');
 const email=String(form.get('email')||'').trim().toLowerCase();
 const rows=await dbQuery<any>('SELECT email,password_hash FROM admin_users WHERE email=?',[email]);
 if(!rows||!rows.length||!verifyPassword(String(form.get('password')||''),rows[0].password_hash)){recordFail(ip);return back('invalid');}
 clearFails(ip);
 const res=NextResponse.redirect(new URL('/admin',req.url),303);
 res.cookies.set('live_admin',signSession(email),{httpOnly:true,sameSite:'lax',path:'/',maxAge:7*24*3600,secure:process.env.NODE_ENV==='production'});
 return res;
}
