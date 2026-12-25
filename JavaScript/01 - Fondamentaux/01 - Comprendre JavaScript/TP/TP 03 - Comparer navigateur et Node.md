# TP 03 — Comparer navigateur et Node

> **Chapitre 01 | Atelier 3/6 | Durée indicative : 30 min | Niveau : application**

## Mission

Observer les objets fournis par deux environnements d’exécution.

## Préparation

- Ouvre le fichier de départ : [[01 - Fondamentaux/01 - Comprendre JavaScript/Code/CH01-TP03-depart.js|CH01-TP03-depart.js]].
- Travaille sur **une copie** du fichier de départ, sans modifier la solution de référence.
- Lance ton code avec `node ton-fichier.js`, sauf si l'énoncé demande aussi le navigateur.

## Consignes

1. Dans un fichier `environnements.js`, affiche le résultat de `typeof window`.
2. Fais la même chose pour `document` et `process`.
3. Exécute avec Node, puis charge le script depuis un HTML dans le navigateur.
4. Note les différences et explique à quoi elles sont dues.

## Critères de réussite

- [ ] Node affiche `undefined` pour `window` et `document`.
- [ ] Le navigateur expose `window` et `document`.
- [ ] Aucune erreur de référence ne doit interrompre le fichier.

## Indice facultatif

> [!tip]- Afficher l'indice après un premier essai
> `typeof window` fonctionne même lorsque `window` n’existe pas dans l’environnement courant.

## Autoévaluation

- [ ] J'ai obtenu les résultats attendus sans recopier le corrigé.
- [ ] Je peux expliquer le rôle de chaque instruction.
- [ ] J'ai effectué au moins un essai en changeant une donnée.

**Après l'exercice :** [[01 - Fondamentaux/01 - Comprendre JavaScript/Corriges/Corrige 03 - Comparer navigateur et Node|consulter le corrigé]] — fichier exécutable : [[01 - Fondamentaux/01 - Comprendre JavaScript/Code/CH01-TP03-solution.js|solution.js]].
