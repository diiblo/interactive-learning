# TP 04 — Afficher une route dynamique par identifiant

**Chapitre 12** · **Niveau :** Mise en situation · **Durée indicative :** 47 à 65 min

## Objectif / mission

Ajouter `/taches/:id` qui affiche une tâche issue d’un tableau en mémoire. Gérer un identifiant inconnu.

## Contraintes

Lire l’ID avec `useParams`, afficher un lien vers la liste, traiter une tâche absente sans erreur JavaScript.

## Travail demandé

1. Repartir de l'exemple du chapitre ou créer un composant dédié dans une branche de travail.
2. Identifier l'état et les valeurs dérivées avant de coder.
3. Écrire le code, puis vérifier les interactions dans le navigateur.
4. Corriger les cas limites et vérifier la saisie au clavier.
5. Rédiger trois lignes : choix technique, bogue rencontré, solution.

## Résultat attendu et recette

`/taches/t1` trouve la tâche ; `/taches/inconnue` affiche un message d’erreur compréhensible.

## Auto-évaluation

- [ ] L'interface répond aux interactions prévues.
- [ ] Le code est lisible, sans mutation d'état ni Hook dans une condition.
- [ ] Les cas limites et la navigation au clavier sont vérifiés.
- [ ] Je peux expliquer le fonctionnement du code sans regarder le corrigé.

**Corrigé :** [[02 - Interactivite et etat/12 - Navigation React Router/Corriges/Corrige 04 - Afficher une route dynamique par identifiant|ouvrir après ma tentative]].
