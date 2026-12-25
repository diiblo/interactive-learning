---
title: "Étape 07 — Gérer une file de tickets en mémoire"
type: jalon
parcours: collections-csharp
ordre: 7
debloque_apres: 11
obligatoire: true
tags: [csharp, fil-rouge, listes]
---
# Étape 07 — Gérer une file de tickets en mémoire

**À réaliser après :** [[Chapitre 11 - Gérer une liste de taille variable]].

## Le besoin

Le Helpdesk commence à gérer une **file de références**. Chaque référence est une chaîne ; on ne connaît pas encore les objets métiers.

```csharp
List<string> tickets = new List<string> { "INC-201", "INC-202" };
```

## À réaliser

1. Afficher un menu console avec trois choix : **ajouter**, **clôturer**, **lister**. Prévoir une quatrième option **quitter**, en reprenant le `while` du chapitre 06.
2. Lors de l'ajout, demander une référence non vide. Dans cette étape, **les doublons sont encore autorisés** ; la prochaine étape réglera l'unicité.
3. Lors de la clôture, utiliser `Remove` et annoncer si la référence existait.
4. Afficher la liste numérotée avec `for` ; afficher `Aucun ticket` lorsque `Count` vaut zéro.
5. Garder toute l'information en mémoire ; aucune sauvegarde de fichier n'est demandée.

## Scénario de recette

Partant de `INC-201`, `INC-202` : ajouter `INC-203`, clôturer `INC-201`, puis lister. Résultat : `1 - INC-202`, `2 - INC-203`. Tenter ensuite de clôturer `INC-999` : afficher `Introuvable` sans modifier la liste.

> [!tip]- Indice facultatif
> Pour le menu, utilise `Console.ReadLine`, `if` / `else if`, et `while` déjà étudiés. `tickets.Add(...)` et `tickets.Remove(...)` sont les seules nouvelles opérations nécessaires.

## Conditions de réussite

- Une option inconnue ne ferme pas le programme ni ne plante.
- Un ticket absent ne provoque aucune exception.
- La liste vide est affichée clairement.
- Aucun dictionnaire ni classe métier n'est requis.

- [ ] Menu, ajout, clôture, liste vide et sortie testés. #suivi-csharp-collections

[[Étape 06 - Analyser une semaine de tickets|← Précédente]] · [[Étape 08 - Retrouver et identifier les tickets|Suivante]]
