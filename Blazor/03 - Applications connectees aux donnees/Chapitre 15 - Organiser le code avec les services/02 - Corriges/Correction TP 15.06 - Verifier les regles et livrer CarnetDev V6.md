---
type: corrige
parcours: blazor
chapitre: 15
partie: 3
lot: 5
atelier: 6
tags: [blazor, corrige, lot-05]
---
# Corrigé — TP 15.06 : Verifier les regles et livrer CarnetDev V6

> Ce corrigé est une **solution de référence**, non la preuve d'une compilation. Adapte le namespace `BlazorLab` au nom réel de ton projet ; fusionne les directives et blocs `@code` avec les fichiers existants.

## Solution guidée

Scénarios de recette :

| Entrée | Attendu |
|---|---|
| titre `""`, durée 20 | refus |
| titre `"Test"`, durée 0 | refus |
| titre `"Test"`, durée 601 | refus |
| titre `"Test"`, durée 30 | succès |

Après un rechargement complet, le dépôt en mémoire **peut être réinitialisé** car un nouveau circuit peut être créé. Note la réalité observée, sans promettre de persistance. Architecture attendue : `Catalogue → IResourceService → IResourceRepository → liste en mémoire`.

## Pourquoi cela fonctionne

La recette teste les invariants métier et la durée de vie des données plutôt que seulement le visuel.

## Vérification personnelle

- Quatre scénarios de validation documentés.
- La différence `Scoped`/`Singleton` est expliquée.
- Une recette finale et les erreurs éventuelles sont consignées.

**Test complémentaire :** Ouvrir deux navigateurs distincts : l’état mémoire `Scoped` ne doit pas être présenté comme partagé entre comptes.

---

[[03 - Applications connectees aux donnees/Chapitre 15 - Organiser le code avec les services/01 - Ateliers/TP 15.06 - Verifier les regles et livrer CarnetDev V6|Retour au TP]] · [[03 - Applications connectees aux donnees/Chapitre 15 - Organiser le code avec les services/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
