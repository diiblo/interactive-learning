---
title: "Atelier 18-02 - Regrouper la préparation et l import"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-18]
---

# Atelier 18-02 - Regrouper la préparation et l import

**Durée estimée :** 30 min · **Cours :** [[Chapitre 18 - Organiser les traitements avec des conteneurs]]

## Situation et objectif

Refactoriser le package précédent sans modifier son résultat fonctionnel.

## Travail à faire

1. Duplique le package CH17 en `CH18_Orchestration.dtsx`.
2. Déplace `ResetNb`, `PurgerFichier` et `DFT_Importer` dans une `Sequence Container`.
3. Vérifie les liens internes `Success`, les variables et les gestionnaires de connexions.
4. Exécute sur les trois fichiers et conserve un relevé de la table cible.
5. Explique ce qui ne change pas entre CH17 et CH18.

## Ce que tu dois prouver

```sql
SELECT COUNT(*) AS Total FROM dbo.TauxBatch_16_18; -- 21 après exécution complète
```

## Critères de réussite

- [ ] J'ai effectué personnellement la manipulation dans Visual Studio/SSDT ou SSMS.
- [ ] J'ai conservé une preuve observable (capture, résultat SQL, log SSIS).
- [ ] Je sais expliquer ce qui se passerait en cas d'erreur et ne confonds pas simulation et exécution.

**Après tentative :** [[Corrigé 18-02 - Regrouper la préparation et l import]] · [[Chapitre 18 - Organiser les traitements avec des conteneurs]]
