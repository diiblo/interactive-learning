# TP 03 — Évaluer une autorisation à plusieurs critères

> **Chapitre 03 | Atelier 3/6 | Durée indicative : 30 min | Niveau : application**

## Mission

Exprimer une règle avec `&&`, `||` et `!`.

## Préparation

- Ouvre le fichier de départ : [[01 - Fondamentaux/03 - Operateurs et conditions/Code/CH03-TP03-depart.js|CH03-TP03-depart.js]].
- Travaille sur **une copie** du fichier de départ, sans modifier la solution de référence.
- Lance ton code avec `node ton-fichier.js`, sauf si l'énoncé demande aussi le navigateur.

## Consignes

1. Déclare un âge de `20`, `possedeBillet = true` et `estSuspendu = false`.
2. Autorise l’entrée seulement si la personne est majeure, a un billet et n’est pas suspendue.
3. Déclare un tarif réduit accessible si la personne a moins de 26 ans **ou** est étudiante.
4. Change chaque booléen un par un et observe la décision.

## Critères de réussite

- [ ] L’entrée initiale est autorisée.
- [ ] Une suspension interdit toujours l’entrée.
- [ ] La réduction peut être accordée par au moins un des deux critères.

## Indice facultatif

> [!tip]- Afficher l'indice après un premier essai
> Ajoute des parenthèses : `(age >= 18) && possedeBillet && !estSuspendu`.

## Autoévaluation

- [ ] J'ai obtenu les résultats attendus sans recopier le corrigé.
- [ ] Je peux expliquer le rôle de chaque instruction.
- [ ] J'ai effectué au moins un essai en changeant une donnée.

**Après l'exercice :** [[01 - Fondamentaux/03 - Operateurs et conditions/Corriges/Corrige 03 - Évaluer une autorisation à plusieurs critères|consulter le corrigé]] — fichier exécutable : [[01 - Fondamentaux/03 - Operateurs et conditions/Code/CH03-TP03-solution.js|solution.js]].
