---
title: "Corrigé 07-05 - Conserver les rejets techniques"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-07]
---

# Corrigé 07-05 - Conserver les rejets techniques

**Énoncé :** [[Atelier 07-05 - Conserver les rejets techniques]].

## Démarche corrigée

Configurer Redirect row sur les erreurs et troncatures. Brancher rouge du Data Conversion sur OLE DB Destination `RejetsTechniques` et mapper `Ligne`, `CodeDevise`, `DateTaux`, `TauxMoyen`, `TauxCloture`, `Canal`, `ErrorCode`, `ErrorColumn` vers les colonnes source correspondantes. Requêter `SELECT LigneSource, TauxMoyenSource, DateTauxSource, ErrorCode, ErrorColumn FROM dbo.RejetsTechniques;`. La ligne 10 montre `N/A`, la 11 `2026-15-01`. Les codes d’erreurs sont internes à SSIS et ne doivent pas être devinés.

## Vérification et piège

Une erreur de découpage de Flat File Source n’est pas forcément une erreur de Data Conversion ; suivre les messages de la source.

**Important :** les nombres attendus concernent le **CSV de base** (12 données) ; les tables de ce package doivent avoir été vidées au début de l'exécution. Aucune exécution SSIS réelle n'a été réalisée ici : confronte ces résultats aux tiens.

[[Atelier 07-05 - Conserver les rejets techniques|Revoir l'atelier]] · [[Chapitre 07 - Comprendre les types de données SSIS|Retour au cours]]
