# TP 02 — Calculer la moyenne de prix

> **Chapitre 06 · Atelier 2/6 · Durée indicative : 20 min · Niveau : Application**

## Mission

Parcourir un tableau et calculer une moyenne sans `reduce`.

## Préparer le travail

1. Révise [[01 - Fondamentaux/06 - Tableaux et objets/01 - Cours|le cours]] si nécessaire.
2. Ouvre le [[01 - Fondamentaux/06 - Tableaux et objets/Code/CH06-TP02-depart.js|fichier de départ]] et fais-en une copie dans ton dossier personnel.
3. Complète le code sans consulter le fichier `solution.js`.
4. Exécute : `node ton-fichier.js`.

## Consignes

1. Déclare `const prix = [12.5, 8, 4.5]`.
2. Parcours les prix avec `for...of` et calcule la somme.
3. Affiche la somme puis la moyenne avec deux décimales.
4. Si le tableau est vide, affiche `Aucun prix` au lieu de diviser par zéro.

## Critères de réussite

- [ ] Somme : 25.00 €.
- [ ] Moyenne : 8.33 €.
- [ ] Un tableau vide est traité explicitement.

## Scénarios à vérifier

- Avec [5, 5], la moyenne est 5.00.
- Avec [], aucune division n’a lieu.

## Indice facultatif

> [!tip]- À lire uniquement après un premier essai
> Le dénominateur est `prix.length`; vérifie sa valeur avant de calculer.

## Pour aller plus loin

Calculer aussi le prix maximum sans `Math.max(...prix)`.

## Autoévaluation

- [ ] J’ai terminé le TP sans copier le corrigé.
- [ ] Je peux expliquer le déroulement du programme.
- [ ] J’ai testé au moins un cas différent.

**Correction :** [[01 - Fondamentaux/06 - Tableaux et objets/Corriges/Corrige 02 - Calculer la moyenne de prix|Corrigé du TP 02]] · [[01 - Fondamentaux/06 - Tableaux et objets/Code/CH06-TP02-solution.js|Code exécutable]].
