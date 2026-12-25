---
title: "Chapitre 27 — Exécuter des traitements asynchrones et des requêtes HTTP"
type: cours
parcours: csharp-applications-v1
ordre: 27
obligatoire: true
tags: [csharp, applications-professionnelles, learning-by-doing]
---
# Chapitre 27 — Exécuter des traitements asynchrones et des requêtes HTTP

> [!info] Dans le parcours
> [[00 - Sommaire des applications professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 4 — .NET 10 / C# 14

**Objectif concret :** Exécuter un travail sans bloquer le programme, savoir l’annuler et traiter proprement une erreur HTTP.

**Prérequis :** Chapitre 20 : exceptions ; chapitre 24 : gestion d’événements ; chapitre 26 : boutons WinForms.

**Comment travailler :** lis une section, **reproduis le code dans le projet et le fichier indiqués**, compare le résultat, puis tente les ateliers. Un exercice ne nécessite aucune API non expliquée : lorsqu'une petite API complémentaire est fournie dans sa consigne, il faut seulement la réutiliser.

## Cours pas à pas


### 1. Comprendre Task, async et await

Une méthode asynchrone permet d'attendre une opération de réseau, de disque ou une temporisation sans immobiliser inutilement le fil qui exécute l'interface. `Task` représente une opération en cours ; `Task<T>` produit une valeur. `await` attend son résultat sans écrire de boucle active.

Dans une console .NET 10, copie l'exemple **complet** :

```csharp
Console.WriteLine("Début");
await SimulerChargementAsync();
Console.WriteLine("Fin");

static async Task SimulerChargementAsync()
{
    await Task.Delay(300);
    Console.WriteLine("Chargement terminé");
}
```

**Résultat :** `Début`, puis `Chargement terminé`, puis `Fin`. La méthode retourne `Task`, pas `void`, afin que l'appelant puisse attendre et capturer une éventuelle erreur. L'exception à cette règle est un gestionnaire d'événement WinForms `async void`.


### 2. Annuler une opération et distinguer l’annulation de l’échec

Un `CancellationToken` transmet une demande d'annulation. `Task.Delay` sait la prendre en compte ; le code métier doit lui-même transmettre le jeton aux méthodes compatibles.

```csharp
using CancellationTokenSource source = new();
source.CancelAfter(150);
try
{
    await Task.Delay(1000, source.Token);
    Console.WriteLine("Terminé");
}
catch (OperationCanceledException)
{
    Console.WriteLine("Opération annulée");
}
```

**Résultat :** `Opération annulée`. Ce n'est pas une panne ; elle doit souvent être affichée comme un état distinct. Sur WinForms, le clic Lancer peut démarrer une méthode `async Task`, et le clic Annuler peut appeler `source.Cancel()`. Les contrôles doivent être mis à jour après `await`, pas depuis un `Task.Run` arbitraire.


### 3. Effectuer une requête HTTP prudente

`HttpClient` envoie des requêtes HTTP. Une ressource réseau peut être absente, lente ou renvoyer un statut d'erreur. Pour une application durable, préfère un client réutilisé, pas un nouveau client à chaque clic.

```csharp
using HttpClient client = new() { Timeout = TimeSpan.FromSeconds(5) };
try
{
    string page = await client.GetStringAsync("https://example.com/");
    Console.WriteLine($"Caractères reçus : {page.Length}");
}
catch (HttpRequestException) { Console.WriteLine("Réponse ou connexion HTTP en erreur."); }
catch (TaskCanceledException) { Console.WriteLine("Délai dépassé ou requête annulée."); }
```

**Ce test dépend d'une connexion Internet**, contrairement aux exercices obligatoires ci-dessous. N'utilise pas une API réelle dont tu ignores le contrat pour vérifier les notions fondamentales d'asynchronisme.

### Attendre deux opérations simultanément

Pour lancer deux attentes sans les enchaîner, crée leurs tâches **avant** le premier `await`. `Task.WhenAll` attend la fin des deux ; si l'une échoue, l'attente signale l'échec.

```csharp
Task etapeA = Task.Delay(100);
Task etapeB = Task.Delay(200);
await Task.WhenAll(etapeA, etapeB);
Console.WriteLine("Les deux étapes sont terminées.");
```

À la différence de deux `await Task.Delay(...)` successifs, les deux temporisations démarrent ensemble. Ne confonds pas cette mise en attente avec une obligation de créer manuellement deux nouveaux threads.


## Ateliers — travailler avant de découvrir les corrigés

Chaque atelier possède un résultat contrôlable. Les solutions sont repliées pour laisser le temps de chercher. L'indice ne constitue pas une obligation de le lire.


> [!question]- Atelier 27.1 — Attendre sans bloquer
> **Consigne :** Crée une méthode `ChargerAsync` qui attend 200 ms, puis renvoie `Données prêtes`. Affiche d’abord `Chargement`, puis le résultat.
>
> **Résultat attendu :** Les deux lignes apparaissent dans l’ordre.
>
> > [!tip]- Indice facultatif
> > `Task<string>` et `return` après `await Task.Delay`.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > Console.WriteLine("Chargement");
> > Console.WriteLine(await ChargerAsync());
> > static async Task<string> ChargerAsync()
> > {
> >     await Task.Delay(200);
> >     return "Données prêtes";
> > }
> > ```
> >
> > **Pourquoi :** `Task<string>` est attendu avant d’obtenir sa chaîne ; aucun Thread.Sleep n’est requis.
> >
> > **Tests complémentaires :** Passe le délai à 1 ms puis à 400 ms : l’ordre reste identique.
>


> [!question]- Atelier 27.2 — Annuler une simulation
> **Consigne :** Programme une temporisation d’une seconde et une annulation après 100 ms ; affiche `Annulé` sans planter.
>
> **Résultat attendu :** `Annulé` apparaît et `Terminé` n’apparaît pas.
>
> > [!tip]- Indice facultatif
> > `CancellationTokenSource.CancelAfter` et `OperationCanceledException`.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > using CancellationTokenSource source = new();
> > source.CancelAfter(100);
> > try
> > {
> >     await Task.Delay(1000, source.Token);
> >     Console.WriteLine("Terminé");
> > }
> > catch (OperationCanceledException) { Console.WriteLine("Annulé"); }
> > ```
> >
> > **Pourquoi :** Le jeton est transmis au traitement : la demande d’annulation devient effective.
> >
> > **Tests complémentaires :** Enlève l’annulation et vérifie que `Terminé` s’affiche.
>


> [!question]- Atelier 27.3 — Simuler deux chargements en parallèle
> **Consigne :** Crée deux tâches de temporisation de 100 ms et 200 ms, puis attends les deux avec `Task.WhenAll` (expliqué ici). Affiche `Tout est prêt` une fois les deux terminées.
>
> **Résultat attendu :** Le message n’apparaît qu’après le délai le plus long.
>
> > [!tip]- Indice facultatif
> > `Task.WhenAll(tache1, tache2)` attend l’ensemble des tâches, comme dans l’exemple du cours.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > Task premiere = Task.Delay(100);
> > Task seconde = Task.Delay(200);
> > await Task.WhenAll(premiere, seconde);
> > Console.WriteLine("Tout est prêt");
> > ```
> >
> > **Pourquoi :** Les tâches démarrent avant l’attente commune, ce qui évite une exécution inutilement séquentielle.
> >
> > **Tests complémentaires :** Remplace un délai par 300 ms ; le message reste après les deux attentes.
>


## Bilan et prochaine étape

**Tu dois savoir :** Exécuter un travail sans bloquer le programme, savoir l’annuler et traiter proprement une erreur HTTP.

**Pour vérifier ta maîtrise :** refais au moins un exercice sans regarder la solution, explique chaque nouvelle API de ce chapitre et confirme les cas limites. Ne coche la validation qu'après cette vérification.

**Transition :** Nous pouvons désormais effectuer des opérations non bloquantes ; au prochain chapitre, ces opérations permettront d’accéder à SQL Server derrière une couche métier.

- [ ] J'ai réalisé les trois ateliers, expliqué les solutions et vérifié les cas limites. #suivi-csharp-apps-v1

[[00 - Sommaire des applications professionnelles|Retour au sommaire]] · [[01 - Tableau de bord|Progression]]


**Précédent :** [[Chapitre 26 - Gérer les actions et la navigation dans Windows Forms]]

**Suivant :** [[Chapitre 28 - Séparer le métier et accéder à SQL Server avec ADO.NET]]
