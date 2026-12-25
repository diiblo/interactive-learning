# TP 13-03 — Annuler une notification

**Difficulté :** Application

## Mission

Créer `notifier()` qui programme une notification, puis retourne une fonction d’annulation. Vérifier qu’une notification annulée n’est jamais écrite.

**Compétence :** Utiliser clearTimeout pour annuler un timer

## Contraintes

La fonction prend un callback et un délai ; aucune variable globale.

## Résultat attendu

Après une annulation immédiate, le compteur des notifications reste à 0.

## Travail guidé

1. Ouvrir le fichier de départ sans consulter la solution.
2. Écrire une première version qui satisfait le cas nominal.
3. Tester une valeur limite, puis corriger les erreurs.
4. Comparer les résultats attendus avec la sortie obtenue.

## Livrable et vérification

Lancer `node "CH13-TP03-depart.js"` depuis le dossier `Code/`, puis préparer un test de bord.

## Indice (à lire en dernier)

<details><summary>Afficher l’indice</summary>

Conserver l’identifiant renvoyé par `setTimeout`.

</details>

## Navigation

[[03 - Asynchronisme et API/13 - Event Loop et timers/00 - Parcours|Retour aux six TP]] · [[03 - Asynchronisme et API/13 - Event Loop et timers/Corriges/Corrige 03 - Annuler une notification|Corrigé après essai]]
