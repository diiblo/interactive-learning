---
title: "Corrigé 12-06 - Valider la partie II"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-12]
---

# Corrigé 12-06 - Valider la partie II

**Exercice :** [[Atelier 12-06 - Valider la partie II]] · **Cours :** [[Chapitre 12 - Trier, agréger et compter]].

## Démarche et réponse attendue

Avec état de base, `04_audit_strict_10_12.sql` termine par `OK : audit strict chapitres 10 à 12 réussi`. CH10 : 6 références / 1 JPY hors référence. CH11 : 6 appariées, 9 uniquement source, 99 uniquement contrôle ; parmi les appariées, ligne 3 écart 0.0010. CH12 : groupes 6/1/1 ; variables 8 et 3.

## Vérification reproductible

Si l’audit lève une erreur, suis son numéro 50201 à 50205 au lieu de changer l’attendu.

## Erreur à éviter

Ne pas compter la ligne 8 deux fois : elle est sans référence mais elle participe ensuite au rapprochement comme ligne source.

> Les valeurs numériques attendues sont déduites des fichiers d'exercice fournis. Elles doivent être **confirmées sur ton instance SQL Server** ; aucune exécution SSIS réelle n'est prétendue ici.

[[Atelier 12-06 - Valider la partie II|Retour à l'atelier]] · [[Chapitre 12 - Trier, agréger et compter|Retour au chapitre]]
