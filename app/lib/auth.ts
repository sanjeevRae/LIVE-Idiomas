import crypto from 'crypto';
import {cookies} from 'next/headers';
export function hashPassword(pw:string){const salt=crypto.randomBytes(16).toString('hex');const h=crypto.scryptSync(pw,salt,64).toString('hex');return `scrypt:${salt}:${h}`;}
export function verifyPassword(pw:string,stored:string){
 const parts=(stored||'').split(':'); if(parts.length!==3)return false;
 const h=crypto.scryptSync(pw,parts[1],64);
 return crypto.timingSafeEqual(h,Buffer.from(parts[2],'hex'));
}
function secret(){return process.env.AUTH_SECRET||'dev-secret-change-me';}
export function signSession(email:string){
 const payload=Buffer.from(JSON.stringify({email,exp:Date.now()+7*24*3600*1000})).toString('base64url');
 const sig=crypto.createHmac('sha256',secret()).update(payload).digest('base64url');
 return `${payload}.${sig}`;
}
export function verifySession(token?:string):string|null{
 if(!token)return null; const [payload,sig]=token.split('.'); if(!payload||!sig)return null;
 const expect=crypto.createHmac('sha256',secret()).update(payload).digest('base64url');
 if(sig.length!==expect.length||!crypto.timingSafeEqual(Buffer.from(sig),Buffer.from(expect)))return null;
 try{const d=JSON.parse(Buffer.from(payload,'base64url').toString());return d.exp>Date.now()?d.email:null;}catch{return null;}
}
export async function currentAdmin(){const c=await cookies();return verifySession(c.get('live_admin')?.value);}
export function csrfToken(){return crypto.createHmac('sha256',secret()).update('csrf').digest('hex').slice(0,32);}
export function checkCsrf(t:FormDataEntryValue|null){return t===csrfToken();}
const attempts=new Map<string,{n:number,until:number}>();
export function rateLimited(ip:string){const a=attempts.get(ip);return !!(a&&a.n>=5&&a.until>Date.now());}
export function recordFail(ip:string){const a=attempts.get(ip)||{n:0,until:0};a.n++;a.until=Date.now()+15*60*1000;attempts.set(ip,a);}
export function clearFails(ip:string){attempts.delete(ip);}
