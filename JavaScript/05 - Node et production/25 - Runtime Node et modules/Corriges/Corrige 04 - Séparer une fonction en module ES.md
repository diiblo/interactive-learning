# Corrigé 25-04 — Séparer une fonction en module ES

## Raisonnement

En ES modules, `export` rend une fonction utilisable ailleurs ; `import` crée une dépendance explicite.

Dans Node, l’extension `.mjs` désigne un module ES. Le fichier utilitaire est fourni avec le lot.

## Solution JavaScript complète

```js
import { splitDuration } from './CH25-utils.mjs';
export function formatDuration(totalMinutes) {
  const { hours, minutes } = splitDuration(totalMinutes);
  return `${hours} h ${String(minutes).padStart(2, '0')} min`;
}
```

**Fichier exécutable :** `Code/CH25-TP04-solution.mjs`.

## Vérification

Depuis la racine du coffre Obsidian :

```bash
node --test Ressources/Tests/lot09.test.mjs
```

Le test contient un scénario couvrant ce TP et les cas limites indiqués dans la consigne. Il vérifie les **solutions fournies**, pas ton fichier de départ.

## À retenir

- En ES modules, `export` rend une fonction utilisable ailleurs ; `import` crée une dépendance explicite.
- Dans Node, l’extension `.mjs` désigne un module ES. Le fichier utilitaire est fourni avec le lot.

[[05 - Node et production/25 - Runtime Node et modules/TP/TP 04 - Séparer une fonction en module ES|Retour à l’énoncé]] · [[05 - Node et production/25 - Runtime Node et modules/00 - Parcours|Parcours du chapitre]]
