
import {redirect} from 'next/navigation';
import {currentAdmin,csrfToken} from '../../lib/auth';
import {getSiteContent} from '../../lib/content';
export const dynamic='force-dynamic';
const GROUPS:[string,string[]][]=[['Hero',['hero_title','hero_text','hero_image']],['Contact',['whatsapp','whatsapp_label','email','instagram']],['Footer and newsletter',['footer_cta','footer_text','newsletter_title','newsletter_text']]];
export default async function ContentPage({searchParams}:{searchParams:Promise<any>}){
 if(!await currentAdmin())redirect('/admin/login');
 const sp=await searchParams; const c=await getSiteContent();
 return <div className="admWrap"><h1>Site content</h1>{sp.saved&&<div className="admMsg">Saved. Public site updated.</div>}
 <form method="post" action="/api/admin/content"><input type="hidden" name="csrf" value={csrfToken()}/>
 {GROUPS.map(([g,keys])=><div className="admCard" key={g}><h2 style={{marginTop:0}}>{g}</h2>
  {keys.map(k=><div key={k}><label>{k.replace(/_/g,' ')}</label>{k.includes('text')?<textarea name={k} defaultValue={c[k]}/>:<input type="text" name={k} defaultValue={c[k]}/>}</div>)}
 </div>)}
 <button className="admBtn" type="submit">Save content</button></form></div>;
}
