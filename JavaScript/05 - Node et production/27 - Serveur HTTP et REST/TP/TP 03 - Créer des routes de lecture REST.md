# TP 27-03 — Créer des routes de lecture REST

**Niveau :** Application · **Durée indicative :** 30–40 min

## Mission

Créer `createApp()` avec deux livres en mémoire : `GET /books`, `GET /books/:id` et le filtre `GET /books?search=...`.

## Résultat attendu

Renvoyer 200 pour les livres existants, 404 pour un ID inconnu, 400 pour un ID mal formé.

## Fichier de départ

`Code/CH27-TP03-depart.mjs` — **ne regarde pas la solution avant d’avoir essayé.**

**Démarrer :** depuis `Code/`, ouvre `CH27-TP03-depart.mjs`. Le fichier peut être importé dans un script de test ou utilisé dans un petit script qui appelle la fonction exportée.
Pour le test HTTP, importe `createApp()` dans un fichier séparé puis lance `server.listen(0, "127.0.0.1")` et appelle `fetch`. Ferme le serveur ensuite.

## Travail demandé

1. Décris le résultat que tu souhaites obtenir et au moins deux exemples d’entrée/sortie.
2. Complète la fonction ou le serveur, sans modifier son contrat.
3. Exécute un cas nominal et un cas limite ; note les erreurs rencontrées.
4. Répare et explique ton code. Compare seulement ensuite avec le corrigé.

## Critères de validation

- [ ] Renvoyer 200 pour les livres existants, 404 pour un ID inconnu, 400 pour un ID mal formé.
- [ ] Je peux justifier mes choix et expliquer un cas limite.
- [ ] Je sais exécuter ma solution et comparer les résultats.

## Indice facultatif

Utilise `new URL(req.url, "http://localhost")` puis la propriété `pathname` et `searchParams`.

[[05 - Node et production/27 - Serveur HTTP et REST/Corriges/Corrige 03 - Créer des routes de lecture REST|Consulter le corrigé]] · [[05 - Node et production/27 - Serveur HTTP et REST/00 - Parcours|Retour au chapitre]]
