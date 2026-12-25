import http from 'node:http';
import {readFile} from 'node:fs/promises';
import path from 'node:path';

const DEPART = [
  {id:1,titre:'JavaScript pratique',auteur:'Mina',annee:2022,statut:'a-lire'},
  {id:2,titre:'Le Web moderne',auteur:'Alex',annee:2021,statut:'en-cours'},
  {id:3,titre:'Comprendre les API',auteur:'Sam',annee:2024,statut:'termine'},
];
const STATUTS = new Set(['a-lire','en-cours','termine']);
const ORIGINES = new Set(['http://127.0.0.1:5173','http://localhost:5173']);
const MIME = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8'};

export function verifierLivre(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return 'Objet JSON attendu';
  if (!Object.keys(data).every(c=>['titre','auteur','annee','statut'].includes(c))) return 'Champ inconnu';
  if (typeof data.titre !== 'string' || !data.titre.trim() || data.titre.trim().length > 80) return 'Titre requis (80 caractères maximum)';
  if (typeof data.auteur !== 'string' || !data.auteur.trim() || data.auteur.trim().length > 80) return 'Auteur requis (80 caractères maximum)';
  if (!Number.isInteger(data.annee) || data.annee < 1450 || data.annee > 2100) return 'Année invalide';
  if (!STATUTS.has(data.statut)) return 'Statut invalide';
  return null;
}
const envoyer = (res,status,data)=> {
  res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});
  res.end(JSON.stringify(data));
};
async function corpsJSON(req) {
  let texte='';
  for await (const morceau of req) {
    texte+=morceau;
    if (texte.length>30_000) {const e=new Error('Corps trop volumineux');e.status=413;throw e;}
  }
  try {return JSON.parse(texte);}catch {const e=new Error('JSON invalide');e.status=400;throw e;}
}
function temporisation(ms){return new Promise(resolve=>setTimeout(resolve,ms));}

export function createBookServer({vaultRoot=null}={}) {
  let livres=DEPART.map(l=>({...l}));
  let prochainId=4;
  return http.createServer(async(req,res)=>{
    try {
      const origine=req.headers.origin;
      if (origine && ORIGINES.has(origine)) {
        res.setHeader('Access-Control-Allow-Origin',origine);
        res.setHeader('Vary','Origin');
        res.setHeader('Access-Control-Allow-Methods','GET,POST,PUT,PATCH,DELETE,OPTIONS');
        res.setHeader('Access-Control-Allow-Headers','Content-Type');
      }
      // In a lab, unknown cross-origin calls are denied rather than exposed.
      if (origine && !ORIGINES.has(origine)) return envoyer(res,403,{erreur:'Origine non autorisée'});
      if (req.method==='OPTIONS') {res.writeHead(204);res.end();return;}
      const url=new URL(req.url,'http://localhost');
      if (url.pathname==='/api/slow' && req.method==='GET') {
        const ms=Math.min(1200,Math.max(0,Number(url.searchParams.get('ms'))||100));
        await temporisation(ms);return envoyer(res,200,{attente:ms});
      }
      if(url.pathname==='/api/livres' && req.method==='GET') {
        const delay=Math.min(1200,Math.max(0,Number(url.searchParams.get('delay'))||0));
        if(delay)await temporisation(delay);
        const q=(url.searchParams.get('q')||'').toLocaleLowerCase('fr');
        return envoyer(res,200,livres.filter(l=>l.titre.toLocaleLowerCase('fr').includes(q)).map(l=>({...l})));
      }
      if(url.pathname==='/api/livres' && req.method==='POST') {
        const data=await corpsJSON(req);const erreur=verifierLivre(data);
        if(erreur)return envoyer(res,400,{erreur});
        const livre={id:prochainId++,titre:data.titre.trim(),auteur:data.auteur.trim(),annee:data.annee,statut:data.statut};
        livres.push(livre);return envoyer(res,201,livre);
      }
      const match=/^\/api\/livres\/(\d+)$/.exec(url.pathname);
      if(match) {
        const id=Number(match[1]);const index=livres.findIndex(l=>l.id===id);
        if(index<0) return envoyer(res,404,{erreur:'Livre introuvable'});
        if(req.method==='GET')return envoyer(res,200,{...livres[index]});
        if(req.method==='DELETE') {livres.splice(index,1);res.writeHead(204);res.end();return;}
        if(req.method==='PUT' || req.method==='PATCH') {
          const donnees=await corpsJSON(req);
          if(!donnees || typeof donnees!=='object' || Array.isArray(donnees))return envoyer(res,400,{erreur:'Objet attendu'});
          const modifie=req.method==='PUT' ? donnees : {...livres[index],...donnees};
          const objet={titre:modifie.titre,auteur:modifie.auteur,annee:modifie.annee,statut:modifie.statut};
          // Check unknown keys on partial and full payloads; ID cannot be changed.
          if(Object.keys(donnees).some(k=>!['titre','auteur','annee','statut'].includes(k)))return envoyer(res,400,{erreur:'Champ inconnu'});
          const erreur=verifierLivre(objet);
          if(erreur)return envoyer(res,400,{erreur});
          livres[index]={id,...objet,titre:objet.titre.trim(),auteur:objet.auteur.trim()};
          return envoyer(res,200,{...livres[index]});
        }
        return envoyer(res,405,{erreur:'Méthode non permise'});
      }
      if (vaultRoot && url.pathname.startsWith('/f/')) {
        const relative=decodeURIComponent(url.pathname.slice(3));
        // Resolve beneath vault root; reject path traversal.
        const file=path.resolve(vaultRoot,relative);
        const root=path.resolve(vaultRoot);
        if(!file.startsWith(root+path.sep))return envoyer(res,403,{erreur:'Chemin refusé'});
        try {const data=await readFile(file);res.writeHead(200,{'Content-Type':MIME[path.extname(file)]||'application/octet-stream'});res.end(data);}
        catch {envoyer(res,404,{erreur:'Fichier absent'});}
        return;
      }
      if(url.pathname==='/'){
        res.writeHead(200,{'Content-Type':'text/plain; charset=utf-8'});
        res.end('API BookShelf : GET /api/livres, GET /api/slow et /f/<chemin de fichier>');return;
      }
      envoyer(res,404,{erreur:'Route absente'});
    } catch(e) {envoyer(res,e.status||500,{erreur:e.status?e.message:'Erreur interne'});}
  });
}
if (process.argv[1] && import.meta.url===new URL(`file://${path.resolve(process.argv[1])}`).href) {
  const serveur=createBookServer();
  serveur.listen(5616,'127.0.0.1',()=>console.log('BookShelf API : http://127.0.0.1:5616'));
}
