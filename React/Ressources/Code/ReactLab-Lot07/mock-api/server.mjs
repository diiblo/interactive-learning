import http from 'node:http';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

// Simulation locale uniquement : comptes et données fictifs, mémoire volatile.
const USERS = [
  {id:'u1',email:'demo@local.test',displayName:'Compte membre',role:'member',password:'demo1234'},
  {id:'u2',email:'admin@local.test',displayName:'Compte admin',role:'admin',password:'admin1234'},
];
const ACCOUNTS = USERS.map(({password,...user}) => { const salt=randomBytes(16);return {user,salt,hash:scryptSync(password,salt,64)}; });
const PROJECTS = [
  {id:1,title:'Portfolio React',ownerId:'u1',status:'done',effort:5},
  {id:2,title:'Migration composants',ownerId:'u1',status:'active',effort:12},
  {id:3,title:'Catalogue ShopFlow',ownerId:'u1',status:'done',effort:19},
  {id:4,title:'Dossier client A',ownerId:'u1',status:'active',effort:8},
  {id:5,title:'Tests frontend',ownerId:'u1',status:'active',effort:6},
  {id:6,title:'Refonte navigation',ownerId:'u1',status:'done',effort:4},
  {id:7,title:'Audit autorisations',ownerId:'u2',status:'active',effort:15},
  {id:8,title:'Documentation interne',ownerId:'u2',status:'done',effort:3},
  {id:9,title:'Dashboard équipe',ownerId:'u2',status:'active',effort:9},
];
const SESSION_MS = 2 * 60 * 60 * 1000;
const COOKIE_SESSION='reactlab_session';
const COOKIE_CSRF='reactlab_csrf';
function reply(res,status,body,extra={}) {res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store',...extra});res.end(JSON.stringify(body));}
function cookies(req){return Object.fromEntries((req.headers.cookie??'').split(';').map(p=>p.trim().split('=')).filter(parts=>parts.length===2));}
function cookie(name,value,req,age=7200){const secure=req.socket.encrypted?'; Secure':'';return `${name}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${age}${secure}`;}
function clearCookie(name){return `${name}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;}
async function parseBody(req){let data='';for await(const chunk of req){data+=chunk;if(Buffer.byteLength(data)>4096){const err=new Error('Requête trop longue');err.status=413;throw err;}}try{return JSON.parse(data);}catch{const err=new Error('JSON invalide');err.status=400;throw err;}}
function validCsrf(req){const token=cookies(req)[COOKIE_CSRF];const header=req.headers['x-csrf-token'];if(typeof token!=='string'||typeof header!=='string'||token.length!==64||header.length!==64)return false;return timingSafeEqual(Buffer.from(token),Buffer.from(header));}
function validOrigin(req){if(!req.headers.origin)return true;try{const origin=new URL(req.headers.origin);const host=req.headers.host;return origin.host===host && ['http:','https:'].includes(origin.protocol);}catch{return false;}}
function loginMatches(body,account){const supplied=String(body?.password??'');const hash=scryptSync(supplied,account.salt,64);return timingSafeEqual(hash,account.hash);}
export function createApiServer(){
  const sessions=new Map();
  return http.createServer(async(req,res)=>{
    try{
      const url=new URL(req.url??'/',`http://${req.headers.host??'127.0.0.1:8787'}`);
      const path=url.pathname;
      const setCookie=cookies(req);
      const session=sessions.get(setCookie[COOKIE_SESSION]);
      const user=session&&session.expires>Date.now()?session.user:null;
      if(session&&!user)sessions.delete(setCookie[COOKIE_SESSION]);
      if(req.method==='GET'&&path==='/api/csrf'){
        const token=randomBytes(32).toString('hex');return reply(res,200,{csrfToken:token},{'set-cookie':cookie(COOKIE_CSRF,token,req)});
      }
      if(req.method==='GET'&&path==='/api/me')return reply(res,200,{user});
      if(req.method==='POST'){
        if(!validOrigin(req)||!validCsrf(req))return reply(res,403,{error:'Protection CSRF : jeton ou origine incorrecte'});
        if(path==='/api/login'){
          if(!String(req.headers['content-type']??'').startsWith('application/json'))return reply(res,415,{error:'Content-Type JSON requis'});
          const body=await parseBody(req);
          const account=ACCOUNTS.find(a=>a.user.email===String(body?.email??'').toLowerCase());
          if(!account||!loginMatches(body,account))return reply(res,401,{error:'Identifiants invalides'});
          const token=randomBytes(32).toString('hex');
          sessions.set(token,{user:account.user,expires:Date.now()+SESSION_MS});
          return reply(res,200,{user:account.user},{'set-cookie':cookie(COOKIE_SESSION,token,req)});
        }
        if(path==='/api/logout'){
          if(setCookie[COOKIE_SESSION])sessions.delete(setCookie[COOKIE_SESSION]);
          return reply(res,200,{ok:true},{'set-cookie':clearCookie(COOKIE_SESSION)});
        }
      }
      if(path==='/api/dashboard'&&req.method==='GET'){
        if(!user)return reply(res,401,{error:'Session requise'});
        const accessible=user.role==='admin'?PROJECTS:PROJECTS.filter(p=>p.ownerId===user.id);
        const summary={total:accessible.length,active:accessible.filter(p=>p.status==='active').length,done:accessible.filter(p=>p.status==='done').length,totalEffort:accessible.reduce((sum,p)=>sum+p.effort,0)};
        const search=(url.searchParams.get('search')??'').trim().toLocaleLowerCase('fr').slice(0,100);
        const sort=url.searchParams.get('sort')==='effort_desc'?'effort_desc':'title';
        const requested=Number(url.searchParams.get('page')??1);
        const pageSize=4;
        const filtered=accessible.filter(p=>p.title.toLocaleLowerCase('fr').includes(search)).sort(sort==='effort_desc'?(a,b)=>b.effort-a.effort||a.id-b.id:(a,b)=>a.title.localeCompare(b.title,'fr'));
        const totalPages=Math.max(1,Math.ceil(filtered.length/pageSize));
        const page=Number.isSafeInteger(requested)?Math.min(Math.max(requested,1),totalPages):1;
        return reply(res,200,{summary,items:filtered.slice((page-1)*pageSize,page*pageSize),page,pageSize,totalFiltered:filtered.length,totalPages});
      }
      if(path==='/api/admin/audit'&&req.method==='GET'){
        if(!user)return reply(res,401,{error:'Session requise'});
        if(user.role!=='admin')return reply(res,403,{error:'Rôle administrateur requis'});
        return reply(res,200,{message:'Rapport accessible après contrôle serveur du rôle.',users:USERS.length,projects:PROJECTS.length,lastActions:['Révision des rôles','Contrôle du tableau de bord','Vérification de la session']});
      }
      return reply(res,404,{error:'Route inconnue'});
    }catch(err){return reply(res,err?.status??500,{error:err?.status?err.message:'Erreur interne'});}
  });
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 createApiServer().listen(8787,'127.0.0.1',()=>console.log('API locale : http://127.0.0.1:8787'));
}
