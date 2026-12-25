# Démonstration guidée — Chapitre 30

## But

Préparer une application reproductible, observable, testée et déployable.

## Étapes

1. Ouvre un terminal à la racine du coffre Obsidian.
2. Crée un fichier `demo30.mjs` séparé de tes corrigés.
3. Recopie le code et exécute `node demo30.mjs` (ou `node --test demo29.mjs` pour le chapitre 29).
4. Remplace au moins une valeur, note le résultat attendu, et vérifie-le.
5. Introduis volontairement une erreur et observe sa gestion.

```js
import { DatabaseSync } from 'node:sqlite';
const db=new DatabaseSync(':memory:');
db.exec("CREATE TABLE tasks (id INTEGER PRIMARY KEY, status TEXT);CREATE INDEX idx_status ON tasks(status)");
console.log(db.prepare("EXPLAIN QUERY PLAN SELECT id FROM tasks WHERE status=?").all('done'));
db.close();
```

## Comprendre

Un cache de petite taille peut réduire les lectures répétées ; une entrée périmée est toutefois dangereuse pour le métier. Définir une durée de vie, une capacité maximale et l’invalidation après mutation. Les caches ne remplacent pas une base fiable.

## Critère de réussite

Tu expliques pourquoi le code fonctionne, où les entrées sont contrôlées et quelle erreur doit être levée en cas de donnée invalide.

[[05 - Node et production/30 - Production et CI-CD/00 - Parcours|Parcours du chapitre]]
