# Démonstration guidée — Chapitre 29

## But

Tester le comportement du serveur et installer des protections de base avant publication.

## Étapes

1. Ouvre un terminal à la racine du coffre Obsidian.
2. Crée un fichier `demo29.mjs` séparé de tes corrigés.
3. Recopie le code et exécute `node demo29.mjs` (ou `node --test demo29.mjs` pour le chapitre 29).
4. Remplace au moins une valeur, note le résultat attendu, et vérifie-le.
5. Introduis volontairement une erreur et observe sa gestion.

```js
import test from 'node:test';
import assert from 'node:assert/strict';
function price(qty, cents){ if(!Number.isInteger(qty)||qty<0)throw Error('Quantité');return qty*cents; }
test('montant nominal',()=>assert.equal(price(2,150),300));
test('refus d’une quantité invalide',()=>assert.throws(()=>price(-1,150)));
```

## Comprendre

Tester le cas nominal ne suffit pas : un titre vide, des données trop grandes, un identifiant absent, un accès interdit et une session expirée sont des cas essentiels. Pour une API, vérifier le **code HTTP** et la **forme du JSON** ; ne pas tester des détails privés par accident.

## Critère de réussite

Tu expliques pourquoi le code fonctionne, où les entrées sont contrôlées et quelle erreur doit être levée en cas de donnée invalide.

[[05 - Node et production/29 - Tests et securite/00 - Parcours|Parcours du chapitre]]
