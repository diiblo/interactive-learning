# Corrigé 25-01 — Inspecter la version de Node

## Raisonnement

Node exécute du JavaScript hors du navigateur. Le langage est identique, mais les API d’hébergement diffèrent.

Ne confonds pas la version Node avec celle de V8 ou de npm : `process.versions.node` isole la version du runtime.

## Solution JavaScript complète

```js
export function runtimeInfo() {
  const major = Number(process.versions.node.split('.')[0]);
  return { runtime: 'Node.js', major, platform: process.platform };
}
```

**Fichier exécutable :** `Code/CH25-TP01-solution.mjs`.

## Vérification

Depuis la racine du coffre Obsidian :

```bash
node --test Ressources/Tests/lot09.test.mjs
```

Le test contient un scénario couvrant ce TP et les cas limites indiqués dans la consigne. Il vérifie les **solutions fournies**, pas ton fichier de départ.

## À retenir

- Node exécute du JavaScript hors du navigateur. Le langage est identique, mais les API d’hébergement diffèrent.
- Ne confonds pas la version Node avec celle de V8 ou de npm : `process.versions.node` isole la version du runtime.

[[05 - Node et production/25 - Runtime Node et modules/TP/TP 01 - Inspecter la version de Node|Retour à l’énoncé]] · [[05 - Node et production/25 - Runtime Node et modules/00 - Parcours|Parcours du chapitre]]
