# TP 15-01 — Lire un catalogue JSON

**Difficulté :** Découverte

## Mission

Créer `lireLivres()` qui retourne le tableau de livres fourni par l’API locale. Valider que la réponse est un tableau.

**Compétence :** Utiliser fetch, ok et json

## Contraintes

Démarrer `api-lot05.cjs`. Tester `response.ok` avant `response.json()`.

## Résultat attendu

Une liste de trois livres est reçue.

## Travail guidé

1. Ouvrir le fichier de départ sans consulter la solution.
2. Écrire une première version qui satisfait le cas nominal.
3. Tester une valeur limite, puis corriger les erreurs.
4. Comparer les résultats attendus avec la sortie obtenue.

## Livrable et vérification

**Prérequis :** démarrer `node Ressources/Tests/api-lot05.cjs` dans un terminal.

Lancer `node "CH15-TP01-depart.js"` depuis le dossier `Code/`, puis préparer un test de bord.

## Indice (à lire en dernier)

<details><summary>Afficher l’indice</summary>

`const r = await fetch(url)` puis `if (!r.ok) throw ...`.

</details>

## Navigation

[[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/00 - Parcours|Retour aux six TP]] · [[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/Corriges/Corrige 01 - Lire un catalogue JSON|Corrigé après essai]]
