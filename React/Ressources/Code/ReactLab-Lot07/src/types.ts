export type Role = 'member' | 'admin';
export type User = {id:string;email:string;displayName:string;role:Role};
export type Project = {id:number;title:string;ownerId:string;status:'active'|'done';effort:number};
export type Dashboard = {summary:{total:number;active:number;done:number;totalEffort:number};items:Project[];page:number;pageSize:number;totalFiltered:number;totalPages:number};
export type Audit = {message:string;users:number;projects:number;lastActions:string[]};
