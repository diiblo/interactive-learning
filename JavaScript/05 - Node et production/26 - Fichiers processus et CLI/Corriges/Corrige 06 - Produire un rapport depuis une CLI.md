# Corrigé 26-06 — Produire un rapport depuis une CLI

## Raisonnement

Les variables d’environnement viennent de `process.env`. Elles servent à configurer sans modifier le code, pas à garantir une valeur fiable.

Un rapport d’apprentissage peut écraser un fichier existant. Une application réelle doit préciser la politique d’écrasement et de sauvegarde.

## Solution JavaScript complète

```js
import path from 'node:path';
import { mkdir, writeFile } from 'node:fs/promises';
export async function writeReport(folder, entries, env = process.env) {
  if (!Array.isArray(entries) || entries.some(e => typeof e?.done !== 'boolean')) {
    throw new TypeError('Tâches invalides');
  }
  const name = env.REPORT_NAME ?? 'bilan';
  if (!/^[a-zA-Z0-9_-]+$/.test(name)) throw new Error('Nom de rapport invalide');
  const summary = { count: entries.length, completed: entries.filter(e => e.done).length };
  summary.remaining = summary.count - summary.completed;
  await mkdir(folder, { recursive: true });
  const file = path.join(folder, `${name}.json`);
  await writeFile(file, JSON.stringify(summary, null, 2) + '\n', 'utf8');
  return { file, summary };
}
```

**Fichier exécutable :** `Code/CH26-TP06-solution.mjs`.

## Vérification

Depuis la racine du coffre Obsidian :

```bash
node --test Ressources/Tests/lot09.test.mjs
```

Le test contient un scénario couvrant ce TP et les cas limites indiqués dans la consigne. Il vérifie les **solutions fournies**, pas ton fichier de départ.

## À retenir

- Les variables d’environnement viennent de `process.env`. Elles servent à configurer sans modifier le code, pas à garantir une valeur fiable.
- Un rapport d’apprentissage peut écraser un fichier existant. Une application réelle doit préciser la politique d’écrasement et de sauvegarde.

[[05 - Node et production/26 - Fichiers processus et CLI/TP/TP 06 - Produire un rapport depuis une CLI|Retour à l’énoncé]] · [[05 - Node et production/26 - Fichiers processus et CLI/00 - Parcours|Parcours du chapitre]]
