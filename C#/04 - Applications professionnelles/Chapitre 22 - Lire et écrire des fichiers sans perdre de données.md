---
title: "Chapitre 22 — Lire et écrire des fichiers sans perdre de données"
type: cours
parcours: csharp-applications-v1
ordre: 22
obligatoire: true
tags: [csharp, applications-professionnelles, learning-by-doing]
---
# Chapitre 22 — Lire et écrire des fichiers sans perdre de données

> [!info] Dans le parcours
> [[00 - Sommaire des applications professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 4 — .NET 10 / C# 14

**Objectif concret :** Créer un répertoire de travail, sauvegarder un texte, le relire et ajouter des informations sans effacer les anciennes.

**Prérequis :** Chapitres 01–09 : chaînes, méthodes, conditions et exceptions ; chapitre 21 : séparation des responsabilités.

**Comment travailler :** lis une section, **reproduis le code dans le projet et le fichier indiqués**, compare le résultat, puis tente les ateliers. Un exercice ne nécessite aucune API non expliquée : lorsqu'une petite API complémentaire est fournie dans sa consigne, il faut seulement la réutiliser.

## Cours pas à pas


### 1. Identifier un chemin avant de manipuler un fichier

Un **chemin** localise un fichier. Une application ne doit pas supposer que son dossier d'exécution est celui de l'utilisateur. `AppContext.BaseDirectory` fournit le dossier contenant les fichiers de sortie de l'application. `Path.Combine` réunit les composants d'un chemin en utilisant le séparateur adapté au système. `Directory.CreateDirectory` crée le dossier s'il n'existe pas ; l'appeler à nouveau ne l'endommage pas.

```csharp
string dossier = Path.Combine(AppContext.BaseDirectory, "donnees");
Directory.CreateDirectory(dossier);
string chemin = Path.Combine(dossier, "ticket.txt");
Console.WriteLine(chemin);
```

Sur Windows, ne mets pas de caractères interdits dans un nom de fichier. Ici le nom est fixe : on ne concatène pas une saisie non vérifiée directement dans un chemin.


### 2. Écrire, relire et ajouter sans confusion

`File.WriteAllText` **remplace** le contenu si le fichier existe. `File.AppendAllText` ajoute à la fin et `File.ReadAllText` lit le texte entier. Pour conserver les accents de manière explicite, nous utilisons `Encoding.UTF8`.

Copie le programme entier dans le `Program.cs` d'une console neuve :

```csharp
using System.Text;

string dossier = Path.Combine(AppContext.BaseDirectory, "donnees");
Directory.CreateDirectory(dossier);
string chemin = Path.Combine(dossier, "journal.txt");
File.WriteAllText(chemin, "Ticket INC-22 créé\n", Encoding.UTF8);
File.AppendAllText(chemin, "Ticket INC-22 traité\n", Encoding.UTF8);
string contenu = File.ReadAllText(chemin, Encoding.UTF8);
Console.WriteLine(contenu);
```

**Résultat :** deux lignes. Un second lancement repart de la première ligne : c'est voulu pour une démonstration reproductible. Dans un vrai journal, privilégie seulement l'ajout.


### 3. Protéger les lectures et distinguer les erreurs

La lecture peut échouer si le chemin est absent ou si l'utilisateur n'a pas les droits nécessaires. `File.Exists` évite une partie des erreurs prévisibles, mais ne protège pas d'un changement entre le contrôle et la lecture.

```csharp
string chemin = Path.Combine(AppContext.BaseDirectory, "donnees", "inconnu.txt");
if (!File.Exists(chemin))
    Console.WriteLine("Aucune sauvegarde trouvée.");
else
{
    try { Console.WriteLine(File.ReadAllText(chemin)); }
    catch (IOException ex) { Console.WriteLine($"Lecture impossible : {ex.Message}"); }
    catch (UnauthorizedAccessException) { Console.WriteLine("Accès refusé."); }
}
```

Évite `catch (Exception)` suivi d'un silence : une erreur doit être signalée. Pour des fichiers volumineux, des flux (`StreamReader` / `StreamWriter`) permettent de traiter progressivement sans tout charger en mémoire : ce perfectionnement est facultatif ici.


## Ateliers — travailler avant de découvrir les corrigés

Chaque atelier possède un résultat contrôlable. Les solutions sont repliées pour laisser le temps de chercher. L'indice ne constitue pas une obligation de le lire.


> [!question]- Atelier 22.1 — Créer un mémo de maintenance
> **Consigne :** Dans le dossier `donnees`, écris `memo.txt` avec `Vérifier le clavier` puis affiche la valeur relue.
>
> **Résultat attendu :** Une seule ligne, strictement égale au texte écrit.
>
> > [!tip]- Indice facultatif
> > Réutilise `Path.Combine`, `CreateDirectory`, `WriteAllText` et `ReadAllText`.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > using System.Text;
> > string dossier = Path.Combine(AppContext.BaseDirectory, "donnees");
> > Directory.CreateDirectory(dossier);
> > string fichier = Path.Combine(dossier, "memo.txt");
> > File.WriteAllText(fichier, "Vérifier le clavier", Encoding.UTF8);
> > Console.WriteLine(File.ReadAllText(fichier, Encoding.UTF8));
> > ```
> >
> > **Pourquoi :** Le dossier est créé avant l’écriture ; la lecture prouve que les caractères ont été enregistrés.
> >
> > **Tests complémentaires :** Relance deux fois : le contenu ne doit pas être dupliqué.
>


> [!question]- Atelier 22.2 — Conserver une trace après chaque intervention
> **Consigne :** Crée `historique.txt` avec la première intervention et ajoute la seconde sans effacer la première.
>
> **Résultat attendu :** Deux lignes dans l’ordre : `INC-1` puis `INC-2`.
>
> > [!tip]- Indice facultatif
> > Initialise avec `WriteAllText`, puis ajoute `AppendAllText`.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > string fichier = Path.Combine(AppContext.BaseDirectory, "historique.txt");
> > File.WriteAllText(fichier, "INC-1\n");
> > File.AppendAllText(fichier, "INC-2\n");
> > Console.Write(File.ReadAllText(fichier));
> > ```
> >
> > **Pourquoi :** La première instruction stabilise le jeu de test, la seconde ajoute sans écraser.
> >
> > **Tests complémentaires :** Vérifie que les deux références sont présentes, y compris après une nouvelle exécution.
>


> [!question]- Atelier 22.3 — Lire une sauvegarde facultative
> **Consigne :** Le programme doit afficher `Aucune sauvegarde trouvée.` si `sauvegarde.txt` est absent ; sinon, afficher son contenu.
>
> **Résultat attendu :** Le programme ne plante pas lorsque le fichier manque.
>
> > [!tip]- Indice facultatif
> > Test `File.Exists` avant la lecture.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > string fichier = Path.Combine(AppContext.BaseDirectory, "sauvegarde.txt");
> > if (File.Exists(fichier))
> >     Console.WriteLine(File.ReadAllText(fichier));
> > else
> >     Console.WriteLine("Aucune sauvegarde trouvée.");
> > ```
> >
> > **Pourquoi :** Le chemin absent est un état métier normal, distinct d’une défaillance imprévue.
> >
> > **Tests complémentaires :** Teste le fichier absent puis présent ; ne supprime pas les autres fichiers.
>


## Bilan et prochaine étape

**Tu dois savoir :** Créer un répertoire de travail, sauvegarder un texte, le relire et ajouter des informations sans effacer les anciennes.

**Pour vérifier ta maîtrise :** refais au moins un exercice sans regarder la solution, explique chaque nouvelle API de ce chapitre et confirme les cas limites. Ne coche la validation qu'après cette vérification.

**Transition :** Le texte enregistré est utile, mais une collection d’objets nécessite un format structuré : le JSON arrive au chapitre 23.

- [ ] J'ai réalisé les trois ateliers, expliqué les solutions et vérifié les cas limites. #suivi-csharp-apps-v1

[[00 - Sommaire des applications professionnelles|Retour au sommaire]] · [[01 - Tableau de bord|Progression]]


**Suivant :** [[Chapitre 23 - Enregistrer et relire des objets au format JSON]]
