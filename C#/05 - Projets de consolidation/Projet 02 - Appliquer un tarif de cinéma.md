---
title: "Projet de consolidation 02 — Appliquer un tarif de cinéma"
type: consolidation
parcours: fondamentaux-csharp
ordre: 502
obligatoire: false
tags: [csharp, learning-by-doing, fondamentaux]
---

# Projet de consolidation 02 — Appliquer un tarif de cinéma

> [!info] Statut : facultatif
> Accessible après [[Chapitre 05 - Décider avec les conditions et valider les saisies]]. Tu peux le faire pour consolider tes acquis sans bloquer ta progression obligatoire.

## Contexte et objectif

Une salle de cinéma veut vérifier les tarifs appliqués aux visiteurs. Tu vas écrire un petit programme qui valide une saisie et décide du prix d'entrée.

**Chapitre de déblocage :** [[Chapitre 05 - Décider avec les conditions et valider les saisies]]. **Prérequis :** lecture console, types, calculs, `TryParse`, `if`.

## Règles métier

- Moins de 12 ans : **6 €**.
- Entre 12 et 17 ans inclus : **8 €**.
- À partir de 18 ans : **11 €**.
- Un âge négatif ou supérieur à 120 est invalide.
- Une saisie non entière (ex. `abc`) est invalide.

**Consigne :** demande l'âge une seule fois ; si la saisie est valide, affiche `Tarif : X` ; sinon `Âge invalide`. Ne mets aucune boucle : elle sera enseignée dans le chapitre suivant.

## Scénarios de recette

| Entrée | Sortie attendue |
|---|---|
| `7` | `Tarif : 6` |
| `12` | `Tarif : 8` |
| `17` | `Tarif : 8` |
| `18` | `Tarif : 11` |
| `-1` | `Âge invalide` |
| `121` | `Âge invalide` |
| `abc` | `Âge invalide` |

> [!tip]- Indices facultatifs
> Vérifie d'abord la conversion **et** l'intervalle 0–120. Ensuite seulement, décide du tarif avec une deuxième chaîne `if / else if / else`.

> [!success]- Correction complète — à consulter après avoir essayé
> ```csharp
> Console.Write("Âge : ");
> string saisie = Console.ReadLine() ?? "";
>
> if (!int.TryParse(saisie, out int age) || age < 0 || age > 120)
> {
>     Console.WriteLine("Âge invalide");
> }
> else
> {
>     decimal tarif;
>     if (age < 12) tarif = 6m;
>     else if (age < 18) tarif = 8m;
>     else tarif = 11m;
>     Console.WriteLine($"Tarif : {tarif}");
> }
> ```
> `!int.TryParse` détecte une conversion impossible ; `||` complète le rejet par les bornes d'âge. Le calcul du tarif n'est exécuté que lorsque l'âge est valide.

## Critères de validation

Les sept scénarios de recette doivent donner les sorties indiquées, sans crash et sans utiliser une notion du chapitre 06.

- [ ] Projet terminé et sept scénarios vérifiés. #suivi-csharp-fondamentaux

[[00 - Sommaire des fondamentaux|Retour au sommaire]] · [[01 - Tableau de bord|Progression]]
