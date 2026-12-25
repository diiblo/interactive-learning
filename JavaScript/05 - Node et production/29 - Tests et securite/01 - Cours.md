# Chapitre 29 — Tests integration et securite

> **But :** Tester le comportement du serveur et installer des protections de base avant publication.

## Objectifs à acquérir

- Utiliser node:test avec assert.
- Tester un service sans ses dépendances réseau/SQL.
- Vérifier les entrées HTTP et les tailles maximales.
- Créer des sessions non prévisibles et expirantes.
- Appliquer les autorisations à chaque requête.
- Comprendre les limites d’un rate limiter en mémoire.

## Cours pas à pas

### 01 — Trois niveaux de tests

Les tests **unitaires** visent une fonction pure ; les tests de **service** injectent des dépendances de test ; les tests **d’intégration** vérifient HTTP, base et logique ensemble. `node:test` et `node:assert/strict` suffisent pour commencer sans npm.

### 02 — Tester les erreurs

Tester le cas nominal ne suffit pas : un titre vide, des données trop grandes, un identifiant absent, un accès interdit et une session expirée sont des cas essentiels. Pour une API, vérifier le **code HTTP** et la **forme du JSON** ; ne pas tester des détails privés par accident.

### 03 — Frontières HTTP

Le corps HTTP arrive en morceaux. Limiter sa taille en octets **avant** de le concaténer. Traiter explicitement le JSON mal formé, les types non supportés, les erreurs internes et la validation métier. Ne jamais renvoyer une trace de pile serveur au navigateur en production.

### 04 — Identité et authentification

Une session opaque doit être produite par un générateur cryptographique (`randomBytes`). Le serveur associe la session à l’utilisateur et la fait expirer. Dans une application navigateur, un cookie `HttpOnly`, `SameSite`, `Secure` sous HTTPS et des défenses CSRF adaptées sont nécessaires. Le simple fait d’être connecté ne donne **pas** tous les droits.

### 05 — Autorisation métier

Une autorisation doit considérer **qui agit, sur quelle ressource, et pour faire quoi**. Ne te fie jamais à un ID envoyé par le client pour identifier le propriétaire. Les contrôles d’interface sont utiles pour l’ergonomie, mais la décision finale appartient au serveur.

### 06 — Menaces et limites de l’exercice

Les tests n’éliminent pas tous les risques. Définir des limites de débit, des logs sans secrets, l’usage d’un compte non privilégié, des mises à jour et des sauvegardes. Un limiteur `Map` ne fonctionne qu’avec **un seul processus**, sans synchronisation entre plusieurs instances.

## Erreurs fréquentes

- Faire confiance à une valeur envoyée par le navigateur.
- Déployer un exemple local sans sauvegarde ni tests de sécurité.
- Confondre une solution fonctionnelle et un service prêt à ouvrir sur Internet.

## Démonstration et exercices

[[05 - Node et production/29 - Tests et securite/02 - Demonstration|Faire la démonstration]] puis [[05 - Node et production/29 - Tests et securite/00 - Parcours|voir les 6 TP]].

**Prérequis :** Node.js 24 LTS recommandé (les tests ont été exécutés sous Node 22.16, avec avertissement pour SQLite). Pas de dépendance npm pour les TP.
