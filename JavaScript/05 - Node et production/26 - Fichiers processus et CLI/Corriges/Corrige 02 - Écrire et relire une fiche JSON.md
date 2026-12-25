# Corrigé 26-02 — Écrire et relire une fiche JSON

## Raisonnement

`fs/promises` utilise `await` pour les accès disque. `writeFile` remplace le fichier ciblé : ne le lance pas au hasard sur un document important.

Précise toujours `utf8` pour les fichiers texte. Un JSON invalide produira une erreur lors de `JSON.parse`.

## Solution JavaScript complète

```js
import path from 'node:path';
import { mkdir, writeFile } from 'node:fs/promises';
export async function saveProfile(folder, profile) {
  if (typeof profile?.name !== 'string' || !profile.name.trim()) {
    throw new TypeError('Nom requis');
  }
  await mkdir(folder, { recursive: true });
  const file = path.join(folder, 'profil.json');
  await writeFile(file, JSON.stringify(profile, null, 2) + '\n', 'utf8');
  return file;
}
```

**Fichier exécutable :** `Code/CH26-TP02-solution.mjs`.

## Vérification

Depuis la racine du coffre Obsidian :

```bash
node --test Ressources/Tests/lot09.test.mjs
```

Le test contient un scénario couvrant ce TP et les cas limites indiqués dans la consigne. Il vérifie les **solutions fournies**, pas ton fichier de départ.

## À retenir

- `fs/promises` utilise `await` pour les accès disque. `writeFile` remplace le fichier ciblé : ne le lance pas au hasard sur un document important.
- Précise toujours `utf8` pour les fichiers texte. Un JSON invalide produira une erreur lors de `JSON.parse`.

[[05 - Node et production/26 - Fichiers processus et CLI/TP/TP 02 - Écrire et relire une fiche JSON|Retour à l’énoncé]] · [[05 - Node et production/26 - Fichiers processus et CLI/00 - Parcours|Parcours du chapitre]]
