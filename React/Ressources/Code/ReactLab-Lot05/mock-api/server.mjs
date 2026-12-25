import http from 'node:http';

const INITIAL = [
  {id:1, nom:'ReactLab', categorie:'Frontend', statut:'termine'},
  {id:2, nom:'API du portfolio', categorie:'Backend', statut:'en-cours'},
  {id:3, nom:'Déployer TaskFlow', categorie:'DevOps', statut:'idee'},
];
export const statuts = new Set(['idee','en-cours','termine']);
export function createStore() { return {projects: structuredClone(INITIAL), nextId: 4}; }
export function respond(res, status, data) {
  const body = data === undefined ? '' : JSON.stringify(data);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control':'no-store' });
  res.end(body);
}
export async function handleRequest(req, res, store) {
  const url = new URL(req.url ?? '/', 'http://127.0.0.1');
  const path = url.pathname;
  const detail = /^\/api\/projects\/(\d+)$/.exec(path);
  if (path !== '/api/projects' && !detail) return respond(res, 404, {message:'Ressource inexistante'});
  const method = req.method;
  if (method === 'GET') {
    if (detail) {
      const found = store.projects.find(p => p.id === Number(detail[1]));
      return found ? respond(res, 200, found) : respond(res, 404, {message:'Projet introuvable'});
    }
    const statut = url.searchParams.get('statut');
    if (statut && !statuts.has(statut)) return respond(res, 400, {message:'Statut inconnu'});
    return respond(res, 200, statut ? store.projects.filter(p=>p.statut===statut) : store.projects);
  }
  if (method === 'DELETE' && detail) {
    const index = store.projects.findIndex(p=>p.id===Number(detail[1]));
    if (index<0) return respond(res,404,{message:'Projet introuvable'});
    store.projects.splice(index,1);
    return respond(res,204);
  }
  if ((method === 'POST' && path === '/api/projects') || (method === 'PATCH' && detail)) {
    let raw='';
    try { for await (const chunk of req) {
      raw += chunk;
      if (raw.length > 10_000) return respond(res, 413, {message:'Corps trop volumineux'});
    }} catch { return respond(res,400,{message:'Corps invalide'}); }
    let data;
    try { data=JSON.parse(raw); } catch { return respond(res,400,{message:'JSON invalide'}); }
    if (!data || typeof data!=='object' || Array.isArray(data)) return respond(res,400,{message:'Objet attendu'});
    if (method==='POST') {
      if(typeof data.nom!=='string' || data.nom.trim().length<3 || data.nom.trim().length>100 ||
        typeof data.categorie!=='string' || !data.categorie.trim() || data.categorie.length>60 ||
        !statuts.has(data.statut)) return respond(res,400,{message:'Nom, catégorie ou statut invalide'});
      const project={id:store.nextId++, nom:data.nom.trim(), categorie:data.categorie.trim(), statut:data.statut};
      store.projects.push(project);
      return respond(res,201,project);
    }
    const found=store.projects.find(p=>p.id===Number(detail[1]));
    if (!found) return respond(res,404,{message:'Projet introuvable'});
    if(!statuts.has(data.statut)) return respond(res,400,{message:'Statut invalide'});
    found.statut=data.statut;
    return respond(res,200,found);
  }
  return respond(res,405,{message:'Méthode non autorisée'});
}
export function startServer(port=4000) {
  const store=createStore();
  const server=http.createServer((req,res)=> {handleRequest(req,res,store).catch(() => respond(res,500,{message:'Erreur interne'}));});
  server.listen(port,'127.0.0.1');
  return server;
}
if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  startServer();
  console.log('API locale disponible sur http://127.0.0.1:4000/api/projects');
}
