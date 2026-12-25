# TP 14-01 — Résoudre une promesse

**Difficulté :** Découverte

## Mission

Créer `prixApresRemise(prix, taux)` qui retourne une Promise réussie contenant le prix remisé, arrondi à 2 décimales.

**Compétence :** Lire une valeur via then

## Contraintes

Prix >= 0 et taux entre 0 et 100 ; sinon rejeter avec Error.

## Résultat attendu

`prixApresRemise(100,20)` résout `80`.

## Travail guidé

1. Ouvrir le fichier de départ sans consulter la solution.
2. Écrire une première version qui satisfait le cas nominal.
3. Tester une valeur limite, puis corriger les erreurs.
4. Comparer les résultats attendus avec la sortie obtenue.

## Livrable et vérification

Lancer `node "CH14-TP01-depart.js"` depuis le dossier `Code/`, puis préparer un test de bord.

## Indice (à lire en dernier)

<details><summary>Afficher l’indice</summary>

Promise.resolve et Promise.reject sont suffisants.

</details>

## Navigation

[[03 - Asynchronisme et API/14 - Promises et async-await/00 - Parcours|Retour aux six TP]] · [[03 - Asynchronisme et API/14 - Promises et async-await/Corriges/Corrige 01 - Résoudre une promesse|Corrigé après essai]]
