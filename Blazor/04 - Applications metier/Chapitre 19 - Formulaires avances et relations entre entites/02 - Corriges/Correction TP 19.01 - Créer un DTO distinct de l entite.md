---
type: corrige
parcours: blazor
lot: 7
chapitre: 19
atelier: 19.01
tags: [blazor, corrige, lot-07]
---
# Corrigé TP 19.01 — Créer un DTO distinct de l’entite

## Démarche attendue

Conserve la classe `ProduitEditModel` du cours. `Id=0` signifie création ; ne mets pas de `DbContext` dans ce modèle. Exécute la validation DataAnnotations sur un DTO indépendant.

## Vérification

**Résultat attendu :** Un modèle valide passe les annotations et chaque valeur hors bornes provoque un message précis.

Teste aussi les conditions d'échec et compare les données avant et après l'action. Le corrigé explique la démarche ; il ne signifie pas que l'exercice a été exécuté sur ton poste.

## Point à comprendre

Éviter que le formulaire modifie directement une entité EF suivie. Les vérifications côté navigateur facilitent l'usage, mais les règles qui protègent les données et les comptes s'appliquent sur le serveur.

[[04 - Applications metier/Chapitre 19 - Formulaires avances et relations entre entites/01 - Ateliers/TP 19.01 - Créer un DTO distinct de l entite|Retour au TP]] · [[04 - Applications metier/Chapitre 19 - Formulaires avances et relations entre entites/00 - Cours|Revoir le chapitre]] · [[01 - Tableau de bord|Suivi]]
