# TP 26-06 — Produire un rapport depuis une CLI

**Niveau :** Défi · **Durée indicative :** 45–55 min

## Mission

Écrire `writeReport(folder, entries, env)` : calculer un résumé de tâches et sauvegarder le JSON dans un fichier déterminé par `env.REPORT_NAME`, par défaut `bilan`.

## Résultat attendu

Le rapport contient `count`, `completed` et `remaining`; rejeter le nom de fichier non sûr et les tâches mal formées.

## Fichier de départ

`Code/CH26-TP06-depart.mjs` — **ne regarde pas la solution avant d’avoir essayé.**

**Démarrer :** depuis `Code/`, ouvre `CH26-TP06-depart.mjs`. Le fichier peut être importé dans un script de test ou utilisé dans un petit script qui appelle la fonction exportée.

## Travail demandé

1. Décris le résultat que tu souhaites obtenir et au moins deux exemples d’entrée/sortie.
2. Complète la fonction ou le serveur, sans modifier son contrat.
3. Exécute un cas nominal et un cas limite ; note les erreurs rencontrées.
4. Répare et explique ton code. Compare seulement ensuite avec le corrigé.

## Critères de validation

- [ ] Le rapport contient `count`, `completed` et `remaining`; rejeter le nom de fichier non sûr et les tâches mal formées.
- [ ] Je peux justifier mes choix et expliquer un cas limite.
- [ ] Je sais exécuter ma solution et comparer les résultats.

## Indice facultatif

Injecte `env` pour tester sans changer les vraies variables de la machine ; écris dans un dossier temporaire.

[[05 - Node et production/26 - Fichiers processus et CLI/Corriges/Corrige 06 - Produire un rapport depuis une CLI|Consulter le corrigé]] · [[05 - Node et production/26 - Fichiers processus et CLI/00 - Parcours|Retour au chapitre]]
