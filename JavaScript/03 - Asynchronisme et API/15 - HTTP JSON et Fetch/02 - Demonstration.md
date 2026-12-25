# Démonstration — Lire une API locale

**Terminal 1**, depuis la racine du coffre :

```bash
node Ressources/Tests/api-lot05.cjs
```

**Terminal 2**, depuis un dossier où tu crées `demo.mjs` :

```js
const url = 'http://127.0.0.1:5605/api/livres';

try {
  const reponse = await fetch(url);
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
  const livres = await reponse.json();
  if (!Array.isArray(livres)) throw new Error('Format inattendu');
  livres.forEach((livre) => console.log(`${livre.id} : ${livre.titre}`));
} catch (erreur) {
  console.error('Lecture impossible :', erreur.message);
}
```

1. Vérifier que la page `http://127.0.0.1:5605/api/livres` affiche du JSON.
2. Exécuter `node demo.mjs` avec un Node.js moderne (`fetch` intégré).
3. Remplacer la route par `/api/livres/999` : le code doit détecter le `404`.
4. Arrêter le serveur : observer l'erreur réseau, différente de l'erreur HTTP.
5. Relancer le serveur avant de passer aux TP.
