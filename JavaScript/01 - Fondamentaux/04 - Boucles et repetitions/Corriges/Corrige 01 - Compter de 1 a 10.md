# Corrigé TP 01 — Compter de 1 à 10

> **À lire après ton essai.** Retourner au [[01 - Fondamentaux/04 - Boucles et repetitions/TP/TP 01 - Compter de 1 a 10|TP 01]].

## Solution complète

```js
for (let compteur = 1; compteur <= 10; compteur++) {
  console.log(compteur);
}
```

**Fichier exécutable :** [[01 - Fondamentaux/04 - Boucles et repetitions/Code/CH04-TP01-solution.js|CH04-TP01-solution.js]]

## Pourquoi cela fonctionne

La condition `compteur <= 10` inclut 10 ; `compteur < 10` l’exclurait.

## Vérifications

- Avec une borne de 3, la sortie serait 1, 2, 3.
- Si tu commences à 0, quel changement faut-il faire pour conserver dix lignes ?

## Erreur fréquente

Confondre `<` et `<=` fait perdre la dernière itération.

## Réinvestissement

Afficher uniquement les nombres pairs en changeant le pas. Essaie d’abord dans une copie de ton fichier de départ, puis confronte les résultats.
