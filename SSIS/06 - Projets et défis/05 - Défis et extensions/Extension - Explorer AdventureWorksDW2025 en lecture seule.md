---
title: "Extension - Explorer AdventureWorksDW2025 en lecture seule"
formation: SSIS
suivi_parcours: ssis-v3
type: extension
tags: [ssis, extension]
---

# Extension — Explorer AdventureWorksDW2025 sans la modifier

Cette extension rattache les compétences 13–15 à la base du **fil rouge de formation**. Elle est facultative et **ne modifie pas** les contrôles 6 / 7 / 8 sur `SSIS_Lab`.

1. Exécute `07 - Ressources/13-15 - Rejets, variables et paramètres/SQL/06_explorer_adventureworks_lecture_seule.sql` dans SSMS. Le script utilise seulement `SELECT` et s'arrête proprement si la base ou les tables ne sont pas présentes.
2. Observe `DimCurrency` et `FactCurrencyRate`. Compare un code de devise présent dans `DimCurrency` avec les cinq codes de `SSIS_Lab.dbo.RefDevise`. Une absence de Lookup **dans le référentiel réduit du labo** ne signifie pas nécessairement que le code est inconnu dans AdventureWorks.
3. Formule un besoin de paramétrage : comment renseigner la connexion à la base en lecture seule via un paramètre **projet**, sans saisir le nom de base dans plusieurs tâches ? Le déploiement et les environnements seront étudiés plus tard.

**Preuve :** captures des deux requêtes et note distinguant les jeux **synthétiques** des tables de démonstration.

[[Chapitre 13 - Gérer les données rejetées]] · [[Chapitre 15 - Paramétrer les projets et les packages]] · [[Chapitre 13 - Gérer les données rejetées]]
