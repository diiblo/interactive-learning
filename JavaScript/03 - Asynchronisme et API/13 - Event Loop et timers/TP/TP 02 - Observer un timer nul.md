# TP 13-02 — Observer un timer nul

**Difficulté :** Découverte

## Mission

Créer `ordonner()` qui renvoie une Promise résolue lorsque les trois événements `debut`, `fin`, `timer` ont été enregistrés dans cet ordre.

**Compétence :** Distinguer code synchrone et callback planifié

## Contraintes

Conserver `setTimeout(..., 0)`, ne pas introduire de délai artificiel dans le code synchrone.

## Résultat attendu

Attendu : `debut > fin > timer`.

## Travail guidé

1. Ouvrir le fichier de départ sans consulter la solution.
2. Écrire une première version qui satisfait le cas nominal.
3. Tester une valeur limite, puis corriger les erreurs.
4. Comparer les résultats attendus avec la sortie obtenue.

## Livrable et vérification

Lancer `node "CH13-TP02-depart.js"` depuis le dossier `Code/`, puis préparer un test de bord.

## Indice (à lire en dernier)

<details><summary>Afficher l’indice</summary>

Résoudre la Promise dans le callback du timer.

</details>

## Navigation

[[03 - Asynchronisme et API/13 - Event Loop et timers/00 - Parcours|Retour aux six TP]] · [[03 - Asynchronisme et API/13 - Event Loop et timers/Corriges/Corrige 02 - Observer un timer nul|Corrigé après essai]]
