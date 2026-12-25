import Link from 'next/link';
import {projects} from '../lib/projects';
import {FavoriteButton} from '../components/FavoriteButton';
export default function HomePage(){
 return <main><h1>NextRender — rendu côté serveur et interaction client</h1>
   <p>Les projets ci-dessous sont fictifs et publics.</p>
   <ul>{projects.map(p=><li key={p.id}>
     <Link href={`/projects/${p.id}`}>{p.title}</Link> — {p.description} {' '}
     <FavoriteButton id={p.id}/>
   </li>)}</ul>
   <Link href="/projects">Voir tous les projets</Link>
 </main>;
}
