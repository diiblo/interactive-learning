---
title: "Corrigé 08-01 - Nettoyer les codes de devise"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-08]
---

# Corrigé 08-01 - Nettoyer les codes de devise

**Énoncé :** [[Atelier 08-01 - Nettoyer les codes de devise]].

## Démarche corrigée

Expression : `UPPER(TRIM(ISNULL(CodeDevise) ? "" : (DT_WSTR,10)CodeDevise))`. Elle traite la valeur manquante en chaîne vide et normalise les lettres. `DT_WSTR` sort vers `NVARCHAR`. La ligne 6 reste vide : l’anomalie doit encore être visible dans le `MotifRejet`.

## Vérification et piège

Une chaîne vide n’est pas toujours un NULL au niveau du Flat File Source. Ne pas supprimer le test `ISNULL` sous prétexte que le CSV d’essai fonctionne.

**Important :** les nombres attendus concernent le **CSV de base** (12 données) ; les tables de ce package doivent avoir été vidées au début de l'exécution. Aucune exécution SSIS réelle n'a été réalisée ici : confronte ces résultats aux tiens.

[[Atelier 08-01 - Nettoyer les codes de devise|Revoir l'atelier]] · [[Chapitre 08 - Derived Column, expressions et NULL|Retour au cours]]
