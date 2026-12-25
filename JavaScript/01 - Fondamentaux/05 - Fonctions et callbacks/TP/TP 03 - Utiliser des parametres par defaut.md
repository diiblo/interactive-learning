# TP 03 — Utiliser des parametres par defaut

> **Chapitre 05 · Atelier 3/6 · Durée indicative : 25 min · Niveau : Consolidation**

## Mission

Adapter une fonction aux paramètres optionnels.

## Préparer le travail

1. Révise [[01 - Fondamentaux/05 - Fonctions et callbacks/01 - Cours|le cours]] si nécessaire.
2. Ouvre le [[01 - Fondamentaux/05 - Fonctions et callbacks/Code/CH05-TP03-depart.js|fichier de départ]] et fais-en une copie dans ton dossier personnel.
3. Complète le code sans consulter le fichier `solution.js`.
4. Exécute : `node ton-fichier.js`.

## Consignes

1. Crée `fraisLivraison(montant, seuil = 60, frais = 4.5)`.
2. Refuse les montants négatifs ou non finis, ainsi que les seuils/frais invalides.
3. Retourne 0 si le panier atteint le seuil ; sinon retourne les frais.
4. Appelle la fonction avec 25, 60 et 25 en passant le seuil 20.

## Critères de réussite

- [ ] 25 € → 4.5 € avec les paramètres par défaut.
- [ ] 60 € → 0 €.
- [ ] 25 € avec seuil 20 € → 0 €.

## Scénarios à vérifier

- fraisLivraison(0) → 4.5
- fraisLivraison(-1) → RangeError.

## Indice facultatif

> [!tip]- À lire uniquement après un premier essai
> Déclare les valeurs par défaut **dans la signature** de la fonction.

## Pour aller plus loin

Permettre un seuil de livraison offerte différent pour une région.

## Autoévaluation

- [ ] J’ai terminé le TP sans copier le corrigé.
- [ ] Je peux expliquer le déroulement du programme.
- [ ] J’ai testé au moins un cas différent.

**Correction :** [[01 - Fondamentaux/05 - Fonctions et callbacks/Corriges/Corrige 03 - Utiliser des parametres par defaut|Corrigé du TP 03]] · [[01 - Fondamentaux/05 - Fonctions et callbacks/Code/CH05-TP03-solution.js|Code exécutable]].
