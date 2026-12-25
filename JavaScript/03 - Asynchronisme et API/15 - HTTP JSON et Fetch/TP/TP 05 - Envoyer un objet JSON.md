# TP 15-05 — Envoyer un objet JSON

**Difficulté :** Approfondissement

## Mission

Créer `envoyerBrouillon(titre)` qui transmet un objet `{titre}` à `/api/echo` avec le bon en-tête JSON et retourne la réponse.

**Compétence :** Construire une requête POST

## Contraintes

Rejeter le titre vide ; l’API répond 400 si titre invalide.

## Résultat attendu

`envoyerBrouillon("Projet")` retourne un objet contenant `titre:"Projet"`.

## Travail guidé

1. Ouvrir le fichier de départ sans consulter la solution.
2. Écrire une première version qui satisfait le cas nominal.
3. Tester une valeur limite, puis corriger les erreurs.
4. Comparer les résultats attendus avec la sortie obtenue.

## Livrable et vérification

**Prérequis :** démarrer `node Ressources/Tests/api-lot05.cjs` dans un terminal.

Lancer `node "CH15-TP05-depart.js"` depuis le dossier `Code/`, puis préparer un test de bord.

## Indice (à lire en dernier)

<details><summary>Afficher l’indice</summary>

Utiliser JSON.stringify et method: POST.

</details>

## Navigation

[[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/00 - Parcours|Retour aux six TP]] · [[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/Corriges/Corrige 05 - Envoyer un objet JSON|Corrigé après essai]]
