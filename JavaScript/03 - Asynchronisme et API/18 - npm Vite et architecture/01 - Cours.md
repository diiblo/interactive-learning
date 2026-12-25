# Chapitre 18 — npm, Vite et architecture d'une application connectée

> **But :** passer d'un exercice isolé à un projet JavaScript modulaire, construit, testé et facile à exécuter.

## 1. À quoi sert npm ?

Node.js exécute JavaScript côté machine. **npm** est un gestionnaire de paquets et un outil pour lancer des scripts. Le fichier `package.json` décrit le nom du projet, ses dépendances et les commandes courantes.

```json
{
  "name":"atelier-javascript",
  "private":true,
  "type":"module",
  "scripts":{"dev":"vite", "build":"vite build", "preview":"vite preview", "test":"node --test"},
  "devDependencies":{"vite":"^7.0.0"}
}
```

`npm install` installe les paquets ; `npm run dev` lance le serveur de développement ; `npm run build` prépare une livraison optimisée. **Ne pas recopier un dossier `node_modules` dans un coffre Obsidian ou dans Git.**

## 2. Vite n'est pas un framework de composants

Vite prépare l'environnement de développement et le build ; il n'exige pas React. Dans cette formation, sélectionner le template **vanilla** :

```bash
npm create vite@latest mon-catalogue -- --template vanilla
cd mon-catalogue
npm install
npm run dev
```

Avec les versions actuelles, la documentation Vite demande une version de Node.js compatible, notamment 20.19+ ou 22.12+. Vérifier `node --version`. Le projet BookShelf fournit déjà un `package.json` et n'oblige pas à relancer l'assistant de création.

## 3. Une structure simple et saine

```text
bookshelf/
  index.html
  package.json
  .env.example
  src/
    main.js        # événements, orchestration
    api.js         # appels HTTP
    state.js       # fonctions pures
    ui.js          # construction du DOM
    style.css
  tests/
    state.test.mjs
```

La frontière est importante : `api.js` n'accède pas directement au DOM ; `ui.js` ne décide pas du code de statut d'une réponse HTTP ; `state.js` contient des fonctions simples pouvant être testées sans navigateur.

## 4. Une seule définition de l'URL d'API

```js
const base = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5616';
export const API_URL = new URL('/api/livres', base).toString();
```

Les variables `VITE_` sont insérées **dans le code remis au navigateur**. Elles servent aux réglages publics, pas aux secrets : ni mot de passe, ni clé privée dans `.env` frontend. Un fichier `.env.example` documente les variables sans divulguer d'identifiants.

## 5. Développement et production

- **`npm run dev` :** démarrage rapide, rechargement à chaud, messages utiles.
- **`npm run build` :** production du dossier `dist/`.
- **`npm run preview` :** aperçu local du bundle, pas un serveur de production complet.

Le dossier `dist/` contient les ressources statiques. **Il ne remplace pas l'API** : une application déployée doit connaître une URL de backend accessible et correctement configurée.

## 6. Tester le code métier avec Node.js

```js
// src/state.js
export function compterTermines(livres) {
  return livres.filter(l => l.statut === 'termine').length;
}
```

```js
// tests/state.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {compterTermines} from '../src/state.js';
test('compte les livres terminés', () => {
  assert.equal(compterTermines([{statut:'termine'}, {statut:'a-lire'}]),1);
});
```

La logique d'affichage nécessite également des tests dans un vrai navigateur ; ici, les tests unitaires ciblent seulement les fonctions pures.

## 7. Démonstration guidée

1. Ouvrir `Projets/02 - BookShelf/Solution/client/`.
2. Vérifier le `package.json`, `src/api.js` et `src/ui.js`.
3. Démarrer l'API locale (sans npm) avec `node Ressources/Tests/api-lot06.cjs` à la racine du coffre.
4. Dans le dossier client, installer et démarrer Vite : `npm install`, puis `npm run dev`.
5. Créer un livre, filtrer, changer un statut, supprimer un livre.
6. Exécuter `npm test`, puis `npm run build`.

## 8. Erreurs classiques

- Lancer `npm run dev` dans un dossier qui ne contient pas `package.json`.
- Déplacer un module sans mettre à jour ses imports relatifs.
- Employer `file://` pour des modules Fetch et rencontrer des limites d'origine.
- Stocker un secret dans une variable `VITE_`.
- Supposer que `npm run build` démarre l'API.

**Références :** https://vite.dev/guide/ ; https://docs.npmjs.com/cli/using-npm/scripts
