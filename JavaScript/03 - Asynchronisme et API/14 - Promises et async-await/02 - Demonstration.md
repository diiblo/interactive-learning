# Démonstration — Construire un traitement asynchrone robuste

On simule une lecture de catalogue, sans réseau :

```js
const attendre = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function lireProduit(id) {
  await attendre(30);
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error('Identifiant invalide');
  }
  return { id, nom: 'Clavier', prix: 30 };
}

async function main() {
  try {
    const produit = await lireProduit(1);
    console.log(`${produit.nom} : ${produit.prix} €`);
  } catch (erreur) {
    console.error('Chargement impossible :', erreur.message);
  } finally {
    console.log('Terminé');
  }
}
main();
```

**À reproduire :** lancer avec `node demo.js`, puis modifier l'identifiant en `-1`. Observer le chemin succès puis erreur. Remplacer `await` par un appel sans attente et constater qu'on reçoit une Promise, pas directement un produit.
