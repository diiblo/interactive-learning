---
title: "Étape 08 — Retrouver et identifier les tickets"
type: jalon
parcours: collections-csharp
ordre: 8
debloque_apres: 12
obligatoire: true
tags: [csharp, fil-rouge, dictionnaires]
---
# Étape 08 — Retrouver et identifier les tickets

**À réaliser après :** [[Chapitre 12 - Associer des données avec des dictionnaires et des ensembles]].

## Le besoin

Une simple file de références ne suffit plus : nous voulons **retrouver la durée prévue** grâce à un identifiant et empêcher les doublons. Nous utilisons un dictionnaire de `string` vers `int`.

```csharp
Dictionary<string, int> estimations =
    new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
estimations.Add("INC-201", 40);
estimations.Add("INC-202", 25);
```

## À réaliser

1. Créer `static bool AjouterSiAbsent(Dictionary<string, int> data, string reference, int minutes)` qui renvoie `False` lorsque la référence existe déjà et ne remplace pas son estimation.
2. Vérifier que `inc-201` est considéré comme la même référence que `INC-201`.
3. Créer `static void Consulter(Dictionary<string, int> data, string reference)` qui affiche l'estimation ou `Introuvable` avec `TryGetValue`.
4. Implémenter la clôture par `Remove` et afficher le nombre de tickets après suppression.
5. Refuser une estimation négative avant l'ajout grâce à `if` (fondamentaux, chapitre 05).

## Scénarios attendus

- Ajout de `INC-203` à 60 minutes : succès et trois références.
- Ajout de `inc-201` à 999 minutes : refus ; `INC-201` conserve 40 minutes.
- Consultation de `INC-202` : `25` minutes ; de `INC-999` : `Introuvable`.
- Clôture de `INC-203` : deux références restantes.

> [!tip]- Indice facultatif
> Dans `AjouterSiAbsent`, teste d'abord la durée et `ContainsKey`, puis utilise `Add` seulement si tout est valide. `TryGetValue` évite les lectures risquées.

## Conditions de réussite

- Même règle de casse pour ajout et recherche.
- Aucune durée d'un ticket existant n'est remplacée silencieusement.
- Aucune structure orientée objet n'est imposée.

- [ ] Ajout, doublon, estimation invalide, recherche absente et clôture testés. #suivi-csharp-collections

[[Étape 07 - Gérer une file de tickets en mémoire|← Précédente]] · [[Étape 09 - Produire les indicateurs du Helpdesk|Suivante]]
