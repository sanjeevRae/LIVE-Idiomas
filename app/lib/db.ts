import mysql from 'mysql2/promise';
let pool:any=null;
export function isDbConfigured(){return !!(process.env.DB_HOST&&process.env.DB_USER&&process.env.DB_NAME);}
export function getPool(){
 if(!isDbConfigured())return null;
 if(!pool)pool=mysql.createPool({host:process.env.DB_HOST,port:Number(process.env.DB_PORT||3306),user:process.env.DB_USER,password:process.env.DB_PASSWORD||'',database:process.env.DB_NAME,connectionLimit:5,connectTimeout:4000});
 return pool;
}
export async function dbQuery<T=any>(sql:string,params:any[]=[]):Promise<T[]|null>{
 const p=getPool(); if(!p)return null;
 try{const [rows]=await p.query(sql,params);return rows as T[];}
 catch(e){console.error('[db]',(e as Error).message);return null;}
}
export async function dbExec(sql:string,params:any[]=[]):Promise<boolean>{
 const p=getPool(); if(!p)return false;
 try{await p.query(sql,params);return true;}
 catch(e){console.error('[db]',(e as Error).message);return false;}
}
