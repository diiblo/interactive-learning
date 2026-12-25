# Corrigé 25-02 — Distinguer API Node et API navigateur

## Raisonnement

`window` et `document` appartiennent au navigateur ; `node:fs` appartient à Node. Certaines API modernes, dont `fetch`, existent dans les deux environnements.

Une application serveur ne doit pas supposer que le DOM existe. Pour détecter une variable globale, `typeof document` est sûr.

## Solution JavaScript complète

```js
import { readFile } from 'node:fs/promises';
export function capabilities() {
  return {
    hasDocument: typeof document !== 'undefined',
    hasWindow: typeof window !== 'undefined',
    hasReadFile: typeof readFile === 'function'
  };
}
```

**Fichier exécutable :** `Code/CH25-TP02-solution.mjs`.

## Vérification

Depuis la racine du coffre Obsidian :

```bash
node --test Ressources/Tests/lot09.test.mjs
```

Le test contient un scénario couvrant ce TP et les cas limites indiqués dans la consigne. Il vérifie les **solutions fournies**, pas ton fichier de départ.

## À retenir

- `window` et `document` appartiennent au navigateur ; `node:fs` appartient à Node. Certaines API modernes, dont `fetch`, existent dans les deux environnements.
- Une application serveur ne doit pas supposer que le DOM existe. Pour détecter une variable globale, `typeof document` est sûr.

[[05 - Node et production/25 - Runtime Node et modules/TP/TP 02 - Distinguer API Node et API navigateur|Retour à l’énoncé]] · [[05 - Node et production/25 - Runtime Node et modules/00 - Parcours|Parcours du chapitre]]
