
import './admin.css';
import {currentAdmin} from '../lib/auth';
export const dynamic='force-dynamic';
export default async function AdminLayout({children}:{children:React.ReactNode}){
 const admin=await currentAdmin();
 return <div className="adm">
  <div className="admTop"><b>LIVE Idiomas Admin</b>
   {admin&&<><a href="/admin">Dashboard</a><a href="/admin/content">Site content</a><a href="/admin/blog">Blog</a><a href="/admin/testimonials">Testimonials</a><a href="/admin/newsletter">Newsletter</a><a href="/">View site</a>
   <form method="post" action="/api/admin/logout" style={{marginLeft:'auto'}}><button className="admBtn ghost" type="submit">Logout</button></form></>}
  </div>{children}</div>;
}
