# Chapitre 28 — SQLite et validation serveur

> **But :** Passer d’une API en mémoire à une base SQLite persistante, avec validations et transactions.

## Objectifs à acquérir

- Créer une base et un schéma SQL avec contraintes.
- Comprendre la validation de données à la frontière HTTP.
- Écrire des opérations préparées et des transactions.
- Paginer et filtrer sans interpolation SQL.
- Vérifier la persistance après redémarrage.

## Cours pas à pas

### 01 — Pourquoi SQLite ?

La mini-API du chapitre 27 perd son état à chaque redémarrage. SQLite enregistre les données dans **un fichier**, pratique pour un projet individuel ou un petit service. Une base `:memory:` sert aux tests, mais disparaît à la fermeture. SQLite est embarqué : aucun serveur SQL séparé n’est requis.

### 02 — Node.js et SQLite

Dans cette formation, on utilise l’API native `node:sqlite` pour éviter d’ajouter des dépendances. Elle est disponible dans les versions Node récentes, mais son niveau de stabilité reste **release candidate en Node 24** : vérifie les notes de version avant une décision de production. Ici les tests tournent aussi sous Node 22.16 avec un avertissement *ExperimentalWarning*.

### 03 — Créer et sécuriser le schéma

Une table peut définir `NOT NULL`, `CHECK`, `UNIQUE`, des clés étrangères et des indexes. Valider à la fois **en JavaScript** (messages compréhensibles) et **en SQL** (invariants même en cas d’oubli de validation applicative). `PRAGMA foreign_keys=ON` doit être activé pour chaque connexion SQLite.

### 04 — Requêtes préparées

**Ne concatène jamais une saisie** dans une requête SQL. `db.prepare('SELECT ... WHERE id=?').get(id)` lie une valeur sans la traiter comme du code SQL. Les noms de colonnes dynamiques ne se paramètrent pas : sélectionne-les via une liste blanche.

### 05 — Transactions et cohérence

Pour une opération composée de plusieurs écritures, utiliser `BEGIN IMMEDIATE`, puis `COMMIT`; à la moindre erreur, `ROLLBACK`. Une transaction protège la cohérence. Pense à la concurrence, aux sauvegardes, aux permissions sur le fichier et aux migrations de schéma.

### 06 — Lecture et pagination

Charger des milliers d’objets dans JS avant de filtrer gaspille mémoire et temps. Préfère un ordre stable, `LIMIT ? OFFSET ?`, un filtre préparé et éventuellement un index mesuré avec `EXPLAIN QUERY PLAN`. Pour de gros volumes, une pagination par curseur est souvent préférable.

## Erreurs fréquentes

- Faire confiance à une valeur envoyée par le navigateur.
- Déployer un exemple local sans sauvegarde ni tests de sécurité.
- Confondre une solution fonctionnelle et un service prêt à ouvrir sur Internet.

## Démonstration et exercices

[[05 - Node et production/28 - SQLite et validation/02 - Demonstration|Faire la démonstration]] puis [[05 - Node et production/28 - SQLite et validation/00 - Parcours|voir les 6 TP]].

**Prérequis :** Node.js 24 LTS recommandé (les tests ont été exécutés sous Node 22.16, avec avertissement pour SQLite). Pas de dépendance npm pour les TP.
