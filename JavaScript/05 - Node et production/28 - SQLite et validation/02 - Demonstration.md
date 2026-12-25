# Démonstration guidée — Chapitre 28

## But

Passer d’une API en mémoire à une base SQLite persistante, avec validations et transactions.

## Étapes

1. Ouvre un terminal à la racine du coffre Obsidian.
2. Crée un fichier `demo28.mjs` séparé de tes corrigés.
3. Recopie le code et exécute `node demo28.mjs` (ou `node --test demo29.mjs` pour le chapitre 29).
4. Remplace au moins une valeur, note le résultat attendu, et vérifie-le.
5. Introduis volontairement une erreur et observe sa gestion.

```js
import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync(':memory:');
db.exec('CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT NOT NULL)');
const add = db.prepare('INSERT INTO books(title) VALUES (?)');
add.run('Dune');
console.log(db.prepare('SELECT * FROM books').all());
db.close();
```

## Comprendre

Dans cette formation, on utilise l’API native `node:sqlite` pour éviter d’ajouter des dépendances. Elle est disponible dans les versions Node récentes, mais son niveau de stabilité reste **release candidate en Node 24** : vérifie les notes de version avant une décision de production. Ici les tests tournent aussi sous Node 22.16 avec un avertissement *ExperimentalWarning*.

## Critère de réussite

Tu expliques pourquoi le code fonctionne, où les entrées sont contrôlées et quelle erreur doit être levée en cas de donnée invalide.

[[05 - Node et production/28 - SQLite et validation/00 - Parcours|Parcours du chapitre]]
