// Lancer depuis la racine du coffre : node Ressources/Tests/api-lot06.cjs
const path=require('node:path');
(async()=>{
  const {createBookServer}=await import('../../Projets/02 - BookShelf/Solution/api/server.mjs');
  const serveur=createBookServer({vaultRoot:path.resolve(__dirname,'../..')});
  serveur.listen(5616,'127.0.0.1',()=>{
    console.log('API BookShelf : http://127.0.0.1:5616');
    console.log('Pages ateliers : http://127.0.0.1:5616/f/<chemin depuis la racine du coffre>');
  });
})().catch(e=>{console.error(e);process.exitCode=1;});
