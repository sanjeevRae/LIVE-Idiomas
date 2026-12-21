
import {NextRequest,NextResponse} from 'next/server';
import {dbExec,isDbConfigured} from '../../lib/db';
export async function POST(req:NextRequest){
 const {email}=await req.json().catch(()=>({email:''}));
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email||'')))return NextResponse.json({ok:false,error:'invalid'},{status:400});
 if(!isDbConfigured())return NextResponse.json({ok:false,error:'setup'},{status:503});
 const ok=await dbExec('INSERT IGNORE INTO newsletter_subscribers(email) VALUES(?)',[String(email).trim().toLowerCase()]);
 return NextResponse.json({ok,error:ok?undefined:'db'},{status:ok?200:503});
}
