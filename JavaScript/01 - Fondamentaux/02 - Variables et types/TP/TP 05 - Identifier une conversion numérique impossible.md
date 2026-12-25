# TP 05 — Identifier une conversion numérique impossible

> **Chapitre 02 | Atelier 5/6 | Durée indicative : 40 min | Niveau : autonomie**

## Mission

Reconnaître `NaN` et distinguer chaîne vide et texte non numérique.

## Préparation

- Ouvre le fichier de départ : [[01 - Fondamentaux/02 - Variables et types/Code/CH02-TP05-depart.js|CH02-TP05-depart.js]].
- Travaille sur **une copie** du fichier de départ, sans modifier la solution de référence.
- Lance ton code avec `node ton-fichier.js`, sauf si l'énoncé demande aussi le navigateur.

## Consignes

1. Teste `Number("14")`, `Number("inconnu")` et `Number("")`.
2. Affiche le type de chaque résultat.
3. Utilise `Number.isNaN` sur chaque conversion.
4. Résume pourquoi `Number.isNaN` est plus fiable qu’un simple test avec `typeof`.

## Critères de réussite

- [ ] `Number("inconnu")` donne `NaN`.
- [ ] `Number("")` donne `0`.
- [ ] `typeof NaN` vaut `number`, mais `Number.isNaN` détecte le problème.

## Indice facultatif

> [!tip]- Afficher l'indice après un premier essai
> Ne compare jamais `valeur === NaN` : même `NaN === NaN` est faux.

## Autoévaluation

- [ ] J'ai obtenu les résultats attendus sans recopier le corrigé.
- [ ] Je peux expliquer le rôle de chaque instruction.
- [ ] J'ai effectué au moins un essai en changeant une donnée.

**Après l'exercice :** [[01 - Fondamentaux/02 - Variables et types/Corriges/Corrige 05 - Identifier une conversion numérique impossible|consulter le corrigé]] — fichier exécutable : [[01 - Fondamentaux/02 - Variables et types/Code/CH02-TP05-solution.js|solution.js]].
