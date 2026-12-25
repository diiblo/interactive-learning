---
type: corrige
parcours: blazor
chapitre: 12
partie: 2
atelier: 4
tags: [blazor, corrige, lot-04]
---
# Corrigé — TP 12.04 : Distinguer soumission valide et invalide

> **À lire après tentative :** les extraits sont une solution de référence. S'ils sont ajoutés dans une page existante, fusionne les `@code` et les directives au lieu de les dupliquer.

## Proposition de solution

```razor
<EditForm Model="@profil" FormName="profil"
          OnValidSubmit="Ok" OnInvalidSubmit="Ko">
 <DataAnnotationsValidator />
 <ValidationSummary />
 <InputText @bind-Value="profil.Nom" />
 <InputText @bind-Value="profil.Email" />
 <InputNumber @bind-Value="profil.Experience" />
 <button type="submit">Valider</button>
</EditForm>
<p role="status">@message</p>
@code {
 private ProfilContact profil = new();
 private string message = "";
 private void Ok() => message = "Valide";
 private void Ko() => message = "Corriger les champs";
}
```

## Explication

Le framework choisit le callback d’après l’issue de la validation.

## Cas de vérification

- Le message valide n’apparaît que pour une saisie correcte.
- La saisie invalide garde le formulaire affiché.

**Attention :** Ne confonds pas « clic sur le bouton » avec « validation réussie ».

---

[[02 - Composants et interactivite/Chapitre 12 - Creer et valider des formulaires/01 - Ateliers/TP 12.04 - Distinguer soumission valide et invalide|Retour au TP]] · [[02 - Composants et interactivite/Chapitre 12 - Creer et valider des formulaires/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
