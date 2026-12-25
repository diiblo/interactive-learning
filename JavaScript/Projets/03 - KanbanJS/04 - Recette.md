# KanbanJS — Recette fonctionnelle

## Tests automatisés

Depuis la racine du coffre :

```bash
node --test "Projets/03 - KanbanJS/Solution/tests/board.test.mjs"
node --test Ressources/Tests/lot08.test.mjs
```

## Scénarios manuels à réaliser dans un navigateur

- [ ] 1. Les trois colonnes apparaissent sur écran large.
- [ ] 2. Une tâche valide est ajoutée à « À faire ».
- [ ] 3. Un titre vide ou uniquement composé d'espaces est refusé.
- [ ] 4. Un titre trop long est refusé.
- [ ] 5. Un déplacement via le menu déroulant fonctionne sans glisser-déposer.
- [ ] 6. Un glisser-déposer vers une autre colonne fonctionne à la souris.
- [ ] 7. La recherche masque uniquement les cartes non pertinentes.
- [ ] 8. Les compteurs restent cohérents pendant la recherche.
- [ ] 9. L'annulation de la confirmation conserve la tâche.
- [ ] 10. La confirmation de suppression enlève la tâche.
- [ ] 11. Après rechargement, les tâches reviennent.
- [ ] 12. Une chaîne `<script>alert(1)</script>` est affichée comme du texte, sans être exécutée.

## Limites des vérifications automatisées

Ces tests couvrent les règles métier sous Node. Ils ne remplacent ni une recette visuelle dans un navigateur ni un audit d'accessibilité complet.
