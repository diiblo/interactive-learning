# TP 15-02 — Rechercher avec des paramètres

**Difficulté :** Découverte

## Mission

Créer `rechercherLivres(terme)` avec `URL.searchParams.set("q",terme)` et retourner les résultats JSON.

**Compétence :** Utiliser URL et URLSearchParams

## Contraintes

Le serveur applique un filtre sur le titre ; tester les caractères accentués et les espaces.

## Résultat attendu

`rechercherLivres("java")` retourne le livre JavaScript.

## Travail guidé

1. Ouvrir le fichier de départ sans consulter la solution.
2. Écrire une première version qui satisfait le cas nominal.
3. Tester une valeur limite, puis corriger les erreurs.
4. Comparer les résultats attendus avec la sortie obtenue.

## Livrable et vérification

**Prérequis :** démarrer `node Ressources/Tests/api-lot05.cjs` dans un terminal.

Lancer `node "CH15-TP02-depart.js"` depuis le dossier `Code/`, puis préparer un test de bord.

## Indice (à lire en dernier)

<details><summary>Afficher l’indice</summary>

Ne pas concaténer la chaîne de recherche manuellement.

</details>

## Navigation

[[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/00 - Parcours|Retour aux six TP]] · [[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/Corriges/Corrige 02 - Rechercher avec des paramètres|Corrigé après essai]]
