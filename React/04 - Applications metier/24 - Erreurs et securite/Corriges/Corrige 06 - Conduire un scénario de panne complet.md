# Corrigé 24.06 — Conduire un scénario de panne complet

## Solution de référence

Fragment principal à intégrer dans le fichier indiqué dans l'énoncé. Importe les Hooks, types ou fonctions nécessaires depuis React et les modules du projet.

```ts
const scenarios=[
 {case:'API arrêtée',expected:'message réseau + Réessayer'},
 {case:'Session absente',expected:'401 + invitation à se connecter'},
 {case:'Projet interdit',expected:'403 + aucune donnée sensible'},
 {case:'Fichier > 64 Ko',expected:'413 + aucun fichier enregistré'},
 {case:'WebSocket fermé',expected:'statut déconnecté + resynchronisation HTTP'},
];
for(const s of scenarios)console.log(s.case,'→',s.expected);
```

## Explication

Une recette d’erreurs est un livrable technique : elle fixe ce que l’application doit faire lorsqu’une opération échoue.

## Vérification

Chaque cas possède un statut observable, pas de faux succès ni de divulgation.

## Erreur fréquente

Ne pas considérer un simple `console.error` comme un traitement complet des erreurs.

## Prolongement

1. Reproduis le résultat avec une donnée différente.
2. Décris à voix haute **pourquoi** la solution fonctionne.
3. Refais l'exercice sans copier le corrigé.
4. Pour les ateliers multi-fichiers, consulte `Projets/03 - TeamSpace/Code` : le fragment ci-dessus montre le mécanisme ciblé, pas nécessairement tous les imports et composants.

[[04 - Applications metier/24 - Erreurs et securite/TP/TP 06 - Conduire un scénario de panne complet|Retour au TP]] · [[04 - Applications metier/24 - Erreurs et securite/00 - Parcours|Parcours du chapitre]]
