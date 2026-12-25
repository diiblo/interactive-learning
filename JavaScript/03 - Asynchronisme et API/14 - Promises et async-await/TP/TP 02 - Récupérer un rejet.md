# TP 14-02 — Récupérer un rejet

**Difficulté :** Découverte

## Mission

Créer `chargerCategorie(code)` qui rejette si le code est absent ; utiliser `.catch()` pour afficher `Catégorie inconnue` et retourner un objet de secours.

**Compétence :** Traiter catch et valeur de secours

## Contraintes

Le code d’entrée est une chaîne non vide ; aucun rejet non traité.

## Résultat attendu

Un code vide produit `{nom:"Non classée"}` après catch.

## Travail guidé

1. Ouvrir le fichier de départ sans consulter la solution.
2. Écrire une première version qui satisfait le cas nominal.
3. Tester une valeur limite, puis corriger les erreurs.
4. Comparer les résultats attendus avec la sortie obtenue.

## Livrable et vérification

Lancer `node "CH14-TP02-depart.js"` depuis le dossier `Code/`, puis préparer un test de bord.

## Indice (à lire en dernier)

<details><summary>Afficher l’indice</summary>

Le catch peut retourner une valeur et faire reprendre la chaîne.

</details>

## Navigation

[[03 - Asynchronisme et API/14 - Promises et async-await/00 - Parcours|Retour aux six TP]] · [[03 - Asynchronisme et API/14 - Promises et async-await/Corriges/Corrige 02 - Récupérer un rejet|Corrigé après essai]]
