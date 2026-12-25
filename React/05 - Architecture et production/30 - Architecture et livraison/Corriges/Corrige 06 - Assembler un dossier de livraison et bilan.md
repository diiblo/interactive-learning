# Corrigé 06 — Assembler un dossier de livraison et bilan

> À consulter après ton essai. Les choix peuvent varier si tu sais les justifier et vérifier les critères.

## Démarche

Tu dois transmettre WorkBoard Pro à une autre équipe sans l’accompagner. La solution ci-dessous répond aux attentes minimales et explicite les limites de l'exemple.

## Solution expliquée

**Checklist de livraison de référence :**

- `README.md` avec `npm install`, `npm run api`, `npm run dev`, `npm run test:api`, `npm run build`.
- `.env.example` sans secret, et `.gitignore`.
- `docs/ADR-001.md` : séparation frontend/API.
- `docs/RELEASE.md` : version, tests de fumée, procédure de rollback.
- Résultats **réels** et datés des tests, avec limites.
- Backlog production : persistance, HTTPS, session durable, rotation de clés, tests de charge, sauvegardes et supervision.

**Ne certifie pas la mise en production** du serveur de démonstration en mémoire.

## Recette

Une personne extérieure suit les instructions ; consigne les ambiguïtés trouvées.

## À ne pas confondre

- Une preuve **locale** ne garantit pas le fonctionnement sur un hébergement distant.
- Si une dépendance ou un outil n'est pas disponible, consigne **non exécuté**, sans annoncer un succès non vérifié.
- Le contrôle des droits d'un projet reste indispensable **sur le serveur**, même si l'interface masque une option.

[[05 - Architecture et production/30 - Architecture et livraison/TP/TP 06 - Assembler un dossier de livraison et bilan|Revenir à l'énoncé]] · [[05 - Architecture et production/30 - Architecture et livraison/00 - Parcours|Retour au chapitre]]
