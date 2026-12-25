---
type: cours
parcours: blazor
partie: 4
chapitre: 19
lot: 7
tags: [blazor, cours, lot-07, formulaires]
---
# Chapitre 19 — Formulaires avancés et relations entre entités

> **Objectif :** construire un formulaire d'édition de produit avec catégorie, erreurs ciblées, contrôle métier et gestion d'un enregistrement qui a pu changer entre-temps.

**Prérequis :** chapitres 12, 17 et 18 ; Product Manager sur base SQL Server de développement ; Blazor Web App avec pages interactives côté serveur.

## 1. Séparer saisie, données et règles métier

Le formulaire présente un **DTO** (`ProduitEditModel`), pas une entité EF Core suivie par un `DbContext` long. La page se charge de l'interface, le service vérifie les règles et le dépôt crée un `DbContext` pour chaque opération.

```text
Page Produits/Edition.razor
       ↓ DTO et validation
IProduitService → IProductStore → DbContext court → SQL Server
```

Un `CategorieId` sélectionné représente une relation vers `Categorie.Id` : il faut vérifier l'existence réelle de la catégorie côté service, même si le navigateur propose une liste correcte.

## 2. Concevoir un DTO correctement validé

```csharp
using System.ComponentModel.DataAnnotations;
public sealed class ProduitEditModel
{
    public int Id { get; set; }
    [Required, StringLength(100, MinimumLength = 2)]
    public string Nom { get; set; } = "";
    [Range(typeof(decimal), "0.01", "1000000")]
    public decimal Prix { get; set; } = 1m;
    [Range(0, 100000)]
    public int Stock { get; set; }
    [Range(1, int.MaxValue, ErrorMessage = "Choisis une catégorie")]
    public int CategorieId { get; set; }
}
```

`Id = 0` peut représenter une création et `Id > 0` une modification. Les contraintes d'interface ne remplacent **jamais** la vérification côté serveur, notamment pour les IDs, prix et catégories. Un nom composé uniquement d'espaces exige une vérification métier supplémentaire après `Trim()`.

## 3. Construire le formulaire Razor

Avec les composants interactifs, place une instance de `EditForm` et les messages sous chaque champ :

```razor
@rendermode InteractiveServer
@using Microsoft.AspNetCore.Components.Forms
@using System.ComponentModel.DataAnnotations

<EditForm Model="formulaire" OnValidSubmit="EnregistrerAsync" FormName="produit-edition">
    <DataAnnotationsValidator />
    <label for="nom">Nom</label>
    <InputText id="nom" @bind-Value="formulaire.Nom" />
    <ValidationMessage For="@(() => formulaire.Nom)" />

    <label for="categorie">Catégorie</label>
    <InputSelect id="categorie" @bind-Value="formulaire.CategorieId">
        <option value="0">-- Choisir --</option>
        @foreach (var c in categories)
        {
            <option value="@c.Id">@c.Nom</option>
        }
    </InputSelect>
    <ValidationMessage For="@(() => formulaire.CategorieId)" />
    <button type="submit" disabled="@enCours">Enregistrer</button>
</EditForm>
```

Le bloc `@code` doit définir `formulaire`, `categories`, `enCours` et `EnregistrerAsync`. Une implémentation intégrable se trouve dans `90 - Ressources/Fichiers-exemples/Lot-07/Formulaires/` ; adapte le namespace à ton application.

## 4. Validation métier et messages utiles

`OnValidSubmit` exécute le traitement quand les annotations sont valides, mais pas forcément toutes les règles métier :

- Un produit dont le `Nom.Trim()` est vide est refusé.
- La catégorie doit exister au moment de la sauvegarde.
- Un produit supprimé par un autre utilisateur ne doit pas être recréé accidentellement.
- Pendant une sauvegarde, désactive le bouton pour éviter plusieurs appels rapprochés ; ajoute une protection côté service contre les doublons éventuels.

Traite les erreurs attendues en message utilisateur sans afficher une exception SQL complète. Journalise côté serveur les détails techniques.

## 5. Réagir aux changements de données

Charge la catégorie et les données de l'entité lors de l'édition. Fais une copie dans le DTO. Après succès, recharge la liste et affiche un statut. Pour une véritable édition concurrente, un jeton de concurrence SQL (`rowversion`) sera traité plus loin ; dès maintenant, vérifie l'existence de l'ID avant `SaveChangesAsync`.

## 6. Test guidé

1. Crée un produit nommé `Clavier compact`, prix `49.90`, stock `8` et catégorie existante.
2. Rafraîchis la page : les données sont conservées en SQL.
3. Essaie `Nom = " "`, catégorie `0`, prix `0` : la sauvegarde doit être refusée.
4. Modifie le stock à `5` ; vérifie la même identité (ID stable).
5. Supprime l'enregistrement dans un second onglet puis tente d'enregistrer : affiche une erreur sans recréer le produit.

**Piège :** un changement de page peut recréer le composant. Pour les données persistantes, le service / la base reste la source de vérité.

## Ateliers à réaliser

- [[04 - Applications metier/Chapitre 19 - Formulaires avances et relations entre entites/01 - Ateliers/TP 19.01 - Créer un DTO distinct de l entite|TP 19.01 — Créer un DTO distinct de l’entite]]
- [[04 - Applications metier/Chapitre 19 - Formulaires avances et relations entre entites/01 - Ateliers/TP 19.02 - Afficher une liste de categories|TP 19.02 — Afficher une liste de categories]]
- [[04 - Applications metier/Chapitre 19 - Formulaires avances et relations entre entites/01 - Ateliers/TP 19.03 - Editer un produit existant|TP 19.03 — Editer un produit existant]]
- [[04 - Applications metier/Chapitre 19 - Formulaires avances et relations entre entites/01 - Ateliers/TP 19.04 - Bloquer les doubles soumissions|TP 19.04 — Bloquer les doubles soumissions]]
- [[04 - Applications metier/Chapitre 19 - Formulaires avances et relations entre entites/01 - Ateliers/TP 19.05 - Valider une regle metier|TP 19.05 — Valider une regle metier]]
- [[04 - Applications metier/Chapitre 19 - Formulaires avances et relations entre entites/01 - Ateliers/TP 19.06 - Tester le cycle creation modification|TP 19.06 — Tester le cycle creation modification]]

## Validation

- [ ] Je peux expliquer les notions sans le corrigé.
- [ ] J’ai exécuté les manipulations dans mon propre environnement et vérifié les cas limites.
- [ ] J’ai terminé les six ateliers avant de consulter leurs corrections.
- [ ] J’ai relevé mes commandes, résultats et erreurs réels (aucun test présumé réussi).

---
[[03 - Applications connectees aux donnees/Chapitre 18 - Creer des migrations des relations et du CRUD/00 - Cours|← Chapitre 18]] · [[04 - Applications metier/Chapitre 20 - Recherche tri pagination et tableaux de bord/00 - Cours|Suivant →]] · [[01 - Tableau de bord|Tableau de bord unique]]
