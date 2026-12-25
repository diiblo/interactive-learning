---
type: projet
parcours: blazor
lot: 10
tags: [blazor, projet, lot-10]
---


# Projet autonome — Évaluation et auto-correction

Le projet autonome ne contient pas de code final de référence : c'est précisément le test de ton autonomie. La correction se fait à partir de preuves observables.

| Domaine | Points | Preuve attendue |
|---|---:|---|
| Cadrage et découpage fonctionnel | 10 | Cas d'usage et backlog cohérents |
| Modèle EF Core et règles métier | 15 | Migrations + tests des relations |
| Architecture/services | 15 | Séparation claire, DI, contexte court |
| Sécurité | 20 | Tests inter-comptes et contrôle serveur |
| Interface / ergonomie / accessibilité | 15 | Formulaire, clavier, états vides et erreurs |
| Tests automatisés et CI | 15 | Exécution et rapports vérifiables |
| Publication, docs et retour arrière | 10 | Package, recettes, runbook |
| **Total** | **100** | |

### Seuils

- **0–59** : reprend le projet en priorité sur les règles et tests absents.
- **60–74** : fonctionnement de base, encore des angles morts à traiter.
- **75–89** : projet cohérent ; qualité et sécurité documentées.
- **90–100** : maîtrise solide avec validation reproductible.

**Disqualification de sécurité indépendamment du score :** possibilité d'obtenir les données d'un autre compte, d'augmenter ses propres droits ou de récupérer un secret. Corrige ces problèmes avant toute publication réelle.

### Auto-questions finales

Peux-tu expliquer *pourquoi* le mode de rendu et le schéma ont été choisis ? Une personne peut-elle exécuter le dépôt sans t'écrire ? Quel test empêche une régression sur les permissions ? Si un déploiement échoue, sais-tu revenir à la version précédente ? Quels défauts restent ouverts et quels risques portent-ils ?
