---
type: corrige
parcours: blazor
chapitre: 12
partie: 2
atelier: 3
tags: [blazor, corrige, lot-04]
---
# Corrigé — TP 12.03 : Afficher les messages de validation

> **À lire après tentative :** les extraits sont une solution de référence. S'ils sont ajoutés dans une page existante, fusionne les `@code` et les directives au lieu de les dupliquer.

## Proposition de solution

```razor
<EditForm Model="@profil" FormName="profil" OnValidSubmit="Sauver">
 <DataAnnotationsValidator />
 <ValidationSummary />
 <InputText @bind-Value="profil.Nom" />
 <ValidationMessage For="@(() => profil.Nom)" />
 <InputText @bind-Value="profil.Email" />
 <ValidationMessage For="@(() => profil.Email)" />
 <InputNumber @bind-Value="profil.Experience" />
 <button type="submit">Valider</button>
</EditForm>
```

## Explication

Les composants de validation s’appuient sur les annotations du modèle.

## Cas de vérification

- Le formulaire invalide ne valide pas la sauvegarde.
- Un message explicite apparaît près du champ incorrect.

**Attention :** Mettre `ValidationMessage` avec une expression sur une propriété du modèle, pas sur une copie locale.

---

[[02 - Composants et interactivite/Chapitre 12 - Creer et valider des formulaires/01 - Ateliers/TP 12.03 - Afficher les messages de validation|Retour au TP]] · [[02 - Composants et interactivite/Chapitre 12 - Creer et valider des formulaires/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
