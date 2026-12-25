# Chapitre 27 — Créer un serveur HTTP et une API REST

> **Objectif :** Construire une API REST native, maîtriser routes, méthodes, statuts et validation.

Un serveur HTTP reçoit des requêtes et renvoie des réponses. Avant de découvrir Express ou Fastify, construire un petit serveur avec `node:http` permet de comprendre concrètement les routes, les statuts, les en-têtes et les messages.

## 1. Anatomie d’une requête

Une requête HTTP combine une **méthode** (`GET`, `POST`, `PATCH`, `DELETE`), un **chemin**, des **en-têtes** et éventuellement un **corps**. `req.method` et `req.url` exposent deux éléments. `res.writeHead` et `res.end` construisent la réponse.

## 2. Donner le bon statut

`200` : lecture ou modification réussie avec contenu ; `201` : création ; `204` : succès sans corps ; `400` : JSON invalide ou ID mal formé ; `404` : ressource absente ; `405` : méthode interdite pour une route ; `413` : corps trop volumineux ; `415` : type de contenu inattendu ; `422` : données structurellement lisibles mais invalides. Une réponse `204` n’a pas de JSON.

## 3. Router les chemins

Utilise `new URL(req.url,"http://localhost")` puis `pathname`, `searchParams`. L’expression régulière `/^\/books\/([1-9]\d*)$/` peut lire un ID strict. Vérifie aussi que l’entier est sûr si ton application l’exige.

## 4. Lire un corps JSON

Le corps de requête Node est un **flux de chunks**. Accumule les morceaux sans dépasser une limite, puis `JSON.parse`. Vérifie d’abord `Content-Type` et retourne une erreur contrôlée si le corps est invalide. Le module `CH27-http-utils.mjs` contient une réalisation réutilisable pour les TP.

## 5. Découper les responsabilités

Garde le routage HTTP dans un module, la validation dans une fonction dédiée et les traitements métier dans des fonctions pures lorsque c’est possible. Une API native suffit pour l’apprentissage ; un framework pourra simplifier ce routage plus tard.

## 6. Sécurité et limites du laboratoire

Les données des ateliers restent **en mémoire** et disparaissent au redémarrage. Le laboratoire **ne possède pas d’authentification** et écoute uniquement sur `127.0.0.1` dans les exemples de lancement. Ne l’expose pas à Internet. Le chapitre 28 abordera SQLite et la validation serveur plus complète.

## 7. Tester les réponses

Utilise `fetch` pour vérifier le contenu **et** le statut. `fetch` ne lance pas d’exception pour un statut 404 : contrôle `response.ok`. Les tests `node:test` démarrent les serveurs sur un port éphémère puis les ferment après chaque scénario.

## Synthèse et erreurs fréquentes

| À faire | À éviter |
|---|---|
 | Séparer les responsabilités | Écrire toutes les opérations dans un seul script |
| Valider les entrées externes | Faire confiance aux arguments, fichiers ou requêtes |
| Renvoyer des erreurs compréhensibles | Masquer toutes les erreurs sans les diagnostiquer |
| Tester avec des cas limites | Se limiter au scénario idéal |

Lire ensuite [[05 - Node et production/27 - Serveur HTTP et REST/02 - Demonstration|la démonstration]] et réaliser les six TP.
