---
title: "Corrigé 15-02 - Créer Project.params"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-15]
---

# Corrigé 15-02 - Créer Project.params

**Énoncé :** [[Atelier 15-02 - Créer Project.params]] · **Cours :** [[Chapitre 15 - Paramétrer les projets et les packages]]

## Démarche et correction

La définition se fait dans le fichier de projet `Project.params`, pas dans la fenêtre `Variables` du `.dtsx`. Garder un chemin absolu existant pour les tests.

## Vérification SQL

Dans SSMS connecté à l'instance **SSIS_Lab** :

```sql
USE SSIS_Lab;
SELECT N'Project.params' AS EmplacementParametre;
```

## Erreur fréquente

Ouvrir un `.dtsx` isolé peut empêcher la résolution des paramètres de projet.

**Important :** le résultat annoncé correspond aux données fictives livrées. Il doit être confirmé par ton propre package et tes propres requêtes. Aucun package SSIS réel n'a été exécuté pour ce corrigé.

[[Atelier 15-02 - Créer Project.params|Revenir à l'atelier]] · [[Chapitre 15 - Paramétrer les projets et les packages]]
