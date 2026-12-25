# TP 06 — Produire un rapport de caisse sur 30 commandes

> **Chapitre 04 · Atelier 6/6 · Durée indicative : 50 min · Niveau : Mini-projet**

## Mission

Combiner boucles, conditions, compteurs et calculs dans un rapport métier.

## Préparer le travail

1. Révise [[01 - Fondamentaux/04 - Boucles et repetitions/01 - Cours|le cours]] si nécessaire.
2. Ouvre le [[01 - Fondamentaux/04 - Boucles et repetitions/Code/CH04-TP06-depart.js|fichier de départ]] et fais-en une copie dans ton dossier personnel.
3. Complète le code sans consulter le fichier `solution.js`.
4. Exécute : `node ton-fichier.js`.

## Consignes

1. Simule 30 commandes, numérotées de 1 à 30.
2. Chaque commande achète `numero % 4 + 1` articles à 12 € l’unité.
3. Tous les multiples de 5 bénéficient de 10 % de remise sur leur commande.
4. Calcule la recette finale, le nombre de commandes remisées et le nombre total d’articles.
5. Affiche trois lignes `Commandes : ...`, `Articles vendus : ...`, `Remises appliquées : ...`, puis `Recette : ... €`.

## Critères de réussite

- [ ] 30 commandes sont comptées et 6 commandes ont une remise.
- [ ] Le total ne doit pas inclure deux fois la remise.
- [ ] Le montant final a deux chiffres après la virgule décimale affichée via `toFixed(2)`.

## Scénarios à vérifier

- Teste en réduisant à 5 commandes : une seule remise.
- Vérifie manuellement la commande 5 : 2 articles, 24 € avant remise, 21,60 € après.

## Indice facultatif

> [!tip]- À lire uniquement après un premier essai
> Crée les totaux avant le `for`, calcule chaque sous-total à l’intérieur, puis applique la remise une seule fois.

## Pour aller plus loin

Ajouter une TVA de 20 % sur la recette, clairement séparée de la remise.

## Autoévaluation

- [ ] J’ai terminé le TP sans copier le corrigé.
- [ ] Je peux expliquer le déroulement du programme.
- [ ] J’ai testé au moins un cas différent.

**Correction :** [[01 - Fondamentaux/04 - Boucles et repetitions/Corriges/Corrige 06 - Produire un rapport de caisse sur 30 commandes|Corrigé du TP 06]] · [[01 - Fondamentaux/04 - Boucles et repetitions/Code/CH04-TP06-solution.js|Code exécutable]].
