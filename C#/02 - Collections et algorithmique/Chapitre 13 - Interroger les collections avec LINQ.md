---
title: "Chapitre 13 — Interroger les collections avec LINQ"
type: cours
parcours: collections-csharp
ordre: 13
obligatoire: true
tags: [csharp, learning-by-doing, linq]
---
# Chapitre 13 — Interroger les collections avec LINQ

> [!info] Repères
> [[00 - Sommaire des collections et de l'algorithmique|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 2

**Objectif concret :** filtrer, transformer, classer, compter et regrouper des données en mémoire avec LINQ, sans dépendre d'une base SQL.

**Prérequis :** [[Chapitre 12 - Associer des données avec des dictionnaires et des ensembles]], méthodes (chapitre 07), tableaux et listes.

**À produire :** des indicateurs Helpdesk à partir de durées et de tickets simulés. Nous utiliserons des tableaux, des listes et des tuples ; les classes métier seront introduites dans la partie POO.

## 1. Qu'est-ce que LINQ ?

LINQ (*Language Integrated Query*) fournit des opérations pour interroger des collections en C#. Au lieu d'écrire systématiquement une boucle, tu peux demander « conserve les durées supérieures à 30 minutes », « trie-les », « calcule leur somme ».

Dans les projets .NET 10 avec `ImplicitUsings` activé, `System.Linq` est disponible automatiquement. Sinon, ajoute `using System.Linq;` **en haut de `Program.cs`**, avant le reste du code.

Commençons par une transformation simple :

```csharp
int[] minutes = { 10, 45, 20, 60 };
IEnumerable<int> longues = minutes.Where(duree => duree >= 30);
foreach (int duree in longues)
    Console.WriteLine(duree);
// 45
// 60
```

`Where` conserve les éléments qui satisfont une **condition**. L'expression `duree => duree >= 30` est une *lambda* : à gauche de `=>` figure un paramètre (ici une durée) et à droite l'expression évaluée pour cet élément. Elle joue le rôle d'une petite fonction sans nom, analogue à une méthode `static bool EstLongue(int duree) { return duree >= 30; }`.

`IEnumerable<int>` signifie « suite d'entiers que l'on peut parcourir ». La requête n'est pas forcément une liste créée immédiatement.

## 2. `Where` filtre, `Select` transforme

```csharp
List<int> minutes = new List<int> { 15, 40, 25, 60 };
List<int> retenues = minutes.Where(d => d >= 30).ToList();
List<int> heuresDoublees = minutes.Select(d => d * 2).ToList();
Console.WriteLine(string.Join(", ", retenues)); // 40, 60
Console.WriteLine(string.Join(", ", heuresDoublees)); // 30, 80, 50, 120
```

`Select` construit une nouvelle valeur pour chaque élément ; ici, il double le nombre. `ToList()` matérialise le résultat dans une **nouvelle liste**. La liste `minutes` est inchangée.

Pour enchaîner deux opérations :

```csharp
int[] valeurs = { 10, 40, 25, 50 };
List<int> resultat = valeurs
    .Where(v => v >= 25)
    .Select(v => v + 5)
    .ToList();
Console.WriteLine(string.Join(", ", resultat)); // 45, 30, 55
```

L'ordre compte : ici on filtre d'abord les valeurs d'origine, puis on ajoute 5 à celles qui restent.

## 3. Trier sans modifier la source

`OrderBy` et `OrderByDescending` produisent une séquence classée sans appeler `Sort()` sur la collection d'origine.

```csharp
int[] minutes = { 40, 10, 30, 10 };
List<int> decroissant = minutes.OrderByDescending(v => v).ToList();
Console.WriteLine(string.Join(", ", decroissant)); // 40, 30, 10, 10
Console.WriteLine(string.Join(", ", minutes));    // 40, 10, 30, 10
```

Nous verrons plus loin `ThenBy` pour départager des valeurs ex aequo selon un second critère.

## 4. Compter, additionner et éviter les pièges sur les données vides

```csharp
int[] minutes = { 10, 40, 30, 60 };
Console.WriteLine(minutes.Count());          // 4
Console.WriteLine(minutes.Count(x => x >= 30)); // 3
Console.WriteLine(minutes.Sum());            // 140
Console.WriteLine(minutes.Any(x => x > 50)); // True
Console.WriteLine(minutes.Average());        // 35 (avec un séparateur local éventuel)
```

- `Count()` donne la taille ; `Count(condition)` compte seulement les correspondances.
- `Sum()` additionne les éléments numériques.
- `Any(condition)` teste s'il existe **au moins un** élément conforme.
- `Average()` calcule une moyenne numérique, **mais échoue sur une séquence vide d'entiers**.

Pour une moyenne sûre :

```csharp
int[] aucuneDuree = Array.Empty<int>();
if (aucuneDuree.Any())
    Console.WriteLine(aucuneDuree.Average());
else
    Console.WriteLine("Aucune durée à moyenner");
```

`Any()` sans condition signifie simplement « contient au moins un élément ».

## 5. Exécution différée et résultat figé

Une requête `Where` se calcule lors de son parcours. Si la liste source change **avant le parcours**, le résultat change aussi. `ToList()` capture les valeurs à ce moment-là.

```csharp
List<int> source = new List<int> { 10, 40 };
IEnumerable<int> requete = source.Where(v => v >= 30);
List<int> photo = requete.ToList();
source.Add(60);
Console.WriteLine(string.Join(", ", requete)); // 40, 60
Console.WriteLine(string.Join(", ", photo));   // 40
```

Retenir cette différence évite de croire qu'une requête LINQ est toujours une copie. Ne modifie pas la source **pendant** que tu parcours une requête dessus ; modifie-la avant, ou matérialise d'abord une copie.

## 6. Associer plusieurs informations avec un tuple

Avant d'étudier les classes et les objets métier, tu peux regrouper de petites données sous forme de **tuple nommé** :

```csharp
(string Equipe, int Minutes) ticket = ("Support", 45);
Console.WriteLine(ticket.Equipe);   // Support
Console.WriteLine(ticket.Minutes); // 45
```

Une collection de tuples fonctionne de la même manière :

```csharp
List<(string Equipe, int Minutes)> tickets = new List<(string Equipe, int Minutes)>
{
    ("Support", 30),
    ("Réseau", 50),
    ("Support", 20)
};

var longs = tickets.Where(t => t.Minutes >= 30).ToList();
foreach (var ticket in longs)
    Console.WriteLine($"{ticket.Equipe} : {ticket.Minutes}");
```

Ici, `var` laisse le compilateur déterminer le type à partir de la valeur de droite. Cela n'enlève pas le typage : `ticket.Equipe` est toujours une chaîne et `ticket.Minutes` un entier.

## 7. Regrouper avec `GroupBy`

Le regroupement répond à la question « combien de temps chaque équipe a-t-elle traité ? ». `GroupBy(t => t.Equipe)` construit des groupes, chacun possédant une clé `Key` et une suite de tickets associée.

```csharp
List<(string Equipe, int Minutes)> tickets = new()
{
    ("Support", 30), ("Réseau", 50), ("Support", 20)
};

var groupes = tickets.GroupBy(t => t.Equipe);
foreach (var groupe in groupes)
{
    int total = groupe.Sum(t => t.Minutes);
    Console.WriteLine($"{groupe.Key} : {total} min ({groupe.Count()} tickets)");
}
// Support : 50 min (2 tickets)
// Réseau : 50 min (1 tickets)
```

La grammaire du dernier texte est volontairement simplifiée par l'interpolation ; dans une application réelle, on gérerait singulier/pluriel. Ne compte pas sur l'ordre des clés comme une garantie métier. Pour une sortie triée, enchaîne `.OrderBy(g => g.Key)` **avant** le `foreach`.

### Deux critères de tri avec `ThenBy`

Pour afficher d'abord les durées croissantes, puis départager les équipes à durée égale :

```csharp
var tries = tickets
    .OrderBy(t => t.Minutes)
    .ThenBy(t => t.Equipe)
    .ToList();
foreach (var t in tries)
    Console.WriteLine($"{t.Minutes} - {t.Equipe}");
// 20 - Support
// 30 - Support
// 50 - Réseau
```

Le deuxième critère sert seulement lorsque le premier renvoie un ex aequo.

## Démonstration guidée — Tableau de bord en mémoire

```csharp
List<(string Equipe, int Minutes)> tickets = new()
{
    ("Support", 20), ("Réseau", 55),
    ("Support", 40), ("Réseau", 25)
};

Console.WriteLine($"Tickets : {tickets.Count}");
Console.WriteLine($"Durée totale : {tickets.Sum(t => t.Minutes)}");

foreach (var groupe in tickets.GroupBy(t => t.Equipe).OrderBy(g => g.Key))
    Console.WriteLine($"{groupe.Key} : {groupe.Sum(t => t.Minutes)} min");
// Tickets : 4
// Durée totale : 140
// Réseau : 80 min
// Support : 60 min
```

Avant d'exécuter, calcule les résultats à la main : les deux équipes ont chacune deux tickets, mais pas les mêmes totaux.

## Ateliers — applique les notions étudiées

> [!question]- Atelier 13.1 — Sélectionner les interventions longues (guidé)
> **Consigne :** à partir des durées `{ 12, 45, 30, 65, 20 }`, conserve les valeurs supérieures ou égales à `30`, trie-les de la plus grande à la plus petite, puis affiche-les. N'altère pas le tableau source.
>
> **Attendu :** `65, 45, 30` et la source reste inchangée.
>
> > [!tip]- Indice facultatif
> > Enchaîne `Where`, `OrderByDescending` et `ToList` ; affiche avec `string.Join`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > int[] minutes = { 12, 45, 30, 65, 20 };
> > List<int> longues = minutes.Where(x => x >= 30)
> >     .OrderByDescending(x => x).ToList();
> > Console.WriteLine(string.Join(", ", longues));
> > Console.WriteLine(string.Join(", ", minutes));
> > ```
> > **Pourquoi :** `Where` retire 12 et 20 ; `OrderByDescending` classe les autres. `ToList` crée une collection séparée.

> [!question]- Atelier 13.2 — Produire des indicateurs sûrs (autonome)
> **Consigne :** pour `{ 10, 30, 50, 70 }`, affiche le nombre total, le nombre de durées strictement supérieures à 30, la somme et la moyenne. Pour un tableau vide, affiche `Aucune moyenne` à la place d'appeler `Average()`.
>
> **Attendu :** total `4` éléments, `2` longues, somme `160`, moyenne `40`, puis message sur la liste vide.
>
> > [!tip]- Indice facultatif
> > Utilise `Count()`, `Count(x => ...)`, `Sum()`, puis `Any()` avant `Average()`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > static void Indicateurs(int[] minutes)
> > {
> >     Console.WriteLine($"Nombre : {minutes.Count()}");
> >     Console.WriteLine($"Longues : {minutes.Count(x => x > 30)}");
> >     Console.WriteLine($"Somme : {minutes.Sum()}");
> >     if (minutes.Any()) Console.WriteLine($"Moyenne : {minutes.Average()}");
> >     else Console.WriteLine("Aucune moyenne");
> > }
> > Indicateurs(new[] { 10, 30, 50, 70 });
> > Indicateurs(Array.Empty<int>());
> > ```
> > **Pourquoi :** `Average` a besoin d'au moins un élément ; `Any()` empêche l'exception. `Count(x => x > 30)` exclut la durée égale à 30.

> [!question]- Atelier 13.3 — Transformer les durées en coûts (transfert)
> **Consigne :** les durées en minutes sont `{ 30, 60, 90 }`. Chaque bloc entamé de 30 minutes coûte `20` euros. Dans cet exercice, **toutes les durées sont des multiples de 30**, donc utilise `Select` pour convertir chaque durée en coût, puis calcule le total. N'introduis pas encore d'arrondi de facturation.
>
> **Attendu :** coûts `20, 40, 60`, total `120` euros.
>
> > [!tip]- Indice facultatif
> > Pour ce jeu de données, le coût unitaire vaut `(minutes / 30) * 20` ; utilise `Select` puis `Sum`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > int[] minutes = { 30, 60, 90 };
> > List<int> couts = minutes.Select(m => (m / 30) * 20).ToList();
> > Console.WriteLine(string.Join(", ", couts));
> > Console.WriteLine($"Total : {couts.Sum()} euros");
> > ```
> > **Pourquoi :** `Select` transforme chaque entrée sans la modifier ; la division entière est correcte **uniquement** grâce à la contrainte de multiples de 30. Pour d'autres durées, il faudrait définir puis expliquer une règle d'arrondi.

> [!question]- Atelier 13.4 — Regrouper les durées par équipe (autonome)
> **Consigne :** utilise une liste de tuples `(Equipe, Minutes)` : `("Support", 20)`, `("Réseau", 45)`, `("Support", 40)`, `("Réseau", 15)`, `("Matériel", 10)`. Regroupe par équipe, trie les noms d'équipe alphabétiquement et affiche pour chacune le nombre de tickets et la durée totale.
>
> **Attendu :** Matériel `1 ticket / 10 min`, Réseau `2 / 60`, Support `2 / 60`.
>
> > [!tip]- Indice facultatif
> > `GroupBy(t => t.Equipe)`, puis `OrderBy(g => g.Key)` ; pour chaque groupe, `Count()` et `Sum(t => t.Minutes)`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > List<(string Equipe, int Minutes)> tickets = new()
> > {
> >     ("Support", 20), ("Réseau", 45), ("Support", 40),
> >     ("Réseau", 15), ("Matériel", 10)
> > };
> > var groupes = tickets.GroupBy(t => t.Equipe).OrderBy(g => g.Key);
> > foreach (var groupe in groupes)
> >     Console.WriteLine($"{groupe.Key} : {groupe.Count()} / {groupe.Sum(t => t.Minutes)} min");
> > ```
> > **Pourquoi :** `GroupBy` sépare les tickets par clé ; `Sum` calcule un total par groupe et `Count()` mesure son effectif. Le tri de la clé rend l'affichage reproductible.

## À retenir

- `Where` filtre, `Select` transforme, `OrderBy` classe.
- `Count`, `Sum`, `Any`, `Average` construisent des indicateurs ; protège `Average` sur une séquence vide.
- `Where` seul peut différer son calcul ; `ToList()` capture les résultats à un instant précis.
- `GroupBy` crée des groupes, qu'on peut traiter avec `Count()` et `Sum()`.
- Un tuple fournit ici une structure temporaire simple ; la modélisation avec des classes viendra ensuite.

**Projet facultatif débloqué :** [[Projet 06 - Produire un bilan de temps par équipe]].

**Fil rouge débloqué :** [[Étape 09 - Produire les indicateurs du Helpdesk]].

## Valider le chapitre

- [ ] J'ai résolu les quatre ateliers et expliqué l'exécution différée et le regroupement. #suivi-csharp-collections

[[Chapitre 12 - Associer des données avec des dictionnaires et des ensembles|← Précédent]] · [[00 - Sommaire des collections et de l'algorithmique|Sommaire]] · [[Chapitre 14 - Résoudre des problèmes avec des algorithmes simples|Suivant →]]
