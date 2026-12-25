# TP 02 — Creer une regle metier pure testable

**Chapitre 30 · Niveau : Application · Durée indicative : 30 min**

## Situation

La progression des tâches est calculée différemment dans deux pages.

## Avant de commencer

- Lire [[05 - Architecture et production/30 - Architecture et livraison/01 - Cours|le cours]] et [[05 - Architecture et production/30 - Architecture et livraison/02 - Demonstration|la démonstration]].
- Travaille dans **ta propre copie** du code fourni. Note les commandes et les résultats.
- N'ouvre pas la correction avant d'avoir tenté le TP.

## Travail demandé

1. Crée `completionRate` dans un module indépendant.
2. Définis le comportement pour une liste vide.
3. Écris trois tests avec le module `node:test` ou Vitest.
4. Appelle la fonction depuis la page sans dupliquer le calcul.

## Critères de réussite

- [ ] Fonction sans effet de bord.
- [ ] Trois scénarios testés.
- [ ] Résultat compris entre 0 et 100.

## À vérifier

Lance `node --test src/domain/completion.test.mjs` dans WorkBoard Pro.

## Corrigé

[[05 - Architecture et production/30 - Architecture et livraison/Corriges/Corrige 02 - Creer une regle metier pure testable|Voir le corrigé du TP 02]]
