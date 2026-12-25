---
type: corrige
parcours: blazor
lot: 7
chapitre: 19
atelier: 19.04
tags: [blazor, corrige, lot-07]
---
# Corrigé TP 19.04 — Bloquer les doubles soumissions

## Démarche attendue

Dans `EnregistrerAsync`, garde `if (enCours) return; enCours=true; try { await service...; } finally { enCours=false; }`. Prévois une règle d’unicité / idempotence côté serveur pour les vrais doubles envois.

## Vérification

**Résultat attendu :** Deux clics rapides ne déclenchent pas deux opérations depuis la même page.

Teste aussi les conditions d'échec et compare les données avant et après l'action. Le corrigé explique la démarche ; il ne signifie pas que l'exercice a été exécuté sur ton poste.

## Point à comprendre

Empêcher deux appels au service lors de clics rapprochés. Les vérifications côté navigateur facilitent l'usage, mais les règles qui protègent les données et les comptes s'appliquent sur le serveur.

[[04 - Applications metier/Chapitre 19 - Formulaires avances et relations entre entites/01 - Ateliers/TP 19.04 - Bloquer les doubles soumissions|Retour au TP]] · [[04 - Applications metier/Chapitre 19 - Formulaires avances et relations entre entites/00 - Cours|Revoir le chapitre]] · [[01 - Tableau de bord|Suivi]]
