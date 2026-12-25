import { useEffect, useState } from 'react';
import type { ProjectEvent } from '../types';
export function useProjectSocket(projectId:number|null,enabled:boolean,onEvent:(event:ProjectEvent)=>void,generation:number){
 const [status,setStatus]=useState<'fermé'|'connexion'|'connecté'|'déconnecté'>('fermé');
 useEffect(()=>{
  if(!enabled||projectId===null){setStatus('fermé');return;}
  const protocol=window.location.protocol==='https:'?'wss:':'ws:';
  const ws=new WebSocket(`${protocol}//${window.location.host}/ws?projectId=${projectId}`);
  setStatus('connexion');
  const opened=()=>setStatus('connecté');
  const closed=()=>setStatus('déconnecté');
  const error=()=>setStatus('déconnecté');
  const message=(event:MessageEvent)=>{
   try{const value:unknown=JSON.parse(String(event.data));
    if(typeof value==='object'&&value!==null&&'type'in value&&'projectId'in value&&'at'in value
      &&(value.type==='file:added'||value.type==='task:changed')
      &&value.projectId===projectId&&typeof value.at==='string')onEvent(value as ProjectEvent);
   }catch{/* message corrompu : pas de crash */}
  };
  ws.addEventListener('open',opened);ws.addEventListener('close',closed);
  ws.addEventListener('error',error);ws.addEventListener('message',message);
  return()=>{ws.removeEventListener('open',opened);ws.removeEventListener('close',closed);
   ws.removeEventListener('error',error);ws.removeEventListener('message',message);ws.close();};
 },[projectId,enabled,onEvent,generation]);
 return status;
}
