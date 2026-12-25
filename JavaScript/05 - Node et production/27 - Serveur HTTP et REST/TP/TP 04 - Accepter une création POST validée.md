# TP 27-04 — Accepter une création POST validée

**Niveau :** Consolidation · **Durée indicative :** 35–45 min

## Mission

Créer `createApp()` exposant `POST /books` : lire un JSON limité à 16 Kio et créer un livre uniquement si son titre est une chaîne non vide.

## Résultat attendu

Réponse 201 avec `Location: /books/<id>` ; JSON mal formé 400 ; mauvais type 415 ; titre invalide 422 ; corps trop volumineux 413.

## Fichier de départ

`Code/CH27-TP04-depart.mjs` — **ne regarde pas la solution avant d’avoir essayé.**

**Démarrer :** depuis `Code/`, ouvre `CH27-TP04-depart.mjs`. Le fichier peut être importé dans un script de test ou utilisé dans un petit script qui appelle la fonction exportée.
Pour le test HTTP, importe `createApp()` dans un fichier séparé puis lance `server.listen(0, "127.0.0.1")` et appelle `fetch`. Ferme le serveur ensuite.

## Travail demandé

1. Décris le résultat que tu souhaites obtenir et au moins deux exemples d’entrée/sortie.
2. Complète la fonction ou le serveur, sans modifier son contrat.
3. Exécute un cas nominal et un cas limite ; note les erreurs rencontrées.
4. Répare et explique ton code. Compare seulement ensuite avec le corrigé.

## Critères de validation

- [ ] Réponse 201 avec `Location: /books/<id>` ; JSON mal formé 400 ; mauvais type 415 ; titre invalide 422 ; corps trop volumineux 413.
- [ ] Je peux justifier mes choix et expliquer un cas limite.
- [ ] Je sais exécuter ma solution et comparer les résultats.

## Indice facultatif

Le module `Code/CH27-http-utils.mjs` fournit `readJson(req)` et `sendJson(res,status,data)`.

[[05 - Node et production/27 - Serveur HTTP et REST/Corriges/Corrige 04 - Accepter une création POST validée|Consulter le corrigé]] · [[05 - Node et production/27 - Serveur HTTP et REST/00 - Parcours|Retour au chapitre]]
