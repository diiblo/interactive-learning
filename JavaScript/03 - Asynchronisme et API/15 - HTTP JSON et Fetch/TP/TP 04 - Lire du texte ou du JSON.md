# TP 15-04 — Lire du texte ou du JSON

**Difficulté :** Application

## Mission

Créer `chargerRessource(chemin)` qui lit `/api/message` comme texte et `/api/livres` comme JSON en examinant `Content-Type`.

**Compétence :** Choisir le bon lecteur de réponse

## Contraintes

Refuser les types MIME inattendus ; gérer les statuts HTTP non OK.

## Résultat attendu

Message -> chaîne, livres -> tableau.

## Travail guidé

1. Ouvrir le fichier de départ sans consulter la solution.
2. Écrire une première version qui satisfait le cas nominal.
3. Tester une valeur limite, puis corriger les erreurs.
4. Comparer les résultats attendus avec la sortie obtenue.

## Livrable et vérification

**Prérequis :** démarrer `node Ressources/Tests/api-lot05.cjs` dans un terminal.

Lancer `node "CH15-TP04-depart.js"` depuis le dossier `Code/`, puis préparer un test de bord.

## Indice (à lire en dernier)

<details><summary>Afficher l’indice</summary>

`response.headers.get("content-type")` peut valoir null.

</details>

## Navigation

[[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/00 - Parcours|Retour aux six TP]] · [[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/Corriges/Corrige 04 - Lire du texte ou du JSON|Corrigé après essai]]
