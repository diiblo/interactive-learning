---
title: "Chapitre 25 — Construire une interface Windows Forms"
type: cours
parcours: csharp-applications-v1
ordre: 25
obligatoire: true
tags: [csharp, applications-professionnelles, learning-by-doing]
---
# Chapitre 25 — Construire une interface Windows Forms

> [!info] Dans le parcours
> [[00 - Sommaire des applications professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 4 — .NET 10 / C# 14

**Objectif concret :** Créer une fenêtre Windows native, y disposer des contrôles et afficher une première information métier.

**Prérequis :** Chapitres 15–24 : classes, méthodes et gestionnaires d’événements. **Windows 10/11 et SDK .NET 10 requis** pour l’exécution WinForms.

**Comment travailler :** lis une section, **reproduis le code dans le projet et le fichier indiqués**, compare le résultat, puis tente les ateliers. Un exercice ne nécessite aucune API non expliquée : lorsqu'une petite API complémentaire est fournie dans sa consigne, il faut seulement la réutiliser.

## Cours pas à pas


### 1. Comprendre le modèle WinForms et son environnement

Windows Forms est une bibliothèque pour les **applications de bureau Windows**. Une `Form` est une fenêtre. Une `Label` affiche du texte, une `TextBox` permet la saisie, un `Button` représente une action. Les contrôles sont des objets C# dotés de propriétés et d'événements.

Sur Windows, dans un dossier vide :

```powershell
dotnet new winforms -n Helpdesk.Bureau -f net10.0-windows
cd Helpdesk.Bureau
dotnet run
```

Le projet WinForms possède `<TargetFramework>net10.0-windows</TargetFramework>` et `<UseWindowsForms>true</UseWindowsForms>`. Sur macOS/Linux, l'étude des notes reste possible, mais l'exécution graphique ne l'est pas. Ouvre le dossier dans Visual Studio si tu veux utiliser le concepteur visuel ; nous utiliserons ici une création par code, reproductible sans glisser-déposer.


### 2. Construire la première fenêtre : code complet

Dans le projet WinForms créé ci-dessus, **remplace entièrement `Program.cs`** par :

```csharp
using System.Drawing;
using System.Windows.Forms;

ApplicationConfiguration.Initialize();
Application.Run(new FenetreHelpdesk());

public sealed class FenetreHelpdesk : Form
{
    private readonly TextBox saisie = new();
    private readonly Label retour = new();

    public FenetreHelpdesk()
    {
        Text = "Helpdesk — accueil";
        Width = 480;
        Height = 240;

        Label titre = new() { Text = "Sujet du ticket", Dock = DockStyle.Top, Height = 28 };
        saisie.Dock = DockStyle.Top;
        Button bouton = new() { Text = "Afficher", Dock = DockStyle.Top, Height = 35 };
        retour.Dock = DockStyle.Fill;
        retour.TextAlign = ContentAlignment.MiddleCenter;

        bouton.Click += (sender, args) =>
            retour.Text = string.IsNullOrWhiteSpace(saisie.Text)
                ? "Saisis un sujet."
                : $"Ticket : {saisie.Text.Trim()}";

        Controls.Add(retour);
        Controls.Add(bouton);
        Controls.Add(saisie);
        Controls.Add(titre);
    }
}
```

`DockStyle.Top` accroche les contrôles en haut et `DockStyle.Fill` occupe l'espace restant. L'ordre d'ajout des contrôles influe sur leur disposition ; un conteneur `TableLayoutPanel` offre plus de souplesse si l'écran grandit. `Click` est un événement du bouton, et sa lambda agit ici sur la propriété `Text` du label.


### 3. Séparer affichage et règles

La fenêtre est une **présentation** : elle lit une saisie et affiche un résultat. La règle « sujet non vide » est encore simple et visible. Dès que la règle devient plus riche, mets-la dans une classe de la bibliothèque métier apprise au chapitre 21.

Teste : sujet vide, espaces uniquement, sujet normal, saisie avec espaces de bord. N'utilise pas de `Console.ReadLine` dans une application WinForms : l'interface doit recevoir les saisies de ses contrôles.


## Ateliers — travailler avant de découvrir les corrigés

Chaque atelier possède un résultat contrôlable. Les solutions sont repliées pour laisser le temps de chercher. L'indice ne constitue pas une obligation de le lire.


> [!question]- Atelier 25.1 — Afficher le nom du technicien
> **Consigne :** Ajoute une `TextBox` pour le prénom du technicien et un `Label` de résultat ; un clic affiche `Bonjour Lina` pour la saisie ` Lina `.
>
> **Résultat attendu :** `Bonjour Lina`, sans espaces inutiles.
>
> > [!tip]- Indice facultatif
> > Reprends la fenêtre du cours ; `TextBox.Text.Trim()` enlève les espaces de bord.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > // Dans le constructeur de FenetreHelpdesk :
> > TextBox technicien = new() { Dock = DockStyle.Top };
> > Label message = new() { Dock = DockStyle.Fill };
> > Button saluer = new() { Text = "Saluer", Dock = DockStyle.Top };
> > saluer.Click += (s, e) => message.Text = $"Bonjour {technicien.Text.Trim()}";
> > Controls.Add(message);
> > Controls.Add(saluer);
> > Controls.Add(technicien);
> > ```
> >
> > **Pourquoi :** L’événement `Click` lit l’état de la zone de texte au moment du clic.
> >
> > **Tests complémentaires :** Teste une valeur avec espaces et vérifie le libellé.
>


> [!question]- Atelier 25.2 — Empêcher un sujet vide
> **Consigne :** Le bouton de la première fenêtre doit afficher `Sujet obligatoire` lorsque la zone est vide ou blanche. Sinon il affiche le sujet nettoyé.
>
> **Résultat attendu :** Entrée `  ` : message d’erreur ; entrée `Écran` : `Écran`.
>
> > [!tip]- Indice facultatif
> > Utilise la méthode `string.IsNullOrWhiteSpace` présentée dans le chapitre et `Trim`.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > bouton.Click += (sender, args) =>
> >     retour.Text = string.IsNullOrWhiteSpace(saisie.Text)
> >         ? "Sujet obligatoire"
> >         : saisie.Text.Trim();
> > ```
> >
> > **Pourquoi :** La validation intervient avant l’affichage afin de ne jamais accepter un sujet fait uniquement d’espaces.
> >
> > **Tests complémentaires :** Teste une chaîne vide, trois espaces et ` Écran `.
>


> [!question]- Atelier 25.3 — Rendre la fenêtre redimensionnable
> **Consigne :** Dans l’interface du cours, fixe un titre, une largeur initiale de 600 et place le label de retour pour qu’il utilise l’espace restant.
>
> **Résultat attendu :** Le titre apparaît et la zone de résultat s’étire lorsqu’on agrandit la fenêtre.
>
> > [!tip]- Indice facultatif
> > `Width`, `Text` et `DockStyle.Fill` sont dans la démonstration.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > Text = "Helpdesk — démonstration";
> > Width = 600;
> > retour.Dock = DockStyle.Fill;
> > ```
> >
> > **Pourquoi :** Le remplissage utilise la géométrie du formulaire plutôt que des coordonnées absolues.
> >
> > **Tests complémentaires :** Agrandis et réduis la fenêtre : le label doit rester visible.
>


## Bilan et prochaine étape

**Tu dois savoir :** Créer une fenêtre Windows native, y disposer des contrôles et afficher une première information métier.

**Pour vérifier ta maîtrise :** refais au moins un exercice sans regarder la solution, explique chaque nouvelle API de ce chapitre et confirme les cas limites. Ne coche la validation qu'après cette vérification.

**Transition :** L’écran unique fonctionne. Nous allons maintenant naviguer entre plusieurs fenêtres et recevoir leurs résultats sans mélanger les responsabilités.

- [ ] J'ai réalisé les trois ateliers, expliqué les solutions et vérifié les cas limites. #suivi-csharp-apps-v1

[[00 - Sommaire des applications professionnelles|Retour au sommaire]] · [[01 - Tableau de bord|Progression]]


**Précédent :** [[Chapitre 24 - Réagir aux événements avec délégués et abonnements]]

**Suivant :** [[Chapitre 26 - Gérer les actions et la navigation dans Windows Forms]]
