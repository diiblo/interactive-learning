import type { Audit, Dashboard, User, ProjectSummary, ProjectFile, ProjectTask } from '../types';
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
  projects:()=>request<{items:ProjectSummary[]}>('/api/projects'),
  files:(id:number)=>request<{items:ProjectFile[]}>(`/api/projects/${id}/files`),
  tasks:(id:number)=>request<{items:ProjectTask[]}>(`/api/projects/${id}/tasks`),
  async addFile(id:number,file:File){
    const csrf=await getCsrf();
    return request<{file:ProjectFile}>(`/api/projects/${id}/files`,{
      method:'POST',headers:{'Content-Type':'application/octet-stream',
        'X-File-Name':encodeURIComponent(file.name),'X-CSRF-Token':csrf},body:file});
  },
  async addTask(id:number,title:string){const csrf=await getCsrf();
    return request<{task:ProjectTask}>(`/api/projects/${id}/tasks`,{method:'POST',
      headers:{'Content-Type':'application/json','X-CSRF-Token':csrf},body:JSON.stringify({title})});},
  async changeTask(id:number,taskId:string,done:boolean){const csrf=await getCsrf();
    return request<{task:ProjectTask}>(`/api/projects/${id}/tasks/${taskId}`,{method:'PATCH',
      headers:{'Content-Type':'application/json','X-CSRF-Token':csrf},body:JSON.stringify({done})});},
  async downloadFile(projectId:number,fileId:string){
    const response=await fetch(`/api/projects/${projectId}/files/${encodeURIComponent(fileId)}`,{credentials:'same-origin'});
    if(!response.ok)throw new ApiError(response.status,'Téléchargement refusé');
    const blob=await response.blob(),url=URL.createObjectURL(blob);
    const anchor=document.createElement('a');anchor.href=url;anchor.download=`document-${fileId}.txt`;
    document.body.append(anchor);anchor.click();anchor.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  },
};
