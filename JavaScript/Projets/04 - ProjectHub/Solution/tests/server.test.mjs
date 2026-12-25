import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createApp } from '../src/server.mjs';
const seedUsers=[{username:'alice',password:'demo-password-123'},{username:'bob',password:'another-demo-123'}];
test('Parcours complet, isolation et validation serveur',async()=>{
  const {server,store}=createApp({seedUsers});
  server.listen(0,'127.0.0.1');await once(server,'listening');
  const base=`http://127.0.0.1:${server.address().port}`;
  const post=(url,body,cookie='',method='POST',origin=base)=>fetch(base+url,{method,headers:{origin,cookie,'content-type':'application/json'},body:JSON.stringify(body)});
  try{
    assert.equal((await fetch(base+'/health')).status,200);
    assert.equal((await fetch(base+'/ready')).status,200);
    assert.equal((await fetch(base+'/api/projects')).status,401);
    assert.equal((await post('/api/login',{username:'alice',password:'wrong'})).status,401);
    const login=await post('/api/login',{username:'alice',password:'demo-password-123'});
    assert.equal(login.status,200);
    const alice=login.headers.get('set-cookie').split(';')[0];
    assert.match(login.headers.get('set-cookie'),/HttpOnly/);
    const bobLogin=await post('/api/login',{username:'bob',password:'another-demo-123'});
    const bob=bobLogin.headers.get('set-cookie').split(';')[0];
    assert.equal((await post('/api/projects',{name:' '},alice)).status,422);
    assert.equal((await post('/api/projects',{name:'Projet secret'},alice,'POST','https://wrong.example')).status,403);
    const pResp=await post('/api/projects',{name:'Projet secret'},alice);assert.equal(pResp.status,201);
    const pid=(await pResp.json()).id;
    const bobList=await fetch(base+'/api/projects',{headers:{cookie:bob}});assert.deepEqual(await bobList.json(),[]);
    assert.equal((await fetch(base+`/api/projects/${pid}/tasks`,{headers:{cookie:bob}})).status,403);
    const taskResp=await post(`/api/projects/${pid}/tasks`,{title:'Tester les droits'},alice);assert.equal(taskResp.status,201);
    const tid=(await taskResp.json()).id;
    assert.equal((await post(`/api/tasks/${tid}`,{status:'done'},bob,'PATCH')).status,403);
    assert.equal((await post(`/api/tasks/${tid}`,{status:'unknown'},alice,'PATCH')).status,422);
    assert.equal((await post(`/api/tasks/${tid}`,{status:'done'},alice,'PATCH')).status,200);
    let rows=await fetch(base+`/api/projects/${pid}/tasks`,{headers:{cookie:alice}});assert.equal((await rows.json())[0].status,'done');
    assert.equal((await post('/api/logout',{},alice)).status,200);
    assert.equal((await fetch(base+'/api/projects',{headers:{cookie:alice}})).status,401);
  }finally{await new Promise(r=>server.close(r));store.close();}
});
