# TP 06 — Créer une galerie avec favoris et compteur

**Chapitre :** 07 · **Niveau :** autonomie · **Durée indicative :** 40–60 min

## Objectif et situation

Sur trois projets, permettre de changer leur état favori et afficher le nombre de favoris ; ajouter une option « Favoris uniquement ».

## Préparation

1. Lance le code de référence `Ressources/Code/ReactLab-Lot02` avec `npm install` puis `npm run dev`, ou démarre une branche personnelle.
2. Pour ce TP, tu peux remplacer temporairement `src/App.jsx` par ta solution, puis la remettre en place après vérification. Conserve une copie de ton travail.
3. Reprends les acquis des exercices précédents, sans ouvrir le corrigé.

## Consignes

1. Identifie **qui possède l'état** et quels composants l'affichent.
2. Écris le JSX et les fonctions nécessaires sans manipulation DOM directe.
3. Respecte le comportement demandé : sur trois projets, permettre de changer leur état favori et afficher le nombre de favoris ; ajouter une option « Favoris uniquement ».
4. Teste au clavier et vérifie les cas limites (saisie vide, clic répété, liste vide selon le TP).
5. Explique à voix haute pourquoi ta solution déclenche le bon rendu.

## Critères d'acceptation

- Le total et la liste restent cohérents après plusieurs clics et après désactivation du filtre.
- Le projet se lance sans erreur dans la console.
- Les identifiants de listes sont stables et aucun tableau ou objet d'état n'est modifié directement.
- Les actions déclenchées par un utilisateur fonctionnent au clavier et à la souris.

## Questions de recul

- Quelle variable est une source de vérité ? Quelles valeurs peuvent être calculées ?
- Quelle erreur apparaîtrait en exécutant un callback directement dans le JSX ?
- Où placerais-tu un test pour vérifier ce comportement plus tard ?

**À consulter après ton essai :** [[02 - Interactivite et etat/07 - Evenements et useState/Corriges/Corrige 06 - Créer une galerie avec favoris et compteur|corrigé détaillé]]
