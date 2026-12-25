# TP 25-05 — Décoder des arguments de lancement

**Niveau :** Autonomie · **Durée indicative :** 40–50 min

## Mission

Créer `parsePort(args)` : `--port=8080` choisit 8080 ; sans option, 3000 ; rejeter les ports invalides ou les arguments inconnus.

## Résultat attendu

Entier de 1 à 65535 accepté ; `--port=0`, `--port=abc` et `--foo` lèvent une erreur.

## Fichier de départ

`Code/CH25-TP05-depart.mjs` — **ne regarde pas la solution avant d’avoir essayé.**

**Démarrer :** depuis `Code/`, ouvre `CH25-TP05-depart.mjs`. Le fichier peut être importé dans un script de test ou utilisé dans un petit script qui appelle la fonction exportée.

## Travail demandé

1. Décris le résultat que tu souhaites obtenir et au moins deux exemples d’entrée/sortie.
2. Complète la fonction ou le serveur, sans modifier son contrat.
3. Exécute un cas nominal et un cas limite ; note les erreurs rencontrées.
4. Répare et explique ton code. Compare seulement ensuite avec le corrigé.

## Critères de validation

- [ ] Entier de 1 à 65535 accepté ; `--port=0`, `--port=abc` et `--foo` lèvent une erreur.
- [ ] Je peux justifier mes choix et expliquer un cas limite.
- [ ] Je sais exécuter ma solution et comparer les résultats.

## Indice facultatif

Pars de `process.argv.slice(2)` et utilise une expression régulière ancrée.

[[05 - Node et production/25 - Runtime Node et modules/Corriges/Corrige 05 - Décoder des arguments de lancement|Consulter le corrigé]] · [[05 - Node et production/25 - Runtime Node et modules/00 - Parcours|Retour au chapitre]]
