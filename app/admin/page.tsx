
import {redirect} from 'next/navigation';
import {currentAdmin} from '../lib/auth';
import {dbQuery,isDbConfigured} from '../lib/db';
export const dynamic='force-dynamic';
export default async function Dashboard(){
 if(!await currentAdmin())redirect('/admin/login');
 const counts=await dbQuery<any>('SELECT (SELECT COUNT(*) FROM blog_posts) posts,(SELECT COUNT(*) FROM testimonials) testimonials,(SELECT COUNT(*) FROM newsletter_subscribers) subscribers');
 const c=counts&&counts[0];
 return <div className="admWrap"><h1>Dashboard</h1>
 {!isDbConfigured()&&<div className="admWarn">Database not configured. Site shows default content.</div>}
 <div className="admCard"><p>Blog posts: <b>{c?c.posts:'-'}</b> · Testimonials: <b>{c?c.testimonials:'-'}</b> · Newsletter subscribers: <b>{c?c.subscribers:'-'}</b></p>
 <div className="admRow"><a className="admBtn blue" href="/admin/content">Edit site content</a><a className="admBtn" href="/admin/blog">Blog posts</a><a className="admBtn ghost" href="/admin/testimonials">Testimonials</a></div></div></div>;
}
