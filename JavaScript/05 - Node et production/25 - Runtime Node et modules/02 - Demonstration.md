# Chapitre 25 — Démonstration guidée

### Démonstration : exécuter un script et importer `node:os`

Crée `diagnostic.mjs` :

```js
import os from 'node:os';
console.log('Node :', process.versions.node);
console.log('Plateforme :', os.platform());
console.log('Processeurs logiques :', os.availableParallelism());
```

Lance `node diagnostic.mjs`. Observe que l’application ne nécessite aucun navigateur ni `npm install`.

Ensuite lance `node -p "process.platform"`. Les options CLI de Node permettent d’exécuter une expression ou un fichier.

### Séparer deux modules

Crée `outil.mjs` : `export const double = n => n * 2;` et `main.mjs` :

```js
import { double } from './outil.mjs';
console.log(double(4));
```

Exécute `node main.mjs`. Change une valeur puis observe le résultat. Un module natif s’importe avec le préfixe `node:` ; un fichier local s’importe avec un chemin relatif.

[[05 - Node et production/25 - Runtime Node et modules/00 - Parcours|Retour au parcours]]
