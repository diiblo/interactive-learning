# Fiche pratique — Lot 10

## SQLite

```js
import { DatabaseSync } from 'node:sqlite';
const db=new DatabaseSync(':memory:');
db.exec('CREATE TABLE books(id INTEGER PRIMARY KEY,title TEXT NOT NULL)');
const insert=db.prepare('INSERT INTO books(title) VALUES (?)');
insert.run('Dune');
console.log(db.prepare('SELECT * FROM books').all());
db.close();
```

**Rappels :** requêtes préparées pour les valeurs, transactions pour les opérations multi-écritures, `foreign_keys=ON`, sauvegardes/restaurations testées et migrations planifiées.

## Tests Node.js

```bash
node --test Ressources/Tests/lot10.test.mjs
```

`node:test` et `node:assert/strict` font partie de la bibliothèque standard.

## Sécurité serveur

- Toujours valider les entrées HTTP côté serveur.
- Authentifier puis autoriser chaque action **sur la ressource concernée**.
- Ne jamais journaliser des mots de passe, jetons ou cookies.
- Préférer cookies HttpOnly/SameSite/Secure sur HTTPS, avec défense CSRF adaptée.
- Une application à plusieurs instances a besoin d'un stockage partagé pour les sessions et les limites de débit.
- Docker ne remplace pas TLS, les mises à jour et les sauvegardes.

## Livraison

- `npm test`, syntaxe, test intégration et recette manuelle.
- Variables d’environnement hors du code.
- Dockerfile non-root et volume persistant SQLite.
- Health, readiness, monitoring, arrêt propre et restauration testée.

[[Projets/04 - ProjectHub/00 - Projet ProjectHub|ProjectHub]] · [[Projets/05 - Projet autonome/00 - Projet autonome|Projet autonome]]
