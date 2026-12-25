# TP 01 — Manipuler un tableau de courses

> **Chapitre 06 · Atelier 1/6 · Durée indicative : 15 min · Niveau : Découverte**

## Mission

Lire, ajouter et modifier des éléments par index.

## Préparer le travail

1. Révise [[01 - Fondamentaux/06 - Tableaux et objets/01 - Cours|le cours]] si nécessaire.
2. Ouvre le [[01 - Fondamentaux/06 - Tableaux et objets/Code/CH06-TP01-depart.js|fichier de départ]] et fais-en une copie dans ton dossier personnel.
3. Complète le code sans consulter le fichier `solution.js`.
4. Exécute : `node ton-fichier.js`.

## Consignes

1. Déclare `const achats = ["Stylo", "Cahier"]`.
2. Ajoute `"Classeur"` avec `push()`.
3. Remplace le premier élément par `"Feutre"`.
4. Affiche la taille du tableau et les trois éléments.
5. Explique pourquoi le premier index est 0.

## Critères de réussite

- [ ] La taille est 3.
- [ ] Les éléments sont Feutre, Cahier, Classeur.

## Scénarios à vérifier

- La dernière position vaut `achats.length - 1`.
- Que produit `achats[3]` avant un nouvel ajout ?

## Indice facultatif

> [!tip]- À lire uniquement après un premier essai
> L’index commence à 0, tandis que `length` correspond au nombre d’éléments.

## Pour aller plus loin

Retirer le dernier élément avec `pop()` puis afficher la nouvelle longueur.

## Autoévaluation

- [ ] J’ai terminé le TP sans copier le corrigé.
- [ ] Je peux expliquer le déroulement du programme.
- [ ] J’ai testé au moins un cas différent.

**Correction :** [[01 - Fondamentaux/06 - Tableaux et objets/Corriges/Corrige 01 - Manipuler un tableau de courses|Corrigé du TP 01]] · [[01 - Fondamentaux/06 - Tableaux et objets/Code/CH06-TP01-solution.js|Code exécutable]].
