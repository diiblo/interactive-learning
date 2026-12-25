# TP 25-01 — Inspecter la version de Node

**Niveau :** Découverte · **Durée indicative :** 20–30 min

## Mission

Créer `runtimeInfo()` qui retourne la version majeure de Node, son nom de runtime et la plateforme du système.

## Résultat attendu

Le résultat est un objet avec `runtime: "Node.js"`, `major` entier positif et `platform` non vide.

## Fichier de départ

`Code/CH25-TP01-depart.mjs` — **ne regarde pas la solution avant d’avoir essayé.**

**Démarrer :** depuis `Code/`, ouvre `CH25-TP01-depart.mjs`. Le fichier peut être importé dans un script de test ou utilisé dans un petit script qui appelle la fonction exportée.

## Travail demandé

1. Décris le résultat que tu souhaites obtenir et au moins deux exemples d’entrée/sortie.
2. Complète la fonction ou le serveur, sans modifier son contrat.
3. Exécute un cas nominal et un cas limite ; note les erreurs rencontrées.
4. Répare et explique ton code. Compare seulement ensuite avec le corrigé.

## Critères de validation

- [ ] Le résultat est un objet avec `runtime: "Node.js"`, `major` entier positif et `platform` non vide.
- [ ] Je peux justifier mes choix et expliquer un cas limite.
- [ ] Je sais exécuter ma solution et comparer les résultats.

## Indice facultatif

Utilise `process.version`, `process.platform` et `Number(...)`.

[[05 - Node et production/25 - Runtime Node et modules/Corriges/Corrige 01 - Inspecter la version de Node|Consulter le corrigé]] · [[05 - Node et production/25 - Runtime Node et modules/00 - Parcours|Retour au chapitre]]
