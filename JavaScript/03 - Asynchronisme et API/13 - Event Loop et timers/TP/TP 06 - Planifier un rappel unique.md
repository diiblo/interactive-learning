# TP 13-06 — Planifier un rappel unique

**Difficulté :** Mini-défi

## Mission

Créer `creerRappel(action)` proposant `programmer(delai)` et `annuler()`. Une deuxième programmation doit remplacer la première, jamais les additionner.

**Compétence :** Assembler timers et annulation

## Contraintes

Une seule notification active à la fois ; vérifier qu’un rappel annulé ne s’exécute pas.

## Résultat attendu

Deux appels immédiats à `programmer` déclenchent une seule fois l’action.

## Travail guidé

1. Ouvrir le fichier de départ sans consulter la solution.
2. Écrire une première version qui satisfait le cas nominal.
3. Tester une valeur limite, puis corriger les erreurs.
4. Comparer les résultats attendus avec la sortie obtenue.

## Livrable et vérification

Lancer `node "CH13-TP06-depart.js"` depuis le dossier `Code/`, puis préparer un test de bord.

## Indice (à lire en dernier)

<details><summary>Afficher l’indice</summary>

Garder le timer dans la fermeture (closure).

</details>

## Navigation

[[03 - Asynchronisme et API/13 - Event Loop et timers/00 - Parcours|Retour aux six TP]] · [[03 - Asynchronisme et API/13 - Event Loop et timers/Corriges/Corrige 06 - Planifier un rappel unique|Corrigé après essai]]
