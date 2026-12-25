# Chapitre 25 — Découvrir Node.js, son runtime et ses modules

> **Objectif :** Comprendre le runtime Node.js et exécuter du JavaScript hors du navigateur.

Node.js est un environnement d’exécution pour JavaScript construit autour du moteur V8 et d’API système. Il ne remplace pas le langage ; il lui donne accès au système de fichiers, aux processus et au réseau.

## 1. JavaScript, V8 et Node.js

Le **langage JavaScript** définit les expressions, objets, fonctions et Promises. **V8** exécute ce code. **Node.js** ajoute un runtime qui fournit des API comme `process`, `Buffer`, `node:fs`, `node:path` et `node:http`. Le navigateur fournit pour sa part le DOM. Les deux environnements possèdent des API communes (par exemple `fetch` dans les versions actuelles).

## 2. Vérifier son environnement

Depuis un terminal, `node --version` identifie Node et `node -p "process.versions.node"` affiche sa version sans le `v`. `node fichier.mjs` exécute un script. Avec `node --watch fichier.mjs`, Node relance automatiquement le programme après une modification sur les versions qui prennent en charge ce mode. Les exercices visent Node 22 ou plus récent.

## 3. Modules natifs et modules locaux

`import os from "node:os"` utilise un module intégré. `import { total } from "./calcul.mjs"` utilise ton module. Un fichier `.mjs` est un module ES ; un fichier `.cjs` utilise CommonJS (`require`, `module.exports`). Le choix doit être cohérent par projet.

## 4. Processus, arguments et environnement

`process.argv` contient les arguments de ligne de commande. `process.env` contient les variables d’environnement. Ce sont des **entrées externes** : vérifie-les avant usage. `process.exitCode = 1` signale un échec sans terminer brutalement le processus à cet instant.

## 5. Event loop et opérations asynchrones

Les I/O sont généralement non bloquantes, mais une boucle de calcul lourde exécutée sur le fil principal bloque quand même le traitement JavaScript. Une microtâche `queueMicrotask` est exécutée après le code synchrone et avant un callback de timer déjà planifié dans le scénario simple du TP. Ne confonds pas ce modèle avec tous les détails internes de `process.nextTick`.

## 6. Découper et tester

Une fonction métier qui reçoit ses paramètres et **retourne un résultat** se teste plus facilement qu’un programme qui n’émet que `console.log`. Exporte tes fonctions et garde le lancement CLI dans un fichier séparé. Le module de test natif `node:test` évite les dépendances pour les premiers ateliers.

## Synthèse et erreurs fréquentes

| À faire | À éviter |
|---|---|
 | Séparer les responsabilités | Écrire toutes les opérations dans un seul script |
| Valider les entrées externes | Faire confiance aux arguments, fichiers ou requêtes |
| Renvoyer des erreurs compréhensibles | Masquer toutes les erreurs sans les diagnostiquer |
| Tester avec des cas limites | Se limiter au scénario idéal |

Lire ensuite [[05 - Node et production/25 - Runtime Node et modules/02 - Demonstration|la démonstration]] et réaliser les six TP.
