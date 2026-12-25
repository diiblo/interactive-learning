# WorkBoard Pro — Réalisation progressive

**Règle :** pars de ta copie du Projet 03. Ne consulte le dossier `Code` de correction qu'après avoir validé une étape.

## Étape 1 — Reprendre TeamSpace

- [ ] Définir les fonctionnalités à conserver : connexion, projets, tâches, fichiers, temps réel et tableau de bord.
- [ ] Démarrer API et React avec deux terminaux.
- [ ] Jouer les scénarios de non-régression sur un compte membre et un compte admin fictifs.

## Étape 2 — Isoler une règle métier

- [ ] Créer `completionRate(tasks)` **sans mutation**.
- [ ] Écrire des tests pour liste vide (0 %), moitié terminée (50 %) et tout terminé (100 %).
- [ ] Ne pas recopier le calcul dans plusieurs composants.

## Étape 3 — Créer la page WorkBoard

- [ ] Utiliser `GET /api/projects` pour la liste autorisée.
- [ ] Charger les tâches de chaque projet autorisé ; afficher chargement et erreur.
- [ ] Afficher deux colonnes À faire / Terminées, avec titres de tâches et projets.
- [ ] Afficher des indicateurs dérivés ; aucun taux stocké inutilement dans un état React.

## Étape 4 — Intégration et sécurité

- [ ] Ajouter la route privée et le lien dans la navigation.
- [ ] Vérifier qu'un compte membre ne voit pas un autre projet.
- [ ] Vérifier le refus d'un accès direct à `/api/projects/:id/tasks` pour un projet interdit.
- [ ] Rafraîchir le tableau après une modification depuis la page Projets.

## Étape 5 — Qualité

- [ ] Exécuter tests unitaires des règles pures et tests de l'API.
- [ ] Vérifier le rendu mobile, les erreurs réseau et la navigation clavier.
- [ ] Exécuter la compilation de production et corriger les erreurs.

## Étape 6 — Livraison

- [ ] Rédiger un README reproductible et une ADR justifiant le choix architectural.
- [ ] Ajouter un exemple de CI qui échoue sur test/build rouge.
- [ ] Préparer une fiche « limites de la démo » et un plan de rollback.
- [ ] Consigner les résultats **réels**, pas une estimation.

[[Projets/04 - WorkBoard Pro/03 - Recette et evaluation|Vérifier l'application]]
