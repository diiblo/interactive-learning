---
type: corrige
parcours: blazor
chapitre: 12
partie: 2
atelier: 6
tags: [blazor, corrige, lot-04]
---
# Corrigé — TP 12.06 : Livrer le formulaire Profil

> **À lire après tentative :** les extraits sont une solution de référence. S'ils sont ajoutés dans une page existante, fusionne les `@code` et les directives au lieu de les dupliquer.

## Proposition de solution

Référence complète : `90 - Ressources/Fichiers-exemples/Lot-04/ProfilContact.cs` et `Profil.razor`.

| Cas | Attendu |
|---|---|
| Nom vide | Erreur de validation |
| Email `abc` | Erreur de format |
| Expérience 21 | Hors plage |
| Nom Alice, email `alice@example.com`, expérience 3 | Validé |


## Explication

La recette démontre la séparation entre soumission et validation sans dépendance à SQL Server.

## Cas de vérification

- Quatre scénarios ont un résultat attendu écrit.
- Aucune saisie invalide n’affiche une réussite.

**Attention :** Le message « enregistré » peut être trompeur sans persistence ; préfère « validé ».

---

[[02 - Composants et interactivite/Chapitre 12 - Creer et valider des formulaires/01 - Ateliers/TP 12.06 - Livrer le formulaire Profil|Retour au TP]] · [[02 - Composants et interactivite/Chapitre 12 - Creer et valider des formulaires/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
