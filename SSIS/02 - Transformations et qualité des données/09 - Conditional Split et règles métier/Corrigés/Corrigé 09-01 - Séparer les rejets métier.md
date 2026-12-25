---
title: "Corrigé 09-01 - Séparer les rejets métier"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-09]
---

# Corrigé 09-01 - Séparer les rejets métier

**Énoncé :** [[Atelier 09-01 - Séparer les rejets métier]].

## Démarche corrigée

Première règle du Conditional Split : `MotifRejet != "OK"` → sortie `RejetsMetier`. Connecter à OLE DB Destination `dbo.RejetsMetier`, huit champs fonctionnels mappés. En base : lignes 6, 7 et 12. Ne pas confondre ce chemin métier avec `ErrorCode` de Data Conversion.

## Vérification et piège

Sans purge préalable CH09, une deuxième exécution risque de produire un doublon de clé primaire plutôt que de révéler une erreur de condition.

**Important :** les nombres attendus concernent le **CSV de base** (12 données) ; les tables de ce package doivent avoir été vidées au début de l'exécution. Aucune exécution SSIS réelle n'a été réalisée ici : confronte ces résultats aux tiens.

[[Atelier 09-01 - Séparer les rejets métier|Revoir l'atelier]] · [[Chapitre 09 - Conditional Split et règles métier|Retour au cours]]
