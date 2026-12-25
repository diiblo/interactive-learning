# TP 02 — Synchroniser le titre du navigateur

**Chapitre 10** · **Niveau :** Application guidée · **Durée indicative :** 31 à 45 min

## Objectif / mission

Afficher `Mes projets (N)` dans `document.title`, en fonction du nombre de projets publiés.

## Contraintes

Employer `useEffect` avec une dépendance correcte. Au démontage, rétablir le titre initial. L’interface de la page doit afficher N aussi.

## Travail demandé

1. Repartir de l'exemple du chapitre ou créer un composant dédié dans une branche de travail.
2. Identifier l'état et les valeurs dérivées avant de coder.
3. Écrire le code, puis vérifier les interactions dans le navigateur.
4. Corriger les cas limites et vérifier la saisie au clavier.
5. Rédiger trois lignes : choix technique, bogue rencontré, solution.

## Résultat attendu et recette

Si `projets` gagne un projet publié, le titre augmente ; si la section est démontée, l’ancien titre revient.

## Auto-évaluation

- [ ] L'interface répond aux interactions prévues.
- [ ] Le code est lisible, sans mutation d'état ni Hook dans une condition.
- [ ] Les cas limites et la navigation au clavier sont vérifiés.
- [ ] Je peux expliquer le fonctionnement du code sans regarder le corrigé.

**Corrigé :** [[02 - Interactivite et etat/10 - Effets et references/Corriges/Corrige 02 - Synchroniser le titre du navigateur|ouvrir après ma tentative]].
