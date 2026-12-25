# Notions du lot 10

## Tests
- `cargo test` exécute les tests Rust ; Playwright sert à simuler un parcours navigateur.
- Unitaire ≠ intégration ≠ bout en bout. Régression : défaut qui revient après une modification.
- Mesurer en conditions comparables avant d’optimiser.

## Applications et livraison
- `dx serve` : développement ; `dx bundle --release` : artefact de livraison.
- Packaging desktop : plateforme et dépendances système comptent.
- Web statique et Dioxus fullstack n’ont pas les mêmes besoins d’hébergement.

## Production
- Format, Clippy et tests en CI ; secrets et base hors du dépôt/image.
- Sauvegardes, migrations, observabilité, rollback et droits d’accès obligatoires.

## Documentation
- https://dioxuslabs.com/learn/0.7/guides/testing/
- https://dioxuslabs.com/learn/0.7/tutorial/bundle/
- https://dioxuslabs.com/learn/0.7/tutorial/deploy/

**Cours :** [[28 - Tests, debogage et performance]] · [[29 - Applications web desktop et packaging]] · [[30 - Architecture, Docker, CI CD et deploiement]]
