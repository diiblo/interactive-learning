---
title: "Chapitre 20 — Gérer les exceptions et fiabiliser les traitements"
type: cours
parcours: csharp-poo
ordre: 20
obligatoire: true
tags: [csharp, learning-by-doing, programmation-objet]
---

# Chapitre 20 — Gérer les exceptions et fiabiliser les traitements

> [!info] Dans le parcours
> [[00 - Sommaire de la programmation orientée objet|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 3 — C# / .NET 10

**Objectif opérationnel :** Différencier une saisie invalide d’une défaillance et garantir la cohérence après une erreur.

**Prérequis :** Chapitre 16 : validation métier, chapitre 19 : types et valeurs.

**Méthode :** lis l’explication, exécute la démonstration dans son propre `Program.cs`, puis résous les ateliers avant d’ouvrir les corrigés.

## 1. Distinguer refus métier et incident exceptionnel

Une saisie non valide est fréquente : `int.TryParse` ou une méthode `Debiter` renvoyant `false` suffisent souvent. Une **exception** signale un problème qui interrompt le déroulement normal d'un traitement, par exemple un fichier inaccessible ou une condition que la méthode n'est pas censée tolérer.

Le but n'est pas de placer tout le programme dans un grand `try`, mais de gérer les défaillances **là où une décision utile peut être prise**.

## 2. `try` / `catch` : intercepter une exception connue

```csharp
string saisie = "abc";
try
{
    int valeur = int.Parse(saisie);
    Console.WriteLine(valeur);
}
catch (FormatException)
{
    Console.WriteLine("Nombre invalide");
}
// Nombre invalide
```

`int.Parse` lève une `FormatException` si la chaîne n'a pas le format attendu. `catch (FormatException)` capture précisément ce cas ; le programme peut afficher un message adapté.

**Dans un formulaire de saisie ordinaire**, préfère `int.TryParse(saisie, out int valeur)` : l'échec est attendu, pas exceptionnel. Nous avions déjà étudié `TryParse` au chapitre 05.

## 3. Déclencher une exception : `throw`

Lorsqu'un argument enfreint le contrat d'une méthode, il peut être pertinent de le signaler par une exception explicite. Cela complète, mais ne remplace pas, le retour booléen étudié au chapitre 16.

```csharp
static decimal CalculerPrix(decimal taux, int heures)
{
    if (taux < 0m)
        throw new ArgumentOutOfRangeException(nameof(taux));
    if (heures < 0)
        throw new ArgumentOutOfRangeException(nameof(heures));
    return taux * heures;
}

Console.WriteLine(CalculerPrix(40m, 2)); // 80
```

`throw new ArgumentOutOfRangeException(...)` interrompt immédiatement la méthode. `nameof(taux)` fournit le nom du paramètre sans l'écrire deux fois. L'appelant doit transmettre des valeurs valides ou prévoir une gestion appropriée.

## 4. Préserver l’état lorsqu'une opération échoue

Une règle importante est de **vérifier avant de modifier**. Si tu changes le solde puis détectes une erreur, tu dois revenir en arrière ; il est souvent plus simple de ne rien changer avant validation.

```csharp
Compte credit = new Compte(50);
try
{
    credit.Debiter(80);
}
catch (InvalidOperationException ex)
{
    Console.WriteLine(ex.Message); // Solde insuffisant
}
Console.WriteLine(credit.Solde); // 50

class Compte
{
    public int Solde { get; private set; }
    public Compte(int initial) { Solde = initial; }
    public void Debiter(int montant)
    {
        if (montant < 0) throw new ArgumentOutOfRangeException(nameof(montant));
        if (montant > Solde) throw new InvalidOperationException("Solde insuffisant");
        Solde -= montant;
    }
}
```

`ArgumentOutOfRangeException` indique un paramètre invalide ; `InvalidOperationException` signifie que l'état courant de l'objet ne permet pas l'opération. La valeur ne change pas lors de l'échec.

## 5. `finally` et propagation

Un bloc `finally` s'exécute après un `try`, qu'il y ait une exception ou non. Il sert notamment à des opérations de clôture qui doivent se produire dans les deux cas. Les mécanismes `using` / `IDisposable` pour libérer automatiquement des ressources seront détaillés lors des fichiers et flux, dans la partie 4.

```csharp
try
{
    Console.WriteLine("Traitement en cours");
}
finally
{
    Console.WriteLine("Fin du traitement");
}
```

Ne fais pas `catch (Exception) { }` pour masquer toutes les erreurs. Si tu ne peux pas traiter utilement une erreur, laisse-la remonter. Lorsque tu dois la relancer depuis un bloc `catch`, utilise `throw;` afin de conserver la pile des appels.

## 6. Vérifier les scénarios d'erreur

Pour chaque méthode robuste, vérifie le cas normal, la limite exacte et l'échec : montant égal au solde, montant supérieur au solde, montant négatif. Écris aussi ce qui ne doit **pas** arriver : une exception ne doit pas laisser un objet dans un état incohérent.

> [!warning] Message utilisateur vs diagnostic technique
> Affiche à l'utilisateur une consigne compréhensible ; conserve le type précis de l'erreur et son contexte dans des outils de diagnostic adaptés. Un `catch` trop large avec un simple « Erreur » peut cacher le vrai défaut.

## Ateliers — essaie avant de lire le corrigé

> [!question]- Atelier 20.1 — Refuser une durée négative (Pratique guidée)
> **À réaliser :** Écris une méthode `DureeValide(int minutes)` qui renvoie le nombre si celui-ci est positif ou nul et déclenche `ArgumentOutOfRangeException` sinon. Intercepte **uniquement** cette exception pour afficher `Durée négative`. Teste 12, 0 et -3.
>
> **Résultat attendu :** Valeurs `12`, `0`, puis message `Durée négative`.
>
> > [!tip]- Indice facultatif
> > Vérifie le paramètre avant de le renvoyer. Regroupe les appels qui peuvent échouer dans un `try` ciblé.
>
> > [!success]- Corrigé expliqué — à ouvrir après essai
> > ```csharp
> > foreach (int minutes in new[] { 12, 0, -3 })
> > {
> >     try { Console.WriteLine(DureeValide(minutes)); }
> >     catch (ArgumentOutOfRangeException)
> >     {
> >         Console.WriteLine("Durée négative");
> >     }
> > }
> >
> > static int DureeValide(int minutes)
> > {
> >     if (minutes < 0)
> >         throw new ArgumentOutOfRangeException(nameof(minutes));
> >     return minutes;
> > }
> > ```
> >
> > **Pourquoi cette solution ?** Le résultat n'est produit qu'après la validation ; un `catch` ciblé explique exactement le défaut.
> >
> > **Vérifications complémentaires :** Teste `int.MaxValue` : aucune exception ne doit être levée.

> [!question]- Atelier 20.2 — Éviter une modification partielle (Mise en application)
> **À réaliser :** Crée un `Stock` avec propriété `Quantite` et méthode `Retirer(int qte)` qui lève `ArgumentOutOfRangeException` si `qte` est négatif et `InvalidOperationException` si la quantité demandée dépasse le stock. Avec un stock de 5, essaie de retirer 8 ; la quantité doit rester 5.
>
> **Résultat attendu :** Message `Stock insuffisant`, puis `5`.
>
> > [!tip]- Indice facultatif
> > Teste toutes les conditions avant `Quantite -= qte`.
>
> > [!success]- Corrigé expliqué — à ouvrir après essai
> > ```csharp
> > Stock stock = new Stock(5);
> > try { stock.Retirer(8); }
> > catch (InvalidOperationException ex) { Console.WriteLine(ex.Message); }
> > Console.WriteLine(stock.Quantite);
> >
> > class Stock
> > {
> >     public int Quantite { get; private set; }
> >     public Stock(int initial) { Quantite = initial; }
> >     public void Retirer(int qte)
> >     {
> >         if (qte < 0) throw new ArgumentOutOfRangeException(nameof(qte));
> >         if (qte > Quantite) throw new InvalidOperationException("Stock insuffisant");
> >         Quantite -= qte;
> >     }
> > }
> > ```
> >
> > **Pourquoi cette solution ?** La validation précède l'affectation : l'exception laisse l'objet dans son état initial.
> >
> > **Vérifications complémentaires :** Essaie de retirer exactement 5 : le stock doit devenir zéro.

> [!question]- Atelier 20.3 — Choisir entre TryParse et exceptions (Autonomie et cas limites)
> **À réaliser :** Écris une boucle sur les saisies `"7"`, `"abc"` et `"-2"`. Pour les formats invalides, affiche `Saisie non numérique` avec `int.TryParse`. Pour un entier négatif, affiche `Valeur négative` ; pour 7, affiche `OK : 7`. Tu n'as pas besoin d'exception pour ce scénario attendu.
>
> **Résultat attendu :** `OK : 7`, `Saisie non numérique`, `Valeur négative`.
>
> > [!tip]- Indice facultatif
> > Teste `TryParse` avant le test de signe, avec `continue` pour passer à la saisie suivante.
>
> > [!success]- Corrigé expliqué — à ouvrir après essai
> > ```csharp
> > foreach (string saisie in new[] { "7", "abc", "-2" })
> > {
> >     if (!int.TryParse(saisie, out int valeur))
> >     {
> >         Console.WriteLine("Saisie non numérique");
> >         continue;
> >     }
> >     if (valeur < 0)
> >     {
> >         Console.WriteLine("Valeur négative");
> >         continue;
> >     }
> >     Console.WriteLine($"OK : {valeur}");
> > }
> > ```
> >
> > **Pourquoi cette solution ?** Une entrée utilisateur invalide fait partie du fonctionnement normal du programme. Ici, aucun mécanisme exceptionnel n'est nécessaire.
> >
> > **Vérifications complémentaires :** Ajoute la saisie `0` : affiche `OK : 0`.

## Consolider les acquis

**Contrat de sortie :** je peux refaire un exemple sans le recopier, expliquer les mécanismes utilisés et réussir les tests complémentaires des trois ateliers.

## Valider le chapitre

- [ ] J’ai réalisé les trois ateliers, contrôlé leurs résultats et expliqué les cas limites. #suivi-csharp-poo

[[00 - Sommaire de la programmation orientée objet|Sommaire]] · [[Chapitre 19 - Choisir entre génériques, records et structures|← Chapitre précédent]] · [[Chapitre 21 - Organiser une bibliothèque et tester le code métier|Chapitre suivant →]]
