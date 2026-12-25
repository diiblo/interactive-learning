# Fiche pratique — Lot 08 (chapitres 22 à 24)

## Essentiel

| Problème | Outil adapté |
|---|---|
| Compter par statut | `Map` |
| Éliminer les doublons de chaînes | `Set` |
| Présenter une date ou un prix | `Intl` |
| Vérifier le format d'un ID | `RegExp` ancrée |
| Isoler les règles métier | Fonction pure dans un module ES |
| Remplacer un stockage en test | Adapter et injection |
| Tester sans npm | `node:test` et `node:assert/strict` |

## Commandes

```bash
node --test Ressources/Tests/lot08.test.mjs
node --test "Projets/03 - KanbanJS/Solution/tests/board.test.mjs"
```

## Erreurs à éviter

- `Map` et `Set` ne sont pas sérialisés directement comme des tableaux/objets JSON.
- Une date affichée dépend du fuseau : rends la règle explicite.
- Le `localStorage` peut être indisponible ou contenir des données corrompues.
- `textContent` protège des interprétations HTML accidentelles ; `innerHTML` sur des textes utilisateurs est à éviter.
- Le drag-and-drop ne suffit pas : prévoir une alternative clavier.
- Un test du domaine ne remplace pas une vérification dans un navigateur.

## Références

- [Map — MDN](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Map)
- [Set — MDN](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Set)
- [Intl — MDN](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Intl)
- [RegExp — MDN](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
- [node:test — Node.js](https://nodejs.org/api/test.html)

Retour : [[04 - JavaScript avance/00 - Partie|Partie IV]].
