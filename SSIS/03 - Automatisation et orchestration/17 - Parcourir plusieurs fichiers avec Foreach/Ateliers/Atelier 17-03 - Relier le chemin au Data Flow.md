---
title: "Atelier 17-03 - Relier le chemin au Data Flow"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-17]
---

# Atelier 17-03 - Relier le chemin au Data Flow

**Durée estimée :** 35 min · **Cours :** [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach]]

## Situation et objectif

Changer la source d’entrée à chaque tour sans dupliquer le package.

## Travail à faire

1. Configure les colonnes à partir du CSV A existant, puis règle `ConnectionString` sur `@[User::FichierCourant]`.
2. Dans Derived Column, crée `FichierSource` = `(DT_WSTR,512)@[User::FichierCourant]`.
3. Configure `Data Conversion`, `Row Count` et `OLE DB Destination` avec la même table que le chapitre 16.
4. Exécute une boucle et vérifie au Data Viewer que la provenance change entre deux fichiers.

## Ce que tu dois prouver

```sql
SELECT FichierSource,COUNT(*) AS Nb FROM dbo.TauxBatch_16_18
GROUP BY FichierSource ORDER BY FichierSource;
```

## Critères de réussite

- [ ] J'ai effectué personnellement la manipulation dans Visual Studio/SSDT ou SSMS.
- [ ] J'ai conservé une preuve observable (capture, résultat SQL, log SSIS).
- [ ] Je sais expliquer ce qui se passerait en cas d'erreur et ne confonds pas simulation et exécution.

**Après tentative :** [[Corrigé 17-03 - Relier le chemin au Data Flow]] · [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach]]
