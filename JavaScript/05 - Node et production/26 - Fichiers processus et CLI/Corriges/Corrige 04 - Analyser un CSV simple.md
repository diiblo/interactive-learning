# Corrigé 26-04 — Analyser un CSV simple

## Raisonnement

Un CSV réel peut contenir des virgules entre guillemets. Ce TP utilise volontairement un format restreint ; utilise un parseur adapté pour du CSV général.

`Number("")` retourne 0. Pour des données réelles, il faut aussi refuser explicitement les champs numériques vides.

## Solution JavaScript complète

```js
export function csvSummary(text) {
  const lines = text.trim().split(/\r?\n/).filter(Boolean);
  if (lines.shift()?.trim() !== 'produit,prix,quantite') throw new Error('En-tête attendu');
  let total = 0;
  for (const line of lines) {
    const parts = line.split(',');
    if (parts.length !== 3 || parts.some(v => !v.trim())) throw new Error('Ligne invalide');
    const price = Number(parts[1]);
    const quantity = Number(parts[2]);
    if (!Number.isFinite(price) || price < 0 || !Number.isInteger(quantity) || quantity < 0) {
      throw new Error('Prix ou quantité invalide');
    }
    total += price * quantity;
  }
  return { lines: lines.length, total };
}
```

**Fichier exécutable :** `Code/CH26-TP04-solution.mjs`.

## Vérification

Depuis la racine du coffre Obsidian :

```bash
node --test Ressources/Tests/lot09.test.mjs
```

Le test contient un scénario couvrant ce TP et les cas limites indiqués dans la consigne. Il vérifie les **solutions fournies**, pas ton fichier de départ.

## À retenir

- Un CSV réel peut contenir des virgules entre guillemets. Ce TP utilise volontairement un format restreint ; utilise un parseur adapté pour du CSV général.
- `Number("")` retourne 0. Pour des données réelles, il faut aussi refuser explicitement les champs numériques vides.

[[05 - Node et production/26 - Fichiers processus et CLI/TP/TP 04 - Analyser un CSV simple|Retour à l’énoncé]] · [[05 - Node et production/26 - Fichiers processus et CLI/00 - Parcours|Parcours du chapitre]]
