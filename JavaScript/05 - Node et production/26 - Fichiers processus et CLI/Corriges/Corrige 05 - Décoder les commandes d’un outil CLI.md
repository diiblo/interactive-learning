# Corrigé 26-05 — Décoder les commandes d’un outil CLI

## Raisonnement

Les outils CLI utilisent `process.argv.slice(2)`. Le parsing doit être indépendant de la logique métier pour être testable.

Ne passe pas les valeurs utilisateur à une commande shell construite par concaténation. Ici on reste entièrement en JavaScript.

## Solution JavaScript complète

```js
export function parseCommand(args) {
  const [action, value, ...extra] = args;
  if (extra.length) throw new Error('Trop d’arguments');
  if (action === 'list' && value === undefined) return { action: 'list' };
  if (action === 'add' && typeof value === 'string' && value.trim()) {
    return { action: 'add', title: value.trim() };
  }
  if (action === 'remove' && /^[1-9]\d*$/.test(value ?? '')) {
    return { action: 'remove', id: Number(value) };
  }
  throw new Error('Usage: list | add "titre" | remove ID');
}
```

**Fichier exécutable :** `Code/CH26-TP05-solution.mjs`.

## Vérification

Depuis la racine du coffre Obsidian :

```bash
node --test Ressources/Tests/lot09.test.mjs
```

Le test contient un scénario couvrant ce TP et les cas limites indiqués dans la consigne. Il vérifie les **solutions fournies**, pas ton fichier de départ.

## À retenir

- Les outils CLI utilisent `process.argv.slice(2)`. Le parsing doit être indépendant de la logique métier pour être testable.
- Ne passe pas les valeurs utilisateur à une commande shell construite par concaténation. Ici on reste entièrement en JavaScript.

[[05 - Node et production/26 - Fichiers processus et CLI/TP/TP 05 - Décoder les commandes d’un outil CLI|Retour à l’énoncé]] · [[05 - Node et production/26 - Fichiers processus et CLI/00 - Parcours|Parcours du chapitre]]
