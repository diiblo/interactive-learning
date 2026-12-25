import {test,before,after} from 'node:test';
import assert from 'node:assert/strict';
import {createApiServer} from './server.mjs';
const server=createApiServer();let origin;
before(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));origin=`http://127.0.0.1:${server.address().port}`;});
after(async()=>{await new Promise(r=>server.close(r));});
async function req(path,options={}){const response=await fetch(origin+path,options);let body=null;
 try{body=await response.json();}catch{} return {response,body};}
async function connect(email,password){
 const csrf=await req('/api/csrf');const csrfCookie=csrf.response.headers.get('set-cookie').split(';')[0];
 const login=await req('/api/login',{method:'POST',headers:{'content-type':'application/json',cookie:csrfCookie,'x-csrf-token':csrf.body.csrfToken},body:JSON.stringify({email,password})});
 assert.equal(login.response.status,200);
 const sessionCookie=login.response.headers.get('set-cookie').split(';')[0];
 return {cookie:`${csrfCookie}; ${sessionCookie}`,csrf:csrf.body.csrfToken};
}
test('Un visiteur ne consulte ni projets ni fichiers',async()=>{
 assert.equal((await req('/api/projects')).response.status,401);
 assert.equal((await req('/api/projects/1/files')).response.status,401);
});
test('Le membre voit ses projets, jamais ceux de l admin',async()=>{
 const s=await connect('demo@local.test','demo1234');
 const projects=await req('/api/projects',{headers:{cookie:s.cookie}});
 assert.equal(projects.response.status,200);assert.equal(projects.body.items.length,6);
 const forbidden=await req('/api/projects/9/files',{headers:{cookie:s.cookie}});assert.equal(forbidden.response.status,403);
});
test('Le membre charge une note et la relit, sans accès transversal',async()=>{
 const s=await connect('demo@local.test','demo1234');
 const uploaded=await req('/api/projects/1/files',{method:'POST',headers:{cookie:s.cookie,
  'x-csrf-token':s.csrf,'content-type':'application/octet-stream','x-file-name':'suivi.txt'},body:'Bonjour TeamSpace'});
 assert.equal(uploaded.response.status,201);
 assert.equal(uploaded.body.file.originalName,'suivi.txt');
 const list=await req('/api/projects/1/files',{headers:{cookie:s.cookie}});
 assert.equal(list.body.items.length,1);
 assert.equal(list.body.items[0].id,uploaded.body.file.id);
 const downloaded=await fetch(`${origin}/api/projects/1/files/${uploaded.body.file.id}`,{headers:{cookie:s.cookie}});
 assert.equal(downloaded.status,200);assert.equal(await downloaded.text(),'Bonjour TeamSpace');
 const different=await req('/api/projects/9/files',{headers:{cookie:s.cookie}});assert.equal(different.response.status,403);
});
test('Type, taille et CSRF sont revalidés sur le serveur',async()=>{
 const s=await connect('demo@local.test','demo1234');
 const bad=await req('/api/projects/1/files',{method:'POST',headers:{cookie:s.cookie,'x-csrf-token':s.csrf,
  'content-type':'application/octet-stream','x-file-name':'malware.exe'},body:'Hello'});
 assert.equal(bad.response.status,415);
 const huge=await req('/api/projects/1/files',{method:'POST',headers:{cookie:s.cookie,'x-csrf-token':s.csrf,
  'content-type':'application/octet-stream','x-file-name':'gros.txt'},body:'a'.repeat(65537)});
 assert.equal(huge.response.status,413);
 const noCsrf=await req('/api/projects/1/files',{method:'POST',headers:{cookie:s.cookie,'content-type':'application/octet-stream','x-file-name':'test.txt'},body:'ok'});
 assert.equal(noCsrf.response.status,403);
});
test('Les tâches sont créées, modifiées et isolées',async()=>{
 const s=await connect('demo@local.test','demo1234');
 const first=await req('/api/projects/1/tasks',{method:'POST',headers:{cookie:s.cookie,
  'x-csrf-token':s.csrf,'content-type':'application/json'},body:JSON.stringify({title:'Revoir maquettes'})});
 assert.equal(first.response.status,201);
 const update=await req(`/api/projects/1/tasks/${first.body.task.id}`,{method:'PATCH',headers:{cookie:s.cookie,
  'x-csrf-token':s.csrf,'content-type':'application/json'},body:JSON.stringify({done:true})});
 assert.equal(update.response.status,200);assert.equal(update.body.task.done,true);
 assert.equal((await req('/api/projects/9/tasks',{headers:{cookie:s.cookie}})).response.status,403);
});
test('L administrateur consulte le projet 9',async()=>{
 const s=await connect('admin@local.test','admin1234');
 const files=await req('/api/projects/9/files',{headers:{cookie:s.cookie}});
 assert.equal(files.response.status,200);
});
