---
title: "Étape 24 — Préparer une livraison et contrôler un import"
type: jalon
parcours: sql-server-lbd
partie: 5
ordre: 24
prerequis: 32
obligatoire: true
tags: [sql-server, fil-rouge, pratiques-professionnelles]
---

# Étape 24 — Préparer une livraison et contrôler un import

> [!info] Fil rouge — obligatoire
> [[Chapitre 32 - Importer exporter sauvegarder et surveiller|Chapitre 32]] · [[00 - Sommaire des pratiques professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]]

**Mission :** Un fournisseur transmet un fichier de six produits. La livraison doit produire une liste des lignes acceptées et un rapport des rejets sans corrompre le catalogue historique.

**Environnement :** `LBD_GestionCommerciale`. La base `AdventureWorks2025` n'est jamais modifiée. Ce jalon se réalise après le chapitre **32**.

## Cahier des charges

1. Préparer le staging avec le script 80 et le jeu `exemple-import-produits.csv`.
2. Publier une vue diagnostiquant conversion, valeurs négatives et doublons.
3. Rendre le diagnostic vérifiable : compter les lignes pour chaque motif.
4. Exécuter le chargement isolé des **deux** lignes valides (script 81).
5. Expliquer comment exporter les lignes valides et comment faire valider une sauvegarde/restauration réelle par un administrateur.
6. Documenter les scripts et permissions nécessaires. Aucun import direct dans `dbo.Produit`.

## Recette obligatoire

| Statut | Nombre sur jeu initial |
|---|---:|
| `OK` | 2 |
| `Référence en double` | 2 |
| `Prix illisible` | 1 |
| `Prix négatif` | 1 |
| Total | 6 |

Deux lignes doivent être présentes dans `Ex32_ProduitValide` après chargement initial. Les valeurs changent uniquement si tu modifies volontairement la réception.

> [!question]- Travail autonome — Jalon 24
> Construis la solution dans `Jalon24.sql`, prépare les relevés de test et explique les décisions techniques. Consulte le corrigé seulement après une première tentative.

> [!tip]- Indice
> Décompose les responsabilités et vérifie le résultat intermédiaire avant l'étape suivante. Ne modifie aucune commande historique pour satisfaire le test.

> [!success]- Corrigé expliqué — Jalon 24
> ```sql
> SELECT Diagnostic,COUNT(*) AS Lignes
> FROM dbo.vw_LBD_FR24_ImportDiagnostic
> GROUP BY Diagnostic ORDER BY Diagnostic;
> SELECT Reference,Libelle,PrixCatalogue
> FROM dbo.Ex32_ProduitValide ORDER BY Reference;
> ```
>
> **Pourquoi :** Le rapport distingue précisément les lignes douteuses de celles autorisées à poursuivre. Le staging peut être audité sans modifier les tables historiques.
>
> **Script de référence :** `82 - Fil rouge diagnostic staging et indicateurs.sql`. Les extraits sont destinés à SSMS, mais cette livraison n'a pas été exécutée sur un serveur SQL Server 2025.

**Livrables :** Un script de qualification, tableau des rejets, export des deux lignes valides et fiche d’exploitation avec rôles/responsabilités.

- [ ] **Jalon 24 validé** : fonctionnalité, tests et limites documentés. #suivi-sql-server-lbd

[[00 - Sommaire des pratiques professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]]
