# TP 06 — Mini-projet : une caisse avec remise et TVA

> **Chapitre 03 | Atelier 6/6 | Durée indicative : 45 min | Niveau : autonomie**

## Mission

Combiner conversions, conditions, seuils, arrondis d’affichage et gestion d’erreurs.

## Préparation

- Ouvre le fichier de départ : [[01 - Fondamentaux/03 - Operateurs et conditions/Code/CH03-TP06-depart.js|CH03-TP06-depart.js]].
- Travaille sur **une copie** du fichier de départ, sans modifier la solution de référence.
- Lance ton code avec `node ton-fichier.js`, sauf si l'énoncé demande aussi le navigateur.

## Consignes

1. Déclare `prixTexte = "25"`, `quantiteTexte = "4"` et `codePromo = "BIENVENUE"`.
2. Convertis les nombres ; refuse les prix ou quantités négatifs, les valeurs non finies et les quantités non entières.
3. Calcule le sous-total ; si le code promo est exact et le sous-total atteint 80 €, applique 10 % de remise.
4. Calcule une TVA pédagogique de 20 % sur le montant remisé, puis le TTC.
5. Si le TTC atteint 100 €, indique `Livraison offerte`, sinon `Livraison : 5 €`. Affiche les montants avec deux décimales.
6. Teste : 25 × 4 avec promo ; 10 × 2 avec promo ; -5 × 4 ; 25 × 1.5 ; texte non numérique.

## Critères de réussite

- [ ] 25 × 4 avec promo → sous-total 100 €, remise 10 €, HT 90 €, TVA 18 €, TTC 108 €, livraison offerte.
- [ ] Les entrées négatives, non finies ou les quantités non entières sont refusées.
- [ ] La promo sous le seuil de 80 € n’applique aucune remise.

## Indice facultatif

> [!tip]- Afficher l'indice après un premier essai
> Commence par un `if` de validation, puis seulement dans le `else` calcule remise, TVA, TTC et livraison.

## Autoévaluation

- [ ] J'ai obtenu les résultats attendus sans recopier le corrigé.
- [ ] Je peux expliquer le rôle de chaque instruction.
- [ ] J'ai effectué au moins un essai en changeant une donnée.

**Après l'exercice :** [[01 - Fondamentaux/03 - Operateurs et conditions/Corriges/Corrige 06 - Mini-projet : une caisse avec remise et TVA|consulter le corrigé]] — fichier exécutable : [[01 - Fondamentaux/03 - Operateurs et conditions/Code/CH03-TP06-solution.js|solution.js]].
