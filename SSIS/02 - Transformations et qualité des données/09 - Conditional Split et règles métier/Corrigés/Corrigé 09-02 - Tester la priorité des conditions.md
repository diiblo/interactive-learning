---
title: "Corrigé 09-02 - Tester la priorité des conditions"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-09]
---

# Corrigé 09-02 - Tester la priorité des conditions

**Énoncé :** [[Atelier 09-02 - Tester la priorité des conditions]].

## Démarche corrigée

Avec `CanalNet == "WEB"` placé **avant** `MotifRejet != "OK"`, la ligne 6 sort par `WEB_TropLarge` : première condition vraie. Si cette sortie expérimentale est reliée à `TauxQuarantaine`, celle-ci reçoit cette ligne. C’est indésirable. Supprimer cette règle temporaire, remettre `MotifRejet != "OK"` en tête et la règle WEB `MotifRejet == "OK" && CanalNet == "WEB"` ensuite.

## Vérification et piège

Ne laisse pas l’expérience volontairement incorrecte en production : elle invaliderait le décompte de 3 WEB.

**Important :** les nombres attendus concernent le **CSV de base** (12 données) ; les tables de ce package doivent avoir été vidées au début de l'exécution. Aucune exécution SSIS réelle n'a été réalisée ici : confronte ces résultats aux tiens.

[[Atelier 09-02 - Tester la priorité des conditions|Revoir l'atelier]] · [[Chapitre 09 - Conditional Split et règles métier|Retour au cours]]
