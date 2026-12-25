---
type: projet
parcours: blazor
lot: 10
tags: [blazor, projet, lot-10]
---


# Projet autonome — Contraintes et jalons

## Contraintes de réalisation

- .NET 10, Blazor Web App avec mode(s) de rendu **justifiés**.
- Au moins 3 entités métier reliées, une relation 1–N et un cycle CRUD complet.
- Une authentification éprouvée (Identity ou fournisseur approuvé), pas de stockage personnel de mots de passe.
- Deux niveaux de permissions, vérifiés côté serveur pour tous les accès sensibles.
- Une interface avec formulaire validé, tableau/filtre/pagination et synthèse de données.
- Un composant réutilisable, un service injectable, accès EF Core par opérations sûres.
- Au moins 5 tests unitaires/métier, 3 tests de composants bUnit, 2 recettes inter-comptes négatives.
- Un audit clavier et erreurs explicites ; au moins une mesure de performance avant/après.
- Un pipeline CI restore/build/test et une publication d'essai reproductible.

## Jalons à remettre

| Jalon | Objet remis | Validation |
|---|---|---|
| M1 — Cadrage | Fiche produit, cas d'usage, backlog priorisé | Périmètre testable |
| M2 — Données | Diagramme + migrations + jeux d’essai | Relations et règles cohérentes |
| M3 — Fonctionnel | Auth, CRUD, rôles, UI | Démonstration métier |
| M4 — Qualité | Tests, audit accessibilité, mesures | Résultats observés et défauts tracés |
| M5 — Livraison | README, CI, package, rollback, rétrospective | Installation reproductible |

## Interdits pour éviter une fausse réussite

Ne publie ni secrets ni faux comptes d'administration ; ne simule pas l'isolation des comptes par simple CSS ; ne remplace pas les refus backend par un `if` dans Razor. N'impose pas une ressource Azure payante : un déploiement Docker ou IIS **local correctement testé** suffit si tu justifies ton choix.
