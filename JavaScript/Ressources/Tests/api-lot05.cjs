// API d'exercices, locale seulement ; démarrer depuis la racine du coffre.
'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { URL } = require('node:url');
const HOST = '127.0.0.1';
const PORT = Number(process.env.JS_LOT05_PORT || 5605);
const BASE = path.resolve(__dirname,'../..');
const LIVRES = [
  { id: 1, titre: 'JavaScript moderne', auteur: 'Équipe pédagogique' },
  { id: 2, titre: 'Comprendre le DOM', auteur: 'Équipe pédagogique' },
  { id: 3, titre: 'Premiers pas avec HTTP', auteur: 'Équipe pédagogique' },
];
function envoyer(res, code, corps, type='application/json; charset=utf-8') {
  res.writeHead(code, { 'Content-Type': type, 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' });
  res.end(typeof corps === 'string' ? corps : JSON.stringify(corps));
}
const serveur = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${HOST}:${PORT}`);
  if (req.method === 'OPTIONS') { res.writeHead(204,{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type'});res.end();return; }
  if (req.method === 'GET' && url.pathname === '/api/livres') {
    const q = (url.searchParams.get('q') ?? '').toLocaleLowerCase('fr');
    return envoyer(res,200,LIVRES.filter((x)=>x.titre.toLocaleLowerCase('fr').includes(q)));
  }
  if (req.method === 'GET' && /^\/api\/livres\/\d+$/.test(url.pathname)) {
    const livre = LIVRES.find(x=>x.id===Number(url.pathname.split('/').pop()));
    return livre ? envoyer(res,200,livre) : envoyer(res,404,{erreur:'Livre introuvable'});
  }
  if (req.method === 'GET' && url.pathname === '/api/message') return envoyer(res,200,'Bonjour depuis le serveur local','text/plain; charset=utf-8');
  if (req.method === 'POST' && url.pathname === '/api/echo') {
    let texte='';
    for await (const part of req) {
      texte += part;
      if (texte.length > 8192) return envoyer(res,413,{erreur:'Trop long'});
    }
    let objet;
    try {objet=JSON.parse(texte);}catch {return envoyer(res,400,{erreur:'JSON invalide'});}
    if (!objet || typeof objet.titre!=='string' || !objet.titre.trim() || objet.titre.length>100) return envoyer(res,400,{erreur:'Titre invalide'});
    return envoyer(res,200,{titre:objet.titre.trim(),recu:true});
  }
  if (req.method === 'GET' && url.pathname === '/') return envoyer(res,200,'API de formation. Routes : /api/livres, /api/message, /api/echo','text/plain; charset=utf-8');
  // Ne servir que les deux pages du TP 15-06 et leurs scripts, sans navigation arbitraire.
  if (req.method === 'GET' && /^\/03 - Asynchronisme et API\/15 - HTTP JSON et Fetch\/Code\/CH15-TP06-(index\.html|corrige\.html|depart\.js|solution\.js)$/.test(decodeURIComponent(url.pathname))) {
    const relative=decodeURIComponent(url.pathname).slice(1);
    const cible=path.resolve(BASE,relative);
    const data=fs.readFileSync(cible);
    res.writeHead(200,{'Content-Type':cible.endsWith('.html')?'text/html; charset=utf-8':'text/javascript; charset=utf-8','Cache-Control':'no-store'});
    res.end(data);return;
  }
  return envoyer(res,404,{erreur:'Route inconnue'});
});
if (require.main === module) serveur.listen(PORT,HOST,()=>console.log(`API Lot 05 : http://${HOST}:${PORT}/`));
module.exports = { serveur, LIVRES };
