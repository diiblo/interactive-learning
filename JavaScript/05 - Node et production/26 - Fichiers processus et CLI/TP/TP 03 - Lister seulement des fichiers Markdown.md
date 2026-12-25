# TP 26-03 — Lister seulement des fichiers Markdown

**Niveau :** Application · **Durée indicative :** 30–40 min

## Mission

Écrire `listMarkdown(folder)` qui retourne les noms des fichiers `.md` présents directement dans le dossier, triés.

## Résultat attendu

Exclure les sous-dossiers, les fichiers `.js` et les noms `.md` en majuscules ou les traiter de façon insensible à la casse.

## Fichier de départ

`Code/CH26-TP03-depart.mjs` — **ne regarde pas la solution avant d’avoir essayé.**

**Démarrer :** depuis `Code/`, ouvre `CH26-TP03-depart.mjs`. Le fichier peut être importé dans un script de test ou utilisé dans un petit script qui appelle la fonction exportée.

## Travail demandé

1. Décris le résultat que tu souhaites obtenir et au moins deux exemples d’entrée/sortie.
2. Complète la fonction ou le serveur, sans modifier son contrat.
3. Exécute un cas nominal et un cas limite ; note les erreurs rencontrées.
4. Répare et explique ton code. Compare seulement ensuite avec le corrigé.

## Critères de validation

- [ ] Exclure les sous-dossiers, les fichiers `.js` et les noms `.md` en majuscules ou les traiter de façon insensible à la casse.
- [ ] Je peux justifier mes choix et expliquer un cas limite.
- [ ] Je sais exécuter ma solution et comparer les résultats.

## Indice facultatif

`readdir(folder,{withFileTypes:true})` donne des `Dirent` avec `isFile()`.

[[05 - Node et production/26 - Fichiers processus et CLI/Corriges/Corrige 03 - Lister seulement des fichiers Markdown|Consulter le corrigé]] · [[05 - Node et production/26 - Fichiers processus et CLI/00 - Parcours|Retour au chapitre]]
