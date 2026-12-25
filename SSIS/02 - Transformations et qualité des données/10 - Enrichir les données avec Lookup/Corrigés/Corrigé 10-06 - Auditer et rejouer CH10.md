---
title: "Corrigé 10-06 - Auditer et rejouer CH10"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-10]
---

# Corrigé 10-06 - Auditer et rejouer CH10

**Exercice :** [[Atelier 10-06 - Auditer et rejouer CH10]] · **Cours :** [[Chapitre 10 - Enrichir les données avec Lookup]].

## Démarche et réponse attendue

Le contrôle est `COUNT(TauxAvecReference)=6`, `COUNT(TauxSansReference)=1` et 7 numéros distincts. En ajoutant temporairement JPY : 7/0. Restaure JPY absent et purge/rejoue CH10 : 6/1. Un second lancement sans purge provoque en général une violation de clé primaire ; le paquet doit anticiper ce scénario.

## Vérification reproductible

`03_controles_10_12.sql` puis le bloc CH10 de `04_audit_strict_10_12.sql` une fois l’ensemble du projet terminé.

## Erreur à éviter

Ne pas confondre idempotence du chargement (avec purge) et absence de contraintes.

> Les valeurs numériques attendues sont déduites des fichiers d'exercice fournis. Elles doivent être **confirmées sur ton instance SQL Server** ; aucune exécution SSIS réelle n'est prétendue ici.

[[Atelier 10-06 - Auditer et rejouer CH10|Retour à l'atelier]] · [[Chapitre 10 - Enrichir les données avec Lookup|Retour au chapitre]]
