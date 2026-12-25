# TP 27-01 — Répondre avec un serveur HTTP

**Niveau :** Découverte · **Durée indicative :** 20–30 min

## Mission

Créer `createApp()` qui renvoie un serveur `node:http` répondant `Bonjour Node` à `GET /` et 404 ailleurs.

## Résultat attendu

GET `/` => 200 en texte ; GET `/absent` => 404 ; le serveur n’écoute pas de port avant le `.listen()` de l’appelant.

## Fichier de départ

`Code/CH27-TP01-depart.mjs` — **ne regarde pas la solution avant d’avoir essayé.**

**Démarrer :** depuis `Code/`, ouvre `CH27-TP01-depart.mjs`. Le fichier peut être importé dans un script de test ou utilisé dans un petit script qui appelle la fonction exportée.
Pour le test HTTP, importe `createApp()` dans un fichier séparé puis lance `server.listen(0, "127.0.0.1")` et appelle `fetch`. Ferme le serveur ensuite.

## Travail demandé

1. Décris le résultat que tu souhaites obtenir et au moins deux exemples d’entrée/sortie.
2. Complète la fonction ou le serveur, sans modifier son contrat.
3. Exécute un cas nominal et un cas limite ; note les erreurs rencontrées.
4. Répare et explique ton code. Compare seulement ensuite avec le corrigé.

## Critères de validation

- [ ] GET `/` => 200 en texte ; GET `/absent` => 404 ; le serveur n’écoute pas de port avant le `.listen()` de l’appelant.
- [ ] Je peux justifier mes choix et expliquer un cas limite.
- [ ] Je sais exécuter ma solution et comparer les résultats.

## Indice facultatif

`http.createServer((req,res)=>{})`, `res.statusCode` et `res.end` suffisent.

[[05 - Node et production/27 - Serveur HTTP et REST/Corriges/Corrige 01 - Répondre avec un serveur HTTP|Consulter le corrigé]] · [[05 - Node et production/27 - Serveur HTTP et REST/00 - Parcours|Retour au chapitre]]
