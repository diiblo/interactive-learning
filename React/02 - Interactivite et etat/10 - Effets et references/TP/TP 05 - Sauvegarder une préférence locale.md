# TP 05 — Sauvegarder une préférence locale

**Chapitre 10** · **Niveau :** Autonomie · **Durée indicative :** 55 à 75 min

## Objectif / mission

Créer un interrupteur « Mode compact » qui conserve son choix après actualisation dans le même navigateur.

## Contraintes

Initialiser paresseusement via `localStorage`, écrire dans un effet. Utiliser `aria-pressed`; ne sauvegarder ni mot de passe ni secret.

## Travail demandé

1. Repartir de l'exemple du chapitre ou créer un composant dédié dans une branche de travail.
2. Identifier l'état et les valeurs dérivées avant de coder.
3. Écrire le code, puis vérifier les interactions dans le navigateur.
4. Corriger les cas limites et vérifier la saisie au clavier.
5. Rédiger trois lignes : choix technique, bogue rencontré, solution.

## Résultat attendu et recette

Choisir Mode compact, recharger : le bouton reste actif ; choisir Mode normal puis recharger : il est désactivé.

## Auto-évaluation

- [ ] L'interface répond aux interactions prévues.
- [ ] Le code est lisible, sans mutation d'état ni Hook dans une condition.
- [ ] Les cas limites et la navigation au clavier sont vérifiés.
- [ ] Je peux expliquer le fonctionnement du code sans regarder le corrigé.

**Corrigé :** [[02 - Interactivite et etat/10 - Effets et references/Corriges/Corrige 05 - Sauvegarder une préférence locale|ouvrir après ma tentative]].
