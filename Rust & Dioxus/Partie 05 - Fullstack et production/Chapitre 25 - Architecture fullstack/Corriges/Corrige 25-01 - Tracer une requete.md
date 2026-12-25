# Corrigé — TP 25-01 : Tracer une requete

**Énoncé :** [[TP 25-01 - Tracer une requete]] · **Cours :** [[25 - Architecture fullstack et Server Functions]]

> [!info] Solution de référence
> Ce corrigé propose une voie possible et précise lorsqu'il s'agit d'un extrait plutôt que d'une application complète.

## Proposition
```text
Navigateur: bouton → appel `saluer` → fonction serveur
Serveur: validation → service métier → Result
Retour: sérialisation → affichage utilisateur
```

## Comprendre la solution
Le schéma sépare les zones de confiance : le navigateur peut envoyer des données falsifiées.

## Test à réaliser
Schéma comportant 4 étapes et frontières client/serveur.

Pour les extraits SQLx, préparer une base SQLite avec le schéma du chapitre, ajouter `sqlx` et les features `runtime-tokio`, `sqlite` et `macros` si nécessaire ; intégrer la fonction dans une application avec runtime Tokio. Les blocs SQL et les checklists ne sont pas des fichiers Rust compilables.

## Variante à essayer
Ajouter un scénario d'échec (valeur absente, erreur SQL ou droits manquants). Écrire un test, puis réexécuter la vérification.
