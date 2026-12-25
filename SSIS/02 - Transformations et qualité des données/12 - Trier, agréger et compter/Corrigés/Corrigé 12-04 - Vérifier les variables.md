---
title: "Corrigé 12-04 - Vérifier les variables"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-12]
---

# Corrigé 12-04 - Vérifier les variables

**Exercice :** [[Atelier 12-04 - Vérifier les variables]] · **Cours :** [[Chapitre 12 - Trier, agréger et compter]].

## Démarche et réponse attendue

Le premier Row Count traverse 8 lignes détaillées et enregistre 8. Après Aggregate, le second traverse 3 lignes groupées et enregistre 3. La somme des valeurs `NbLignes` dans les **3 groupes** vaut encore 8. Lire la variable dans le même Data Flow peut donner une valeur non actualisée.

## Vérification reproductible

`SELECT COUNT(*) FROM dbo.SyntheseStatut;` → 3 ; `SELECT SUM(NbLignes) ...` → 8.

## Erreur à éviter

Ne pas déduire 8 des 3 en sortie sans lire les deux variables.

> Les valeurs numériques attendues sont déduites des fichiers d'exercice fournis. Elles doivent être **confirmées sur ton instance SQL Server** ; aucune exécution SSIS réelle n'est prétendue ici.

[[Atelier 12-04 - Vérifier les variables|Retour à l'atelier]] · [[Chapitre 12 - Trier, agréger et compter|Retour au chapitre]]
