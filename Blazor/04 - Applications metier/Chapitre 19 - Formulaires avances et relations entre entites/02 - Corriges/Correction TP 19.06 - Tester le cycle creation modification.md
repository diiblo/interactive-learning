---
type: corrige
parcours: blazor
lot: 7
chapitre: 19
atelier: 19.06
tags: [blazor, corrige, lot-07]
---
# Corrigé TP 19.06 — Tester le cycle creation modification

## Démarche attendue

Recharge toujours depuis la base. Pour l’édition, récupère l’entité par ID puis renvoie « introuvable » si `FindAsync` donne null. N’appelle pas `Add()` lorsque tu étais en mode édition.

## Vérification

**Résultat attendu :** Création persistée, édition du même ID et message explicite pour produit disparu.

Teste aussi les conditions d'échec et compare les données avant et après l'action. Le corrigé explique la démarche ; il ne signifie pas que l'exercice a été exécuté sur ton poste.

## Point à comprendre

Valider la persistance avec chargement et édition depuis deux onglets. Les vérifications côté navigateur facilitent l'usage, mais les règles qui protègent les données et les comptes s'appliquent sur le serveur.

[[04 - Applications metier/Chapitre 19 - Formulaires avances et relations entre entites/01 - Ateliers/TP 19.06 - Tester le cycle creation modification|Retour au TP]] · [[04 - Applications metier/Chapitre 19 - Formulaires avances et relations entre entites/00 - Cours|Revoir le chapitre]] · [[01 - Tableau de bord|Suivi]]
