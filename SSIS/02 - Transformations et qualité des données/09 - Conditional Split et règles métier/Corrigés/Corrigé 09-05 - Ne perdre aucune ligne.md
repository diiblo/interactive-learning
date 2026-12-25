---
title: "Corrigé 09-05 - Ne perdre aucune ligne"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-09]
---

# Corrigé 09-05 - Ne perdre aucune ligne

**Énoncé :** [[Atelier 09-05 - Ne perdre aucune ligne]].

## Démarche corrigée

Le Conditional Split impose une sortie par défaut. Connecter celle-ci vers OLE DB `dbo.TauxQuarantaine` et contrôler `SELECT COUNT(*) FROM dbo.TauxQuarantaine;` → 0. Elle représente les lignes converties non prises par les trois conditions ; si elle devient non vide, c’est un signal d’écart aux règles.

## Vérification et piège

« Zéro ligne » ne justifie jamais de supprimer une sortie de contrôle : le jeu de données d’un autre fournisseur pourrait évoluer.

**Important :** les nombres attendus concernent le **CSV de base** (12 données) ; les tables de ce package doivent avoir été vidées au début de l'exécution. Aucune exécution SSIS réelle n'a été réalisée ici : confronte ces résultats aux tiens.

[[Atelier 09-05 - Ne perdre aucune ligne|Revoir l'atelier]] · [[Chapitre 09 - Conditional Split et règles métier|Retour au cours]]
