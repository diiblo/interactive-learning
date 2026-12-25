# TP 14-05 — Charger plusieurs prix en parallèle

**Difficulté :** Approfondissement

## Mission

Créer `totalPanier(ids, lirePrix)` : appeler `lirePrix` pour tous les IDs sans les attendre un par un, puis additionner les prix.

**Compétence :** Utiliser Promise.all

## Contraintes

Rejeter si un prix n’est pas un nombre >= 0 ; chaque ID déclenche un appel.

## Résultat attendu

Pour `[1,2]` et prix 5,7 : total 12.

## Travail guidé

1. Ouvrir le fichier de départ sans consulter la solution.
2. Écrire une première version qui satisfait le cas nominal.
3. Tester une valeur limite, puis corriger les erreurs.
4. Comparer les résultats attendus avec la sortie obtenue.

## Livrable et vérification

Lancer `node "CH14-TP05-depart.js"` depuis le dossier `Code/`, puis préparer un test de bord.

## Indice (à lire en dernier)

<details><summary>Afficher l’indice</summary>

`Promise.all(ids.map(lirePrix))` conserve l’ordre des résultats.

</details>

## Navigation

[[03 - Asynchronisme et API/14 - Promises et async-await/00 - Parcours|Retour aux six TP]] · [[03 - Asynchronisme et API/14 - Promises et async-await/Corriges/Corrige 05 - Charger plusieurs prix en parallèle|Corrigé après essai]]
