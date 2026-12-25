# TP 13-04 — Arrêter un intervalle

**Difficulté :** Application

## Mission

Écrire `compterJusqua(max, delai)` qui renvoie une Promise contenant `[1,2,...,max]`. Elle doit arrêter l’intervalle à max.

**Compétence :** Nettoyer setInterval au bon moment

## Contraintes

max est un entier positif ; rejeter les valeurs non valides.

## Résultat attendu

`compterJusqua(3, 5)` retourne `[1,2,3]`.

## Travail guidé

1. Ouvrir le fichier de départ sans consulter la solution.
2. Écrire une première version qui satisfait le cas nominal.
3. Tester une valeur limite, puis corriger les erreurs.
4. Comparer les résultats attendus avec la sortie obtenue.

## Livrable et vérification

Lancer `node "CH13-TP04-depart.js"` depuis le dossier `Code/`, puis préparer un test de bord.

## Indice (à lire en dernier)

<details><summary>Afficher l’indice</summary>

Appeler clearInterval lorsque le compteur atteint sa limite.

</details>

## Navigation

[[03 - Asynchronisme et API/13 - Event Loop et timers/00 - Parcours|Retour aux six TP]] · [[03 - Asynchronisme et API/13 - Event Loop et timers/Corriges/Corrige 04 - Arrêter un intervalle|Corrigé après essai]]
