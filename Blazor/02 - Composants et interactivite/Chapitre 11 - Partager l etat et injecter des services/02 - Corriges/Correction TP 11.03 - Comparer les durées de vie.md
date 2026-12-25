---
type: corrige
parcours: blazor
chapitre: 11
partie: 2
atelier: 3
tags: [blazor, corrige, lot-04]
---
# Corrigé — TP 11.03 : Comparer les durées de vie

> **À lire après tentative :** les extraits sont une solution de référence. S'ils sont ajoutés dans une page existante, fusionne les `@code` et les directives au lieu de les dupliquer.

## Proposition de solution

| Durée | Instance | Choix ici |
|---|---|---|
| Transient | Nouvelle résolution | Non : partage difficile |
| Scoped | Étendue du circuit | Oui : isolation par circuit |
| Singleton | Tous les utilisateurs du serveur | Non : risque de fuite |

```csharp
builder.Services.AddScoped<BlazorLab.Services.FavorisService>();
```

## Explication

La portée correspond aux données privées d’une interaction utilisateur.

## Cas de vérification

- Les favoris ne sont pas partagés entre deux circuits indépendants.
- Le choix de `Scoped` est justifié.

**Attention :** Les onglets et le pré-rendu peuvent créer d’autres étendues : ne transforme pas l’observation en garantie universelle.

---

[[02 - Composants et interactivite/Chapitre 11 - Partager l etat et injecter des services/01 - Ateliers/TP 11.03 - Comparer les durées de vie|Retour au TP]] · [[02 - Composants et interactivite/Chapitre 11 - Partager l etat et injecter des services/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
