import Link from 'next/link';
import {projects} from '../../lib/projects';
export default function ProjectsPage(){
 return <main><h1>Projets publics</h1><ul>
  {projects.map(p=><li key={p.id}><Link href={`/projects/${p.id}`}>{p.title}</Link></li>)}
 </ul><Link href="/">Accueil</Link></main>;
}
