# TP 05 — Calculer une appréciation scolaire

> **Chapitre 03 | Atelier 5/6 | Durée indicative : 40 min | Niveau : autonomie**

## Mission

Classer une note sans oublier les cas limites.

## Préparation

- Ouvre le fichier de départ : [[01 - Fondamentaux/03 - Operateurs et conditions/Code/CH03-TP05-depart.js|CH03-TP05-depart.js]].
- Travaille sur **une copie** du fichier de départ, sans modifier la solution de référence.
- Lance ton code avec `node ton-fichier.js`, sauf si l'énoncé demande aussi le navigateur.

## Consignes

1. Convertis `"14.5"` en nombre.
2. Refuse les notes non numériques, négatives ou supérieures à 20.
3. Affiche `Insuffisant` pour une note < 10, `Passable` de 10 à moins de 12, `Bien` de 12 à moins de 16, `Très bien` à partir de 16.
4. Teste 9.99, 10, 12, 16, 20, -2, 21 et abc.

## Critères de réussite

- [ ] 14.5 donne Bien.
- [ ] 10 donne Passable, 16 donne Très bien.
- [ ] Une note hors [0,20] donne Note invalide.

## Indice facultatif

> [!tip]- Afficher l'indice après un premier essai
> Après le test `note < 10`, il est inutile de retester `note >= 10` dans la branche suivante.

## Autoévaluation

- [ ] J'ai obtenu les résultats attendus sans recopier le corrigé.
- [ ] Je peux expliquer le rôle de chaque instruction.
- [ ] J'ai effectué au moins un essai en changeant une donnée.

**Après l'exercice :** [[01 - Fondamentaux/03 - Operateurs et conditions/Corriges/Corrige 05 - Calculer une appréciation scolaire|consulter le corrigé]] — fichier exécutable : [[01 - Fondamentaux/03 - Operateurs et conditions/Code/CH03-TP05-solution.js|solution.js]].
