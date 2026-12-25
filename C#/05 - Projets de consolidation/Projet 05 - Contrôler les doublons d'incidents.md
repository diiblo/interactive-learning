---
title: "Projet 05 — Contrôler les doublons d'incidents"
type: consolidation
parcours: collections-csharp
ordre: 5
debloque_apres: 12
obligatoire: false
tags: [csharp, projet, dictionnaires]
---
# Projet 05 — Contrôler les doublons d'incidents

**Accessible après :** [[Chapitre 12 - Associer des données avec des dictionnaires et des ensembles]]. **Facultatif**, 50 à 80 minutes.

## Contexte métier

Ton équipe reçoit des références d'incidents et leur durée de traitement. Certaines références reviennent sous une casse différente : ce sont des doublons, pas de nouveaux tickets.

```csharp
string[] references = { "INC-101", "INC-102", "inc-101", "INC-103", "INC-102" };
int[] minutes = { 20, 35, 999, 45, 888 };
```

## Cahier des charges

1. Créer un `Dictionary<string, int>` utilisant `StringComparer.OrdinalIgnoreCase`.
2. Parcourir les deux tableaux, de même longueur dans cet exercice. Pour chaque position, **insérer la paire uniquement si la référence est nouvelle** ; sinon incrémenter un compteur de doublons.
3. Afficher le nombre de tickets distincts et le nombre de doublons refusés.
4. Lire une référence au clavier et retourner la durée, ou `Introuvable`, à l'aide de `TryGetValue`.
5. Mettre volontairement à jour `INC-102` à 40 minutes **sans créer une deuxième entrée**.

**Attendu :** trois tickets, deux doublons. Les durées enregistrées initialement sont 20, 35 et 45 ; après mise à jour, `INC-102` vaut 40. Les valeurs 999 et 888 ne doivent jamais remplacer les originales.

> [!tip]- Piste facultative
> `ContainsKey` répond au besoin d'unicité pendant l'import. L'indexeur en écriture sert à la mise à jour intentionnelle ; `TryGetValue` garantit une lecture sûre.

## Recette

- Rechercher `inc-101` et `INC-101` : même résultat 20.
- Rechercher `INC-999` : `Introuvable`, sans exception.
- Vérifier que le compteur de doublons est bien `2`, et non `1`.
- Réinitialiser le dictionnaire avant un second test afin d'éviter que le premier essai modifie les résultats.

- [ ] Projet réalisé, valeurs et doublons vérifiés. #suivi-csharp-collections

[[00 - Sommaire des collections et de l'algorithmique|Sommaire]]
