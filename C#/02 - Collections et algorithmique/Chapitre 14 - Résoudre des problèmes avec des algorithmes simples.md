---
title: "Chapitre 14 — Résoudre des problèmes avec des algorithmes simples"
type: cours
parcours: collections-csharp
ordre: 14
obligatoire: true
tags: [csharp, learning-by-doing, algorithmique]
---
# Chapitre 14 — Résoudre des problèmes avec des algorithmes simples

> [!info] Repères
> [[00 - Sommaire des collections et de l'algorithmique|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 2

**Objectif concret :** concevoir, vérifier et comparer plusieurs façons de rechercher ou ordonner des données.

**Prérequis :** [[Chapitre 13 - Interroger les collections avec LINQ]], boucles, conditions, tableaux et méthodes. **Aucune récursivité n'est exigée** dans cette partie.

**À produire :** des fonctions de recherche linéaire et dichotomique, puis un tri manuel pour comprendre les coûts de traitement.

## 1. Un algorithme est une procédure vérifiable

Un algorithme est une suite d'étapes finies qui transforment une entrée en résultat. Avant de coder, définis :

1. **L'entrée** (par exemple un tableau d'entiers et une valeur cherchée).
2. **La sortie** (la position de cette valeur, ou `-1` si elle n'existe pas).
3. **Les cas limites** (tableau vide, premier élément, dernier élément, valeur absente).
4. **La façon de vérifier** (calcul manuel puis essais automatisables).

Nous avons déjà utilisé des algorithmes pour calculer une somme ou compter des catégories. Ici, nous allons les comparer explicitement.

## 2. Recherche séquentielle : inspecter un élément après l'autre

Cette méthode fonctionne même si le tableau n'est pas trié.

```csharp
static int Trouver(int[] valeurs, int cible)
{
    for (int i = 0; i < valeurs.Length; i++)
    {
        if (valeurs[i] == cible)
            return i;
    }
    return -1;
}

int[] valeurs = { 42, 10, 30, 10 };
Console.WriteLine(Trouver(valeurs, 30)); // 2
Console.WriteLine(Trouver(valeurs, 10)); // 1 (première occurrence)
Console.WriteLine(Trouver(valeurs, 99)); // -1
```

`return` termine immédiatement la méthode lorsqu'une correspondance est trouvée. Si la boucle se termine, la cible est absente. Sur un tableau vide, la boucle ne s'exécute pas et la méthode renvoie `-1`.

### Coût de l'algorithme

Si le tableau comporte `n` éléments, on peut devoir effectuer jusqu'à `n` comparaisons. On note ce coût **O(n)** (« linéaire »). La notation décrit comment le travail augmente quand la taille grandit ; elle ne donne pas une durée en millisecondes.

## 3. Recherche dichotomique : éliminer la moitié des éléments

**Condition indispensable : les données doivent être triées** selon le même ordre que les comparaisons de l'algorithme.

Sur `{ 10, 20, 30, 40, 50, 60, 70 }`, rechercher `60` ne nécessite pas de parcourir toutes les cases : on compare le milieu (`40`), puis la moitié droite, et ainsi de suite.

```csharp
static int RechercheDichotomique(int[] valeursTriees, int cible)
{
    int gauche = 0;
    int droite = valeursTriees.Length - 1;

    while (gauche <= droite)
    {
        int milieu = gauche + (droite - gauche) / 2;
        if (valeursTriees[milieu] == cible)
            return milieu;
        if (valeursTriees[milieu] < cible)
            gauche = milieu + 1;
        else
            droite = milieu - 1;
    }
    return -1;
}

int[] tris = { 10, 20, 30, 40, 50, 60, 70 };
Console.WriteLine(RechercheDichotomique(tris, 60)); // 5
Console.WriteLine(RechercheDichotomique(tris, 15)); // -1
```

`gauche + (droite - gauche) / 2` donne le milieu sans additionner directement deux grands indices. Si le milieu est inférieur à la cible, toute la zone à sa gauche est écartée ; sinon, toute la zone à droite est écartée. La taille de la zone baisse rapidement : on parle de **O(log n)**.

> [!warning] Piège : les doublons
> Une recherche dichotomique peut retourner **n'importe quelle occurrence correspondante** si la valeur apparaît plusieurs fois. Cet algorithme ne promet pas la première occurrence. Si ce besoin existe, il faut adapter la méthode et son contrat.

## 4. Trier à la main pour comprendre la complexité

`Array.Sort` et `List.Sort` permettent déjà de classer des données de façon efficace. Mais reconstruire un petit tri est formateur. Le **tri par sélection** cherche la plus petite valeur restant à traiter et la place à la position courante.

```csharp
int[] nombres = { 9, 3, 7, 1 };
for (int i = 0; i < nombres.Length - 1; i++)
{
    int indiceMin = i;
    for (int j = i + 1; j < nombres.Length; j++)
        if (nombres[j] < nombres[indiceMin])
            indiceMin = j;

    int temporaire = nombres[i];
    nombres[i] = nombres[indiceMin];
    nombres[indiceMin] = temporaire;
}
Console.WriteLine(string.Join(", ", nombres)); // 1, 3, 7, 9
```

La variable `temporaire` évite de perdre une valeur pendant l'échange. Après chaque tour de la boucle extérieure, la position `i` contient la plus petite valeur restante. La boucle intérieure effectue de nombreuses comparaisons : **O(n²)**, soit un coût quadratique.

**Dans du code professionnel**, préfère généralement les fonctions de tri de la bibliothèque. Le tri manuel sert ici à comprendre la logique et à préparer le raisonnement algorithmique.

## 5. Comparer la complexité sans la confondre avec le temps réel

| Opération | Ordre de grandeur | Condition |
|---|---|---|
| Accès `tableau[i]` | O(1) | Indice connu et valide |
| Recherche séquentielle | O(n) | Aucune exigence de tri |
| Recherche dichotomique | O(log n) | Tableau déjà trié |
| Tri par sélection | O(n²) | Comparaisons répétées |
| `List<T>.Sort()` | O(n log n) | Comparateur adapté aux données |

Si tu dois effectuer **une seule recherche** dans une toute petite liste non triée, commencer par la trier peut coûter plus cher qu'une recherche simple. Choisis la solution selon la taille et l'usage, pas selon une notation isolée.

### Mettre des tests en place avec une méthode simple

Sans connaître encore de framework de tests, tu peux écrire une méthode qui affiche le résultat d'une comparaison :

```csharp
static void Verifier(string nom, int obtenu, int attendu)
{
    if (obtenu == attendu) Console.WriteLine($"OK : {nom}");
    else Console.WriteLine($"ÉCHEC : {nom} (obtenu {obtenu})");
}

Verifier("valeur trouvée", Trouver(new[] { 4, 7, 9 }, 7), 1);
Verifier("valeur absente", Trouver(new[] { 4, 7, 9 }, 2), -1);
Verifier("tableau vide", Trouver(Array.Empty<int>(), 2), -1);
```

Colle cette méthode **dans le même `Program.cs`** que `Trouver` défini plus haut. Les méthodes se placent en dehors des boucles et des autres méthodes (dans un projet utilisant des instructions de premier niveau). Plus tard, nous utiliserons un vrai framework de tests.

## Démonstration guidée — Trouver un identifiant connu

```csharp
int[] ids = { 201, 205, 210, 220, 230 };
Console.WriteLine(RechercheDichotomique(ids, 220)); // 3
Console.WriteLine(RechercheDichotomique(ids, 208)); // -1

static int RechercheDichotomique(int[] valeurs, int cible)
{
    int gauche = 0;
    int droite = valeurs.Length - 1;
    while (gauche <= droite)
    {
        int milieu = gauche + (droite - gauche) / 2;
        if (valeurs[milieu] == cible) return milieu;
        if (valeurs[milieu] < cible) gauche = milieu + 1;
        else droite = milieu - 1;
    }
    return -1;
}
```

**Question de compréhension :** qu'arriverait-il si tu remplaçais le tableau par `{ 220, 201, 205, 210, 230 }` sans trier ? La condition de validité de la méthode serait violée ; ses résultats ne seraient plus fiables.

## Ateliers — applique les notions étudiées

> [!question]- Atelier 14.1 — Trouver un identifiant dans une liste désordonnée (guidé)
> **Consigne :** écris `static int IndexPremier(int[] valeurs, int cible)` qui retourne l'indice de la **première occurrence**, ou `-1` si la cible est absente. Teste `{ 8, 3, 8, 5 }` avec `8`, puis `5`, puis `99`, et teste un tableau vide.
>
> **Attendu :** `0`, `3`, `-1`, `-1`.
>
> > [!tip]- Indice facultatif
> > Une boucle `for` de 0 à `Length - 1` s'arrête au premier `return`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > static int IndexPremier(int[] valeurs, int cible)
> > {
> >     for (int i = 0; i < valeurs.Length; i++)
> >         if (valeurs[i] == cible) return i;
> >     return -1;
> > }
> > Console.WriteLine(IndexPremier(new[] { 8, 3, 8, 5 }, 8));
> > Console.WriteLine(IndexPremier(new[] { 8, 3, 8, 5 }, 5));
> > Console.WriteLine(IndexPremier(new[] { 8, 3, 8, 5 }, 99));
> > Console.WriteLine(IndexPremier(Array.Empty<int>(), 8));
> > ```
> > **Pourquoi :** parcourir de gauche à droite et retourner aussitôt garantit la première occurrence ; le `return -1` ne s'exécute que si aucune comparaison n'a réussi.

> [!question]- Atelier 14.2 — Mettre en œuvre la dichotomie (autonome)
> **Consigne :** construis `static int ChercherTrie(int[] valeurs, int cible)` sur le principe de la dichotomie. Teste `{ 2, 4, 6, 8, 10 }` pour `8`, `5` et un tableau vide. **Le tableau fourni est déjà trié ; il n'y a pas de doublons.**
>
> **Attendu :** `3`, `-1`, `-1`.
>
> > [!tip]- Indice facultatif
> > Compare au milieu puis ajuste `gauche` ou `droite`. La boucle continue tant que `gauche <= droite`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > static int ChercherTrie(int[] valeurs, int cible)
> > {
> >     int gauche = 0, droite = valeurs.Length - 1;
> >     while (gauche <= droite)
> >     {
> >         int milieu = gauche + (droite - gauche) / 2;
> >         if (valeurs[milieu] == cible) return milieu;
> >         if (valeurs[milieu] < cible) gauche = milieu + 1;
> >         else droite = milieu - 1;
> >     }
> >     return -1;
> > }
> > Console.WriteLine(ChercherTrie(new[] { 2, 4, 6, 8, 10 }, 8));
> > Console.WriteLine(ChercherTrie(new[] { 2, 4, 6, 8, 10 }, 5));
> > Console.WriteLine(ChercherTrie(Array.Empty<int>(), 5));
> > ```
> > **Pourquoi :** chaque comparaison exclut une moitié qui ne peut pas contenir la cible. Avec un tableau vide, `droite` vaut `-1` et la boucle ne démarre pas.

> [!question]- Atelier 14.3 — Trier manuellement (transfert)
> **Consigne :** trie `{ 9, 2, 7, 2 }` dans l'ordre croissant avec le **tri par sélection** (deux boucles et une variable temporaire). Vérifie aussi un tableau à un seul élément.
>
> **Attendu :** `2, 2, 7, 9` ; le tableau `{ 5 }` reste inchangé.
>
> > [!tip]- Indice facultatif
> > À l'étape `i`, cherche le plus petit indice à partir de `i + 1`, puis échange les valeurs.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > static void TriSelection(int[] valeurs)
> > {
> >     for (int i = 0; i < valeurs.Length - 1; i++)
> >     {
> >         int min = i;
> >         for (int j = i + 1; j < valeurs.Length; j++)
> >             if (valeurs[j] < valeurs[min]) min = j;
> >         int temporaire = valeurs[i];
> >         valeurs[i] = valeurs[min];
> >         valeurs[min] = temporaire;
> >     }
> > }
> > int[] valeurs = { 9, 2, 7, 2 };
> > TriSelection(valeurs);
> > Console.WriteLine(string.Join(", ", valeurs));
> > int[] seule = { 5 };
> > TriSelection(seule);
> > Console.WriteLine(string.Join(", ", seule));
> > ```
> > **Pourquoi :** les deux occurrences de `2` sont conservées ; l'échange n'efface pas de valeur. Un tableau à un élément n'exécute aucune itération extérieure.

> [!question]- Atelier 14.4 — Choisir un algorithme adapté (raisonnement et code)
> **Consigne :** un tableau non trié `{ 42, 10, 30, 25 }` contient les identifiants de quatre tickets. Tu dois chercher `30` **une seule fois**, sans modifier l'ordre d'origine. Choisis entre recherche séquentielle et tri suivi de dichotomie. Implémente la solution choisie et justifie-la en deux phrases. Teste aussi `99`.
>
> **Attendu :** position `2`, puis `-1`. Le tableau d'origine est inchangé.
>
> > [!tip]- Indice facultatif
> > Le coût de tri est inutile si tu n'effectues qu'une recherche sur quatre éléments non ordonnés.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > int[] ids = { 42, 10, 30, 25 };
> > Console.WriteLine(IndexPremier(ids, 30));
> > Console.WriteLine(IndexPremier(ids, 99));
> >
> > static int IndexPremier(int[] valeurs, int cible)
> > {
> >     for (int i = 0; i < valeurs.Length; i++)
> >         if (valeurs[i] == cible) return i;
> >     return -1;
> > }
> > ```
> > **Pourquoi :** la recherche séquentielle fonctionne sur une liste non triée et ne modifie pas les indices. Pour une recherche unique de quatre valeurs, trier d'abord serait un travail supplémentaire inutile.

## À retenir

- Un algorithme doit avoir un contrat précis et des cas limites explicites.
- Une recherche linéaire fonctionne sans tri, avec un coût O(n).
- Une recherche dichotomique nécessite des données triées, avec un coût O(log n).
- Un tri manuel aide à comprendre les algorithmes ; en pratique, préfère généralement les méthodes de tri intégrées.
- Teste une valeur présente, une valeur absente et une collection vide.

**Fil rouge :** [[Étape 10 - Vérifier les recherches et préparer la suite orientée objet]].

## Valider le chapitre

- [ ] J'ai résolu les quatre ateliers, comparé les deux recherches et testé les collections vides. #suivi-csharp-collections

[[Chapitre 13 - Interroger les collections avec LINQ|← Précédent]] · [[00 - Sommaire des collections et de l'algorithmique|Sommaire]] · [[01 - Tableau de bord|Progression]]

> [!info] Continuer la formation complète
> Prochain chapitre : [[Chapitre 15 - Créer des classes et manipuler des objets]]. Tu peux aussi ouvrir le [[00 - Sommaire général|sommaire général]].
