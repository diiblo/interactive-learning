import { randomBytes } from 'node:crypto';
export function createSessionStore({now=()=>Date.now(),ttlMs=3600000}={}) {
  if(!Number.isSafeInteger(ttlMs)||ttlMs<=0) throw new Error('Durée invalide');
  const sessions=new Map();
  return {
    create(userId){
      if(!Number.isSafeInteger(userId)||userId<=0) throw new Error('Utilisateur invalide');
      const token=randomBytes(32).toString('hex');sessions.set(token,{userId,expires:now()+ttlMs});return token;
    },
    get(token){const item=sessions.get(token);if(!item)return null;if(now()>=item.expires){sessions.delete(token);return null;}return item.userId;},
    revoke(token){sessions.delete(token);}
  };
}
