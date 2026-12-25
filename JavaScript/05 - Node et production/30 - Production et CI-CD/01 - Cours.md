# Chapitre 30 — Production Docker et CI-CD

> **But :** Préparer une application reproductible, observable, testée et déployable.

## Objectifs à acquérir

- Identifier les requêtes à optimiser et les indexes utiles.
- Comprendre cache et invalidation.
- Valider configuration et secrets à l’exécution.
- Prévoir arrêt gracieux, health et readiness.
- Construire une image Docker non privilégiée.
- Automatiser tests et contrôle de livraison en CI.

## Cours pas à pas

### 01 — Mesurer avant d’optimiser

Le bon réflexe est de profiler un problème réel. Distinguer latence réseau, traitement JS et requête SQL. Un index accélère certaines lectures mais coûte en insertion. `EXPLAIN QUERY PLAN` aide à comprendre le plan retenu.

### 02 — Cacher sans devenir incohérent

Un cache de petite taille peut réduire les lectures répétées ; une entrée périmée est toutefois dangereuse pour le métier. Définir une durée de vie, une capacité maximale et l’invalidation après mutation. Les caches ne remplacent pas une base fiable.

### 03 — Configuration et secrets

Le code reste identique entre environnements : seules les **variables d’environnement** changent. Vérifier PORT, HOST, DB_FILE et NODE_ENV au démarrage. Ne stocke pas les mots de passe ni les cookies de session dans le dépôt Git ; injecte les secrets lors de l’exécution.

### 04 — Conteneurs Docker

Un Dockerfile définit un système reproductible : image de base LTS, répertoire de travail, copies minimales, utilisateur non root et commande de lancement. Stocker les fichiers SQLite **dans un volume** pour qu’ils survivent au remplacement du conteneur. Docker n’est pas une protection magique contre les erreurs applicatives.

### 05 — Supervision et arrêt

`/health` répond si le processus fonctionne ; `/ready` répond si les dépendances requises sont utilisables. En cas de SIGTERM, arrêter d’accepter de nouvelles connexions, laisser finir les requêtes, puis fermer SQLite. Prévoir une limite de temps au niveau du superviseur.

### 06 — CI/CD et recette

Le pipeline doit lancer tests, contrôles de syntaxe et construction d’image. Une vraie mise en production ajoute : sauvegardes et restauration testée, HTTPS/reverse proxy, journaux protégés, monitoring, alertes, politique de mises à jour et plan de retour arrière. Passer les tests ne vaut pas certification sécurité.

## Erreurs fréquentes

- Faire confiance à une valeur envoyée par le navigateur.
- Déployer un exemple local sans sauvegarde ni tests de sécurité.
- Confondre une solution fonctionnelle et un service prêt à ouvrir sur Internet.

## Démonstration et exercices

[[05 - Node et production/30 - Production et CI-CD/02 - Demonstration|Faire la démonstration]] puis [[05 - Node et production/30 - Production et CI-CD/00 - Parcours|voir les 6 TP]].

**Prérequis :** Node.js 24 LTS recommandé (les tests ont été exécutés sous Node 22.16, avec avertissement pour SQLite). Pas de dépendance npm pour les TP.
