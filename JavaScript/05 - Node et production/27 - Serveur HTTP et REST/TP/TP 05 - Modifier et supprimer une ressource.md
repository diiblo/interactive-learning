# TP 27-05 — Modifier et supprimer une ressource

**Niveau :** Autonomie · **Durée indicative :** 40–50 min

## Mission

Créer `createApp()` avec `PATCH /books/1` pour modifier le titre et `DELETE /books/1` pour retirer le livre.

## Résultat attendu

PATCH valide => 200 avec nouveau titre ; DELETE => 204 sans corps ; deuxième DELETE => 404 ; ID invalide => 400.

## Fichier de départ

`Code/CH27-TP05-depart.mjs` — **ne regarde pas la solution avant d’avoir essayé.**

**Démarrer :** depuis `Code/`, ouvre `CH27-TP05-depart.mjs`. Le fichier peut être importé dans un script de test ou utilisé dans un petit script qui appelle la fonction exportée.
Pour le test HTTP, importe `createApp()` dans un fichier séparé puis lance `server.listen(0, "127.0.0.1")` et appelle `fetch`. Ferme le serveur ensuite.

## Travail demandé

1. Décris le résultat que tu souhaites obtenir et au moins deux exemples d’entrée/sortie.
2. Complète la fonction ou le serveur, sans modifier son contrat.
3. Exécute un cas nominal et un cas limite ; note les erreurs rencontrées.
4. Répare et explique ton code. Compare seulement ensuite avec le corrigé.

## Critères de validation

- [ ] PATCH valide => 200 avec nouveau titre ; DELETE => 204 sans corps ; deuxième DELETE => 404 ; ID invalide => 400.
- [ ] Je peux justifier mes choix et expliquer un cas limite.
- [ ] Je sais exécuter ma solution et comparer les résultats.

## Indice facultatif

Veille à ne jamais envoyer de JSON avec le statut 204.

[[05 - Node et production/27 - Serveur HTTP et REST/Corriges/Corrige 05 - Modifier et supprimer une ressource|Consulter le corrigé]] · [[05 - Node et production/27 - Serveur HTTP et REST/00 - Parcours|Retour au chapitre]]
