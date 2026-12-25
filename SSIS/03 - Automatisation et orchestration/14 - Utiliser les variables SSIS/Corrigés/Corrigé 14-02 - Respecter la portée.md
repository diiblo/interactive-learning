---
title: "Corrigé 14-02 - Respecter la portée"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-14]
---

# Corrigé 14-02 - Respecter la portée

**Énoncé :** [[Atelier 14-02 - Respecter la portée]] · **Cours :** [[Chapitre 14 - Utiliser les variables SSIS]]

## Démarche et correction

Une variable enfant n’est pas visible depuis une tâche sœur. Pour changer la portée, sélectionner le package puis créer/déplacer la variable via la fenêtre Variables.

## Vérification SQL

Dans SSMS connecté à l'instance **SSIS_Lab** :

```sql
USE SSIS_Lab;
SELECT N'Package' AS PorteeRequise, N'User::LotId' AS Variable;
```

## Erreur fréquente

Ne pas contourner une erreur de portée en créant deux variables homonymes.

**Important :** le résultat annoncé correspond aux données fictives livrées. Il doit être confirmé par ton propre package et tes propres requêtes. Aucun package SSIS réel n'a été exécuté pour ce corrigé.

[[Atelier 14-02 - Respecter la portée|Revenir à l'atelier]] · [[Chapitre 14 - Utiliser les variables SSIS]]
