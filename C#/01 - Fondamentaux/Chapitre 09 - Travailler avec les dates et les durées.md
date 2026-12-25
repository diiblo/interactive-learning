---
title: "Chapitre 09 — Travailler avec les dates et les durées"
type: cours
parcours: fondamentaux-csharp
ordre: 9
obligatoire: true
tags: [csharp, learning-by-doing, fondamentaux]
---

# Chapitre 09 — Travailler avec les dates et les durées

> [!info] Se repérer
> [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 1 sur 4 : fondamentaux

**Objectif concret :** manipuler des dates et durées sans confusion sur les fuseaux.

**Prérequis :** [[Chapitre 08 - Manipuler et formater des chaînes de caractères]]

> [!tip] Méthode de travail
> Recopie chaque démonstration dans un projet console, exécute-la et prédis son résultat. Ensuite seulement, ouvre chaque atelier. Consulte d'abord l'indice, puis le corrigé **après un véritable essai**.

## Comprendre avant de coder

### 1. Date, heure et durée : trois réalités différentes

Un rendez-vous le **15 novembre 2026** est une **date**. Une intervention qui dure **90 minutes** est une **durée**. Un événement mondial enregistré à un instant exact doit en plus tenir compte d'un **fuseau horaire / décalage**. Utiliser un seul type pour tous ces besoins mène à des erreurs.

| Type .NET | Représente | Exemple d'usage |
|---|---|---|
| `DateOnly` | Date sans heure ni fuseau | Jour de livraison |
| `TimeOnly` | Heure seule | Heure de rendez-vous local |
| `TimeSpan` | Durée | Temps passé sur un ticket |
| `DateTime` | Date et heure ; `Kind` peut varier | Heure locale ou date de traitement |
| `DateTimeOffset` | Date, heure et décalage explicite | Horodatage d'un événement |

Cette leçon commence par les calculs de dates **sans fuseau**. Les calculs entre véritables fuseaux géographiques et changements d'heure sont plus complexes ; il faut éviter de les simuler avec un simple `AddHours`.

### 2. Créer et comparer des dates

```csharp
DateOnly ouverture = new DateOnly(2026, 11, 15);
DateOnly echeance = ouverture.AddDays(3);

Console.WriteLine(ouverture.ToString("yyyy-MM-dd")); // 2026-11-15
Console.WriteLine(echeance.ToString("yyyy-MM-dd"));  // 2026-11-18
Console.WriteLine(echeance > ouverture);             // True
```

`new DateOnly(année, mois, jour)` crée une date valide. `AddDays` renvoie une nouvelle date. La comparaison `>` te permet de savoir si l'échéance arrive plus tard que l'ouverture.

Pour compter les jours écoulés entre deux dates, `DayNumber` fournit un numéro de jour :

```csharp
int jours = echeance.DayNumber - ouverture.DayNumber;
Console.WriteLine(jours); // 3
```

Cette différence est un nombre de **jours calendaires**, pas un nombre de jours ouvrés.

### 3. Les durées avec `TimeSpan`

```csharp
TimeSpan duree = TimeSpan.FromMinutes(90);
Console.WriteLine(duree.TotalMinutes); // 90
Console.WriteLine(duree.TotalHours);   // 1,5 ou 1.5
```

`TimeSpan` représente une durée et non une heure du jour. `TotalHours` donne la durée en heures, même si elle dépasse 24 ; `Hours`, en revanche, est seulement la composante heures d'un intervalle. Pour calculer une durée entre deux horaires le **même jour**, utilise deux `DateTime` :

```csharp
DateTime debut = new DateTime(2026, 11, 15, 9, 0, 0);
DateTime fin = new DateTime(2026, 11, 15, 10, 30, 0);
TimeSpan ecart = fin - debut;
Console.WriteLine(ecart.TotalMinutes); // 90
```

Le calcul ci-dessus compare deux horaires représentés sans changement de fuseau. Pour des instants pris dans différents fuseaux, utilise `DateTimeOffset` ou une conversion de fuseau explicite.

### 4. Saisir une date avec un format non ambigu

Dans un cours partagé entre plusieurs postes, une saisie `03/04/2026` est ambiguë : 3 avril ou 4 mars ? Nous demanderons un format fixe `yyyy-MM-dd`.

```csharp
using System.Globalization;

Console.Write("Date d'échéance (aaaa-mm-jj) : ");
string texte = Console.ReadLine() ?? "";

if (DateOnly.TryParseExact(
        texte,
        "yyyy-MM-dd",
        CultureInfo.InvariantCulture,
        DateTimeStyles.None,
        out DateOnly echeance))
{
    Console.WriteLine($"Date reçue : {echeance:yyyy-MM-dd}");
}
else
{
    Console.WriteLine("Date invalide ou format incorrect.");
}
```

`TryParseExact` contrôle **le format demandé et l'existence de la date** : `2026-02-30` est refusé. `CultureInfo.InvariantCulture` évite de dépendre des paramètres régionaux. `DateTimeStyles.None` ne demande aucune règle spéciale de traitement. `out DateOnly echeance` reçoit la date si la lecture réussit. Cette syntaxe suit exactement le principe de `int.TryParse` vu au chapitre 05.

### 5. Horodater sans confondre fuseau et décalage

```csharp
DateTimeOffset instant = DateTimeOffset.UtcNow;
Console.WriteLine(instant.ToString("O"));
```

`DateTimeOffset.UtcNow` représente l'instant courant avec le décalage `+00:00` (UTC). Le format `"O"` est un format de représentation précis, utile pour les échanges entre machines. **L'affichage dépend de l'instant où tu exécutes ce code : aucun résultat fixe n'est attendu.**

Un décalage `+02:00` ne suffit pas à définir toutes les règles d'un fuseau tel qu'Europe/Paris : celles-ci changent avec la saison. Dans les chapitres fondamentaux, nous stockons donc les **dates de livraison** en `DateOnly` et réservons la gestion avancée des fuseaux aux applications professionnelles.

### 6. Cas limites à tester

Pour des échéances, teste : date égale à aujourd'hui, veille, lendemain, fin de mois et année bissextile. Pour des durées, teste zéro et plus de 24 heures. Ne compare jamais deux chaînes de date de formats arbitraires pour déterminer l'ordre des événements : convertis-les d'abord en type date.

## Démonstration guidée — Prévoir une échéance de traitement

```csharp
DateOnly ouverture = new DateOnly(2026, 11, 27);
DateOnly echeance = ouverture.AddDays(5);
DateOnly verification = new DateOnly(2026, 12, 1);

int joursRestants = echeance.DayNumber - verification.DayNumber;
Console.WriteLine($"Échéance : {echeance:yyyy-MM-dd}");
Console.WriteLine($"Jours restants : {joursRestants}");

if (verification > echeance)
{
    Console.WriteLine("En retard");
}
else
{
    Console.WriteLine("Dans le délai");
}
```

**Résultats :** `2026-12-02`, `1`, `Dans le délai`. Change la vérification à `2026-12-03` : le résultat est `En retard` et `-1` jour restant. Ici, la règle considère l'échéance incluse : **être à la date limite n'est pas encore être en retard**.

## Ateliers — à faire dans l'ordre

> [!question]- Atelier 09.1 — Ajouter un délai calendaire
> **Objectif :** construire et décaler une `DateOnly`.
>
> **Consigne :** une intervention est ouverte le 28 février 2028 et son délai est de 2 jours calendaires. Calcule l'échéance.
>
> **Attendu :** `2028-03-01`. Vérifie pourquoi 2028 est une année bissextile.
>
> > [!tip]- Indice
> > Utilise `new DateOnly(2028, 2, 28).AddDays(2)` : février 2028 compte 29 jours.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > DateOnly ouverture = new DateOnly(2028, 2, 28);
> > DateOnly echeance = ouverture.AddDays(2);
> > Console.WriteLine(echeance.ToString("yyyy-MM-dd"));
> > ```
> > **Résultat :** `2028-03-01`. Ajouter un jour mène au 29 février, puis le second au 1er mars. Le type date gère correctement le calendrier.

> [!question]- Atelier 09.2 — Calculer le temps d'intervention
> **Objectif :** soustraire deux horaires et lire une durée.
>
> **Consigne :** une intervention commence le 15 novembre 2026 à 08:15 et finit le même jour à 10:00. Affiche sa durée totale en minutes.
>
> **Attendu :** 105 minutes.
>
> > [!tip]- Indice
> > Construit deux `DateTime`, soustrais-les, puis lis `TotalMinutes`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > DateTime debut = new DateTime(2026, 11, 15, 8, 15, 0);
> > DateTime fin = new DateTime(2026, 11, 15, 10, 0, 0);
> > TimeSpan duree = fin - debut;
> > Console.WriteLine($"Durée : {duree.TotalMinutes} minutes");
> > ```
> > La différence entre 08:15 et 10:00 est une heure et 45 minutes : `60 + 45 = 105`.

> [!question]- Atelier 09.3 — Valider une date au clavier
> **Objectif :** appliquer `DateOnly.TryParseExact`.
>
> **Consigne :** lis une échéance `aaaa-mm-jj`. Affiche la date sous ce format si elle est valide ; sinon `Date incorrecte`. Essaie `2026-12-01`, `2026-02-30` et `01/12/2026`.
>
> **Attendu :** acceptée, rejetée, rejetée.
>
> > [!tip]- Indice
> > Reprends l'appel `TryParseExact` avec `InvariantCulture` et `DateTimeStyles.None` présenté plus haut.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > using System.Globalization;
> >
> > string texte = Console.ReadLine() ?? "";
> > if (DateOnly.TryParseExact(texte, "yyyy-MM-dd",
> >     CultureInfo.InvariantCulture, DateTimeStyles.None, out DateOnly date))
> > {
> >     Console.WriteLine(date.ToString("yyyy-MM-dd"));
> > }
> > else
> > {
> >     Console.WriteLine("Date incorrecte");
> > }
> > ```
> > `2026-02-30` n'existe pas ; `01/12/2026` n'utilise pas le format ISO exigé. La culture est fixée pour un comportement reproductible.

> [!question]- Atelier 09.4 — Déterminer un retard
> **Objectif :** comparer des dates et expliciter le sens d'une condition.
>
> **Consigne :** une intervention arrive à échéance le 10 novembre 2026. Écris `static bool EstEnRetard(DateOnly dateControle, DateOnly echeance)` et teste les dates de contrôle des 9, 10 et 11 novembre.
>
> **Attendu :** False, False, True. La date d'échéance elle-même est encore dans le délai.
>
> > [!tip]- Indice
> > En retard signifie « strictement après la date limite », pas « après ou à la limite ».
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > DateOnly limite = new DateOnly(2026, 11, 10);
> > Console.WriteLine(EstEnRetard(new DateOnly(2026, 11, 9), limite));
> > Console.WriteLine(EstEnRetard(new DateOnly(2026, 11, 10), limite));
> > Console.WriteLine(EstEnRetard(new DateOnly(2026, 11, 11), limite));
> >
> > static bool EstEnRetard(DateOnly controle, DateOnly echeance)
> > {
> >     return controle > echeance;
> > }
> > ```
> > Le résultat de `>` est déjà un booléen. `>=` aurait classé le 10 novembre en retard, contrairement à la règle de l'énoncé.

## Retenir et valider

Tu peux manipuler des dates calendaires, calculer des durées, lire un format de date exact et éviter les simplifications trompeuses sur les fuseaux.

- [ ] J'ai résolu les quatre ateliers, vérifié février bissextile et testé les dates invalides. #suivi-csharp-fondamentaux

## Travaux désormais accessibles

- **Fil rouge :** [[Étape 05 - Normaliser et dater un ticket]]

---

**Navigation :** [[00 - Sommaire des fondamentaux|Sommaire]] · [[Chapitre 08 - Manipuler et formater des chaînes de caractères|← Chapitre précédent]] · [[01 - Tableau de bord|Suivi]]

> [!info] Continuer la formation complète
> Prochain chapitre : [[Chapitre 10 - Travailler avec les tableaux et les matrices]]. Tu peux aussi ouvrir le [[00 - Sommaire général|sommaire général]].
