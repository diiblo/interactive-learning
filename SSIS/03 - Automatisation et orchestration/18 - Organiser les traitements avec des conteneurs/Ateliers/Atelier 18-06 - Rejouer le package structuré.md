---
title: "Atelier 18-06 - Rejouer le package structuré"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-18]
---

# Atelier 18-06 - Rejouer le package structuré

**Durée estimée :** 35 min · **Cours :** [[Chapitre 18 - Organiser les traitements avec des conteneurs]]

## Situation et objectif

Démontrer un flux complet, audité et stable après deux exécutions.

## Travail à faire

1. Reviens au dossier `Entree` contenant uniquement A/B/C.
2. Lance CH18 puis exécute `04_audit_final_16_18.sql` ; conserve le résultat.
3. Relance CH18 sans changer les fichiers ; exécute le même audit.
4. Vérifie 21 lignes sans doublons `(FichierSource,Ligne)` et trois traces `CH18/SUCCES` au moins.
5. Rédige une synthèse de cinq phrases distinguant Foreach, Sequence, compteur, journal et audit SQL.

## Ce que tu dois prouver

```sql
SELECT COUNT(*) AS Total FROM dbo.TauxBatch_16_18;
SELECT FichierSource,COUNT(*) AS Nb FROM dbo.TauxBatch_16_18
GROUP BY FichierSource ORDER BY FichierSource;
```

## Critères de réussite

- [ ] J'ai effectué personnellement la manipulation dans Visual Studio/SSDT ou SSMS.
- [ ] J'ai conservé une preuve observable (capture, résultat SQL, log SSIS).
- [ ] Je sais expliquer ce qui se passerait en cas d'erreur et ne confonds pas simulation et exécution.

**Après tentative :** [[Corrigé 18-06 - Rejouer le package structuré]] · [[Chapitre 18 - Organiser les traitements avec des conteneurs]]
