# TP 04 — Simuler une epargne avec while

> **Chapitre 04 · Atelier 4/6 · Durée indicative : 30 min · Niveau : Autonomie guidée**

## Mission

Répéter tant qu’un objectif financier n’est pas atteint.

## Préparer le travail

1. Révise [[01 - Fondamentaux/04 - Boucles et repetitions/01 - Cours|le cours]] si nécessaire.
2. Ouvre le [[01 - Fondamentaux/04 - Boucles et repetitions/Code/CH04-TP04-depart.js|fichier de départ]] et fais-en une copie dans ton dossier personnel.
3. Complète le code sans consulter le fichier `solution.js`.
4. Exécute : `node ton-fichier.js`.

## Consignes

1. Déclare `objectif = 500`, `versement = 75`, `epargne = 0` et `mois = 0`.
2. Refuse un versement inférieur ou égal à zéro pour éviter une boucle infinie.
3. Dans une boucle `while`, ajoute un versement et compte un mois.
4. Affiche `Objectif atteint en 7 mois : 525 €`.

## Critères de réussite

- [ ] 75 € par mois pour 500 € donnent 7 mois et 525 €.
- [ ] Un versement nul ne lance jamais de boucle.

## Scénarios à vérifier

- Avec objectif = 150 et versement = 75, il faut 2 mois.
- Avec objectif = 0, il faut 0 mois.

## Indice facultatif

> [!tip]- À lire uniquement après un premier essai
> La condition d’arrêt est `epargne < objectif` ; les deux valeurs avancent dans la boucle.

## Pour aller plus loin

Afficher aussi la part du dernier versement qui dépasse l’objectif.

## Autoévaluation

- [ ] J’ai terminé le TP sans copier le corrigé.
- [ ] Je peux expliquer le déroulement du programme.
- [ ] J’ai testé au moins un cas différent.

**Correction :** [[01 - Fondamentaux/04 - Boucles et repetitions/Corriges/Corrige 04 - Simuler une epargne avec while|Corrigé du TP 04]] · [[01 - Fondamentaux/04 - Boucles et repetitions/Code/CH04-TP04-solution.js|Code exécutable]].
