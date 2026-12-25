# Corrigé 26-03 — Lister seulement des fichiers Markdown

## Raisonnement

`Dirent.isFile()` évite de traiter un répertoire comme un fichier. Ce TP ne traverse pas les sous-dossiers.

L’ordre de tri locale peut varier ; le test utilise deux noms clairement ordonnés.

## Solution JavaScript complète

```js
import { readdir } from 'node:fs/promises';
export async function listMarkdown(folder) {
  const entries = await readdir(folder, { withFileTypes: true });
  return entries
    .filter(e => e.isFile() && e.name.toLowerCase().endsWith('.md'))
    .map(e => e.name)
    .sort((a, b) => a.localeCompare(b, 'fr'));
}
```

**Fichier exécutable :** `Code/CH26-TP03-solution.mjs`.

## Vérification

Depuis la racine du coffre Obsidian :

```bash
node --test Ressources/Tests/lot09.test.mjs
```

Le test contient un scénario couvrant ce TP et les cas limites indiqués dans la consigne. Il vérifie les **solutions fournies**, pas ton fichier de départ.

## À retenir

- `Dirent.isFile()` évite de traiter un répertoire comme un fichier. Ce TP ne traverse pas les sous-dossiers.
- L’ordre de tri locale peut varier ; le test utilise deux noms clairement ordonnés.

[[05 - Node et production/26 - Fichiers processus et CLI/TP/TP 03 - Lister seulement des fichiers Markdown|Retour à l’énoncé]] · [[05 - Node et production/26 - Fichiers processus et CLI/00 - Parcours|Parcours du chapitre]]
