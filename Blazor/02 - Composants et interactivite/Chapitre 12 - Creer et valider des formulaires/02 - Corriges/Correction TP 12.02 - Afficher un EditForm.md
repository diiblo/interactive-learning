---
type: corrige
parcours: blazor
chapitre: 12
partie: 2
atelier: 2
tags: [blazor, corrige, lot-04]
---
# Corrigé — TP 12.02 : Afficher un EditForm

> **À lire après tentative :** les extraits sont une solution de référence. S'ils sont ajoutés dans une page existante, fusionne les `@code` et les directives au lieu de les dupliquer.

## Proposition de solution

```razor
@page "/profil"
@using BlazorLab.Models
<EditForm Model="@profil" FormName="profil" OnValidSubmit="Sauver">
 <DataAnnotationsValidator />
 <InputText @bind-Value="profil.Nom" />
 <InputText @bind-Value="profil.Email" />
 <InputNumber @bind-Value="profil.Experience" />
 <button type="submit">Valider</button>
</EditForm>
<p>@message</p>
@code {
 private ProfilContact profil = new();
 private string message = "";
 private void Sauver() => message = "Profil enregistré";
}
```

## Explication

`InputNumber` prend en compte le type entier, `InputText` le texte et `Model` contient les valeurs.

## Cas de vérification

- Les champs affichent les valeurs de `profil`.
- Les changements sont reflétés dans le modèle.

**Attention :** Évite de mettre un formulaire HTML `<form>` à l’intérieur de `EditForm`.

---

[[02 - Composants et interactivite/Chapitre 12 - Creer et valider des formulaires/01 - Ateliers/TP 12.02 - Afficher un EditForm|Retour au TP]] · [[02 - Composants et interactivite/Chapitre 12 - Creer et valider des formulaires/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
