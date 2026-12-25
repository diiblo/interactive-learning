# TP 05 — Passer une fonction en callback

> **Chapitre 05 · Atelier 5/6 · Durée indicative : 35 min · Niveau : Approfondissement**

## Mission

Découvrir les callbacks synchrones sans API externe.

## Préparer le travail

1. Révise [[01 - Fondamentaux/05 - Fonctions et callbacks/01 - Cours|le cours]] si nécessaire.
2. Ouvre le [[01 - Fondamentaux/05 - Fonctions et callbacks/Code/CH05-TP05-depart.js|fichier de départ]] et fais-en une copie dans ton dossier personnel.
3. Complète le code sans consulter le fichier `solution.js`.
4. Exécute : `node ton-fichier.js`.

## Consignes

1. Écris `executerOperation(a, b, operation)` qui retourne `operation(a, b)`.
2. Écris deux fonctions `addition` et `multiplication`.
3. Appelle `executerOperation(5, 3, addition)` et `executerOperation(5, 3, multiplication)`.
4. Explique pourquoi on passe `addition` sans parenthèses.

## Critères de réussite

- [ ] Addition → 8.
- [ ] Multiplication → 15.
- [ ] La fonction d’opération est appelée au moment voulu.

## Scénarios à vérifier

- executerOperation(2, 4, addition) → 6.
- Que produirait `executerOperation(5, 3, addition())` ?

## Indice facultatif

> [!tip]- À lire uniquement après un premier essai
> Passe une **référence** de fonction, pas le résultat d’un appel.

## Pour aller plus loin

Ajouter une fonction `soustraction`.

## Autoévaluation

- [ ] J’ai terminé le TP sans copier le corrigé.
- [ ] Je peux expliquer le déroulement du programme.
- [ ] J’ai testé au moins un cas différent.

**Correction :** [[01 - Fondamentaux/05 - Fonctions et callbacks/Corriges/Corrige 05 - Passer une fonction en callback|Corrigé du TP 05]] · [[01 - Fondamentaux/05 - Fonctions et callbacks/Code/CH05-TP05-solution.js|Code exécutable]].
