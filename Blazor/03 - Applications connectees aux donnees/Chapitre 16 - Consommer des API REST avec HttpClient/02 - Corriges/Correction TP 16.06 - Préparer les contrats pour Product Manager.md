---
type: corrige
parcours: blazor
partie: 3
chapitre: 16
lot: 6
atelier: 6
tags: [blazor, corrige, lot-06]
---
# Correction TP 16.06 — Préparer les contrats pour Product Manager

> Solution pédagogique à intégrer dans le projet existant. Ce fichier ne constitue pas une preuve de compilation ou d’exécution.

## Solution guidée

```csharp
public record ProduitApiDto(int Id, string Nom, decimal Prix, int Stock);
```
Dans le futur `ProductManager`, `Produit` sera l’entité SQL, `ProduitFormulaire` servira à saisir les données et `ProduitListe` au rendu. Chacun a une responsabilité précise.

## Justification

Un contrat externe peut évoluer autrement qu’un schéma SQL. Les exposer comme un type unique crée un couplage difficile à corriger.

## À vérifier toi-même

- Le DTO ne référence pas EF Core.
- Le service de stockage n’est pas mélangé à la page.

**Test négatif :** Ajoute un champ JSON inconnu dans un serveur fictif : explique pourquoi on ne doit pas créer immédiatement une colonne SQL.

---
[[03 - Applications connectees aux donnees/Chapitre 16 - Consommer des API REST avec HttpClient/01 - Ateliers/TP 16.06 - Préparer les contrats pour Product Manager|← Revenir au TP]] · [[03 - Applications connectees aux donnees/Chapitre 16 - Consommer des API REST avec HttpClient/00 - Cours|Cours]]
