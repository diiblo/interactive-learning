# Corrigé — TP 27-06 : Scenario attaque

**Énoncé :** [[TP 27-06 - Scenario attaque]] · **Cours :** [[27 - Authentification, sessions et securite]]

> [!info] Solution de référence
> Ce corrigé propose une voie possible et précise lorsqu'il s'agit d'un extrait plutôt que d'une application complète.

## Proposition
```text
1. Pas de cookie → 401
2. Session expirée → 401
3. Utilisateur A lit la note B → 403 ou 404
4. Utilisateur A supprime la note B → refus
5. Titre vide ou très long → 400
6. Chaîne contenant une apostrophe → stockée comme donnée via bind
```

## Comprendre la solution
L’étape principale est la preuve par tests et non un rendu visuel rassurant.

## Test à réaliser
Les six attaques prévues sont refusées par le serveur.

Pour les extraits SQLx, préparer une base SQLite avec le schéma du chapitre, ajouter `sqlx` et les features `runtime-tokio`, `sqlite` et `macros` si nécessaire ; intégrer la fonction dans une application avec runtime Tokio. Les blocs SQL et les checklists ne sont pas des fichiers Rust compilables.

## Variante à essayer
Ajouter un scénario d'échec (valeur absente, erreur SQL ou droits manquants). Écrire un test, puis réexécuter la vérification.
