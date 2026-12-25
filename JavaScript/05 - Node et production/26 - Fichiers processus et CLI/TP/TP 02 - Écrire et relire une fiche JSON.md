# TP 26-02 — Écrire et relire une fiche JSON

**Niveau :** Application · **Durée indicative :** 25–35 min

## Mission

Créer `saveProfile(folder, profile)` qui crée le dossier si besoin, écrit `profil.json` en UTF-8, puis renvoie son chemin.

## Résultat attendu

Le fichier doit contenir un JSON relisible ; rejeter un profil sans nom non vide.

## Fichier de départ

`Code/CH26-TP02-depart.mjs` — **ne regarde pas la solution avant d’avoir essayé.**

**Démarrer :** depuis `Code/`, ouvre `CH26-TP02-depart.mjs`. Le fichier peut être importé dans un script de test ou utilisé dans un petit script qui appelle la fonction exportée.

## Travail demandé

1. Décris le résultat que tu souhaites obtenir et au moins deux exemples d’entrée/sortie.
2. Complète la fonction ou le serveur, sans modifier son contrat.
3. Exécute un cas nominal et un cas limite ; note les erreurs rencontrées.
4. Répare et explique ton code. Compare seulement ensuite avec le corrigé.

## Critères de validation

- [ ] Le fichier doit contenir un JSON relisible ; rejeter un profil sans nom non vide.
- [ ] Je peux justifier mes choix et expliquer un cas limite.
- [ ] Je sais exécuter ma solution et comparer les résultats.

## Indice facultatif

Utilise `mkdir({recursive:true})`, `writeFile` et `JSON.stringify(...,null,2)`.

[[05 - Node et production/26 - Fichiers processus et CLI/Corriges/Corrige 02 - Écrire et relire une fiche JSON|Consulter le corrigé]] · [[05 - Node et production/26 - Fichiers processus et CLI/00 - Parcours|Retour au chapitre]]
