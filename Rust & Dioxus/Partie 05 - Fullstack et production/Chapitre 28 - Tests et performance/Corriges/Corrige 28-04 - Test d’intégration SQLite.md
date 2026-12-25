# Corrigé 28-04 — Test d’intégration SQLite

**Énoncé :** [[TP 28-04 - Test d’intégration SQLite]] · **Cours :** [[28 - Tests, debogage et performance]]

> [!info] Solution de référence
> Une solution possible, à adapter à l'environnement. Les commandes et pseudo-codes explicitement signalés ne constituent pas une preuve d'exécution.

## Approche
Partir du comportement observable : préparer un test qui crée une table temporaire, insère une tâche et lit sa valeur.

## Proposition

// Exemple avec sqlx et le runtime Tokio, dépendances à ajouter au projet.
#[tokio::test]
async fn sqlite_isolee() -> Result<(), sqlx::Error> {
    let db = sqlx::SqlitePool::connect("sqlite::memory:").await?;
    sqlx::query("CREATE TABLE taches (id INTEGER PRIMARY KEY, titre TEXT NOT NULL)").execute(&db).await?;
    sqlx::query("INSERT INTO taches (titre) VALUES (?)").bind("Relire Rust").execute(&db).await?;
    let (titre,): (String,) = sqlx::query_as("SELECT titre FROM taches WHERE id = 1").fetch_one(&db).await?;
    assert_eq!(titre, "Relire Rust"); Ok(())
}

## Vérification
- Reprendre le critère : Le test n’accède jamais à la base réelle ; insertion et lecture cohérentes.
- Chercher un contre-exemple et expliquer pourquoi il passe ou échoue.
- Ne pas annoncer « validé » tant que le test n'a pas été exécuté sur ta machine.

## Pour aller plus loin
Modifier une contrainte et écrire un test qui la vérifie, puis comparer avant/après.

**Retour :** [[28 - Index des TP]].
