# TP 13-05 — Comparer microtâche et timer

**Difficulté :** Approfondissement

## Mission

Écrire `scenario()` qui retourne `synchrone`, `micro-1`, `micro-2`, `timer` dans cet ordre ; vérifier l’ordre dans Node.

**Compétence :** Placer Promise.then avant un timer

## Contraintes

Deux microtâches, un timer 0 ms, et un tableau local.

## Résultat attendu

Résultat attendu : `synchrone > micro-1 > micro-2 > timer`.

## Travail guidé

1. Ouvrir le fichier de départ sans consulter la solution.
2. Écrire une première version qui satisfait le cas nominal.
3. Tester une valeur limite, puis corriger les erreurs.
4. Comparer les résultats attendus avec la sortie obtenue.

## Livrable et vérification

Lancer `node "CH13-TP05-depart.js"` depuis le dossier `Code/`, puis préparer un test de bord.

## Indice (à lire en dernier)

<details><summary>Afficher l’indice</summary>

Résoudre seulement quand le callback timer a été exécuté.

</details>

## Navigation

[[03 - Asynchronisme et API/13 - Event Loop et timers/00 - Parcours|Retour aux six TP]] · [[03 - Asynchronisme et API/13 - Event Loop et timers/Corriges/Corrige 05 - Comparer microtâche et timer|Corrigé après essai]]
