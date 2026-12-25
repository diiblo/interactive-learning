# Corrigé — TP 27-05 : Audit de connexion

**Énoncé :** [[TP 27-05 - Audit de connexion]] · **Cours :** [[27 - Authentification, sessions et securite]]

> [!info] Solution de référence
> Ce corrigé propose une voie possible et précise lorsqu'il s'agit d'un extrait plutôt que d'une application complète.

## Proposition
```text
[ ] Hash Argon2id vérifié côté serveur
[ ] Session opaque générée après connexion
[ ] Cookie HttpOnly + Secure + SameSite approprié
[ ] Session expirée refusée côté serveur
[ ] Déconnexion : invalidation côté serveur
[ ] Limitation des tentatives et erreurs génériques
```

## Comprendre la solution
La checklist n’est pas une implémentation : utiliser des bibliothèques serveur maintenues.

## Test à réaliser
Checklist : hash, cookie, expiration, logout, limitation des essais.

Pour les extraits SQLx, préparer une base SQLite avec le schéma du chapitre, ajouter `sqlx` et les features `runtime-tokio`, `sqlite` et `macros` si nécessaire ; intégrer la fonction dans une application avec runtime Tokio. Les blocs SQL et les checklists ne sont pas des fichiers Rust compilables.

## Variante à essayer
Ajouter un scénario d'échec (valeur absente, erreur SQL ou droits manquants). Écrire un test, puis réexécuter la vérification.
