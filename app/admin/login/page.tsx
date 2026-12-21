
import {csrfToken,isAuthConfigured} from '../../lib/auth';
import {isDbConfigured} from '../../lib/db';
export const dynamic='force-dynamic';
export default async function Login({searchParams}:{searchParams:Promise<any>}){
 const sp=await searchParams;
 const msgs:any={invalid:'Wrong email or password.',rate:'Too many tries. Wait 15 minutes.',setup:'Admin not set up yet. Set the database and a 32+ character AUTH_SECRET. Follow ADMIN-SETUP.md.',csrf:'Session expired. Try again.'};
 return <div className="admWrap"><div className="loginBox">
  <h1>Admin login</h1>
  {(!isDbConfigured()||!isAuthConfigured())&&<div className="admWarn">Admin not configured yet. Set the database and a 32+ character AUTH_SECRET. Public site works with default content. Follow ADMIN-SETUP.md.</div>}
  {sp.error&&<div className="admWarn">{msgs[sp.error]||'Login failed.'}</div>}
  <form method="post" action="/api/admin/login">
   <input type="hidden" name="csrf" value={csrfToken()}/>
   <label>Email</label><input type="email" name="email" required/>
   <label>Password</label><input type="password" name="password" required/>
   <div style={{marginTop:20}}><button className="admBtn" type="submit">Login</button></div>
  </form></div></div>;
}
