---
title: "Projet 06 — Produire un bilan de temps par équipe"
type: consolidation
parcours: collections-csharp
ordre: 6
debloque_apres: 13
obligatoire: false
tags: [csharp, projet, linq]
---
# Projet 06 — Produire un bilan de temps par équipe

**Accessible après :** [[Chapitre 13 - Interroger les collections avec LINQ]]. **Facultatif**, 50 à 80 minutes.

## Contexte métier

Le responsable Helpdesk veut un bilan des durées par équipe, sans base de données ni classes métier. Utilise les tuples appris au chapitre 13 :

```csharp
List<(string Equipe, int Minutes)> tickets = new()
{
    ("Support", 30), ("Réseau", 45), ("Support", 20),
    ("Matériel", 35), ("Réseau", 15), ("Support", 10)
};
```

## Cahier des charges

1. Afficher le nombre total de tickets et la somme des minutes.
2. Extraire les durées **strictement supérieures à 30**.
3. Regrouper par équipe, classer les groupes par nom et afficher effectif et durée totale.
4. Afficher les durées décroissantes **sans modifier la collection d'origine**.
5. Tester avec une liste vide : afficher `Aucun ticket` et ne jamais appeler `Average()` sur une liste vide.

**Attendus :** 6 tickets, 155 minutes ; longues 45 et 35 ; Matériel `1 / 35`, Réseau `2 / 60`, Support `3 / 60` ; tri décroissant `45, 35, 30, 20, 15, 10`.

> [!tip]- Piste facultative
> Utilise `Where`, `GroupBy`, `OrderBy`, `Count`, `Sum` et `OrderByDescending`, tous enseignés au chapitre 13. Une requête `ToList()` séparée laisse la source inchangée.

## Critères de réussite

- Les effectifs des groupes s'additionnent bien à six.
- Les durées des groupes s'additionnent à 155.
- Le tableau de sortie est stable d'un essai à l'autre grâce au tri par nom.
- La liste vide ne génère aucune exception.

- [ ] Projet réalisé et résultats comparés aux valeurs attendues. #suivi-csharp-collections

[[00 - Sommaire des collections et de l'algorithmique|Sommaire]]
