# Chapitre 17 — SQL et SQLite avec Rust

> [!abstract] Objectif
> Concevoir une petite base relationnelle, manipuler ses enregistrements et intégrer SQLite dans une application Rust fiable.

**Prérequis :** [[16 - Fichiers, JSON, Serde et configuration]], et bases de `Result`. **Suite :** [[18 - HTTP, API REST et Axum]].

## 1. Du fichier à la base de données
Une base relationnelle organise les données en **tables** ; chaque ligne représente un enregistrement, chaque colonne un attribut. SQLite est un moteur embarqué qui stocke la base dans un fichier, sans serveur dédié. Une **clé primaire** identifie une ligne ; une **clé étrangère** relie des tables. Ce chapitre suit la progression « définir les tables → insérer → sélectionner → modifier → supprimer → relier », utilisée dans la source *Learn SQL in One Day and Learn It Well*.

## 2. Créer un schéma
```sql
CREATE TABLE IF NOT EXISTS tasks (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL CHECK(length(trim(title)) > 0),
  done INTEGER NOT NULL DEFAULT 0 CHECK(done IN (0, 1))
);
```
En SQLite, `INTEGER PRIMARY KEY` est l'alias du `rowid` pour une table ordinaire. Les contraintes `NOT NULL`, `CHECK`, `UNIQUE` et `FOREIGN KEY` sécurisent les données **au niveau de la base**. Active les clés étrangères via `PRAGMA foreign_keys = ON` sur chaque connexion qui en a besoin.

## 3. CRUD en SQL
```sql
INSERT INTO tasks(title) VALUES ('réviser Rust');
SELECT id, title, done FROM tasks WHERE done = 0 ORDER BY id;
UPDATE tasks SET done = 1 WHERE id = 1;
DELETE FROM tasks WHERE id = 1;
```
L'acronyme CRUD signifie **Create, Read, Update, Delete**. Toujours tester la clause `WHERE` avant une mise à jour ou une suppression : sans elle, plusieurs lignes peuvent être affectées.

## 4. Lire, filtrer et agréger
```sql
SELECT COUNT(*) AS total FROM tasks;
SELECT done, COUNT(*) AS n FROM tasks GROUP BY done;
SELECT id, title FROM tasks WHERE title LIKE '%Rust%' ORDER BY title LIMIT 10;
```
`WHERE` filtre les lignes, `ORDER BY` les trie, `GROUP BY` rassemble les valeurs pour les fonctions `COUNT`, `SUM`, etc. La jointure `JOIN` combine des tables grâce à une relation explicite. Pour approfondir : sous-requêtes et vues, puis requêtes paramétrées côté Rust.

## 5. Se connecter avec `rusqlite`
Ajoute la bibliothèque :
```bash
cargo add rusqlite --features bundled
```
L'option `bundled` embarque SQLite dans la compilation et évite certaines dépendances système ; elle augmente le temps de compilation.

```rust
use rusqlite::{params, Connection, Result};
fn main() -> Result<()> {
    let db = Connection::open_in_memory()?;
    db.execute_batch("CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT NOT NULL)")?;
    db.execute("INSERT INTO tasks (title) VALUES (?1)", params!["étudier"])?;
    let nom: String = db.query_row("SELECT title FROM tasks WHERE id = ?1", [1], |r| r.get(0))?;
    assert_eq!(nom, "étudier");
    Ok(())
}
```
`?1` est un paramètre SQL, **pas** un morceau de requête à assembler par concaténation. Les paramètres protègent les valeurs des erreurs de quoting et des injections SQL. Les noms de colonnes ou de tables ne se paramètrent pas comme des valeurs : utilise une liste autorisée quand ils sont dynamiques.

## 6. Lire plusieurs lignes et traiter l'absence
```rust
use rusqlite::{Connection, Result};
fn titres(db: &Connection) -> Result<Vec<String>> {
    let mut s = db.prepare("SELECT title FROM tasks ORDER BY id")?;
    let lignes = s.query_map([], |r| r.get::<_, String>(0))?;
    lignes.collect()
}
```
`query_row` échoue avec `QueryReturnedNoRows` si rien ne correspond. Selon le besoin, transforme cette absence en `Option` avec `OptionalExtension` ou renvoie une erreur métier « introuvable ». Ne transforme pas toutes les erreurs SQL en « aucun résultat ».

## 7. Transactions et intégrité
```rust
use rusqlite::{Connection, Result, params};
fn deux_insertions(db: &mut Connection) -> Result<()> {
    let tx = db.transaction()?;
    tx.execute("INSERT INTO tasks(title) VALUES (?1)", params!["A"])?;
    tx.execute("INSERT INTO tasks(title) VALUES (?1)", params!["B"])?;
    tx.commit()?;
    Ok(())
}
```
Une transaction applique ses modifications ensemble : si elle n'est pas validée, ses modifications sont annulées. Les propriétés ACID désignent atomicité, cohérence, isolation et durabilité. Ne conserve pas une transaction ouverte pendant un appel réseau lent.

## 8. Relier deux tables
```sql
CREATE TABLE categories (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE);
CREATE TABLE categorized_tasks (
  task_id INTEGER NOT NULL REFERENCES tasks(id),
  category_id INTEGER NOT NULL REFERENCES categories(id),
  PRIMARY KEY(task_id, category_id)
);
```
La **jointure** suivante récupère le titre des tâches d'une catégorie :
```sql
SELECT t.title FROM tasks t
JOIN categorized_tasks ct ON ct.task_id = t.id
JOIN categories c ON c.id = ct.category_id
WHERE c.name = 'Rust';
```

## 9. Vers une application robuste
Sépare : modèle de domaine (`Task`), logique métier (validation), dépôt de données (requêtes) et interface. Ajoute des migrations versionnées, des tests utilisant une base temporaire et une stratégie de sauvegarde. Dans un serveur async, les opérations `rusqlite` sont synchrones : utilise un worker bloquant, un pool dédié ou un pilote async adapté, plutôt que de bloquer longtemps l'exécuteur Tokio.

### Vérifie ta compréhension
Pourquoi faut-il paramétrer `INSERT` ? Pourquoi une transaction est-elle utile pour modifier deux tables liées ?

**Travaux :** [[17 - Index des TP]] · [[QCM Chapitre 17]] · [[Correspondances Chapitre 17]].

**Références :** [SQLite](https://www.sqlite.org/lang.html) · [rusqlite](https://docs.rs/rusqlite/).
