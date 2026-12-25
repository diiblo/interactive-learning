# Chapitre 28 — Tests, débogage et performance

> [!abstract] Objectif
> Distinguer tests unitaires, intégration et parcours de bout en bout ; construire des tests reproductibles et optimiser après mesure.

**Prérequis :** [[27 - Authentification, sessions et securite]]. **Outils :** Rust stable, Cargo, Dioxus 0.7 ; environnement adapté au TP.

## Compétences attendues
- Comprendre les choix techniques et leurs limites.
- Pratiquer les notions sur de petits exemples reproductibles.
- Réussir six TP puis expliquer les corrigés.
- Valider connaissances et raisonnement par les évaluations.

## 1. Stratégie de tests et pyramide

Tester à plusieurs niveaux : **unitaire** (fonction métier pure), **intégration** (SQLite, HTTP, sessions), **end-to-end** (parcours navigateur). Une UI affichée n’est pas une preuve de bon fonctionnement du serveur. Préparer une base de test isolée et réinitialisée. Le navigateur peut être piloté avec Playwright ; ses tests nécessitent une application démarrée.

| Niveau | Exemple StudyFlow | Risque observé |
|---|---|---|
| Unitaire | calcul de progression | résultat erroné |
| Intégration | insertion puis lecture SQL | contrainte et transaction |
| E2E | connexion puis ajout de tâche | erreur réelle d’interaction |

> [!question] À expliquer
> Quel défaut cette technique permet-elle d'éviter dans StudyFlow ? Comment le prouverais-tu ?

## 2. Tests unitaires Rust

Écrire d’abord un comportement observable puis tester des cas normaux et frontières. Les tests vivent dans `#[cfg(test)] mod tests` ; ils se lancent avec `cargo test`.

```rust
fn pourcentage(faites: u32, total: u32) -> u32 {
    if total == 0 { return 0; }
    ((faites.min(total) as u64 * 100) / total as u64) as u32
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn progression_borne() {
        assert_eq!(pourcentage(3, 4), 75);
        assert_eq!(pourcentage(1, 0), 0);
        assert_eq!(pourcentage(8, 4), 100);
    }
}
```

> [!question] À expliquer
> Quel défaut cette technique permet-elle d'éviter dans StudyFlow ? Comment le prouverais-tu ?

## 3. Tests intégration et dépendances

Préférer injecter les dépendances, notamment une interface `Repository`, plutôt que d’utiliser une base globale. Pour SQLite, utiliser une base temporaire indépendante et exécuter les migrations de test. Vérifier les cas de rollback, identifiants inexistants et droits refusés. Ne jamais lancer les tests d’écriture sur la base personnelle.

> [!question] À expliquer
> Quel défaut cette technique permet-elle d'éviter dans StudyFlow ? Comment le prouverais-tu ?

## 4. Tests Dioxus et navigateur

Tester les fonctions métier sans lancer Dioxus. Tester les interactions DOM avec un navigateur et Playwright sur la version web. Exemples de scénarios : tâche créée et visible après rechargement ; refus d’accès à la tâche d’autrui ; indicateur de chargement ; message d’échec si le réseau est indisponible. Ne pas confondre tests de composants et tests E2E.

> [!question] À expliquer
> Quel défaut cette technique permet-elle d'éviter dans StudyFlow ? Comment le prouverais-tu ?

## 5. Débogage et observabilité

Reproduire → isoler → inspecter → corriger → écrire un test de non-régression. Utiliser `cargo fmt --check`, `cargo clippy -- -D warnings`, `cargo test` ; journaliser les erreurs utiles sans secrets ni données sensibles. Vérifier la couche concernée (UI, Server Function, SQL), sans masquer les erreurs avec `unwrap()`.

> [!question] À expliquer
> Quel défaut cette technique permet-elle d'éviter dans StudyFlow ? Comment le prouverais-tu ?

## 6. Mesures et optimisation

Définir un indicateur : temps de réponse p95, durée de build, taille du bundle, latence d’une requête, temps d’affichage. Mesurer une référence, corriger la cause la plus coûteuse, mesurer de nouveau. Vérifier le profil release ; éviter clones, requêtes N+1 et recalculs inutiles. L’optimisation sans mesure est une hypothèse, pas un résultat.

> [!question] À expliquer
> Quel défaut cette technique permet-elle d'éviter dans StudyFlow ? Comment le prouverais-tu ?

## Mise en pratique

Commence par [[28 - Index des TP]], puis [[QCM Chapitre 28]] et [[Correspondances Chapitre 28]]. Ne lis les corrigés qu'après ton essai.

## À retenir
- Distinguer code d'exemple, pseudo-code et commande réellement exécutable.
- Décrire le contexte et le résultat d'un test, pas seulement « ça marche ».
- Refaire seul au moins un TP sans consulter le corrigé.

## Références techniques (documentation 0.7)
- https://dioxuslabs.com/learn/0.7/guides/testing/
- https://dioxuslabs.com/learn/0.7/guides/deploy/
- https://dioxuslabs.com/learn/0.7/tutorial/bundle/
- https://doc.rust-lang.org/book/

**Suite :** [[28 - Index des TP]]
