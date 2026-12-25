# TP 02 — Calculer un prix remisé

> **Chapitre 05 · Atelier 2/6 · Durée indicative : 20 min · Niveau : Application**

## Mission

Écrire une fonction numérique pure avec paramètres et validation.

## Préparer le travail

1. Révise [[01 - Fondamentaux/05 - Fonctions et callbacks/01 - Cours|le cours]] si nécessaire.
2. Ouvre le [[01 - Fondamentaux/05 - Fonctions et callbacks/Code/CH05-TP02-depart.js|fichier de départ]] et fais-en une copie dans ton dossier personnel.
3. Complète le code sans consulter le fichier `solution.js`.
4. Exécute : `node ton-fichier.js`.

## Consignes

1. Crée `prixApresRemise(prix, taux)` où `taux` vaut entre 0 et 1.
2. Si `prix` est négatif ou non fini, ou si `taux` est hors intervalle, lance `RangeError`.
3. Retourne le montant après réduction.
4. Affiche le résultat pour (80, 0.25) et (100, 0).

## Critères de réussite

- [ ] 80 € avec 25 % de remise donnent 60 €.
- [ ] 100 € sans remise restent à 100 €.
- [ ] Un taux négatif est refusé.

## Scénarios à vérifier

- prixApresRemise(30, 1) → 0
- prixApresRemise(30, 1.2) → erreur.

## Indice facultatif

> [!tip]- À lire uniquement après un premier essai
> Vérifie les valeurs avec `Number.isFinite`, puis retourne `prix * (1 - taux)`.

## Pour aller plus loin

Ajouter une règle de plafond à 50 %.

## Autoévaluation

- [ ] J’ai terminé le TP sans copier le corrigé.
- [ ] Je peux expliquer le déroulement du programme.
- [ ] J’ai testé au moins un cas différent.

**Correction :** [[01 - Fondamentaux/05 - Fonctions et callbacks/Corriges/Corrige 02 - Calculer un prix remisé|Corrigé du TP 02]] · [[01 - Fondamentaux/05 - Fonctions et callbacks/Code/CH05-TP02-solution.js|Code exécutable]].
