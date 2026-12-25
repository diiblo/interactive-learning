# TP 15-06 — Afficher un catalogue distant

**Difficulté :** Mini-défi

## Mission

Créer une page de catalogue avec bouton Actualiser, champ de recherche et zone de statut. Appeler `/api/livres`, vérifier le statut et afficher les titres avec `textContent`.

**Compétence :** Relier Fetch et DOM sans injection HTML

## Contraintes

Utiliser un serveur local et gérer erreurs réseau/HTTP ; afficher « Chargement… » puis succès ou erreur ; aucun innerHTML de données distantes.

## Résultat attendu

La liste s’affiche ; la recherche filtre sur le serveur ; un serveur arrêté affiche une erreur lisible.

## Travail guidé

1. Ouvrir le fichier de départ sans consulter la solution.
2. Écrire une première version qui satisfait le cas nominal.
3. Tester une valeur limite, puis corriger les erreurs.
4. Comparer les résultats attendus avec la sortie obtenue.

## Livrable et vérification

**Prérequis :** démarrer `node Ressources/Tests/api-lot05.cjs` dans un terminal.

Ouvrir `http://127.0.0.1:5605/03 - Asynchronisme et API/15 - HTTP JSON et Fetch/Code/CH15-TP06-index.html` dans le navigateur après démarrage du serveur. Le fichier source doit être chargé via HTTP.

## Indice (à lire en dernier)

<details><summary>Afficher l’indice</summary>

Les éléments DOM sont créés avec createElement et ajoutés via append.

</details>

## Navigation

[[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/00 - Parcours|Retour aux six TP]] · [[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/Corriges/Corrige 06 - Afficher un catalogue distant|Corrigé après essai]]
