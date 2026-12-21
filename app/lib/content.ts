import {dbQuery} from './db';
import {POSTS,POST_IMAGES} from '../blog-data';
export const DEFAULT_CONTENT:Record<string,string>={
 hero_title:'Use o inglês para ampliar sua presença no mundo',
 hero_text:'Na LIVE Idiomas, você desenvolve inglês para agir, se conectar e conquistar oportunidades, não apenas para estudar.',
 hero_image:'/images/hero-desktop.png',
 whatsapp:'https://wa.me/5561983113011',
 whatsapp_label:'WhatsApp: 61 9 8311.3011',
 email:'contato@liveidiomas.com.br',
 instagram:'https://instagram.com/liveidiomas',
 footer_text:'Escola 100% online',
 footer_cta:'Pronto para começar?',
 newsletter_title:'Assine a newsletter',
 newsletter_text:'Dicas de inglês e novidades da LIVE, uma vez por semana.',
};
export async function getSiteContent():Promise<Record<string,string>>{
 const rows=await dbQuery<any>('SELECT content_key,content_value FROM site_content');
 const out={...DEFAULT_CONTENT};
 if(rows)for(const r of rows){try{out[r.content_key]=JSON.parse(r.content_value);}catch{out[r.content_key]=r.content_value;}}
 return out;
}
export type BlogPost={slug:string,title:string,excerpt:string,body:string,image:string,author:string,date:string,is_published?:number};
export const FALLBACK_POSTS:BlogPost[]=POSTS.map((p:any)=>({slug:p.slug,title:p.title,excerpt:p.excerpt,body:(p.blocks||[]).join('\n\n'),image:POST_IMAGES[p.slug]||'',author:p.author,date:p.date||'',is_published:1}));
export async function getBlogPosts(all=false):Promise<BlogPost[]>{
 const rows=await dbQuery<any>(`SELECT slug,title,excerpt,body,image,author,DATE_FORMAT(published_at,'%d/%m/%Y') AS date,is_published FROM blog_posts ${all?'':'WHERE is_published=1'} ORDER BY published_at DESC,id DESC`);
 if(rows&&rows.length)return rows;
 return FALLBACK_POSTS;
}
export async function getBlogPost(slug:string):Promise<BlogPost|null>{
 const rows=await dbQuery<any>("SELECT slug,title,excerpt,body,image,author,DATE_FORMAT(published_at,'%d/%m/%Y') AS date,is_published FROM blog_posts WHERE slug=? AND is_published=1",[slug]);
 if(rows&&rows.length)return rows[0];
 return FALLBACK_POSTS.find(p=>p.slug===slug)||null;
}
export const FALLBACK_TESTIMONIALS=[
 {quote:'Minha jornada com a Live Idiomas começou por indicação de uma colega de trabalho. Atualmente, estou no segundo semestre do nível "Midway" (equivalente ao intermediário) e tive a oportunidade de apresentar um trabalho científico em um congresso internacional. O número reduzido de alunos por turma fez toda a diferença.',name:'Francisco Alisson',role:'Aluno'},
 {quote:'Minha experiência com a Live tem sido excelente. A equipe foi sempre muito prestativa e acolhedora. A minha professora, a Mich, sempre foi um amor de pessoa, o que tornou a prática do inglês algo ainda mais leve e divertido!',name:'Sara',role:'Aluna'},
 {quote:'Nunca consegui chegar a esse nível de entender e falar inglês em toda a minha vida.',name:'Simone',role:'Aluna'},
 {quote:'Sempre quis aprender inglês, e tentei várias vezes. Mas só na LIVE consegui dar passos largos rumo ao inglês! Não apenas pela técnica que utilizam, mas pela amizade e cuidado que facilmente é percebido.',name:'Fernando',role:'Aluno'},
 {quote:'A LIVE Idiomas me proporciona uma interação real com nativos e uma interação direta com o idioma desde o início do curso.',name:'Daniel De Aguiar',role:'Aluno'},
 {quote:'Falar ingles sempre foi um dos meus sonhos e objetivos. Na live encontrei uma escola com boa didática e atenta as minhas necessidades. Obrigada Live idiomas e professora Thaís!',name:'Isabelle',role:'Aluna'},
];
export async function getTestimonials(all=false){
 const rows=await dbQuery<any>(`SELECT id,name,role,quote,sort_order,is_published FROM testimonials ${all?'':'WHERE is_published=1'} ORDER BY sort_order,id`);
 if(rows&&rows.length)return rows;
 return FALLBACK_TESTIMONIALS.map((t,i)=>({id:i+1,...t,sort_order:i,is_published:1}));
}
