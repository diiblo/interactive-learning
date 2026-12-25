# Projet 05 — Pistes et solution de référence

**Projet :** [[Projet 05 - StudyFlow]]

> [!warning] À consulter après avoir tenté le projet
> Ce document est un guide d'architecture, des fragments de code et des scénarios de tests : **ce n'est pas un dépôt compilé ni une application achevée**.

## 1. Découpage conseillé
```text
studyflow/
  src/domain/             # Course, Task, Revision, erreurs métier
  src/services/           # use cases, vérification des règles
  src/ui/                 # composants, pages, layouts Dioxus
  src/server/             # fonctions serveur et authentification
  migrations/             # SQLx
  tests/                  # integration
  e2e/                    # navigateur
  .github/workflows/      # CI
```

## 2. Règle métier pure
```rust
pub fn progression(completees: usize, total: usize) -> u8 {
    if total == 0 { return 0; }
    ((completees.min(total) as u128 * 100 / total as u128) as u8)
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test] fn cas() {
        assert_eq!(progression(0, 0), 0);
        assert_eq!(progression(1, 4), 25);
        assert_eq!(progression(10, 4), 100);
    }
}
```

## 3. Schéma SQL minimal (à compléter avec migrations/index)
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE courses (
  id INTEGER PRIMARY KEY,
  owner_id INTEGER NOT NULL REFERENCES users(id),
  title TEXT NOT NULL CHECK(length(trim(title)) > 0)
);
CREATE TABLE tasks (
  id INTEGER PRIMARY KEY,
  owner_id INTEGER NOT NULL REFERENCES users(id),
  course_id INTEGER REFERENCES courses(id),
  title TEXT NOT NULL CHECK(length(trim(title)) > 0),
  status TEXT NOT NULL DEFAULT 'todo'
    CHECK(status IN ('todo','doing','done')),
  due_at TEXT
);
```
Vérifier qu'un `course_id` renseigné appartient au même propriétaire. Activer les foreign keys SQLite pour chaque connexion et prévoir les index.

## 4. Autorisation côté serveur
```rust
fn est_proprietaire(session_user_id: i64, owner_id: i64) -> bool {
    session_user_id == owner_id
}
```
Une Server Function doit : récupérer l'utilisateur depuis la session serveur → valider l'entrée → charger la ressource → vérifier le propriétaire → exécuter l'opération. Ne jamais autoriser sur la seule valeur `owner_id` envoyée par l'interface.

## 5. Tests essentiels
- Pour `progression` : zéro tâche, fraction, dépassement, 100 %.
- Pour SQL : insertion et récupération dans une base isolée, erreur sur contrainte, rollback.
- Pour sécurité : session absente, expirée, propriétaire différent, utilisateur valide.
- Pour navigateur : créer tâche, rafraîchir, vérifier persistance et déconnexion.

## 6. Déploiement
Séparer bundle web et binaire serveur fullstack selon le template Dioxus 0.7. Fournir `DATABASE_URL` et secret de session hors du code, activer HTTPS, sauvegarder SQLite avant migrations et garder une procédure de rollback.

## 7. Analyse du résultat
Une solution fonctionne seulement si les critères sont vérifiés. Construire une table « exigence → test → preuve » et expliquer chaque échec restant. Aucun pourcentage de couverture inventé.

**Revenir au cahier des charges :** [[Projet 05 - StudyFlow]].
