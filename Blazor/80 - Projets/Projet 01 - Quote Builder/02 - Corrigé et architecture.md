# Quote Builder — Corrigé et choix techniques

## Architecture proposée

```mermaid
flowchart LR
A[Page Devis.razor] --> B[EditForm ligne et client]
A --> C[DevisService scoped]
B --> C
C --> D[Catalogue en mémoire]
C --> E[Liste de lignes]
C --> F[Totaux decimal]
```

**Modèles :** `Produit` décrit le catalogue ; `SaisieLigne` et `ClientDevis` portent les attributs de validation ; `LigneDevis` contient une ligne figée ; `TotauxDevis` expose les résultats du calcul.

**Service :** `DevisService` garde les lignes, refuse une quantité hors de l'intervalle et une référence inconnue, et calcule la remise et la TVA avec `decimal`. Son enregistrement `Scoped` évite de partager accidentellement le panier d'un utilisateur avec tous les visiteurs du serveur.

**Page :** `Devis.razor` sépare le formulaire ligne du formulaire client, utilise `OnValidSubmit` et affiche les résultats. Le service ne dépend pas de composants Razor ; le code de calcul est donc isolé.

## Fichiers de solution

Les fichiers suivants doivent être **copiés et adaptés dans le projet existant**, pas exécutés depuis Obsidian :

| Fichier | Destination |
|---|---|
| `90 - Ressources/Fichiers-exemples/Lot-04/QuoteBuilder/Models/*.cs` | `BlazorLab/Models/` |
| `90 - Ressources/Fichiers-exemples/Lot-04/QuoteBuilder/Services/DevisService.cs` | `BlazorLab/Services/` |
| `90 - Ressources/Fichiers-exemples/Lot-04/QuoteBuilder/Pages/Devis.razor` | `BlazorLab/Components/Pages/` |

Ajouter à `Program.cs`, avant `builder.Build()` :

```csharp
builder.Services.AddScoped<BlazorLab.Services.DevisService>();
```

Ajouter la navigation dans `Components/Layout/NavMenu.razor` :

```razor
<NavLink href="/devis">Quote Builder</NavLink>
```

## Calcul de référence

Pour **2 Audits à 90 €**, **1 Support à 40 €**, remise **10 %** et TVA fictive **20 %** :

- Sous-total HT : `2 × 90 + 1 × 40 = 220,00 €`.
- Remise : `220 × 10 % = 22,00 €`.
- Total HT après remise : `198,00 €`.
- TVA : `198 × 20 % = 39,60 €`.
- Total TTC : **237,60 €**.

Le service impose la remise avant TVA, puis arrondit les montants à 2 décimales. **TVA fictive à visée d'apprentissage uniquement.**

## Ce que la correction ne couvre pas

Pas de facture réglementaire, pas de PDF, pas de paiement, pas d'identité réelle, pas de sauvegarde entre les circuits. Les chapitres suivants traiteront d'autres responsabilités techniques.

[[80 - Projets/Projet 01 - Quote Builder/00 - Présentation|Sujet]] · [[80 - Projets/Projet 01 - Quote Builder/03 - Recette du projet|Recette]] · [[01 - Tableau de bord|Tableau de bord]]
