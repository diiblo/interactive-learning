---
title: "Étape 09 — Produire les indicateurs du Helpdesk"
type: jalon
parcours: collections-csharp
ordre: 9
debloque_apres: 13
obligatoire: true
tags: [csharp, fil-rouge, linq]
---
# Étape 09 — Produire les indicateurs du Helpdesk

**À réaliser après :** [[Chapitre 13 - Interroger les collections avec LINQ]].

## Le besoin

Le dictionnaire permet la consultation par référence. Pour obtenir un bilan par équipe, nous travaillons temporairement avec des **tuples**, sans attendre les classes de la partie suivante.

```csharp
List<(string Equipe, int Minutes)> tickets = new()
{
    ("Support", 25), ("Réseau", 50), ("Support", 35),
    ("Matériel", 20), ("Réseau", 30)
};
```

## À réaliser

1. Afficher le nombre de tickets et leur durée totale.
2. Afficher les durées des tickets de plus de 30 minutes.
3. Regrouper les tickets par équipe ; produire pour chaque groupe le nombre de tickets et la somme des minutes, triés par nom d'équipe.
4. Pour une **liste vide**, afficher `Aucun ticket` et ne pas calculer de moyenne.
5. Expliquer en deux phrases pourquoi `ToList()` protège un résultat contre les ajouts faits **après** sa matérialisation.

**Attendus :** cinq tickets et 160 minutes. Les tickets strictement supérieurs à 30 durent `50` et `35` minutes ; Matériel `1 / 20`, Réseau `2 / 80`, Support `2 / 60`.

> [!tip]- Indice facultatif
> `tickets.GroupBy(t => t.Equipe).OrderBy(g => g.Key)` fournit des groupes triés. `g.Sum(t => t.Minutes)` calcule chaque total.

## Conditions de réussite

- Les effectifs des groupes s'additionnent à 5 ; leurs minutes s'additionnent à 160.
- Aucun appel à `Average` sur une liste vide.
- La liste source reste disponible après le calcul.

- [ ] Regroupements, totaux, absence de données et tri de sortie vérifiés. #suivi-csharp-collections

[[Étape 08 - Retrouver et identifier les tickets|← Précédente]] · [[Étape 10 - Vérifier les recherches et préparer la suite orientée objet|Suivante]]
