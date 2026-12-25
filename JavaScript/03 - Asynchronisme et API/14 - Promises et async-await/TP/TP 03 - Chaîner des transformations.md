# TP 14-03 — Chaîner des transformations

**Difficulté :** Application

## Mission

Écrire `facture(prixHT, taux)` qui calcule le montant TTC, applique des frais fixes de 3 €, puis arrondit. Utiliser plusieurs `.then()`.

**Compétence :** Retourner chaque résultat dans then

## Contraintes

Vérifier prix et taux ; chaque callback retourne la valeur suivante.

## Résultat attendu

`facture(10, 20)` donne `15`.

## Travail guidé

1. Ouvrir le fichier de départ sans consulter la solution.
2. Écrire une première version qui satisfait le cas nominal.
3. Tester une valeur limite, puis corriger les erreurs.
4. Comparer les résultats attendus avec la sortie obtenue.

## Livrable et vérification

Lancer `node "CH14-TP03-depart.js"` depuis le dossier `Code/`, puis préparer un test de bord.

## Indice (à lire en dernier)

<details><summary>Afficher l’indice</summary>

Une chaîne sans return laisse passer undefined.

</details>

## Navigation

[[03 - Asynchronisme et API/14 - Promises et async-await/00 - Parcours|Retour aux six TP]] · [[03 - Asynchronisme et API/14 - Promises et async-await/Corriges/Corrige 03 - Chaîner des transformations|Corrigé après essai]]
