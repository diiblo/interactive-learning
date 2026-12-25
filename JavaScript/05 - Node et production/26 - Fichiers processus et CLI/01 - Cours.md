# Chapitre 26 — Manipuler fichiers, processus et outils CLI

> **Objectif :** Utiliser Node pour lire/écrire des fichiers, concevoir une CLI et contrôler ses entrées.

Node.js permet d’automatiser des tâches locales : lire un dossier de cours, générer des rapports, traiter des données et lancer un outil en ligne de commande.

## 1. Choisir les modules Node

`node:fs/promises` fournit `readFile`, `writeFile`, `mkdir`, `readdir`. `node:path` assemble des chemins portables. `process.cwd()` renvoie le dossier de lancement, alors que l’URL de `import.meta.url` situe le module courant. Distinguer ces deux repères évite les chemins cassés.

## 2. Texte, JSON et encodage

`readFile(file, "utf8")` renvoie du texte ; sans `utf8`, il renvoie un Buffer. Pour JSON : `JSON.parse` après lecture ; `JSON.stringify(data,null,2)` avant écriture. `JSON.parse` peut échouer, donc prévoir `try/catch` aux frontières.

## 3. Lire les dossiers

`readdir(dir, { withFileTypes:true })` distingue fichiers et sous-dossiers via les objets `Dirent`. Un listing ne parcourt pas les sous-dossiers automatiquement. Pour des fichiers utilisateur, ne suppose pas que tous sont lisibles.

## 4. Créer un outil CLI

Une CLI reçoit ses arguments depuis `process.argv.slice(2)`. Sépare le parser (`parseCommand`) de la fonction qui manipule des données. Prévois une aide, un code de sortie non nul en cas d’erreur et des messages compréhensibles.

## 5. Variables d’environnement et secrets

`process.env.REPORT_NAME` peut configurer un nom de fichier. Ce n’est pas un secret sûr par nature ; ne journalise jamais de mots de passe. Pour les démos, la valeur `env` est injectée en paramètre afin de rendre les tests indépendants de ta machine.

## 6. Sécurité et robustesse

`path.join` n’empêche pas `../` de sortir d’un dossier. Valide les noms provenant de l’utilisateur et vérifie la destination. Un parseur CSV pédagogique utilisant `split(",")` ne prend pas en charge les champs quotés : adapte l’outil aux vraies données avant tout usage métier.

## 7. Tests temporaires

Pour tester l’écriture de fichiers, travaille dans un dossier temporaire créé par `mkdtemp` et supprime-le avec `rm(...,{recursive:true,force:true})`. Ne lance pas de tests destructifs sur des documents personnels.

## Synthèse et erreurs fréquentes

| À faire | À éviter |
|---|---|
 | Séparer les responsabilités | Écrire toutes les opérations dans un seul script |
| Valider les entrées externes | Faire confiance aux arguments, fichiers ou requêtes |
| Renvoyer des erreurs compréhensibles | Masquer toutes les erreurs sans les diagnostiquer |
| Tester avec des cas limites | Se limiter au scénario idéal |

Lire ensuite [[05 - Node et production/26 - Fichiers processus et CLI/02 - Demonstration|la démonstration]] et réaliser les six TP.
