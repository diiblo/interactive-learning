# TP 26-05 — Décoder les commandes d’un outil CLI

**Niveau :** Autonomie · **Durée indicative :** 40–50 min

## Mission

Créer `parseCommand(args)` pour `list`, `add <titre>` et `remove <id>` ; lever une erreur pour les options incomplètes.

## Résultat attendu

`["add","Revoir Node"]` donne `{action:"add", title:"Revoir Node"}` et `remove 3` convertit 3 en entier.

## Fichier de départ

`Code/CH26-TP05-depart.mjs` — **ne regarde pas la solution avant d’avoir essayé.**

**Démarrer :** depuis `Code/`, ouvre `CH26-TP05-depart.mjs`. Le fichier peut être importé dans un script de test ou utilisé dans un petit script qui appelle la fonction exportée.

## Travail demandé

1. Décris le résultat que tu souhaites obtenir et au moins deux exemples d’entrée/sortie.
2. Complète la fonction ou le serveur, sans modifier son contrat.
3. Exécute un cas nominal et un cas limite ; note les erreurs rencontrées.
4. Répare et explique ton code. Compare seulement ensuite avec le corrigé.

## Critères de validation

- [ ] `["add","Revoir Node"]` donne `{action:"add", title:"Revoir Node"}` et `remove 3` convertit 3 en entier.
- [ ] Je peux justifier mes choix et expliquer un cas limite.
- [ ] Je sais exécuter ma solution et comparer les résultats.

## Indice facultatif

Pense à contrôler le nombre d’arguments et à refuser les ID invalides.

[[05 - Node et production/26 - Fichiers processus et CLI/Corriges/Corrige 05 - Décoder les commandes d’un outil CLI|Consulter le corrigé]] · [[05 - Node et production/26 - Fichiers processus et CLI/00 - Parcours|Retour au chapitre]]
