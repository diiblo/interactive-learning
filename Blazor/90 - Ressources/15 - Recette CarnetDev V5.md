---
type: recette
parcours: blazor
lot: 5
---
# Recette — CarnetDev après lot 05

> Cette checklist est à remplir après **test réel dans Visual Studio / .NET 10**. Aucune case n'est prévalidée.

## Installation et composants

- [ ] NuGet `Radzen.Blazor` restauré sans erreur.
- [ ] Thème visible sans supprimer le CSS CarnetDev précédent.
- [ ] Pas d’erreur JS provenant du script Radzen.
- [ ] Bouton Radzen actif sur une page Interactive Server.
- [ ] Un seul hôte `<RadzenComponents />` dans le layout.

## DataGrid et interactions

- [ ] Le catalogue affiche 4 lignes pour le chapitre 14 (jeu de données en mémoire).
- [ ] Tri, filtre, pagination et sélection vérifiés.
- [ ] Aucun retrait après fermeture ou annulation du dialogue.
- [ ] Notification affichée uniquement après suppression réussie.

## Architecture (chapitre 15)

- [ ] Les règles titre obligatoire et durée entre 1 et 600 sont appliquées par le service métier.
- [ ] La page utilise l'interface `IResourceService` plutôt que de créer un dépôt avec `new`.
- [ ] Les effets du rechargement sur l'état `Scoped` sont observés et documentés.

## Non-régression

- [ ] CarnetDev V1 à V4 et Quote Builder encore accessibles.
- [ ] Navigation clavier et zoom 200 % testés.
- [ ] Sortie de `dotnet build` archivée.

**Résultat :** date, version Radzen, machine, échecs constatés, correctifs appliqués à renseigner par l'apprenant.

[[01 - Tableau de bord|Suivi central]] · [[90 - Ressources/14 - Sources officielles - Lot 05|Références]]
