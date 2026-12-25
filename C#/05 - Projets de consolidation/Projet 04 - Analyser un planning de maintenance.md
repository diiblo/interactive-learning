---
title: "Projet 04 — Analyser un planning de maintenance"
type: consolidation
parcours: collections-csharp
ordre: 4
debloque_apres: 10
obligatoire: false
tags: [csharp, projet, tableaux]
---
# Projet 04 — Analyser un planning de maintenance

**Disponible après :** [[Chapitre 10 - Travailler avec les tableaux et les matrices]]. **Facultatif**, durée indicative : 45 à 75 minutes.

## Situation

Une équipe de support suit le nombre d'interventions réalisées par technicien et par jour. On te confie un tableau de deux lignes et quatre colonnes :

```csharp
int[,] planning =
{
    { 2, 0, 3, 1 }, // Amina, lundi à jeudi
    { 1, 2, 0, 2 }  // Léo, lundi à jeudi
};
string[] noms = { "Amina", "Léo" };
```

**Travail demandé :**

1. Afficher le nombre de jours enregistrés et le nombre de techniciens.
2. Calculer le total d'interventions pour chaque technicien, avec son nom.
3. Calculer le total général.
4. Trouver le jour le plus chargé **en totalisant les deux techniciens** ; afficher son numéro humain (1 à 4). En cas d'égalité, conserver le premier jour concerné.
5. Tester une nouvelle matrice où toutes les valeurs sont à zéro.

**Attendus :** Amina `6`, Léo `5`, total `11`, jour le plus chargé `1` avec `3` interventions (ex aequo avec le jour 3, donc le premier l’emporte).

> [!warning] Piège volontaire à éviter
> Le jour 1 et le jour 3 ont chacun trois interventions. Avec la règle « conserver le premier jour », le résultat correct est **jour 1**, pas jour 3.

## Conditions de réussite

- Toutes les cases de la matrice sont utilisées une fois dans les totaux ; aucune addition en double.
- Les dimensions sont lues avec `GetLength`, sans coder en dur le nombre de jours dans les boucles.
- L'algorithme du jour le plus chargé fonctionne aussi avec quatre jours à zéro.
- Aucune méthode LINQ ni liste dynamique n'est nécessaire.

> [!tip]- Pistes après un premier essai
> Pour trouver le jour le plus chargé, parcours chaque colonne, additionne les lignes, puis mets à jour le meilleur jour seulement lorsque le nouveau total est **strictement supérieur** à l'ancien.

## Recette personnelle

- [ ] Les totaux `6`, `5`, `11` sont obtenus.
- [ ] Le jour 1 est retenu en cas d'égalité avec le jour 3.
- [ ] Les zéros et un tableau avec une seule ligne restent gérés.
- [ ] Je sais expliquer la différence entre `GetLength(0)` et `GetLength(1)`.

**Validation facultative :**
- [ ] Projet réalisé et résultats vérifiés. #suivi-csharp-collections

[[00 - Sommaire des collections et de l'algorithmique|Retour au sommaire]]
