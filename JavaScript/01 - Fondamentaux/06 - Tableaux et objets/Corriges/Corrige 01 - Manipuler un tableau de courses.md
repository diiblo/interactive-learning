# Corrigé TP 01 — Manipuler un tableau de courses

> **À lire après ton essai.** Retourner au [[01 - Fondamentaux/06 - Tableaux et objets/TP/TP 01 - Manipuler un tableau de courses|TP 01]].

## Solution complète

```js
const achats = ["Stylo", "Cahier"];
achats.push("Classeur");
achats[0] = "Feutre";
console.log(`Longueur : ${achats.length}`);
for (const achat of achats) {
  console.log(achat);
}
```

**Fichier exécutable :** [[01 - Fondamentaux/06 - Tableaux et objets/Code/CH06-TP01-solution.js|CH06-TP01-solution.js]]

## Pourquoi cela fonctionne

Le tableau conserve l’ordre des éléments ; `push` modifie le tableau existant.

## Vérifications

- La dernière position vaut `achats.length - 1`.
- Que produit `achats[3]` avant un nouvel ajout ?

## Erreur fréquente

Utiliser `achats[3]` pour désigner le troisième élément produit une valeur `undefined`.

## Réinvestissement

Retirer le dernier élément avec `pop()` puis afficher la nouvelle longueur. Essaie d’abord dans une copie de ton fichier de départ, puis confronte les résultats.
