# Recette et évaluation — TaskLite

## 12 tests manuels

- [ ] La page s'ouvre depuis `http://localhost:5500/` sans erreur console.
- [ ] Une liste vide affiche un message compréhensible.
- [ ] Un titre vide est refusé et annoncé.
- [ ] Un titre de 2 caractères est refusé ; 3 caractères passent.
- [ ] Un titre de 81 caractères est refusé ; 80 passent.
- [ ] Ajouter deux tâches les affiche dans la liste et met à jour le total.
- [ ] Modifier le titre d'une tâche ne change pas sa priorité ni son état.
- [ ] Terminer puis réactiver une tâche fonctionne.
- [ ] Filtrer puis supprimer agit sur la bonne tâche.
- [ ] Rechercher n'efface pas les tâches masquées.
- [ ] Recharger la page conserve les données et les états.
- [ ] Un JSON corrompu dans `localStorage` ne bloque pas l'application ; le clavier permet d'utiliser les boutons.

## Notation sur 100

| Critère | Points |
|---|---:|
| Modèle et opérations CRUD correctes | 25 |
| Validation et messages d'erreur | 15 |
| Recherche, filtres et indicateurs | 15 |
| Persistance et données locales incorrectes | 15 |
| Séparation ES modules | 10 |
| Sécurité DOM et accessibilité | 10 |
| Tests, vérification et finition | 10 |
| **Total** | **100** |

**Seuil suggéré :** 80/100 et aucun blocage sur ajout, modification, suppression ou rechargement.
