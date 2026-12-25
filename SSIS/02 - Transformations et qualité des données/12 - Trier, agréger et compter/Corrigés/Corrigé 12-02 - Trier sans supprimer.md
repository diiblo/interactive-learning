---
title: "Corrigé 12-02 - Trier sans supprimer"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-12]
---

# Corrigé 12-02 - Trier sans supprimer

**Exercice :** [[Atelier 12-02 - Trier sans supprimer]] · **Cours :** [[Chapitre 12 - Trier, agréger et compter]].

## Démarche et réponse attendue

La source lit `Ligne,Statut,TauxSource,TauxControle` sur `TauxRapproches`. Le Sort ordonne les lignes mais ne change ni leur statut ni leur total. Deux lignes APPARIE ne sont pas des doublons de clé : `Ligne` est différente. Nombre attendu toujours 8.

## Vérification reproductible

`SELECT COUNT(*) FROM dbo.TauxRapproches;` → 8.

## Erreur à éviter

Ne pas activer par inadvertance Remove rows with duplicate sort values.

> Les valeurs numériques attendues sont déduites des fichiers d'exercice fournis. Elles doivent être **confirmées sur ton instance SQL Server** ; aucune exécution SSIS réelle n'est prétendue ici.

[[Atelier 12-02 - Trier sans supprimer|Retour à l'atelier]] · [[Chapitre 12 - Trier, agréger et compter|Retour au chapitre]]
