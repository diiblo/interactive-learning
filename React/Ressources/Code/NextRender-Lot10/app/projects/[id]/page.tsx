import Link from 'next/link';
import {notFound} from 'next/navigation';
import {projects} from '../../../lib/projects';
export function generateStaticParams(){return projects.map(p=>({id:p.id}));}
export default async function ProjectPage({params}:{params:Promise<{id:string}>}){
 const {id}=await params;
 const project=projects.find(p=>p.id===id);
 if(!project) notFound();
 return <main><h1>{project.title}</h1><p>{project.description}</p>
   <p>Cette page est un Server Component.</p><Link href="/projects">Retour</Link>
 </main>;
}
