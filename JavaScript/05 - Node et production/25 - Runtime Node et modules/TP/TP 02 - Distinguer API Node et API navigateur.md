# TP 25-02 — Distinguer API Node et API navigateur

**Niveau :** Application · **Durée indicative :** 25–35 min

## Mission

Écrire `capabilities()` qui détecte `document`, `window` et les fonctions du module natif `node:fs/promises`.

## Résultat attendu

Dans Node, `hasDocument` et `hasWindow` sont faux ; `hasReadFile` est vrai.

## Fichier de départ

`Code/CH25-TP02-depart.mjs` — **ne regarde pas la solution avant d’avoir essayé.**

**Démarrer :** depuis `Code/`, ouvre `CH25-TP02-depart.mjs`. Le fichier peut être importé dans un script de test ou utilisé dans un petit script qui appelle la fonction exportée.

## Travail demandé

1. Décris le résultat que tu souhaites obtenir et au moins deux exemples d’entrée/sortie.
2. Complète la fonction ou le serveur, sans modifier son contrat.
3. Exécute un cas nominal et un cas limite ; note les erreurs rencontrées.
4. Répare et explique ton code. Compare seulement ensuite avec le corrigé.

## Critères de validation

- [ ] Dans Node, `hasDocument` et `hasWindow` sont faux ; `hasReadFile` est vrai.
- [ ] Je peux justifier mes choix et expliquer un cas limite.
- [ ] Je sais exécuter ma solution et comparer les résultats.

## Indice facultatif

Utilise `typeof` pour éviter un ReferenceError et un import natif pour les fichiers.

[[05 - Node et production/25 - Runtime Node et modules/Corriges/Corrige 02 - Distinguer API Node et API navigateur|Consulter le corrigé]] · [[05 - Node et production/25 - Runtime Node et modules/00 - Parcours|Retour au chapitre]]
