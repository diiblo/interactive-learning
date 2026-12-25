---
title: "Chapitre 10 — Travailler avec les tableaux et les matrices"
type: cours
parcours: collections-csharp
ordre: 10
obligatoire: true
tags: [csharp, learning-by-doing, tableaux]
---
# Chapitre 10 — Travailler avec les tableaux et les matrices

> [!info] Repères
> [[00 - Sommaire des collections et de l'algorithmique|Sommaire de la partie]] · [[01 - Tableau de bord|Progression]] · Partie 2 — Collections et algorithmique

**Objectif concret :** mémoriser plusieurs valeurs, les parcourir et calculer des statistiques sans dépasser leurs indices.

**Prérequis :** chapitres 01 à 09 des fondamentaux, notamment les variables, `if`, `for`, `foreach` (introduit ici), les méthodes et les calculs. Aucun objet métier ni bibliothèque LINQ n'est nécessaire.

**À produire :** un programme console qui analyse les durées de cinq interventions et un tableau de planning par technicien.

## 1. Pourquoi un tableau ?

Auparavant, tu pouvais écrire `int temps1 = 30;`, `int temps2 = 45;`, etc. Cela devient fastidieux dès qu'il y a beaucoup de données. Un **tableau** réunit des éléments de même type sous un nom unique ; sa longueur est fixée à la création.

```csharp
int[] minutes = { 30, 45, 20, 60, 35 };
Console.WriteLine(minutes[0]); // 30 : premier élément
Console.WriteLine(minutes[4]); // 35 : dernier élément
Console.WriteLine(minutes.Length); // 5
```

La première case porte l'indice `0`, et la dernière l'indice `Length - 1`. `minutes[5]` est hors limites et provoque une `IndexOutOfRangeException`.

Tu peux modifier une case, mais pas allonger ce tableau :

```csharp
minutes[2] = 25;
Console.WriteLine(minutes[2]); // 25
```

### Créer un tableau vide ou prérempli

```csharp
int[] capacites = new int[3]; // trois zéros
string[] equipes = { "Amina", "Léo", "Nora" };
Console.WriteLine(capacites[1]); // 0
Console.WriteLine(equipes[2]);   // Nora
```

Un tableau d'entiers neuf contient des `0`. Un tableau de chaînes neuf contient des références nulles tant qu'aucune valeur n'a été affectée : ne suppose donc pas que chaque case contient déjà une chaîne utilisable.

## 2. Parcourir sans se tromper

Une boucle `for` convient lorsque l'indice sert à afficher un numéro ou à modifier une case.

```csharp
int[] minutes = { 30, 45, 20 };
for (int i = 0; i < minutes.Length; i++)
{
    Console.WriteLine($"Ticket {i + 1} : {minutes[i]} min");
}
// Ticket 1 : 30 min
// Ticket 2 : 45 min
// Ticket 3 : 20 min
```

La condition `i < minutes.Length` exclut le premier indice invalide. Lorsque l'indice n'est pas utile, `foreach` donne directement chaque élément :

```csharp
int total = 0;
foreach (int duree in minutes)
{
    total += duree;
}
Console.WriteLine(total); // 95
```

La variable `duree` représente la **valeur**, pas sa position. Pour remplacer un élément du tableau, passe plutôt par `minutes[i]`.

## 3. Calculer une moyenne et gérer les valeurs extrêmes

Pour une moyenne, nous additionnons puis divisons par la quantité de données. Il faut **éviter la division par zéro** lorsqu'il n'existe aucune valeur.

```csharp
int[] minutes = { 30, 45, 20, 60, 35 };
int somme = 0;
foreach (int valeur in minutes)
    somme += valeur;

if (minutes.Length == 0)
    Console.WriteLine("Aucune durée");
else
    Console.WriteLine($"Moyenne : {(double)somme / minutes.Length:F1} min");
// Moyenne : 38.0 min (le séparateur décimal peut varier selon la culture)
```

`(double)somme` évite la division entière : sans cette conversion, `5 / 2` vaudrait `2` au lieu de `2.5`.

Pour trouver un maximum, ne pars pas systématiquement de zéro : si les valeurs peuvent être négatives, ce serait une erreur. Initialise à la **première valeur**, uniquement après avoir vérifié que le tableau n'est pas vide.

```csharp
int[] ecarts = { -7, -2, -9 };
if (ecarts.Length > 0)
{
    int maximum = ecarts[0];
    foreach (int valeur in ecarts)
    {
        if (valeur > maximum) maximum = valeur;
    }
    Console.WriteLine(maximum); // -2
}
```

## 4. Tableau à deux dimensions : lignes et colonnes

Un planning avec **techniciens en lignes** et **jours en colonnes** se représente avec un tableau `int[,]`. Ce n'est pas la même chose qu'un tableau à une dimension.

```csharp
int[,] planning =
{
    { 2, 1, 0 }, // technicien 0, lundi à mercredi
    { 1, 3, 2 }  // technicien 1, lundi à mercredi
};
Console.WriteLine(planning[1, 1]); // 3
Console.WriteLine(planning.GetLength(0)); // 2 lignes
Console.WriteLine(planning.GetLength(1)); // 3 colonnes
```

Pour totaliser chaque ligne, tu dois imbriquer deux boucles, sans confondre leurs indices.

```csharp
for (int t = 0; t < planning.GetLength(0); t++)
{
    int total = 0;
    for (int jour = 0; jour < planning.GetLength(1); jour++)
        total += planning[t, jour];
    Console.WriteLine($"Technicien {t + 1} : {total}");
}
// Technicien 1 : 3
// Technicien 2 : 6
```

> [!note]- Approfondissement facultatif — Trois dimensions
> La syntaxe `int[,,] cube = new int[2, 3, 4];` représente trois axes. On utilise `cube[a, b, c]`, et `GetLength(2)` donne la longueur du troisième axe. Nous n'en avons pas besoin pour les ateliers obligatoires : maîtriser deux dimensions d'abord.

## 5. Modéliser une absence sans la confondre avec zéro

`int?` désigne un entier **nullable**, c'est-à-dire qui peut être absent. `null` est une absence ; le nombre `0` est bien une valeur.

```csharp
int?[] durees = { 30, null, 0, 45 };
int somme = 0;
int nombre = 0;
foreach (int? valeur in durees)
{
    if (valeur.HasValue)
    {
        somme += valeur.Value;
        nombre++;
    }
}
Console.WriteLine(nombre); // 3 : le zéro compte
Console.WriteLine(somme);  // 75
```

Lis `.Value` **seulement** après avoir vérifié `HasValue` : l'utiliser sur `null` déclenche une exception.

## Démonstration guidée — Contrôler une semaine d'interventions

```csharp
int[,] interventions =
{
    { 2, 0, 1, 3, 1 },
    { 1, 2, 0, 1, 2 }
};

int totalGeneral = 0;
for (int technicien = 0; technicien < interventions.GetLength(0); technicien++)
{
    int totalTechnicien = 0;
    for (int jour = 0; jour < interventions.GetLength(1); jour++)
        totalTechnicien += interventions[technicien, jour];
    totalGeneral += totalTechnicien;
    Console.WriteLine($"Technicien {technicien + 1} : {totalTechnicien}");
}
Console.WriteLine($"Total : {totalGeneral}");
// Technicien 1 : 7
// Technicien 2 : 6
// Total : 13
```

Essaie d'expliquer pourquoi chaque cellule n'est lue qu'une seule fois. Modifie une valeur et prédis les trois résultats avant d'exécuter.

## Ateliers — applique les notions étudiées

> [!question]- Atelier 10.1 — Total et moyenne des durées (guidé)
> **Consigne :** avec `{ 20, 30, 25, 45 }`, calcule le total et la moyenne en minutes. Utilise une boucle ; ne recours pas à LINQ. Teste ensuite un tableau vide : affiche `Aucune intervention` au lieu de diviser par zéro.
>
> **Résultats attendus :** total `120`, moyenne `30`, et le message demandé pour le tableau vide.
>
> > [!tip]- Indice facultatif
> > Additionne les éléments avec `foreach`. Avant la moyenne, teste `Length == 0`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > int[] durees = { 20, 30, 25, 45 };
> > int somme = 0;
> > foreach (int duree in durees) somme += duree;
> > if (durees.Length == 0)
> >     Console.WriteLine("Aucune intervention");
> > else
> > {
> >     Console.WriteLine($"Total : {somme}");
> >     Console.WriteLine($"Moyenne : {(double)somme / durees.Length:F1}");
> > }
> > ```
> > **Pourquoi :** la longueur donne le nombre d'observations ; le test protège la division. Avec `Array.Empty<int>()` à la place des données, le message s'affiche. La syntaxe `Array.Empty<int>()` fournit ici seulement un tableau vide pour le test.

> [!question]- Atelier 10.2 — Trouver la durée la plus longue (autonome)
> **Consigne :** avec `{ 25, 75, 40, 60 }`, affiche la plus grande durée à l'aide d'une boucle et d'une variable `maximum`. Sur un tableau vide, affiche `Aucune durée`. Teste aussi `{ -8, -3, -12 }`.
>
> **Résultats attendus :** `75`, `Aucune durée`, puis `-3`.
>
> > [!tip]- Indice facultatif
> > Vérifie la longueur avant d'initialiser `maximum` avec l'élément d'indice 0.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > static void AfficherMaximum(int[] valeurs)
> > {
> >     if (valeurs.Length == 0)
> >     {
> >         Console.WriteLine("Aucune durée");
> >         return;
> >     }
> >     int maximum = valeurs[0];
> >     foreach (int valeur in valeurs)
> >         if (valeur > maximum) maximum = valeur;
> >     Console.WriteLine(maximum);
> > }
> > AfficherMaximum(new[] { 25, 75, 40, 60 });
> > AfficherMaximum(Array.Empty<int>());
> > AfficherMaximum(new[] { -8, -3, -12 });
> > ```
> > **Pourquoi :** prendre le premier élément permet de traiter même des valeurs toutes négatives ; le test vide évite un accès invalide.

> [!question]- Atelier 10.3 — Planning sur deux dimensions (autonome)
> **Consigne :** le tableau représente deux techniciens sur trois jours : `{ { 2, 1, 0 }, { 3, 0, 2 } }`. Affiche le nombre d'interventions de chaque technicien et le total général en parcourant la matrice avec deux boucles.
>
> **Résultats attendus :** `3`, `5` et total `8`.
>
> > [!tip]- Indice facultatif
> > `GetLength(0)` parcourt les techniciens ; `GetLength(1)` parcourt les jours. Remets à zéro le total individuel à chaque nouvelle ligne.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > int[,] planning = { { 2, 1, 0 }, { 3, 0, 2 } };
> > int general = 0;
> > for (int t = 0; t < planning.GetLength(0); t++)
> > {
> >     int individuel = 0;
> >     for (int j = 0; j < planning.GetLength(1); j++)
> >         individuel += planning[t, j];
> >     general += individuel;
> >     Console.WriteLine($"Technicien {t + 1} : {individuel}");
> > }
> > Console.WriteLine($"Total : {general}");
> > ```
> > **Pourquoi :** chaque ligne est additionnée exactement une fois, puis ajoutée au total général. Remplacer `GetLength(1)` par `GetLength(0)` ignorerait un jour.

> [!question]- Atelier 10.4 — Notes et absences (transfert)
> **Consigne :** avec `int?[] notes = { 12, null, 0, 18 };`, calcule la moyenne des notes présentes. Une absence ne contribue ni au total ni au nombre ; un zéro est une note valide. Si toutes les valeurs sont absentes, affiche `Aucune note`.
>
> **Résultats attendus :** moyenne `10` et message `Aucune note` pour `{ null, null }`.
>
> > [!tip]- Indice facultatif
> > Utilise `HasValue`, `Value` et un compteur ; ne divise qu'après avoir testé le compteur.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > static void AfficherMoyenne(int?[] notes)
> > {
> >     int somme = 0;
> >     int nombre = 0;
> >     foreach (int? note in notes)
> >         if (note.HasValue)
> >         {
> >             somme += note.Value;
> >             nombre++;
> >         }
> >     if (nombre == 0) Console.WriteLine("Aucune note");
> >     else Console.WriteLine((double)somme / nombre);
> > }
> > AfficherMoyenne(new int?[] { 12, null, 0, 18 });
> > AfficherMoyenne(new int?[] { null, null });
> > ```
> > **Pourquoi :** trois valeurs présentes donnent `30 / 3`, soit `10`. Le compteur et le total n'augmentent jamais pour `null`.

## À retenir

- Un tableau a une taille fixe ; le premier indice est `0`.
- `for` donne accès à l'indice ; `foreach` donne directement la valeur.
- Pour des données en lignes et colonnes, utilise `[,]` et `GetLength`.
- Une absence (`null`) n'est pas le nombre `0`.
- Avant une moyenne ou un accès à l'indice zéro, vérifie que les données existent.

**Projet facultatif débloqué :** [[Projet 04 - Analyser un planning de maintenance]].

**Fil rouge débloqué :** [[Étape 06 - Analyser une semaine de tickets]].

## Valider le chapitre

- [ ] J'ai résolu les quatre ateliers, vérifié les cas limites et expliqué mes résultats. #suivi-csharp-collections

[[00 - Sommaire des collections et de l'algorithmique|Sommaire]] · [[Chapitre 11 - Gérer une liste de taille variable|Chapitre suivant →]]
