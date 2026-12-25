export type Role = 'member' | 'admin';
export type User = {id:string;email:string;displayName:string;role:Role};
export type Project = {id:number;title:string;ownerId:string;status:'active'|'done';effort:number};
export type Dashboard = {summary:{total:number;active:number;done:number;totalEffort:number};items:Project[];page:number;pageSize:number;totalFiltered:number;totalPages:number};
export type Audit = {message:string;users:number;projects:number;lastActions:string[]};

export type ProjectSummary={id:number;title:string;status:'active'|'done'};
export type ProjectFile={id:string;originalName:string;bytes:number;createdAt:string};
export type ProjectTask={id:string;title:string;done:boolean};
export type ProjectEvent={type:'file:added'|'task:changed';projectId:number;at:string};
