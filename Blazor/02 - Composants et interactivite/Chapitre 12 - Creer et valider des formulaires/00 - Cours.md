---
type: cours
parcours: blazor
chapitre: 12
partie: 2
lot: 4
tags: [blazor, cours, lot-04]
---
# Chapitre 12 — Créer et valider des formulaires

> **Objectif :** EditForm et validation DataAnnotations. **Prérequis :** CarnetDev V3 (chapitres 07–09), projet `BlazorLab`, .NET 10 et mode Interactive Server.

**Mode de travail :** lis chaque partie, teste le petit exemple puis effectue les six ateliers sans regarder leur corrigé.

## 1. Pourquoi un formulaire Blazor ?

Un formulaire métier doit recueillir une saisie **et la valider**. `EditForm` coordonne la soumission, les champs et la validation d'un modèle C#. Les composants `InputText`, `InputNumber`, `InputSelect` et `ValidationMessage` se lient aux propriétés du modèle.

Une liaison `@bind` simple ne signifie pas que les données sont correctes ; une validation explicite reste nécessaire.

## 2. Créer un modèle annoté

`Models/ProfilContact.cs` :

```csharp
using System.ComponentModel.DataAnnotations;
namespace BlazorLab.Models;

public sealed class ProfilContact
{
    [Required(ErrorMessage = "Le nom est obligatoire.")]
    [StringLength(60, MinimumLength = 2)]
    public string Nom { get; set; } = "";

    [Required, EmailAddress]
    public string Email { get; set; } = "";

    [Range(1, 20)]
    public int Experience { get; set; } = 1;
}
```

Les annotations sont du **code C#**, pas des attributs HTML. Les limites `Range` et `StringLength` servent à la validation du modèle, indépendamment de l'affichage.

## 3. Construire un EditForm interactif

Dans `Components/Pages/Profil.razor` :

```razor
@page "/profil"
@using BlazorLab.Models
<h1>Profil</h1>
<EditForm Model="@profil" OnValidSubmit="Valider" FormName="profil">
    <DataAnnotationsValidator />
    <ValidationSummary />
    <label for="nom">Nom</label>
    <InputText id="nom" @bind-Value="profil.Nom" />
    <ValidationMessage For="@(() => profil.Nom)" />
    <label for="email">Email</label>
    <InputText id="email" @bind-Value="profil.Email" />
    <ValidationMessage For="@(() => profil.Email)" />
    <label for="experience">Années</label>
    <InputNumber id="experience" @bind-Value="profil.Experience" />
    <button type="submit">Enregistrer</button>
</EditForm>
@if (enregistre) { <p role="status">Profil validé.</p> }
@code {
    private ProfilContact profil = new();
    private bool enregistre;
    private void Valider() => enregistre = true;
}
```

`OnValidSubmit` intervient après une validation réussie. `OnInvalidSubmit` peut afficher un état d'erreur général. Dans une Blazor Web App, `FormName` identifie un formulaire, particulièrement important pour la soumission statique / SSR ; nous conservons cette bonne habitude même en Interactive Server.

## 4. Afficher et comprendre les erreurs

- `DataAnnotationsValidator` raccorde les attributs `DataAnnotations` au contexte du formulaire.
- `ValidationSummary` réunit les messages.
- `ValidationMessage For` affiche les erreurs d'une propriété.
- `OnValidSubmit` est appelé uniquement pour un modèle valide.
- `OnInvalidSubmit` est appelé lorsque le modèle n'est pas valide.
- `OnSubmit` laisse au développeur le contrôle de la validation : **ne le combine pas** avec les deux autres sur le même `EditForm`.

Test recommandé : saisie vide, email incorrect, expérience hors de l'intervalle, saisie valide.

## 5. Format et règles métier

Les composants de formulaire tiennent compte des types C#. Pour des montants, utilise `decimal` plutôt que `float` ou `double` ; pour les valeurs entières, `int`. Une validation `Range` ne remplace pas une règle métier située côté serveur.

Exemple : un article ne peut pas être ajouté à un devis avec une quantité nulle. Le modèle valide la quantité ; la méthode métier recontrôle les invariants avant calcul ou persistance.

## 6. Avant Quote Builder

Le projet final de cette partie met en pratique trois acquis : chargement et feedback (chapitre 10), séparation services/état (chapitre 11), formulaires validés (chapitre 12).

**Périmètre volontaire :** application à mémoire locale, aucune facture légale, aucun paiement, aucune base SQL ni connexion à un service externe. Le projet est un apprentissage, pas un logiciel de facturation conforme à une réglementation donnée.

## Ateliers à réaliser

- [[02 - Composants et interactivite/Chapitre 12 - Creer et valider des formulaires/01 - Ateliers/TP 12.01 - Créer un modèle de formulaire|TP 12.01 — Créer un modèle de formulaire]]
- [[02 - Composants et interactivite/Chapitre 12 - Creer et valider des formulaires/01 - Ateliers/TP 12.02 - Afficher un EditForm|TP 12.02 — Afficher un EditForm]]
- [[02 - Composants et interactivite/Chapitre 12 - Creer et valider des formulaires/01 - Ateliers/TP 12.03 - Afficher les messages de validation|TP 12.03 — Afficher les messages de validation]]
- [[02 - Composants et interactivite/Chapitre 12 - Creer et valider des formulaires/01 - Ateliers/TP 12.04 - Distinguer soumission valide et invalide|TP 12.04 — Distinguer soumission valide et invalide]]
- [[02 - Composants et interactivite/Chapitre 12 - Creer et valider des formulaires/01 - Ateliers/TP 12.05 - Valider une quantité et un montant|TP 12.05 — Valider une quantité et un montant]]
- [[02 - Composants et interactivite/Chapitre 12 - Creer et valider des formulaires/01 - Ateliers/TP 12.06 - Livrer le formulaire Profil|TP 12.06 — Livrer le formulaire Profil]]

## Validation

Explique sans recopier les différences vues dans ce chapitre, compile avec `dotnet build` et conserve les preuves de ton essai. **Les snippets ne sont pas des tests exécutés automatiquement.**

---

[[02 - Composants et interactivite/Chapitre 11 - Partager l etat et injecter des services/00 - Cours|← Précédent]] · [[03 - Guide de travail|Suivant →]] · [[01 - Tableau de bord|Tableau de bord]] · [[00 - Accueil|Accueil]]
