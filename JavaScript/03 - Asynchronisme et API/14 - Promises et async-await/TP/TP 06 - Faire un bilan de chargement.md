# TP 14-06 — Faire un bilan de chargement

**Difficulté :** Mini-défi

## Mission

Écrire `bilanChargements(operations)` retournant `{succes, echecs, valeurs}`. Une opération est une Promise ; conserver les valeurs réussies dans leur ordre initial.

**Compétence :** Utiliser Promise.allSettled

## Contraintes

Le résultat ne doit pas rejeter lorsqu’une opération échoue.

## Résultat attendu

Une réussite suivie d’un rejet donne `succes=1`, `echecs=1`.

## Travail guidé

1. Ouvrir le fichier de départ sans consulter la solution.
2. Écrire une première version qui satisfait le cas nominal.
3. Tester une valeur limite, puis corriger les erreurs.
4. Comparer les résultats attendus avec la sortie obtenue.

## Livrable et vérification

Lancer `node "CH14-TP06-depart.js"` depuis le dossier `Code/`, puis préparer un test de bord.

## Indice (à lire en dernier)

<details><summary>Afficher l’indice</summary>

`Promise.allSettled` renvoie status et value ou reason.

</details>

## Navigation

[[03 - Asynchronisme et API/14 - Promises et async-await/00 - Parcours|Retour aux six TP]] · [[03 - Asynchronisme et API/14 - Promises et async-await/Corriges/Corrige 06 - Faire un bilan de chargement|Corrigé après essai]]
