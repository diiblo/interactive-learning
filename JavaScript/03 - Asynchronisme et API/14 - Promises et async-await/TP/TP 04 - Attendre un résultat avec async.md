# TP 14-04 — Attendre un résultat avec async

**Difficulté :** Application

## Mission

Créer `simulerLivraison(produit, delai)` qui attend un délai et retourne `{produit, etat:"livré"}`. Utiliser `async/await`.

**Compétence :** Transformer un timer en Promise

## Contraintes

Rejeter les noms vides et délais négatifs ; ne pas bloquer avec une boucle.

## Résultat attendu

`await simulerLivraison("Livre",10)` donne un objet livré.

## Travail guidé

1. Ouvrir le fichier de départ sans consulter la solution.
2. Écrire une première version qui satisfait le cas nominal.
3. Tester une valeur limite, puis corriger les erreurs.
4. Comparer les résultats attendus avec la sortie obtenue.

## Livrable et vérification

Lancer `node "CH14-TP04-depart.js"` depuis le dossier `Code/`, puis préparer un test de bord.

## Indice (à lire en dernier)

<details><summary>Afficher l’indice</summary>

Construire attendre(ms) sur setTimeout.

</details>

## Navigation

[[03 - Asynchronisme et API/14 - Promises et async-await/00 - Parcours|Retour aux six TP]] · [[03 - Asynchronisme et API/14 - Promises et async-await/Corriges/Corrige 04 - Attendre un résultat avec async|Corrigé après essai]]
