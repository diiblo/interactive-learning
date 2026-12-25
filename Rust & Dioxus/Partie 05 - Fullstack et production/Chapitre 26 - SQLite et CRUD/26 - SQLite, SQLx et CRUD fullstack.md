# Chapitre 26 — SQLite, SQLx et CRUD fullstack

> [!abstract] Objectif
> Construire un schéma SQLite, utiliser des requêtes paramétrées et exposer des opérations CRUD via la couche serveur.

**Prérequis :** [[25 - Architecture fullstack et Server Functions]] (archive cumulative). **Environnement :** Rust stable + Dioxus **0.7** ; projet web/fullstack créé par `dx new`.

## Résultats attendus
- Expliquer la notion avec un schéma simple, sans réciter un bloc de code.
- Réaliser seul les six TP, puis comparer avec les corrigés séparés.
- Vérifier les erreurs, les données manquantes et les accès non autorisés.

## 1. Mise en situation
Tu construis un carnet de notes personnel. L'utilisateur clique dans une interface Dioxus, mais certaines actions modifient une base locale. Le serveur doit garder le contrôle des données et des autorisations : même si le client affiche un bouton, il n'est pas une source fiable.

## 2. Schéma et contraintes

Une table porte des identifiants stables, des types et des contraintes. SQLite est adapté à un projet local ou à un déploiement simple ; les données du fichier doivent rester sur un stockage persistant. Commencer par un modèle minimal.

```sql
CREATE TABLE IF NOT EXISTS notes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  owner_id INTEGER NOT NULL,
  title TEXT NOT NULL CHECK(length(trim(title)) BETWEEN 1 AND 120),
  content TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_notes_owner ON notes(owner_id);
```

**Question de raisonnement :** que faut-il tester pour éviter de confondre succès fonctionnel et sécurité ?

## 3. Pool et SQLx

SQLx effectue des appels asynchrones à SQLite. Le pool est créé côté serveur une seule fois et transmis aux services. Ne jamais ouvrir une nouvelle connexion par composant ni inclure l’URL de la base dans le binaire du navigateur.

```rust
use sqlx::{SqlitePool, FromRow};
#[derive(FromRow, Debug)]
struct Note { id: i64, owner_id: i64, title: String, content: String }
async fn ouvrir_pool(url: &str) -> Result<SqlitePool, sqlx::Error> {
    SqlitePool::connect(url).await
}
// Exemple URL: sqlite://notes.db (créer le fichier auparavant).
```

**Question de raisonnement :** que faut-il tester pour éviter de confondre succès fonctionnel et sécurité ?

## 4. Lire et créer

Préférer les placeholders SQL avec `.bind` plutôt que construire du SQL par concaténation. Une requête doit toujours filtrer par propriétaire lorsque les données sont privées. Les résultats absents sont normaux.

```rust
async fn lister(pool: &sqlx::SqlitePool, uid: i64) -> Result<Vec<Note>, sqlx::Error> {
    sqlx::query_as::<_, Note>(
      "SELECT id,owner_id,title,content FROM notes WHERE owner_id=? ORDER BY id DESC")
      .bind(uid).fetch_all(pool).await
}
async fn creer(pool:&sqlx::SqlitePool, uid:i64, titre:&str) -> Result<i64,sqlx::Error> {
    let r=sqlx::query("INSERT INTO notes(owner_id,title) VALUES(?,?)")
       .bind(uid).bind(titre).execute(pool).await?;
    Ok(r.last_insert_rowid())
}
```

**Question de raisonnement :** que faut-il tester pour éviter de confondre succès fonctionnel et sécurité ?

## 5. Modifier et supprimer

Un UPDATE ou un DELETE avec `WHERE id=? AND owner_id=?` empêche l’accès aux ressources d’un autre utilisateur. Vérifier `rows_affected` pour savoir si l’objet existait et appartenait au demandeur.

```rust
async fn supprimer(pool: &sqlx::SqlitePool, id:i64,uid:i64)->Result<bool,sqlx::Error>{
 let result=sqlx::query("DELETE FROM notes WHERE id=? AND owner_id=?")
  .bind(id).bind(uid).execute(pool).await?;
 Ok(result.rows_affected()==1)
}
```

**Question de raisonnement :** que faut-il tester pour éviter de confondre succès fonctionnel et sécurité ?

## 6. Transactions et migration

Une transaction regroupe des modifications qui doivent réussir ou échouer ensemble. Utiliser des migrations versionnées (`sqlx migrate`) et sauvegarder les données. Tester le retour arrière et les contraintes de clé.

```rust
async fn renommer(pool:&sqlx::SqlitePool,id:i64,uid:i64,t:&str)->Result<bool,sqlx::Error>{
 let mut tx=pool.begin().await?;
 let result=sqlx::query("UPDATE notes SET title=? WHERE id=? AND owner_id=?")
  .bind(t).bind(id).bind(uid).execute(&mut *tx).await?;
 tx.commit().await?;
 Ok(result.rows_affected()==1)
}
```

**Question de raisonnement :** que faut-il tester pour éviter de confondre succès fonctionnel et sécurité ?

## Méthode de vérification
1. Installer les dépendances réellement utilisées et inspecter le projet `dx new` avant de modifier les features.
2. Tester chaque fonction métier avec `cargo test` ; lancer `cargo check` et le serveur Dioxus pour les parties UI.
3. Vérifier une entrée valide, une entrée invalide et un accès interdit.
4. Noter ce qui est simulé et ce qui nécessite une vraie base ou une infrastructure de sessions.

## Erreurs fréquentes
- Croire qu'un contrôle visible dans l'interface protège une opération côté serveur.
- Utiliser `.unwrap()` sur une donnée incertaine ou une réponse réseau.
- Construire une requête SQL en concaténant des chaînes utilisateur.
- Copier un exemple serveur dans une cible navigateur sans séparer l'exécution.

## TP du chapitre
- [[TP 26-01 - Creer une table]]
- [[TP 26-02 - Insertion parametree]]
- [[TP 26-03 - Lister par auteur]]
- [[TP 26-04 - Modifier un titre]]
- [[TP 26-05 - Suppression securisee]]
- [[TP 26-06 - CRUD en transaction]]

## Auto-évaluation
- [[QCM Chapitre 26]]
- [[Correspondances Chapitre 26]]
- [[26 - Index des TP]]

## Références
- [Dioxus 0.7 — Fullstack](https://dioxuslabs.com/learn/0.7/essentials/fullstack/)
- [Dioxus 0.7 — Server Functions](https://dioxuslabs.com/learn/0.7/essentials/fullstack/server_functions/)
- [Dioxus 0.7 — Authentification](https://dioxuslabs.com/learn/0.7/essentials/fullstack/authentication/)
- [SQLx — Documentation](https://docs.rs/sqlx/latest/sqlx/)

> [!note] Sources de cours
> Les PDF fournis inspirent la progression événementielle, les exercices et le travail sur SQL ; leurs exemples Visual Basic/MySQL ne sont pas présentés comme du code Rust/Dioxus.
