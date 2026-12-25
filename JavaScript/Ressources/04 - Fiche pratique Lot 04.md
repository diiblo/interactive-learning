# Aide rapide — Lot 04

## Validation

```js
const texte = champ.value.trim();
if (!texte || texte.length > 80) return;
const entier = Number(champ.value);
if (!Number.isInteger(entier) || entier < 0) return;
```

## Stockage

```js
try {
  localStorage.setItem('cle', JSON.stringify(donnees));
} catch {
  // Le navigateur peut refuser l’écriture.
}
```

## Modules

```js
// modele.mjs
export function ajouter(a, item) { return [...a, item]; }

// main.js
import { ajouter } from './modele.mjs';
```

**Démarrer le serveur local :** `node Ressources/Tests/serveur-local.cjs` puis `http://localhost:5500/`.

**Important :** le stockage local n’est pas un compte utilisateur ni une base de données serveur.
