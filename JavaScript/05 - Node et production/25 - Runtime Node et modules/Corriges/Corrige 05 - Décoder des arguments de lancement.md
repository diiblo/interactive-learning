# Corrigé 25-05 — Décoder des arguments de lancement

## Raisonnement

`process.argv` contient le chemin de Node, le fichier lancé, puis les arguments utilisateur.

Le parsing est une frontière d’entrée : ne te contente pas de `Number(...)` sans valider la syntaxe et la plage.

## Solution JavaScript complète

```js
export function parsePort(args = []) {
  if (args.length === 0) return 3000;
  if (args.length !== 1 || !/^--port=\d+$/.test(args[0])) {
    throw new Error('Usage : --port=3000');
  }
  const port = Number(args[0].slice('--port='.length));
  if (port < 1 || port > 65535) throw new RangeError('Port invalide');
  return port;
}
```

**Fichier exécutable :** `Code/CH25-TP05-solution.mjs`.

## Vérification

Depuis la racine du coffre Obsidian :

```bash
node --test Ressources/Tests/lot09.test.mjs
```

Le test contient un scénario couvrant ce TP et les cas limites indiqués dans la consigne. Il vérifie les **solutions fournies**, pas ton fichier de départ.

## À retenir

- `process.argv` contient le chemin de Node, le fichier lancé, puis les arguments utilisateur.
- Le parsing est une frontière d’entrée : ne te contente pas de `Number(...)` sans valider la syntaxe et la plage.

[[05 - Node et production/25 - Runtime Node et modules/TP/TP 05 - Décoder des arguments de lancement|Retour à l’énoncé]] · [[05 - Node et production/25 - Runtime Node et modules/00 - Parcours|Parcours du chapitre]]
