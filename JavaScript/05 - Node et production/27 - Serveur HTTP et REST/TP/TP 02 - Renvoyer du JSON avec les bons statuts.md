# TP 27-02 — Renvoyer du JSON avec les bons statuts

**Niveau :** Application · **Durée indicative :** 25–35 min

## Mission

Créer `createApp()` exposant `GET /health` sous forme JSON, avec `status:"ok"`, et renvoyant 405 si la route existe mais la méthode est incorrecte.

## Résultat attendu

GET `/health` => 200 et `application/json`; POST `/health` => 405 avec `Allow: GET`; autre route => 404.

## Fichier de départ

`Code/CH27-TP02-depart.mjs` — **ne regarde pas la solution avant d’avoir essayé.**

**Démarrer :** depuis `Code/`, ouvre `CH27-TP02-depart.mjs`. Le fichier peut être importé dans un script de test ou utilisé dans un petit script qui appelle la fonction exportée.
Pour le test HTTP, importe `createApp()` dans un fichier séparé puis lance `server.listen(0, "127.0.0.1")` et appelle `fetch`. Ferme le serveur ensuite.

## Travail demandé

1. Décris le résultat que tu souhaites obtenir et au moins deux exemples d’entrée/sortie.
2. Complète la fonction ou le serveur, sans modifier son contrat.
3. Exécute un cas nominal et un cas limite ; note les erreurs rencontrées.
4. Répare et explique ton code. Compare seulement ensuite avec le corrigé.

## Critères de validation

- [ ] GET `/health` => 200 et `application/json`; POST `/health` => 405 avec `Allow: GET`; autre route => 404.
- [ ] Je peux justifier mes choix et expliquer un cas limite.
- [ ] Je sais exécuter ma solution et comparer les résultats.

## Indice facultatif

Utilise `JSON.stringify` et l’en-tête `Content-Type: application/json; charset=utf-8`.

[[05 - Node et production/27 - Serveur HTTP et REST/Corriges/Corrige 02 - Renvoyer du JSON avec les bons statuts|Consulter le corrigé]] · [[05 - Node et production/27 - Serveur HTTP et REST/00 - Parcours|Retour au chapitre]]
