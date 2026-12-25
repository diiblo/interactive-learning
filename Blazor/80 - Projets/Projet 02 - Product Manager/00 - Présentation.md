---
type: projet
parcours: blazor
projet: 2
lot: 6
tags: [blazor, projet, lot-06]
---
# Projet 02 — Product Manager

**But :** réaliser une application Blazor de gestion de produits persistants, connectée à SQL Server avec EF Core, après les chapitres 13 à 18.

## Contexte métier

Une petite entreprise veut référencer ses produits dans deux catégories (*Logiciel* et *Matériel*). Chaque produit possède un ID SQL, un nom, un prix positif, un stock non négatif et une catégorie existante.

## Fonctionnalités exigées

1. Afficher les produits enregistrés avec catégorie, prix et stock ; état « aucune donnée » pertinent.
2. Ajouter un produit valide ; refuser nom vide, prix nul ou négatif, stock négatif, catégorie inconnue.
3. Modifier un produit **sans changer son ID**.
4. Supprimer après **confirmation en deux étapes** ; permettre l’annulation.
5. Rechercher un produit par nom (filtrage UI) ; un tri par nom est attendu.
6. Prouver que les données persistent après une actualisation complète du navigateur.
7. Distinguer erreur de validation et incident SQL (messages non sensibles).

**Contraintes :** .NET 10 LTS, Blazor Web App Interactive Server, SQL Server de développement, EF Core 10, contexte court par opération. Aucune authentification n’est demandée à ce stade (chapitre 21), donc **ne déploie pas cette application telle quelle sur Internet**.

## Critères d’acceptation

- [ ] Les tables et les deux catégories sont créées par migration.
- [ ] Ajouter « Souris », 29,90 €, stock 12, catégorie Matériel fonctionne.
- [ ] La ligne reste après redémarrage du navigateur.
- [ ] Modifier le stock à 7 préserve l’ID.
- [ ] Une saisie invalide ne touche pas SQL Server.
- [ ] La confirmation est nécessaire avant suppression.
- [ ] SQL Server et l’interface affichent le même résultat final.

## Livrables personnels

Un dépôt Git de ton code fonctionnel, trois captures (ajout, édition, suppression) et un court bilan des tests positifs et négatifs. Les extraits de la solution de référence se trouvent dans `90 - Ressources/Fichiers-exemples/Lot-06/ProductManager/`.

[[80 - Projets/Projet 02 - Product Manager/01 - Cahier de recette|Recette]] · [[80 - Projets/Projet 02 - Product Manager/02 - Corrigé et architecture|Corrigé]] · [[01 - Tableau de bord|Suivi central]]
