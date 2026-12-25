# TP 04 — Convertir un prix reçu comme texte

> **Chapitre 02 | Atelier 4/6 | Durée indicative : 35 min | Niveau : application**

## Mission

Comprendre la concaténation accidentelle et la corriger.

## Préparation

- Ouvre le fichier de départ : [[01 - Fondamentaux/02 - Variables et types/Code/CH02-TP04-depart.js|CH02-TP04-depart.js]].
- Travaille sur **une copie** du fichier de départ, sans modifier la solution de référence.
- Lance ton code avec `node ton-fichier.js`, sauf si l'énoncé demande aussi le navigateur.

## Consignes

1. Déclare `const prixTexte = "12.50"` et `const quantiteTexte = "3"`.
2. Affiche la valeur de `prixTexte + quantiteTexte` et constate que ce n’est pas un total.
3. Convertis chaque texte avec `Number`.
4. Calcule le montant numérique et affiche `37.50 €`.

## Critères de réussite

- [ ] Tu observes d’abord la concaténation `12.503`.
- [ ] Le total numérique vaut 37.5, affiché `37.50 €`.

## Indice facultatif

> [!tip]- Afficher l'indice après un premier essai
> `toFixed(2)` formate un nombre pour l’affichage et retourne une chaîne.

## Autoévaluation

- [ ] J'ai obtenu les résultats attendus sans recopier le corrigé.
- [ ] Je peux expliquer le rôle de chaque instruction.
- [ ] J'ai effectué au moins un essai en changeant une donnée.

**Après l'exercice :** [[01 - Fondamentaux/02 - Variables et types/Corriges/Corrige 04 - Convertir un prix reçu comme texte|consulter le corrigé]] — fichier exécutable : [[01 - Fondamentaux/02 - Variables et types/Code/CH02-TP04-solution.js|solution.js]].
