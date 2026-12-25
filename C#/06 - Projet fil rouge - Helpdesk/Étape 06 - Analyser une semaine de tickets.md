---
title: "Étape 06 — Analyser une semaine de tickets"
type: jalon
parcours: collections-csharp
ordre: 6
debloque_apres: 10
obligatoire: true
tags: [csharp, fil-rouge, tableaux]
---
# Étape 06 — Analyser une semaine de tickets

**À réaliser après :** [[Chapitre 10 - Travailler avec les tableaux et les matrices]].

## Le besoin

Avant d'enregistrer chaque ticket individuellement, le responsable saisit le nombre d'interventions par technicien et par jour. Cette étape enrichit le Helpdesk initial d'un **bilan hebdomadaire**.

```csharp
int[,] semaine =
{
    { 2, 1, 0, 3, 1 }, // Amina, du lundi au vendredi
    { 1, 0, 2, 1, 2 }  // Léo, du lundi au vendredi
};
string[] techniciens = { "Amina", "Léo" };
```

## À réaliser

1. Créer une méthode `static int TotalTechnicien(int[,] donnees, int ligne)` qui parcourt les jours de la ligne donnée et renvoie leur somme.
2. Afficher `Amina : 7` et `Léo : 6` en utilisant cette méthode.
3. Calculer le total général `13`.
4. Trouver le **nombre de jours où aucune intervention n'a été enregistrée par les deux techniciens**.
5. Réessayer avec une matrice à deux lignes et une seule colonne.

**Attendus :** `7`, `6`, `13` et `0` jour totalement inactif dans les données fournies.

> [!tip]- Indice facultatif
> Pour un jour donné, additionne les cases des deux lignes. Un jour n'est « totalement inactif » que si ce total est égal à zéro.

## Critères de recette

- Les deux axes sont parcourus avec `GetLength`.
- La méthode ne dépend pas d'un nombre fixe de jours.
- Le cas d'une semaine avec une seule journée est traité sans indice invalide.
- Aucune liste dynamique ou LINQ n'est utilisée.

- [ ] J'ai produit les résultats attendus et testé une matrice réduite. #suivi-csharp-collections

[[00 - Continuer le projet Helpdesk|Guide du fil rouge]] · [[Étape 07 - Gérer une file de tickets en mémoire|Étape suivante]]
