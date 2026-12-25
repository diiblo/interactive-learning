# Corrigé 26-01 — Construire un chemin portable

## Raisonnement

`path.join` assemble les chemins selon l’OS ; il n’assure pas à lui seul qu’un nom utilisateur reste dans un dossier autorisé.

La liste blanche autorise seulement lettres, chiffres, `_` et `-`. D’autres besoins demandent une politique adaptée.

## Solution JavaScript complète

```js
import path from 'node:path';
export function reportPath(folder, name) {
  if (typeof name !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(name)) {
    throw new Error('Nom invalide');
  }
  return path.join(folder, `${name}.json`);
}
```

**Fichier exécutable :** `Code/CH26-TP01-solution.mjs`.

## Vérification

Depuis la racine du coffre Obsidian :

```bash
node --test Ressources/Tests/lot09.test.mjs
```

Le test contient un scénario couvrant ce TP et les cas limites indiqués dans la consigne. Il vérifie les **solutions fournies**, pas ton fichier de départ.

## À retenir

- `path.join` assemble les chemins selon l’OS ; il n’assure pas à lui seul qu’un nom utilisateur reste dans un dossier autorisé.
- La liste blanche autorise seulement lettres, chiffres, `_` et `-`. D’autres besoins demandent une politique adaptée.

[[05 - Node et production/26 - Fichiers processus et CLI/TP/TP 01 - Construire un chemin portable|Retour à l’énoncé]] · [[05 - Node et production/26 - Fichiers processus et CLI/00 - Parcours|Parcours du chapitre]]
