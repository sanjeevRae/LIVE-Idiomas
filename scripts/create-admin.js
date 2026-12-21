// Usage: ADMIN_EMAIL=you@mail.com ADMIN_PASSWORD=secret node scripts/create-admin.js
// Or: node scripts/create-admin.js you@mail.com secret
const crypto=require('crypto');
const mysql=require('mysql2/promise');
async function main(){
 const email=(process.argv[2]||process.env.ADMIN_EMAIL||'').trim().toLowerCase();
 const password=process.argv[3]||process.env.ADMIN_PASSWORD||'';
 if(!email||password.length<8){console.error('Need email and password (min 8 chars).');process.exit(1);}
 const salt=crypto.randomBytes(16).toString('hex');
 const hash=`scrypt:${salt}:${crypto.scryptSync(password,salt,64).toString('hex')}`;
 const conn=await mysql.createConnection({host:process.env.DB_HOST,port:Number(process.env.DB_PORT||3306),user:process.env.DB_USER,password:process.env.DB_PASSWORD,database:process.env.DB_NAME});
 await conn.query('INSERT INTO admin_users(email,password_hash) VALUES(?,?) ON DUPLICATE KEY UPDATE password_hash=VALUES(password_hash)',[email,hash]);
 console.log('Admin ready:',email);
 await conn.end();
}
main().catch(e=>{console.error(e.message);process.exit(1);});
