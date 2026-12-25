import type { Audit, Dashboard, User } from '../types';
export class ApiError extends Error {
  constructor(public status:number, message:string) { super(message); }
}
export async function request<T>(path:string, init:RequestInit = {}):Promise<T> {
  const response = await fetch(path, { credentials:'same-origin', ...init });
  const body:unknown = await response.json().catch(()=>({error:'Réponse illisible'}));
  if (!response.ok) {
    const message = typeof body === 'object' && body !== null && 'error' in body && typeof body.error === 'string' ? body.error : 'Erreur réseau';
    throw new ApiError(response.status, message);
  }
  return body as T;
}
export async function getCsrf():Promise<string> {
  const response = await request<{csrfToken:string}>('/api/csrf');
  return response.csrfToken;
}
export const api = {
  me:()=>request<{user:User|null}>('/api/me'),
  async login(email:string,password:string) {
    const csrf = await getCsrf();
    return request<{user:User}>('/api/login',{method:'POST',headers:{'Content-Type':'application/json','X-CSRF-Token':csrf},body:JSON.stringify({email,password})});
  },
  async logout() {
    const csrf = await getCsrf();
    return request<{ok:boolean}>('/api/logout',{method:'POST',headers:{'X-CSRF-Token':csrf}});
  },
  dashboard:({search,sort,page,signal}:{search:string;sort:string;page:number;signal?:AbortSignal})=>request<Dashboard>(`/api/dashboard?search=${encodeURIComponent(search)}&sort=${encodeURIComponent(sort)}&page=${page}`,{signal}),
  audit:()=>request<Audit>('/api/admin/audit'),
};
