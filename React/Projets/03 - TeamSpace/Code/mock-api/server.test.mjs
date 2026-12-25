import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createApiServer } from './server.mjs';
const server=createApiServer();let base;
before(async()=>{await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));base=`http://127.0.0.1:${server.address().port}`;});
after(async()=>{await new Promise(resolve=>server.close(resolve));});
async function go(path,options={}){const response=await fetch(base+path,options);return {response,body:await response.json()};}
async function signIn(email,password){
 const csrf=await go('/api/csrf');const csrfCookie=csrf.response.headers.get('set-cookie').split(';')[0];
 const login=await go('/api/login',{method:'POST',headers:{'content-type':'application/json','x-csrf-token':csrf.body.csrfToken,cookie:csrfCookie},body:JSON.stringify({email,password})});
 const sessionCookie=login.response.headers.get('set-cookie')?.split(';')[0]??'';
 return {csrfCookie,sessionCookie,login};
}
test('sans session, données non accessibles',async()=>{assert.equal((await go('/api/dashboard')).response.status,401);assert.equal((await go('/api/admin/audit')).response.status,401);});
test('login exige un jeton CSRF',async()=>{assert.equal((await go('/api/login',{method:'POST',headers:{'content-type':'application/json'},body:'{}'})).response.status,403);});
test('mauvais mot de passe refusé',async()=>{const x=await signIn('demo@local.test','incorrect');assert.equal(x.login.response.status,401);});
test('session membre et données limitées à ses projets',async()=>{
 const x=await signIn('demo@local.test','demo1234');assert.equal(x.login.response.status,200);
 assert.match(x.login.response.headers.get('set-cookie'),/HttpOnly/);
 const me=await go('/api/me',{headers:{cookie:x.sessionCookie}});assert.equal(me.body.user.role,'member');
 const dash=await go('/api/dashboard',{headers:{cookie:x.sessionCookie}});assert.equal(dash.response.status,200);
 assert.equal(dash.body.summary.total,6);assert.ok(dash.body.items.every(p=>p.ownerId==='u1'));
 const forbidden=await go('/api/admin/audit',{headers:{cookie:x.sessionCookie}});assert.equal(forbidden.response.status,403);
});
test('admin accède au rapport autorisé',async()=>{
 const x=await signIn('admin@local.test','admin1234');assert.equal(x.login.response.status,200);
 const audit=await go('/api/admin/audit',{headers:{cookie:x.sessionCookie}});assert.equal(audit.response.status,200);assert.equal(audit.body.projects,9);
 const dash=await go('/api/dashboard?sort=effort_desc&page=2',{headers:{cookie:x.sessionCookie}});
 assert.equal(dash.body.summary.total,9);assert.equal(dash.body.items.length,4);assert.equal(dash.body.page,2);
});
test('filtre, pagination hors plage et session supprimée à la déconnexion',async()=>{
 const x=await signIn('demo@local.test','demo1234');
 const filtered=await go('/api/dashboard?search=portfolio&page=100',{headers:{cookie:x.sessionCookie}});
 assert.equal(filtered.body.totalFiltered,1);assert.equal(filtered.body.page,1);
 const logout=await go('/api/logout',{method:'POST',headers:{'x-csrf-token':(await go('/api/csrf')).body.csrfToken,cookie:x.sessionCookie}});
 assert.equal(logout.response.status,403); // Sans le cookie CSRF associé, refus normal.
 const csrf=await go('/api/csrf');const csrfCookie=csrf.response.headers.get('set-cookie').split(';')[0];
 const out=await go('/api/logout',{method:'POST',headers:{'x-csrf-token':csrf.body.csrfToken,cookie:`${csrfCookie}; ${x.sessionCookie}`}});
 assert.equal(out.response.status,200);
 assert.equal((await go('/api/dashboard',{headers:{cookie:x.sessionCookie}})).response.status,401);
});
