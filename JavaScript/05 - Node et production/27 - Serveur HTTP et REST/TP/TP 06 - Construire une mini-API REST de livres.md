# TP 27-06 — Construire une mini-API REST de livres

**Niveau :** Défi · **Durée indicative :** 45–55 min

## Mission

Assembler une API complète avec `GET /health`, `GET /books`, `GET /books/:id`, `POST /books`, `PATCH /books/:id` et `DELETE /books/:id`.

## Résultat attendu

API en mémoire ; titres validés (1–120 caractères) ; bons codes 200/201/204/400/404/405/413/415/422 ; erreurs en JSON.

## Fichier de départ

`Code/CH27-TP06-depart.mjs` — **ne regarde pas la solution avant d’avoir essayé.**

**Démarrer :** depuis `Code/`, ouvre `CH27-TP06-depart.mjs`. Le fichier peut être importé dans un script de test ou utilisé dans un petit script qui appelle la fonction exportée.
Pour le test HTTP, importe `createApp()` dans un fichier séparé puis lance `server.listen(0, "127.0.0.1")` et appelle `fetch`. Ferme le serveur ensuite.

## Travail demandé

1. Décris le résultat que tu souhaites obtenir et au moins deux exemples d’entrée/sortie.
2. Complète la fonction ou le serveur, sans modifier son contrat.
3. Exécute un cas nominal et un cas limite ; note les erreurs rencontrées.
4. Répare et explique ton code. Compare seulement ensuite avec le corrigé.

## Critères de validation

- [ ] API en mémoire ; titres validés (1–120 caractères) ; bons codes 200/201/204/400/404/405/413/415/422 ; erreurs en JSON.
- [ ] Je peux justifier mes choix et expliquer un cas limite.
- [ ] Je sais exécuter ma solution et comparer les résultats.

## Indice facultatif

Réutilise `readJson` et `sendJson`. Isoler la fonction `createApp()` permet des tests d’intégration sur un port éphémère.

[[05 - Node et production/27 - Serveur HTTP et REST/Corriges/Corrige 06 - Construire une mini-API REST de livres|Consulter le corrigé]] · [[05 - Node et production/27 - Serveur HTTP et REST/00 - Parcours|Retour au chapitre]]
