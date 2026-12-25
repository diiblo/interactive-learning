import { randomBytes } from 'node:crypto';
export function createSessionStore({now=()=>Date.now(),ttlMs=3600000}={}) {
  // TODO : sessions Map, token crypto, date expiration et révocation.
  throw new Error('À compléter');
}
