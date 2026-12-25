# Corrigé 18-01 — Créer un package npm

## Principe de la solution

Un script npm est une commande déclarée dans package.json.

**Pourquoi ce choix ?** npm run start exécute le fichier JavaScript ; aucun paquet n’est requis. La solution sépare le chemin normal du traitement d’erreur et ne suppose pas qu’une réponse HTTP est toujours réussie.

## Code complet

Le fichier de référence est `Code/CH18-TP01-solution.js`. Tu peux recopier et modifier l’exemple complet :

```js
const information={name:'atelier-npm',private:true,type:'module',scripts:{start:'node main.js',test:'node --test'}};
console.log(JSON.stringify(information,null,2));
```

## Vérification

**Node.js** : exécuter `node Code/CH18-TP01-solution.js` depuis le dossier du chapitre.

Pour comparer après essai : `node Code/CH18-TP01-solution.js`.

## À retenir

Comprendre package.json et exécuter un script npm. Avant de passer au TP suivant, modifie au moins une donnée de test, provoque un échec et vérifie que ton programme reste compréhensible.

[[03 - Asynchronisme et API/18 - npm Vite et architecture/TP/TP 01 - Créer un package npm|Retour au TP]] · [[03 - Asynchronisme et API/18 - npm Vite et architecture/00 - Parcours|Parcours]]
