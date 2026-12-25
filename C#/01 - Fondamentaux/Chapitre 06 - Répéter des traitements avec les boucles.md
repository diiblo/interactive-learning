---
title: "Chapitre 06 — Répéter des traitements avec les boucles"
type: cours
parcours: fondamentaux-csharp
ordre: 6
obligatoire: true
tags: [csharp, learning-by-doing, fondamentaux]
---

# Chapitre 06 — Répéter des traitements avec les boucles

> [!info] Se repérer
> [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 1 sur 4 : fondamentaux

**Objectif concret :** répéter un traitement et prouver l’arrêt d’une boucle.

**Prérequis :** [[Chapitre 05 - Décider avec les conditions et valider les saisies]]

> [!tip] Méthode de travail
> Recopie chaque démonstration dans un projet console, exécute-la et prédis son résultat. Ensuite seulement, ouvre chaque atelier. Consulte d'abord l'indice, puis le corrigé **après un véritable essai**.

## Comprendre avant de coder

### 1. Pourquoi répéter une instruction ?

Imaginons que tu doives proposer un menu jusqu'à ce qu'un technicien choisisse « Quitter ». Réécrire le même menu dix fois ne convient pas : tu ne connais pas le nombre d'actions à l'avance. Une **boucle** répète un bloc tant qu'une condition le demande.

### 2. `while` : répéter tant que la condition est vraie

```csharp
int compteur = 1;
while (compteur <= 3)
{
    Console.WriteLine($"Passage {compteur}");
    compteur++;
}
```

**Résultat :** `Passage 1`, puis `Passage 2`, puis `Passage 3`. Le test a lieu **avant** chaque passage. La variable augmente à chaque tour. Sans `compteur++`, la condition resterait vraie : ce serait une **boucle infinie**.

### 3. `for` : quand le nombre de passages est connu

```csharp
for (int numero = 1; numero <= 4; numero++)
{
    Console.WriteLine($"Ticket {numero}");
}
```

Un `for` regroupe trois éléments : l'initialisation (`int numero = 1`), la condition de poursuite (`numero <= 4`) et l'évolution (`numero++`). Son compteur est ici local à la boucle. Pour parcourir un tableau, tu utiliseras plus tard les mêmes principes, mais les tableaux ne sont introduits qu'au chapitre 10.

### 4. `do ... while` : exécuter au moins une fois

```csharp
string choix;
do
{
    Console.Write("Continuer (o/n) ? ");
    choix = Console.ReadLine() ?? "";
}
while (choix != "n");
```

Contrairement à `while`, le test arrive après le bloc. Tu es donc certain que la question sera posée au moins une fois. La comparaison est sensible à la casse : `N` ne correspond pas à `n`. Nous verrons comment uniformiser la saisie au chapitre 08.

### 5. `break` et `continue`

`break` **quitte la boucle** la plus proche ; `continue` saute la suite du tour courant et revient au test ou à l'itération suivante.

```csharp
for (int nombre = 1; nombre <= 5; nombre++)
{
    if (nombre == 3)
    {
        continue;
    }
    Console.WriteLine(nombre);
}
```

**Résultat :** 1, 2, 4, 5. L'usage de `continue` est facultatif : certaines règles sont plus lisibles avec un `if` bien organisé. N'utilise pas ces instructions pour éviter de comprendre la condition d'arrêt.

### 6. Accumuler un résultat

Une variable déclarée **avant** la boucle peut conserver un total modifié à chaque tour :

```csharp
int total = 0;
for (int numero = 1; numero <= 4; numero++)
{
    total += numero;
}
Console.WriteLine(total); // 10
```

Une **accumulation** consiste à partir de zéro puis ajouter chaque valeur exactement une fois. Pour une moyenne, il faut en plus connaître combien de valeurs ont été additionnées. Ce nombre ne doit pas être égal à zéro lorsqu'on divise.

### 7. Un menu de saisie fiable

```csharp
string choix = "";
while (choix != "0")
{
    Console.WriteLine("1 - Afficher le service");
    Console.WriteLine("0 - Quitter");
    Console.Write("Choix : ");
    choix = Console.ReadLine() ?? "";

    switch (choix)
    {
        case "1":
            Console.WriteLine("Support informatique");
            break;
        case "0":
            Console.WriteLine("Au revoir");
            break;
        default:
            Console.WriteLine("Choix inconnu");
            break;
    }
}
```

**Remarque :** le `break` du `switch` termine une branche du `switch`, pas la boucle `while`. C'est le changement de `choix` vers `"0"` qui arrête la boucle. N'essaie pas d'en déduire qu'un `break` à l'intérieur d'un `switch` quitte aussi la boucle englobante.

## Démonstration guidée — Compter des tickets traités

```csharp
int ticketsTraites = 0;
string choix = "";
while (choix != "0")
{
    Console.WriteLine("1 - Traiter un ticket");
    Console.WriteLine("2 - Voir le compteur");
    Console.WriteLine("0 - Quitter");
    Console.Write("Choix : ");
    choix = Console.ReadLine() ?? "";

    switch (choix)
    {
        case "1":
            ticketsTraites++;
            Console.WriteLine("Ticket traité.");
            break;
        case "2":
            Console.WriteLine($"Total traité : {ticketsTraites}");
            break;
        case "0":
            Console.WriteLine("Fin du service.");
            break;
        default:
            Console.WriteLine("Commande inconnue.");
            break;
    }
}
```

**Test de recette :** entre `2`, `1`, `1`, `2`, `0` : la première consultation affiche 0, la seconde affiche 2, le programme se termine après `0`. Aucune liste de tickets n'est conservée : ce chapitre enseigne le **compteur**, pas encore les collections.

## Ateliers — à faire dans l'ordre

> [!question]- Atelier 06.1 — Produire une numérotation
> **Objectif :** parcourir un intervalle avec `for`.
>
> **Consigne :** affiche `Intervention 1` à `Intervention 5`, une fois chacune.
>
> **Attendu :** exactement cinq lignes, numérotées de 1 à 5.
>
> > [!tip]- Indice
> > Le compteur commence à 1 et la condition inclut la borne 5.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > for (int numero = 1; numero <= 5; numero++)
> > {
> >     Console.WriteLine($"Intervention {numero}");
> > }
> > ```
> > Le compteur démarre à 1, atteint 5 puis devient 6 ; la condition `<= 5` s'arrête alors.

> [!question]- Atelier 06.2 — Additionner des durées fixes
> **Objectif :** maîtriser l'accumulation.
>
> **Consigne :** calcule la somme des durées 1, 2, 3 et 4 heures en utilisant une boucle `for` et un accumulateur ; affiche le total final.
>
> **Attendu :** 10 heures.
>
> > [!tip]- Indice
> > Initialiser le total **avant** la boucle ; l'augmenter à chaque tour.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > int totalHeures = 0;
> > for (int duree = 1; duree <= 4; duree++)
> > {
> >     totalHeures += duree;
> > }
> > Console.WriteLine($"Total : {totalHeures} heures");
> > ```
> > Le total parcourt 1, 3, 6, 10. S'il était déclaré **dans** la boucle, il serait réinitialisé à chaque passage.

> [!question]- Atelier 06.3 — Compter les entrées jusqu'à l'arrêt
> **Objectif :** créer une condition d'arrêt fiable.
>
> **Consigne :** demande plusieurs références de ticket au clavier. Compte chaque référence saisie ; lorsque la réponse est exactement `STOP`, arrête et affiche le nombre de tickets saisis, sans compter `STOP` lui-même.
>
> **Tests :** `STOP` immédiatement → 0 ; `A1`, `B2`, `STOP` → 2.
>
> > [!tip]- Indice
> > Lis une réponse dans une boucle et n'augmente le compteur que si elle est différente de `STOP`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > int nombre = 0;
> > string reference = "";
> > while (reference != "STOP")
> > {
> >     Console.Write("Référence (STOP pour finir) : ");
> >     reference = Console.ReadLine() ?? "";
> >     if (reference != "STOP")
> >     {
> >         nombre++;
> >     }
> > }
> > Console.WriteLine($"Tickets saisis : {nombre}");
> > ```
> > La condition protège l'accumulation : le signal d'arrêt n'est pas comptabilisé. Ici, une entrée vide compte comme une référence ; son rejet exigerait une règle supplémentaire explicitement définie.

> [!question]- Atelier 06.4 — Menu de diagnostic
> **Objectif :** combiner une boucle et le `switch` déjà vu.
>
> **Consigne :** crée un menu répétitif `1 - Réseau`, `2 - Poste`, `0 - Quitter`. Pour 1 et 2, affiche la catégorie correspondante. Pour une autre entrée, affiche `Choix inconnu`. Ne termine que sur `0`.
>
> **Tests :** `9`, `1`, `2`, `0` → inconnu, Réseau, Poste, arrêt.
>
> > [!tip]- Indice
> > Utilise `while (choix != "0")` et `switch (choix)` comme dans la démonstration.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > string choix = "";
> > while (choix != "0")
> > {
> >     Console.WriteLine("1 - Réseau | 2 - Poste | 0 - Quitter");
> >     choix = Console.ReadLine() ?? "";
> >     switch (choix)
> >     {
> >         case "1": Console.WriteLine("Réseau"); break;
> >         case "2": Console.WriteLine("Poste"); break;
> >         case "0": Console.WriteLine("Arrêt"); break;
> >         default: Console.WriteLine("Choix inconnu"); break;
> >     }
> > }
> > ```
> > La variable `choix` est modifiée à chaque tour. Après `0`, le `while` se termine naturellement au test suivant.

## Retenir et valider

Tu sais distinguer les trois formes de boucle, prouver leur fin et utiliser un compteur ou un accumulateur.

- [ ] J'ai testé les quatre ateliers, notamment l'arrêt immédiat et les commandes invalides. #suivi-csharp-fondamentaux

## Travaux désormais accessibles

- **Fil rouge :** [[Étape 03 - Piloter un menu Helpdesk]]

---

**Navigation :** [[00 - Sommaire des fondamentaux|Sommaire]] · [[Chapitre 05 - Décider avec les conditions et valider les saisies|← Chapitre précédent]] · [[01 - Tableau de bord|Suivi]] · [[Chapitre 07 - Créer des méthodes et découper un programme|Chapitre suivant →]]
