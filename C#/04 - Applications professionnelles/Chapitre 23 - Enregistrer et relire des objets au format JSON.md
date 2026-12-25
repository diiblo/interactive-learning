---
title: "Chapitre 23 — Enregistrer et relire des objets au format JSON"
type: cours
parcours: csharp-applications-v1
ordre: 23
obligatoire: true
tags: [csharp, applications-professionnelles, learning-by-doing]
---
# Chapitre 23 — Enregistrer et relire des objets au format JSON

> [!info] Dans le parcours
> [[00 - Sommaire des applications professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 4 — .NET 10 / C# 14

**Objectif concret :** Enregistrer une liste d’objets en JSON et la restituer en reconnaissant fichiers absents et données invalides.

**Prérequis :** Chapitres 15–21 : classes et propriétés ; chapitre 22 : fichiers et erreurs.

**Comment travailler :** lis une section, **reproduis le code dans le projet et le fichier indiqués**, compare le résultat, puis tente les ateliers. Un exercice ne nécessite aucune API non expliquée : lorsqu'une petite API complémentaire est fournie dans sa consigne, il faut seulement la réutiliser.

## Cours pas à pas


### 1. Du texte libre au document JSON

JSON est un format textuel composé d'objets, de tableaux et de valeurs simples. En C#, `System.Text.Json.JsonSerializer` transforme un objet en chaîne (**sérialisation**) et l'opération inverse s'appelle **désérialisation**. Les propriétés publiques sont sérialisées par défaut ; un champ privé ne l'est pas automatiquement.

```csharp
using System.Text.Json;
public record TicketDto(int Id, string Sujet, bool Clos);
TicketDto ticket = new(12, "Écran noir", false);
string json = JsonSerializer.Serialize(ticket, new JsonSerializerOptions { WriteIndented = true });
Console.WriteLine(json);
```

Cet exemple montre la structure, mais le fichier du laboratoire place le `record` **après** les instructions de haut niveau, conformément aux règles C#.


### 2. Construire une sauvegarde aller-retour

Copie l'exemple complet suivant dans un nouveau `Program.cs` :

```csharp
using System.Text.Json;

List<TicketDto> tickets =
[
    new(1, "Clavier", false),
    new(2, "Écran", true)
];
string fichier = Path.Combine(AppContext.BaseDirectory, "tickets.json");
string texte = JsonSerializer.Serialize(tickets, new JsonSerializerOptions { WriteIndented = true });
File.WriteAllText(fichier, texte);
List<TicketDto>? recharge = JsonSerializer.Deserialize<List<TicketDto>>(File.ReadAllText(fichier));
Console.WriteLine(recharge?.Count ?? 0); // 2

public record TicketDto(int Id, string Sujet, bool Clos);
```

La valeur de retour est nullable : un JSON contenant `null` peut produire `null`. Le `?.` et l'opérateur `??` fournissent ici un comportement défini.


### 3. Gérer un JSON non valide et préserver la sauvegarde

L'analyse échoue avec `JsonException` si le texte ne respecte pas JSON. Un fichier absent doit être traité avant la lecture, et une erreur ne doit pas conduire à écraser silencieusement le document original.

```csharp
try
{
    string texte = File.ReadAllText("tickets.json");
    List<TicketDto>? tickets = JsonSerializer.Deserialize<List<TicketDto>>(texte);
    Console.WriteLine(tickets?.Count ?? 0);
}
catch (FileNotFoundException) { Console.WriteLine("Sauvegarde absente."); }
catch (JsonException) { Console.WriteLine("Sauvegarde JSON incorrecte."); }
```

Une sérialisation n'est pas un stockage transactionnel. Pour plusieurs utilisateurs, la partie SQL Server montrera pourquoi une base de données convient mieux. Ne charge pas un fichier reçu d'un tiers en supposant que ses données sont fiables.


## Ateliers — travailler avant de découvrir les corrigés

Chaque atelier possède un résultat contrôlable. Les solutions sont repliées pour laisser le temps de chercher. L'indice ne constitue pas une obligation de le lire.


> [!question]- Atelier 23.1 — Sauvegarder deux tickets
> **Consigne :** Crée deux `TicketDto` avec leurs identifiants et sujets, sérialise la liste dans `tickets.json` puis relis-la.
>
> **Résultat attendu :** Après relecture, la collection comporte exactement 2 tickets.
>
> > [!tip]- Indice facultatif
> > Copie le modèle `TicketDto` du cours puis `Serialize` et `Deserialize<List<TicketDto>>`.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > using System.Text.Json;
> > List<TicketDto> billets = [new(3, "Imprimante", false), new(4, "Wi-Fi", true)];
> > string fichier = Path.Combine(AppContext.BaseDirectory, "tickets.json");
> > File.WriteAllText(fichier, JsonSerializer.Serialize(billets));
> > List<TicketDto>? lus = JsonSerializer.Deserialize<List<TicketDto>>(File.ReadAllText(fichier));
> > Console.WriteLine(lus?.Count ?? 0); // 2
> > public record TicketDto(int Id, string Sujet, bool Clos);
> > ```
> >
> > **Pourquoi :** Le même type est utilisé à l’écriture et à la lecture, ce qui permet de retrouver les propriétés.
> >
> > **Tests complémentaires :** Affiche les sujets ; vérifie les deux identifiants.
>


> [!question]- Atelier 23.2 — Produire un JSON lisible
> **Consigne :** Affiche un JSON indenté contenant un ticket et vérifie qu’il commence par une accolade sur sa propre ligne.
>
> **Résultat attendu :** Le résultat contient les noms des propriétés sur plusieurs lignes.
>
> > [!tip]- Indice facultatif
> > `new JsonSerializerOptions { WriteIndented = true }`.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > using System.Text.Json;
> > var ticket = new { Id = 5, Sujet = "Panne réseau" };
> > string texte = JsonSerializer.Serialize(ticket, new JsonSerializerOptions { WriteIndented = true });
> > Console.WriteLine(texte);
> > ```
> >
> > **Pourquoi :** `WriteIndented` ajoute des espaces et retours ligne ; il ne change pas les données.
> >
> > **Tests complémentaires :** Retire temporairement l’option pour comparer les deux rendus.
>


> [!question]- Atelier 23.3 — Charger sans planter
> **Consigne :** Lis un chemin JSON facultatif. Si le fichier manque, affiche `Absent`. Si le contenu est invalide, affiche `JSON invalide`. Sinon, affiche le nombre de tickets.
>
> **Résultat attendu :** Trois comportements distincts et reproductibles.
>
> > [!tip]- Indice facultatif
> > Traite `File.Exists`, `JsonException` et un retour nullable.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > using System.Text.Json;
> > string fichier = Path.Combine(AppContext.BaseDirectory, "tickets.json");
> > if (!File.Exists(fichier)) Console.WriteLine("Absent");
> > else
> > {
> >     try
> >     {
> >         List<TicketDto>? tickets = JsonSerializer.Deserialize<List<TicketDto>>(File.ReadAllText(fichier));
> >         Console.WriteLine(tickets?.Count ?? 0);
> >     }
> >     catch (JsonException) { Console.WriteLine("JSON invalide"); }
> > }
> > public record TicketDto(int Id, string Sujet, bool Clos);
> > ```
> >
> > **Pourquoi :** Les erreurs attendues restent compréhensibles sans masquer les autres exceptions.
> >
> > **Tests complémentaires :** Teste fichier absent, texte `{` puis tableau JSON valide.
>


## Bilan et prochaine étape

**Tu dois savoir :** Enregistrer une liste d’objets en JSON et la restituer en reconnaissant fichiers absents et données invalides.

**Pour vérifier ta maîtrise :** refais au moins un exercice sans regarder la solution, explique chaque nouvelle API de ce chapitre et confirme les cas limites. Ne coche la validation qu'après cette vérification.

**Transition :** La sauvegarde fournit un état persistant. Nous apprendrons maintenant comment un composant peut prévenir les autres lorsqu’un ticket change.

- [ ] J'ai réalisé les trois ateliers, expliqué les solutions et vérifié les cas limites. #suivi-csharp-apps-v1

[[00 - Sommaire des applications professionnelles|Retour au sommaire]] · [[01 - Tableau de bord|Progression]]


**Précédent :** [[Chapitre 22 - Lire et écrire des fichiers sans perdre de données]]

**Suivant :** [[Chapitre 24 - Réagir aux événements avec délégués et abonnements]]
