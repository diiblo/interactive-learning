# TP 04 — Distinguer portee locale et globale

> **Chapitre 05 · Atelier 4/6 · Durée indicative : 30 min · Niveau : Autonomie guidée**

## Mission

Identifier les variables visibles à l’intérieur d’une fonction.

## Préparer le travail

1. Révise [[01 - Fondamentaux/05 - Fonctions et callbacks/01 - Cours|le cours]] si nécessaire.
2. Ouvre le [[01 - Fondamentaux/05 - Fonctions et callbacks/Code/CH05-TP04-depart.js|fichier de départ]] et fais-en une copie dans ton dossier personnel.
3. Complète le code sans consulter le fichier `solution.js`.
4. Exécute : `node ton-fichier.js`.

## Consignes

1. Déclare `const tauxTVA = 0.2` au niveau principal.
2. Crée la fonction `montantTTC(montantHT)`.
3. Dans la fonction, déclare `const taxe = montantHT * tauxTVA` et retourne `montantHT + taxe`.
4. Affiche le résultat pour 100 € et explique pourquoi `taxe` n’est pas accessible en dehors de la fonction.

## Critères de réussite

- [ ] montantTTC(100) → 120.
- [ ] La variable `taxe` reste locale à la fonction.

## Scénarios à vérifier

- montantTTC(50) → 60.
- Pourquoi est-ce risqué de modifier `tauxTVA` dans plusieurs endroits ?

## Indice facultatif

> [!tip]- À lire uniquement après un premier essai
> Une variable déclarée dans les accolades de la fonction n’est pas accessible dans le programme principal.

## Pour aller plus loin

Transformer `tauxTVA` en paramètre avec une valeur par défaut.

## Autoévaluation

- [ ] J’ai terminé le TP sans copier le corrigé.
- [ ] Je peux expliquer le déroulement du programme.
- [ ] J’ai testé au moins un cas différent.

**Correction :** [[01 - Fondamentaux/05 - Fonctions et callbacks/Corriges/Corrige 04 - Distinguer portee locale et globale|Corrigé du TP 04]] · [[01 - Fondamentaux/05 - Fonctions et callbacks/Code/CH05-TP04-solution.js|Code exécutable]].
