---
type: projet
parcours: blazor
projet: 1
chapitres: [7, 8, 9, 10, 11, 12]
tags: [blazor, projet, lot-04]
---
# Projet 01 — Quote Builder

## Mission

Tu travailles sur un simulateur de devis pour une petite société de services. Elle souhaite pouvoir choisir des produits, indiquer leurs quantités, appliquer une remise, visualiser un total puis vérifier les coordonnées du client.

**Tu construis cette application dans `BlazorLab`**. Les fichiers de correction séparés existent pour te débloquer, mais essaie d'abord les étapes avec tes notes.

## Fonctionnalités demandées

1. Une page routée `/devis` accessible depuis `NavMenu`.
2. Un catalogue de trois produits fictifs : Audit de site **90 € HT**, Support technique **40 € HT**, Formation C# **150 € HT**.
3. Un formulaire d'ajout validant le produit et une quantité **1 à 1000**.
4. Une liste de lignes avec suppression d'une ligne au clic.
5. Une remise modifiable de **0 à 30 %**.
6. Un calcul **Sous-total HT → Remise → HT net → TVA fictive 20 % → TTC**.
7. Un formulaire client : nom obligatoire (2 à 80 caractères), email obligatoire et correctement formé.
8. Une confirmation **uniquement** si les champs sont valides et qu'au moins une ligne est présente.
9. Des messages d'erreur et états compréhensibles ; aucun paiement ni persistance.

## Contraintes techniques

- .NET 10, Blazor Web App, rendu Interactive Server déjà configuré.
- C# avec `decimal` pour les montants ; ne pas utiliser `float`.
- Composants `EditForm`, `InputSelect`, `InputNumber`, `InputText`, `DataAnnotationsValidator`, `ValidationMessage`.
- Calcul isolé dans un service enregistré `Scoped` ; aucune donnée propre à un utilisateur en `Singleton`.
- Contrôles métier du côté C#, indépendamment des attributs HTML.
- Ne pas modifier les projets des anciens lots ; prolonger le même projet.

## Étapes de réalisation

1. Définir les modèles C# et les règles de validation.
2. Écrire le service de panier de devis et les calculs.
3. Construire la page avec les formulaires et la liste.
4. Ajouter les messages de validation et les états de confirmation.
5. Valider les scénarios décrits dans [[80 - Projets/Projet 01 - Quote Builder/03 - Recette du projet|la recette]].
6. Effectuer un commit Git et rédiger une courte note expliquant l'architecture.

**Livrables :** code source réellement compilé sur ton poste, preuve des tests, explication d'une page maximum.

## Pour continuer

[[80 - Projets/Projet 01 - Quote Builder/01 - Cahier de tests|Cahier des tests]] · [[80 - Projets/Projet 01 - Quote Builder/02 - Corrigé et architecture|Corrigé du projet]] · [[01 - Tableau de bord|Suivi central]]
