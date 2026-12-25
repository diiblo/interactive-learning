import http from 'node:http';
import { randomUUID } from 'node:crypto';
// La dépendance ws sera installée par npm install. Les tests HTTP peuvent
// tourner sans elle ; seul le canal temps réel sera alors indisponible.
const { WebSocketServer } = await import('ws').catch(() => ({ WebSocketServer: null }));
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
function validOrigin(req){
 if(!req.headers.origin)return true; // uniquement pour les scripts et tests locaux
 try{const origin=new URL(req.headers.origin);
   return origin.protocol==='http:' && ['127.0.0.1','localhost'].includes(origin.hostname)
    && ['5173','8787'].includes(origin.port);
 }catch{return false;}
}
function loginMatches(body,account){const supplied=String(body?.password??'');const hash=scryptSync(supplied,account.salt,64);return timingSafeEqual(hash,account.hash);}

const FILE_LIMIT=64*1024;
function canRead(user,project){return Boolean(user&&project&&(user.role==='admin'||project.ownerId===user.id));}
function canWrite(user,project){return canRead(user,project);}
function findProject(id){return PROJECTS.find(p=>p.id===Number(id));}
async function readSmallBuffer(req,max=FILE_LIMIT){
 const parts=[];let size=0;
 for await(const chunk of req){size+=chunk.length;
  if(size>max){const error=new Error('Document trop volumineux');error.status=413;throw error;}
  parts.push(chunk);
 }
 if(size===0){const error=new Error('Document vide');error.status=400;throw error;}
 return Buffer.concat(parts);
}
const FILES=new Map(); // projectId -> [{id,originalName,content,createdAt,...}]
const TASKS=new Map(); // projectId -> [task]
for(const p of PROJECTS){FILES.set(p.id,[]);TASKS.set(p.id,[{id:randomUUID(),title:'Préparer la réunion',done:false}]);}
function fileMeta(file){const {content,...visible}=file;return visible;}
const ALLOWED_FILE_EXT=/\.(txt|csv)$/i;
function nameFromHeader(req){
 try{return decodeURIComponent(String(req.headers['x-file-name']??''));}
 catch{return '';}
}
function validateFilename(name){return name.length>0&&name.length<=80&&ALLOWED_FILE_EXT.test(name)&&!/[\\/\x00-\x1f]/.test(name);}

export function createApiServer(){
  const sessions=new Map();
  const connected=new Set();
  const server=http.createServer(async(req,res)=>{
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
          if(setCookie[COOKIE_SESSION]){
            sessions.delete(setCookie[COOKIE_SESSION]);
            for(const client of connected){if(client.token===setCookie[COOKIE_SESSION])client.ws.close(1000,'Session terminée');}
          }
          return reply(res,200,{ok:true},{'set-cookie':clearCookie(COOKIE_SESSION)});
        }
      }

      const projectMatch=path.match(/^\/api\/projects\/(\d+)\/(files|tasks)(?:\/([0-9a-f-]+))?$/);
      if(path==='/api/projects'&&req.method==='GET'){
        if(!user)return reply(res,401,{error:'Session requise'});
        return reply(res,200,{items:PROJECTS.filter(p=>canRead(user,p)).map(p=>({id:p.id,title:p.title,status:p.status}))});
      }
      if(projectMatch){
        if(!user)return reply(res,401,{error:'Session requise'});
        const id=Number(projectMatch[1]),kind=projectMatch[2],itemId=projectMatch[3];
        const project=findProject(id);
        if(!project)return reply(res,404,{error:'Projet inconnu'});
        if(!canRead(user,project))return reply(res,403,{error:'Accès au projet refusé'});
        if(req.method==='GET'&&kind==='files'&&!itemId){
          return reply(res,200,{items:FILES.get(id).map(fileMeta)});
        }
        if(req.method==='GET'&&kind==='files'&&itemId){
          const file=FILES.get(id).find(f=>f.id===itemId);
          if(!file)return reply(res,404,{error:'Document introuvable'});
          res.writeHead(200,{'Content-Type':'text/plain; charset=utf-8','X-Content-Type-Options':'nosniff',
           'Cache-Control':'no-store','Content-Disposition':`attachment; filename="document-${file.id}.txt"`});
          res.end(file.content);return;
        }
        if(req.method==='GET'&&kind==='tasks'&&!itemId){return reply(res,200,{items:TASKS.get(id)});}
        if(req.method==='POST'||req.method==='PATCH'){
          if(!canWrite(user,project))return reply(res,403,{error:'Permission insuffisante'});
          if(!validOrigin(req)||!validCsrf(req))return reply(res,403,{error:'Vérification CSRF refusée'});
          if(kind==='files'&&req.method==='POST'&&!itemId){
            if(req.headers['content-type']!=='application/octet-stream')return reply(res,415,{error:'Type attendu : application/octet-stream'});
            const name=nameFromHeader(req);
            if(!validateFilename(name))return reply(res,415,{error:'Document .txt ou .csv attendu'});
            const content=await readSmallBuffer(req);
            if(content.includes(0)||content.toString('utf8').includes('\uFFFD'))return reply(res,415,{error:'Document texte invalide'});
            const file={id:randomUUID(),originalName:name,bytes:content.length,createdAt:new Date().toISOString(),content};
            FILES.get(id).push(file);
            broadcast(id,{type:'file:added',projectId:id,at:file.createdAt});
            return reply(res,201,{file:fileMeta(file)});
          }
          if(kind==='tasks'&&req.method==='POST'&&!itemId){
            if(!String(req.headers['content-type']??'').startsWith('application/json'))return reply(res,415,{error:'JSON requis'});
            const payload=await parseBody(req),title=String(payload?.title??'').trim();
            if(!title||title.length>80)return reply(res,400,{error:'Titre requis (80 caractères maximum)'});
            const task={id:randomUUID(),title,done:false};TASKS.get(id).push(task);
            broadcast(id,{type:'task:changed',projectId:id,at:new Date().toISOString()});
            return reply(res,201,{task});
          }
          if(kind==='tasks'&&req.method==='PATCH'&&itemId){
            if(!String(req.headers['content-type']??'').startsWith('application/json'))return reply(res,415,{error:'JSON requis'});
            const payload=await parseBody(req),task=TASKS.get(id).find(t=>t.id===itemId);
            if(!task)return reply(res,404,{error:'Tâche inconnue'});
            if(typeof payload?.done!=='boolean')return reply(res,400,{error:'Booléen done requis'});
            task.done=payload.done;
            broadcast(id,{type:'task:changed',projectId:id,at:new Date().toISOString()});
            return reply(res,200,{task});
          }
        }
        return reply(res,405,{error:'Méthode non prise en charge'});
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
  function broadcast(projectId,event){
   for(const client of connected){
    const live=sessions.get(client.token);
    if(client.projectId!==projectId||!live||live.expires<=Date.now()||!canRead(live.user,findProject(projectId))){
      if(!live||live.expires<=Date.now())client.ws.close(1008,'Session expirée');
      continue;
    }
    if(client.ws.readyState===1)client.ws.send(JSON.stringify(event));
   }
  }
  if(WebSocketServer){
    const wss=new WebSocketServer({noServer:true,maxPayload:4096});
    server.on('upgrade',(req,socket,head)=>{
      try{
        const url=new URL(req.url??'/',`http://${req.headers.host}`);
        const projectId=Number(url.searchParams.get('projectId'));
        const token=cookies(req)[COOKIE_SESSION];
        const session=sessions.get(token);
        if(url.pathname!=='/ws'||!validOrigin(req)||!Number.isSafeInteger(projectId)||!session||session.expires<=Date.now()||!canRead(session.user,findProject(projectId))){
          socket.write('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n');socket.destroy();return;
        }
        wss.handleUpgrade(req,socket,head,ws=>{
          const client={ws,token,projectId};connected.add(client);
          ws.on('close',()=>connected.delete(client));
          ws.on('message',()=>{/* Notifications uniquement : aucune commande client acceptée sur WS */});
          ws.on('error',()=>connected.delete(client));
        });
      }catch{socket.destroy();}
    });
    server.on('close',()=>wss.close());
  }
  return server;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 createApiServer().listen(8787,'127.0.0.1',()=>console.log('API locale : http://127.0.0.1:8787'));
}
