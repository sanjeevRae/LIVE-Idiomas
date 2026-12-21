
import {redirect} from 'next/navigation';
import {currentAdmin,csrfToken} from '../../lib/auth';
import {dbQuery} from '../../lib/db';
export const dynamic='force-dynamic';
export default async function TestimonialsAdmin({searchParams}:{searchParams:Promise<any>}){
 if(!await currentAdmin())redirect('/admin/login');
 const sp=await searchParams;
 const rows=await dbQuery<any>('SELECT * FROM testimonials ORDER BY sort_order,id')||[];
 const edit=rows.find((r:any)=>String(r.id)===String(sp.edit));
 const f=edit||{name:'',role:'Aluno',quote:'',sort_order:rows.length,is_published:1};
 return <div className="admWrap"><h1>Testimonials</h1>{sp.saved&&<div className="admMsg">Saved.</div>}
 <div className="admCard"><h2 style={{marginTop:0}}>{edit?'Edit':'New'} testimonial</h2>
 <form method="post" action="/api/admin/testimonials"><input type="hidden" name="csrf" value={csrfToken()}/>{edit&&<input type="hidden" name="id" value={edit.id}/>}
  <label>Name</label><input type="text" name="name" required defaultValue={f.name}/>
  <label>Role</label><input type="text" name="role" defaultValue={f.role}/>
  <label>Quote</label><textarea name="quote" required defaultValue={f.quote}/>
  <label>Sort order</label><input type="number" name="sort_order" defaultValue={f.sort_order}/>
  <label><input type="checkbox" name="is_published" defaultChecked={!!f.is_published}/> Published</label>
  <div className="admRow" style={{marginTop:16}}><button className="admBtn" type="submit">Save</button>{edit&&<a className="admBtn ghost" href="/admin/testimonials">Cancel</a>}</div>
 </form></div>
 {rows.map((r:any)=><div className="admCard" key={r.id}><b>{r.name}</b> · {r.role} · {r.is_published?'Published':'Hidden'}<p>{r.quote}</p>
  <div className="admRow"><a className="admBtn blue" href={`/admin/testimonials?edit=${r.id}`}>Edit</a>
  <form method="post" action="/api/admin/testimonials"><input type="hidden" name="csrf" value={csrfToken()}/><input type="hidden" name="id" value={r.id}/><button className="admBtn ghost" name="action" value="toggle">{r.is_published?'Hide':'Show'}</button></form>
  <form method="post" action="/api/admin/testimonials"><input type="hidden" name="csrf" value={csrfToken()}/><input type="hidden" name="id" value={r.id}/><button className="admBtn danger" name="action" value="delete">Delete</button></form></div></div>)}
 </div>;
}
