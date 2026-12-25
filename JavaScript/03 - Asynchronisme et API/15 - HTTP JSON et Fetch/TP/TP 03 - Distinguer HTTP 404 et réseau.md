# TP 15-03 — Distinguer HTTP 404 et réseau

**Difficulté :** Application

## Mission

Créer `lireLivre(id)` qui transforme une réponse 404 en erreur explicite `Livre introuvable`, et toutes les autres réponses HTTP non OK en `HTTP n`.

**Compétence :** Examiner response.status

## Contraintes

Ne pas masquer les erreurs réseau et ne pas retourner `undefined` silencieusement.

## Résultat attendu

ID 999 -> erreur `Livre introuvable`; ID 1 -> livre.

## Travail guidé

1. Ouvrir le fichier de départ sans consulter la solution.
2. Écrire une première version qui satisfait le cas nominal.
3. Tester une valeur limite, puis corriger les erreurs.
4. Comparer les résultats attendus avec la sortie obtenue.

## Livrable et vérification

**Prérequis :** démarrer `node Ressources/Tests/api-lot05.cjs` dans un terminal.

Lancer `node "CH15-TP03-depart.js"` depuis le dossier `Code/`, puis préparer un test de bord.

## Indice (à lire en dernier)

<details><summary>Afficher l’indice</summary>

Le fetch reçoit bien une réponse HTTP en cas de 404.

</details>

## Navigation

[[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/00 - Parcours|Retour aux six TP]] · [[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/Corriges/Corrige 03 - Distinguer HTTP 404 et réseau|Corrigé après essai]]
