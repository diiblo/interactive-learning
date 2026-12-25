# TP 06 — Ajouter et réinitialiser une fiche projet

**Chapitre :** 08 · **Niveau :** autonomie · **Durée indicative :** 40–60 min

## Objectif et situation

Créer un formulaire titre + catégorie. À validation, insérer un projet dans une liste en mémoire, afficher le total et vider le titre.

## Préparation

1. Lance le code de référence `Ressources/Code/ReactLab-Lot02` avec `npm install` puis `npm run dev`, ou démarre une branche personnelle.
2. Pour ce TP, tu peux remplacer temporairement `src/App.jsx` par ta solution, puis la remettre en place après vérification. Conserve une copie de ton travail.
3. Reprends les acquis des exercices précédents, sans ouvrir le corrigé.

## Consignes

1. Identifie **qui possède l'état** et quels composants l'affichent.
2. Écris le JSX et les fonctions nécessaires sans manipulation DOM directe.
3. Respecte le comportement demandé : créer un formulaire titre + catégorie. À validation, insérer un projet dans une liste en mémoire, afficher le total et vider le titre.
4. Teste au clavier et vérifie les cas limites (saisie vide, clic répété, liste vide selon le TP).
5. Explique à voix haute pourquoi ta solution déclenche le bon rendu.

## Critères d'acceptation

- Deux soumissions valides ajoutent deux lignes ; un titre composé d’espaces est rejeté.
- Le projet se lance sans erreur dans la console.
- Les identifiants de listes sont stables et aucun tableau ou objet d'état n'est modifié directement.
- Les actions déclenchées par un utilisateur fonctionnent au clavier et à la souris.

## Questions de recul

- Quelle variable est une source de vérité ? Quelles valeurs peuvent être calculées ?
- Quelle erreur apparaîtrait en exécutant un callback directement dans le JSX ?
- Où placerais-tu un test pour vérifier ce comportement plus tard ?

**À consulter après ton essai :** [[02 - Interactivite et etat/08 - Formulaires et saisies/Corriges/Corrige 06 - Ajouter et réinitialiser une fiche projet|corrigé détaillé]]
