# TP 06 — Construire un devis avec des fonctions

> **Chapitre 05 · Atelier 6/6 · Durée indicative : 50 min · Niveau : Mini-projet**

## Mission

Découper un calcul métier en plusieurs fonctions testables.

## Préparer le travail

1. Révise [[01 - Fondamentaux/05 - Fonctions et callbacks/01 - Cours|le cours]] si nécessaire.
2. Ouvre le [[01 - Fondamentaux/05 - Fonctions et callbacks/Code/CH05-TP06-depart.js|fichier de départ]] et fais-en une copie dans ton dossier personnel.
3. Complète le code sans consulter le fichier `solution.js`.
4. Exécute : `node ton-fichier.js`.

## Consignes

1. Crée `calculerSousTotal(prix, quantite)`, `appliquerRemise(montant, taux)` et `calculerTTC(montantHT, tauxTVA = 0.2)`.
2. Chaque fonction valide ses paramètres : quantités entières strictement positives, taux entre 0 et 1 et montants non négatifs.
3. Crée `totalDevis(prix, quantite, tauxRemise)` qui compose ces trois fonctions.
4. Affiche le devis pour 3 articles à 35 € avec 10 % de remise et TVA de 20 %.
5. Teste un taux invalide et une quantité non entière.

## Critères de réussite

- [ ] 105 € avant remise, 94.50 € HT après remise et 113.40 € TTC.
- [ ] Une quantité 1.5 provoque une erreur explicite.
- [ ] Les fonctions n’écrivent pas dans la console.

## Scénarios à vérifier

- totalDevis(100, 1, 0) → 120
- totalDevis(35, 0, .1) → erreur.

## Indice facultatif

> [!tip]- À lire uniquement après un premier essai
> Chaque fonction fait une seule chose. Réutilise la validation plutôt que de répéter les trois formules dans `totalDevis`.

## Pour aller plus loin

Ajouter un `calculerFraisLivraison` et un total final.

## Autoévaluation

- [ ] J’ai terminé le TP sans copier le corrigé.
- [ ] Je peux expliquer le déroulement du programme.
- [ ] J’ai testé au moins un cas différent.

**Correction :** [[01 - Fondamentaux/05 - Fonctions et callbacks/Corriges/Corrige 06 - Construire un devis avec des fonctions|Corrigé du TP 06]] · [[01 - Fondamentaux/05 - Fonctions et callbacks/Code/CH05-TP06-solution.js|Code exécutable]].
