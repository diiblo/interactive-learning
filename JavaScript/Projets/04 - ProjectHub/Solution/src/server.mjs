import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createDatabase } from './db.mjs';

const publicDir=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../public');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8'};
function respond(res,status,payload,extra={}) {
  res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff',...extra});
  res.end(JSON.stringify(payload));
}
function getCookie(req,key) {
  const parts=(req.headers.cookie||'').split(';');
  const pair=parts.find(s=>s.trim().startsWith(`${key}=`));
  return pair ? pair.trim().slice(key.length+1) : '';
}
async function jsonBody(req) {
  if(!req.headers['content-type']?.toLowerCase().startsWith('application/json')) { const e=Error('Content-Type JSON obligatoire');e.status=415;throw e; }
  let size=0;const parts=[];
  for await (const c of req) {
    size+=c.length;
    if(size>8192){const e=Error('Corps trop volumineux');e.status=413;throw e;}
    parts.push(c);
  }
  try {const value=JSON.parse(Buffer.concat(parts).toString('utf8'));if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Objet attendu');return value;}
  catch {const e=Error('JSON invalide');e.status=400;throw e;}
}
function validName(value,max) {return typeof value==='string' && value.trim().length>=2 && value.trim().length<=max;}
function cookieValue(token,secure) {return `sid=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=3600${secure?'; Secure':''}`;}
export function createApp({dbFile=':memory:',seedUsers=[],secureCookies=false}={}) {
  const store=createDatabase(dbFile,seedUsers);
  const sessions=new Map();
  const server=http.createServer(async(req,res)=>{
    try {
      const pathname=new URL(req.url,'http://localhost').pathname;
      if(req.method==='GET' && (pathname==='/'||pathname==='/app.js'||pathname==='/style.css')) {
        const filename=pathname==='/'?'index.html':pathname.slice(1);
        const file=await readFile(path.join(publicDir,filename));
        res.writeHead(200,{'content-type':types[path.extname(filename)],'x-content-type-options':'nosniff','content-security-policy':"default-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'"});res.end(file);return;
      }
      if(req.method==='GET'&&pathname==='/health'){respond(res,200,{alive:true});return;}
      if(req.method==='GET'&&pathname==='/ready'){
        try{store.db.prepare('SELECT 1 AS ok').get();respond(res,200,{ready:true});}catch{respond(res,503,{ready:false});}return;
      }
      // Mutations from browser must be same-origin. Strict origin policy for this local demo.
      if(['POST','PATCH','PUT','DELETE'].includes(req.method)) {
        const origin=req.headers.origin;
        const host=req.headers.host;
        if(!origin||!host||origin!==`http://${host}` && origin!==`https://${host}`){respond(res,403,{error:'Origine interdite'});return;}
      }
      if(req.method==='POST' && pathname==='/api/login') {
        const body=await jsonBody(req);const user=store.authenticate(body.username,body.password);
        if(!user){respond(res,401,{error:'Identifiants incorrects'});return;}
        const token=randomBytes(32).toString('hex');sessions.set(token,{userId:user.id,expires:Date.now()+3600000});
        respond(res,200,{username:user.username},{'set-cookie':cookieValue(token,secureCookies)});return;
      }
      const token=getCookie(req,'sid');const session=sessions.get(token);
      const userId=session&&Date.now()<session.expires?session.userId:null;
      if(!userId && session)sessions.delete(token);
      if(req.method==='POST' && pathname==='/api/logout'){
        sessions.delete(token);respond(res,200,{ok:true},{'set-cookie':cookieValue('',secureCookies).replace('Max-Age=3600','Max-Age=0')});return;
      }
      if(!pathname.startsWith('/api/')){respond(res,404,{error:'Page absente'});return;}
      if(!userId){respond(res,401,{error:'Authentification requise'});return;}
      if(pathname==='/api/projects' && req.method==='GET'){respond(res,200,store.listProjects(userId));return;}
      if(pathname==='/api/projects' && req.method==='POST'){
        const body=await jsonBody(req);if(!validName(body.name,80)){respond(res,422,{error:'Nom invalide'});return;}
        const id=store.addProject(userId,body.name.trim());respond(res,201,{id});return;
      }
      let match=pathname.match(/^\/api\/projects\/(\d+)$/);
      if(match&&req.method==='DELETE') {
        const p=store.findProject(Number(match[1]));if(!p){respond(res,404,{error:'Projet absent'});return;}
        if(p.owner_id!==userId){respond(res,403,{error:'Accès refusé'});return;}
        store.deleteProject(p.id);respond(res,200,{deleted:true});return;
      }
      match=pathname.match(/^\/api\/projects\/(\d+)\/tasks$/);
      if(match && ['GET','POST'].includes(req.method)) {
        const p=store.findProject(Number(match[1]));if(!p){respond(res,404,{error:'Projet absent'});return;}
        if(p.owner_id!==userId){respond(res,403,{error:'Accès refusé'});return;}
        if(req.method==='GET'){respond(res,200,store.listTasks(p.id));return;}
        const body=await jsonBody(req);if(!validName(body.title,100)){respond(res,422,{error:'Titre invalide'});return;}
        const id=store.addTask(p.id,body.title.trim());respond(res,201,{id});return;
      }
      match=pathname.match(/^\/api\/tasks\/(\d+)$/);
      if(match && req.method==='PATCH') {
        const task=store.findTask(Number(match[1]));if(!task){respond(res,404,{error:'Tâche absente'});return;}
        if(task.owner_id!==userId){respond(res,403,{error:'Accès refusé'});return;}
        const body=await jsonBody(req);if(!['todo','doing','done'].includes(body.status)){respond(res,422,{error:'Statut invalide'});return;}
        store.updateTask(task.id,body.status);respond(res,200,{ok:true});return;
      }
      respond(res,404,{error:'Route inconnue'});
    }catch(error) {
      const status=error.status||500;
      if(status===500) console.error('Erreur serveur:',error.message); // never log credentials or cookie
      if(!res.headersSent) respond(res,status,{error:status===500?'Erreur interne':error.message});
      else res.end();
    }
  });
  return {server,store,close:()=>new Promise((resolve,reject)=>server.close(err=>{store.close();err?reject(err):resolve();}))};
}
