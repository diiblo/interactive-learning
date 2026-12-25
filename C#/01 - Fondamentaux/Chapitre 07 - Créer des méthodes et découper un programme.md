---
title: "Chapitre 07 — Créer des méthodes et découper un programme"
type: cours
parcours: fondamentaux-csharp
ordre: 7
obligatoire: true
tags: [csharp, learning-by-doing, fondamentaux]
---

# Chapitre 07 — Créer des méthodes et découper un programme

> [!info] Se repérer
> [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 1 sur 4 : fondamentaux

**Objectif concret :** regrouper des traitements réutilisables dans des méthodes.

**Prérequis :** [[Chapitre 06 - Répéter des traitements avec les boucles]]

> [!tip] Méthode de travail
> Recopie chaque démonstration dans un projet console, exécute-la et prédis son résultat. Ensuite seulement, ouvre chaque atelier. Consulte d'abord l'indice, puis le corrigé **après un véritable essai**.

## Comprendre avant de coder

### 1. Pourquoi extraire une méthode ?

Imagine un programme qui calcule le même montant dans trois endroits. Si la formule change, tu risques d'en corriger un seul. Une **méthode** regroupe un traitement sous un nom précis, avec des données en entrée (**paramètres**) et éventuellement un résultat en sortie (**valeur de retour**).

L'appel est une demande de travail. Tu utilisais déjà `Console.WriteLine` et `int.TryParse` : ce sont des méthodes fournies par .NET. Ici, tu vas **écrire tes propres méthodes**.

Dans nos programmes console à **instructions de premier niveau**, tu peux ajouter des *fonctions locales* après les instructions. Elles s'utilisent comme ceci :

```csharp
int resultat = Doubler(6);
Console.WriteLine(resultat); // 12

static int Doubler(int valeur)
{
    return valeur * 2;
}
```

`static` indique ici que cette fonction ne dépend d'aucune variable extérieure capturée. `int` devant `Doubler` décrit le type **renvoyé** ; `int valeur` est un paramètre ; `return` renvoie le résultat à l'appelant.

### 2. Paramètres, arguments et retour

```csharp
decimal total = CalculerCout(3, 35m);
Console.WriteLine(total); // 105

static decimal CalculerCout(int heures, decimal tarifHoraire)
{
    decimal montant = heures * tarifHoraire;
    return montant;
}
```

Les **arguments** sont les valeurs `3` et `35m` lors de l'appel. Les **paramètres** sont les noms `heures` et `tarifHoraire` dans la définition. Leur ordre et leurs types doivent correspondre. Une méthode qui annonce `decimal` doit renvoyer une valeur compatible avec `decimal`.

### 3. Une méthode qui ne retourne aucune valeur : `void`

```csharp
AfficherEnTete();
Console.WriteLine("Liste des interventions");

static void AfficherEnTete()
{
    Console.WriteLine("=== Support informatique ===");
}
```

`void` signifie que la méthode ne retourne **pas de résultat** à affecter. Elle peut effectuer une action, comme un affichage. Compare : `AfficherEnTete()` produit un effet ; `CalculerCout()` produit une valeur réutilisable.

### 4. Une responsabilité par méthode

Une méthode facile à comprendre réalise une tâche identifiable. Compare :

- `LireNombrePositif()` s'occupe de la saisie et de sa validation ;
- `CalculerCout()` s'occupe d'une règle de calcul ;
- `AfficherResultat()` s'occupe de l'affichage.

Cette séparation évite de mélanger règles métier et interactions console. Pour les premiers exercices, tu recevras parfois des valeurs directement dans les appels : cela permet de tester les calculs sans dépendre du clavier.

```csharp
Console.WriteLine(CalculerTotal(2, 30m, 15m)); // 75

static decimal CalculerTotal(int heures, decimal tarif, decimal deplacement)
{
    return heures * tarif + deplacement;
}
```

**Test de limite :** `CalculerTotal(0, 30m, 15m)` donne 15. La présence du forfait de déplacement est une règle de l'énoncé, pas une erreur de code.

### 5. La portée des variables

```csharp
int valeur = 4;
Console.WriteLine(Carre(valeur)); // 16
Console.WriteLine(valeur);        // 4

static int Carre(int nombre)
{
    int resultat = nombre * nombre;
    return resultat;
}
```

`nombre` et `resultat` sont **locaux** à `Carre` : ils ne sont pas accessibles depuis le reste du programme. Passer un entier en argument ne modifie pas automatiquement la variable d'origine. Le mot-clé `static` de nos fonctions locales nous aide à rendre explicites les données nécessaires : elles sont transmises en paramètres, pas prises implicitement ailleurs.

### 6. Décomposer sans multiplier inutilement les méthodes

Il n'est pas nécessaire de créer une méthode pour chaque ligne. Crée-en une si la tâche porte un nom clair, est réutilisée, mérite d'être testée isolément ou contient une règle métier autonome.

**Convention pour cette partie :** les exemples de méthodes sont placés **après** les instructions du programme dans le même `Program.cs`. Tu peux copier chaque exemple comme un fichier complet. Plus tard, la programmation orientée objet introduira les méthodes attachées à des classes.

## Démonstration guidée — Calculer et présenter un devis

```csharp
int heures = 2;
decimal tarifHoraire = 45m;
decimal forfait = 20m;

decimal montant = CalculerCout(heures, tarifHoraire, forfait);
AfficherDevis(heures, montant);

static decimal CalculerCout(int heures, decimal tarif, decimal forfait)
{
    return heures * tarif + forfait;
}

static void AfficherDevis(int heures, decimal cout)
{
    Console.WriteLine($"Durée : {heures} h");
    Console.WriteLine($"Montant : {cout}");
}
```

**Résultat numérique :** 2 heures, 110 de montant. Modifie seulement l'appel : `CalculerCout(0, 45m, 20m)` renvoie 20. Aucun test par saisie n'est nécessaire pour éprouver la formule.

## Ateliers — à faire dans l'ordre

> [!question]- Atelier 07.1 — Convertir des minutes
> **Objectif :** écrire une fonction à paramètre et résultat.
>
> **Consigne :** écris `static int ConvertirEnSecondes(int minutes)` qui renvoie le nombre de secondes. Appelle-la avec 3 puis 0.
>
> **Attendu :** 180 puis 0.
>
> > [!tip]- Indice
> > La fonction doit renvoyer `minutes * 60` ; ne fais pas l'affichage à sa place.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > Console.WriteLine(ConvertirEnSecondes(3));
> > Console.WriteLine(ConvertirEnSecondes(0));
> >
> > static int ConvertirEnSecondes(int minutes)
> > {
> >     return minutes * 60;
> > }
> > ```
> > La méthode ne lit pas le clavier : elle transforme son paramètre en résultat. Elle est donc simple à retester avec plusieurs arguments.

> [!question]- Atelier 07.2 — Isoler une règle de priorité
> **Objectif :** combiner méthodes et conditions déjà enseignées.
>
> **Consigne :** écris `static string DeterminerPriorite(bool serviceArrete, bool impactMultiple)` qui renvoie `P1` si les deux sont vrais, `P2` si un seul est vrai, `P3` sinon. Teste les quatre combinaisons.
>
> **Attendu :** P1, P2, P2, P3 dans l'ordre des cas (`true,true`), (`true,false`), (`false,true`), (`false,false`).
>
> > [!tip]- Indice
> > Le `if / else if / else` du chapitre 05 peut renvoyer une chaîne au lieu de l'afficher.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > Console.WriteLine(DeterminerPriorite(true, true));
> > Console.WriteLine(DeterminerPriorite(true, false));
> > Console.WriteLine(DeterminerPriorite(false, true));
> > Console.WriteLine(DeterminerPriorite(false, false));
> >
> > static string DeterminerPriorite(bool serviceArrete, bool impactMultiple)
> > {
> >     if (serviceArrete && impactMultiple) return "P1";
> >     if (serviceArrete || impactMultiple) return "P2";
> >     return "P3";
> > }
> > ```
> > Chaque `return` quitte la méthode dès que le cas est connu. Le dernier `return` traite uniquement le cas où aucun critère n'est vrai.

> [!question]- Atelier 07.3 — Séparer calcul et affichage
> **Objectif :** distinguer méthode fonctionnelle et méthode `void`.
>
> **Consigne :** crée `static decimal AppliquerRemise(decimal prix, decimal taux)` et `static void AfficherPrix(decimal prix)`. Appelle les deux avec 100 et 0,10 pour afficher le montant remisé.
>
> **Attendu :** prix 90.
>
> > [!tip]- Indice
> > La fonction retourne `prix - prix * taux` ; la méthode `void` reçoit le résultat déjà calculé.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > decimal final = AppliquerRemise(100m, 0.10m);
> > AfficherPrix(final);
> >
> > static decimal AppliquerRemise(decimal prix, decimal taux)
> > {
> >     return prix - prix * taux;
> > }
> >
> > static void AfficherPrix(decimal prix)
> > {
> >     Console.WriteLine($"Prix après remise : {prix}");
> > }
> > ```
> > `AppliquerRemise` est réutilisable sans console. `AfficherPrix` est uniquement responsable de la présentation.

> [!question]- Atelier 07.4 — Extraire une validation numérique
> **Objectif :** retourner un booléen depuis une méthode.
>
> **Consigne :** crée `static bool EstDureeValide(int heures)` qui renvoie `true` uniquement entre 1 et 8 heures inclus. Vérifie les valeurs 0, 1, 8 et 9 et affiche le résultat booléen pour chacune.
>
> **Attendu :** False, True, True, False.
>
> > [!tip]- Indice
> > Une comparaison combinée avec `&&` est déjà un booléen ; elle peut être renvoyée directement.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > Console.WriteLine(EstDureeValide(0));
> > Console.WriteLine(EstDureeValide(1));
> > Console.WriteLine(EstDureeValide(8));
> > Console.WriteLine(EstDureeValide(9));
> >
> > static bool EstDureeValide(int heures)
> > {
> >     return heures >= 1 && heures <= 8;
> > }
> > ```
> > La méthode renvoie une valeur réutilisable dans un futur `if`. Les bornes sont inclusives : `1` et `8` doivent réussir.

## Retenir et valider

Tu peux expliquer la signature d'une méthode, utiliser paramètres/arguments, tester des fonctions pures et séparer calcul et affichage.

- [ ] J'ai exécuté les quatre ateliers et testé leurs cas limites. #suivi-csharp-fondamentaux

## Travaux désormais accessibles

- **Fil rouge :** [[Étape 04 - Extraire des règles métier en méthodes]]

---

**Navigation :** [[00 - Sommaire des fondamentaux|Sommaire]] · [[Chapitre 06 - Répéter des traitements avec les boucles|← Chapitre précédent]] · [[01 - Tableau de bord|Suivi]] · [[Chapitre 08 - Manipuler et formater des chaînes de caractères|Chapitre suivant →]]
