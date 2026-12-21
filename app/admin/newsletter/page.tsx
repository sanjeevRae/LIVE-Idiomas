
import {redirect} from 'next/navigation';
import {currentAdmin} from '../../lib/auth';
import {dbQuery} from '../../lib/db';
export const dynamic='force-dynamic';
export default async function NewsletterAdmin(){
 if(!await currentAdmin())redirect('/admin/login');
 const rows=await dbQuery<any>('SELECT email,DATE_FORMAT(created_at,"%d/%m/%Y %H:%i") created_at FROM newsletter_subscribers ORDER BY id DESC')||[];
 return <div className="admWrap"><h1>Newsletter subscribers ({rows.length})</h1>
 <div className="admCard">{rows.length?<table><thead><tr><th>Email</th><th>Date</th></tr></thead><tbody>{rows.map((r:any)=><tr key={r.email}><td>{r.email}</td><td>{r.created_at}</td></tr>)}</tbody></table>:<p>No subscribers yet.</p>}</div></div>;
}
