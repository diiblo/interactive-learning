# Corrigé 25-03 — Lire les informations de la machine

## Raisonnement

La bibliothèque standard de Node expose `node:os`, `node:path`, `node:http`, `node:fs/promises` sans npm.

Un nombre de processeurs logiques ne garantit pas autant de cœurs physiques. Ces chiffres servent ici au diagnostic.

## Solution JavaScript complète

```js
import os from 'node:os';
export function machineInfo() {
  return {
    cpuCount: os.availableParallelism(),
    memoryMB: Math.round(os.totalmem() / (1024 * 1024)),
    platform: os.platform()
  };
}
```

**Fichier exécutable :** `Code/CH25-TP03-solution.mjs`.

## Vérification

Depuis la racine du coffre Obsidian :

```bash
node --test Ressources/Tests/lot09.test.mjs
```

Le test contient un scénario couvrant ce TP et les cas limites indiqués dans la consigne. Il vérifie les **solutions fournies**, pas ton fichier de départ.

## À retenir

- La bibliothèque standard de Node expose `node:os`, `node:path`, `node:http`, `node:fs/promises` sans npm.
- Un nombre de processeurs logiques ne garantit pas autant de cœurs physiques. Ces chiffres servent ici au diagnostic.

[[05 - Node et production/25 - Runtime Node et modules/TP/TP 03 - Lire les informations de la machine|Retour à l’énoncé]] · [[05 - Node et production/25 - Runtime Node et modules/00 - Parcours|Parcours du chapitre]]
