# TP 01 — Ecrire une fonction saluer

> **Chapitre 05 · Atelier 1/6 · Durée indicative : 15 min · Niveau : Découverte**

## Mission

Définir une fonction, la réutiliser avec différents arguments.

## Préparer le travail

1. Révise [[01 - Fondamentaux/05 - Fonctions et callbacks/01 - Cours|le cours]] si nécessaire.
2. Ouvre le [[01 - Fondamentaux/05 - Fonctions et callbacks/Code/CH05-TP01-depart.js|fichier de départ]] et fais-en une copie dans ton dossier personnel.
3. Complète le code sans consulter le fichier `solution.js`.
4. Exécute : `node ton-fichier.js`.

## Consignes

1. Déclare une fonction `saluer(prenom)` qui retourne `Bonjour Lina !` pour l’argument `"Lina"`.
2. Appelle la fonction avec `"Lina"`, puis `"Alex"` et affiche les deux retours.
3. Ne place pas le `console.log` dans la fonction : elle doit **retourner** du texte.

## Critères de réussite

- [ ] Lina et Alex reçoivent chacun un message personnalisé.
- [ ] La fonction ne dépend d’aucune variable globale.

## Scénarios à vérifier

- saluer("Lina") → "Bonjour Lina !"
- saluer("Alex") → "Bonjour Alex !"

## Indice facultatif

> [!tip]- À lire uniquement après un premier essai
> `return` transmet le résultat à l’appelant ; `console.log` se contente de l’afficher.

## Pour aller plus loin

Ajouter une fonction `direAuRevoir` sans modifier `saluer`.

## Autoévaluation

- [ ] J’ai terminé le TP sans copier le corrigé.
- [ ] Je peux expliquer le déroulement du programme.
- [ ] J’ai testé au moins un cas différent.

**Correction :** [[01 - Fondamentaux/05 - Fonctions et callbacks/Corriges/Corrige 01 - Ecrire une fonction saluer|Corrigé du TP 01]] · [[01 - Fondamentaux/05 - Fonctions et callbacks/Code/CH05-TP01-solution.js|Code exécutable]].
