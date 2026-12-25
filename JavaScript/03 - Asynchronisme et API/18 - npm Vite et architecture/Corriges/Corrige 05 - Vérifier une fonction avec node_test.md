# Corrigé 18-05 — Vérifier une fonction avec node:test

## Principe de la solution

Les fonctions pures se testent sans DOM ni serveur.

**Pourquoi ce choix ?** node --test affiche deux réussites. La solution sépare le chemin normal du traitement d’erreur et ne suppose pas qu’une réponse HTTP est toujours réussie.

## Code complet

Le fichier de référence est `Code/CH18-TP05-solution.js`. Tu peux recopier et modifier l’exemple complet :

```js
export function filtrerLivres(livres,terme) {
  const q=terme.trim().toLocaleLowerCase('fr');
  return livres.filter(l=>l.titre.toLocaleLowerCase('fr').includes(q));
}
```

## Vérification

**Node.js** : exécuter `node Code/CH18-TP05-solution.js` depuis le dossier du chapitre.

Pour comparer après essai : `node Code/CH18-TP05-solution.js`.

## À retenir

Ajouter un test indépendant de l’interface pour une fonction de filtrage. Avant de passer au TP suivant, modifie au moins une donnée de test, provoque un échec et vérifie que ton programme reste compréhensible.

[[03 - Asynchronisme et API/18 - npm Vite et architecture/TP/TP 05 - Vérifier une fonction avec node:test|Retour au TP]] · [[03 - Asynchronisme et API/18 - npm Vite et architecture/00 - Parcours|Parcours]]
