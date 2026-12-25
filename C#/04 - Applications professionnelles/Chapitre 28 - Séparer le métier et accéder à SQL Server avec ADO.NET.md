---
title: "Chapitre 28 — Séparer le métier et accéder à SQL Server avec ADO.NET"
type: cours
parcours: csharp-applications-v1
ordre: 28
obligatoire: true
tags: [csharp, applications-professionnelles, learning-by-doing]
---
# Chapitre 28 — Séparer le métier et accéder à SQL Server avec ADO.NET

> [!info] Dans le parcours
> [[00 - Sommaire des applications professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 4 — .NET 10 / C# 14

**Objectif concret :** Organiser la solution en couches et lire ou ajouter des tickets dans une base SQL Server locale à l’aide de requêtes paramétrées.

**Prérequis :** Chapitre 21 : bibliothèques et tests ; chapitre 20 : exceptions ; chapitre 27 : opérations async (utile mais non exigé pour le premier accès). **SQL Server doit être installé séparément**.

**Comment travailler :** lis une section, **reproduis le code dans le projet et le fichier indiqués**, compare le résultat, puis tente les ateliers. Un exercice ne nécessite aucune API non expliquée : lorsqu'une petite API complémentaire est fournie dans sa consigne, il faut seulement la réutiliser.

## Cours pas à pas


### 1. Distinguer présentation, métier et persistance

Une application professionnelle gagne à séparer trois rôles : **présentation** (console ou WinForms), **métier** (règles du ticket), **persistance** (lire et écrire les données). Cette séparation ne signifie pas obligatoirement trois serveurs ou trois applications : ce sont d'abord des responsabilités indépendantes.

La présentation ne devrait pas contenir des textes SQL. Une bibliothèque métier n'a pas à connaître `MessageBox`. Une classe de dépôt (*repository*) concentre les commandes SQL et retourne des objets adaptés à l'usage métier.

Le laboratoire accompagne cette leçon avec la base dédiée `LBD_Helpdesk` et une table `dbo.Tickets` (colonnes `Id`, `Sujet`, `EstClos`). **Lis et exécute** le script `Initialiser_Helpdesk.sql` uniquement sur une instance de développement ; il n'accède à aucune table d'un autre schéma utilisateur.


### 2. Préparer le projet et la connexion sans secret en dur

Crée une nouvelle console et installe le fournisseur actuel, via NuGet :

```powershell
dotnet new console -n Helpdesk.Sql -f net10.0
cd Helpdesk.Sql
dotnet add package Microsoft.Data.SqlClient
```

`Microsoft.Data.SqlClient` est la bibliothèque de connexion SQL Server. Utilise une **variable d'environnement** `HELPDESK_SQL_CONNECTION` pour la chaîne de connexion ; ne stocke jamais de mot de passe dans un ZIP partagé. Exemple PowerShell **pour une instance locale de développement sous Windows avec authentification intégrée** :

```powershell
$env:HELPDESK_SQL_CONNECTION = 'Server=localhost;Database=LBD_Helpdesk;Integrated Security=True;Encrypt=True;TrustServerCertificate=True;'
```

`TrustServerCertificate=True` facilite uniquement un labo local lorsque le certificat n'est pas approuvé. En production, configure un certificat valide et ne désactive pas sa vérification.


### 3. Lire des lignes avec SqlConnection, SqlCommand et SqlDataReader

Après avoir initialisé la base, le programme suivant affiche les tickets non clos. Remplace **entièrement** le `Program.cs` de la console `Helpdesk.Sql` :

```csharp
using Microsoft.Data.SqlClient;
using System.Data;

string chaine = Environment.GetEnvironmentVariable("HELPDESK_SQL_CONNECTION")
    ?? throw new InvalidOperationException("Variable HELPDESK_SQL_CONNECTION absente.");
using SqlConnection connexion = new(chaine);
connexion.Open();
using SqlCommand commande = new(
    "SELECT Id, Sujet FROM dbo.Tickets WHERE EstClos = @clos ORDER BY Id", connexion);
commande.Parameters.Add("@clos", SqlDbType.Bit).Value = false;
using SqlDataReader lecteur = commande.ExecuteReader();
while (lecteur.Read())
    Console.WriteLine($"{lecteur.GetInt32(0)} : {lecteur.GetString(1)}");
```

Les colonnes sont lues dans l'ordre du `SELECT`. Le paramètre `@clos` transmet une valeur, **pas un morceau de SQL**. La forme `using` libère les connexions et lecteurs même si une exception survient. `SqlDbType.Bit` correspond à un booléen SQL.


### 4. Insérer une valeur avec un paramètre typé

Pour ajouter un ticket, utilise une commande paramétrée, et non une concaténation :

```csharp
using SqlCommand ajout = new(
    "INSERT INTO dbo.Tickets (Sujet, EstClos) VALUES (@sujet, @clos)", connexion);
ajout.Parameters.Add("@sujet", SqlDbType.NVarChar, 120).Value = "Écran indisponible";
ajout.Parameters.Add("@clos", SqlDbType.Bit).Value = false;
int lignes = ajout.ExecuteNonQuery();
Console.WriteLine($"Lignes ajoutées : {lignes}");
```

**Important :** ce fragment se place dans un programme qui a **déjà créé et ouvert `connexion`**. Pour éviter les doublons lors des tests, le script d'initialisation fournit ses propres données ; l'exercice d'insertion peut être relancé après réinitialisation du laboratoire. `ExecuteNonQuery` indique généralement le nombre de lignes affectées.

Les lecteurs asynchrones `OpenAsync` / `ExecuteReaderAsync` sont une étape suivante possible après le chapitre 27. Ils sont présentés dans le laboratoire facultatif, mais ne sont pas nécessaires à l'atelier de lecture.

### Lire une seule valeur avec ExecuteScalar

Lorsque le résultat SQL contient **une cellule**, `ExecuteScalar` évite d'ouvrir un lecteur ligne par ligne. Ce fragment s'exécute après l'ouverture de `connexion`, comme le précédent :

```csharp
using SqlCommand compter = new("SELECT COUNT(*) FROM dbo.Tickets WHERE EstClos = @clos", connexion);
compter.Parameters.Add("@clos", SqlDbType.Bit).Value = false;
int nombre = Convert.ToInt32(compter.ExecuteScalar());
Console.WriteLine($"Tickets ouverts : {nombre}");
```

Le script initial crée deux tickets ouverts. Si tu as ajouté d'autres tickets, le compte augmente : il ne faut pas comparer le total à une constante après avoir modifié la base.


## Ateliers — travailler avant de découvrir les corrigés

Chaque atelier possède un résultat contrôlable. Les solutions sont repliées pour laisser le temps de chercher. L'indice ne constitue pas une obligation de le lire.


> [!question]- Atelier 28.1 — Lire uniquement les tickets ouverts
> **Consigne :** Après initialisation de `LBD_Helpdesk`, lis `Id` et `Sujet` de `dbo.Tickets` où `EstClos` vaut faux.
>
> **Résultat attendu :** Les références affichées correspondent aux lignes ouvertes du script d’initialisation.
>
> > [!tip]- Indice facultatif
> > Reprends le `SELECT` paramétré de la démonstration.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > using Microsoft.Data.SqlClient;
> > using System.Data;
> > string chaine = Environment.GetEnvironmentVariable("HELPDESK_SQL_CONNECTION")
> >     ?? throw new InvalidOperationException("Chaîne absente.");
> > using SqlConnection connexion = new(chaine);
> > connexion.Open();
> > using SqlCommand commande = new("SELECT Id, Sujet FROM dbo.Tickets WHERE EstClos = @clos ORDER BY Id", connexion);
> > commande.Parameters.Add("@clos", SqlDbType.Bit).Value = false;
> > using SqlDataReader lecteur = commande.ExecuteReader();
> > while (lecteur.Read())
> >     Console.WriteLine($"{lecteur.GetInt32(0)} : {lecteur.GetString(1)}");
> > ```
> >
> > **Pourquoi :** Le prédicat utilise un paramètre SQL et le lecteur traite chaque ligne sans supposer qu’une ligne existe.
> >
> > **Tests complémentaires :** Inverse la valeur du paramètre et retrouve les tickets clos.
>


> [!question]- Atelier 28.2 — Ajouter un sujet de ticket
> **Consigne :** Insère un ticket `PC en panne` non clos avec deux paramètres, puis affiche le nombre de lignes insérées.
>
> **Résultat attendu :** Le résultat attendu est `1`, hors déclencheurs spéciaux ; le ticket se retrouve en lecture.
>
> > [!tip]- Indice facultatif
> > Utilise `ExecuteNonQuery` et `SqlDbType.NVarChar` de taille 120.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > using Microsoft.Data.SqlClient;
> > using System.Data;
> > string chaine = Environment.GetEnvironmentVariable("HELPDESK_SQL_CONNECTION")!;
> > using SqlConnection connexion = new(chaine);
> > connexion.Open();
> > using SqlCommand commande = new("INSERT INTO dbo.Tickets (Sujet, EstClos) VALUES (@sujet, @clos)", connexion);
> > commande.Parameters.Add("@sujet", SqlDbType.NVarChar, 120).Value = "PC en panne";
> > commande.Parameters.Add("@clos", SqlDbType.Bit).Value = false;
> > Console.WriteLine(commande.ExecuteNonQuery());
> > ```
> >
> > **Pourquoi :** La base décide elle-même de l’identifiant ; les paramètres sont séparés de la requête.
> >
> > **Tests complémentaires :** Réinitialise le labo pour repartir d’un jeu de données stable.
>


> [!question]- Atelier 28.3 — Isoler une recherche dans un dépôt
> **Consigne :** Crée une classe `TicketRepository` dont une méthode `CompterOuverts()` retourne le nombre de tickets non clos en utilisant `SELECT COUNT(*)` et `ExecuteScalar` (décrit ici comme lecture d’une valeur unique).
>
> **Résultat attendu :** La console affiche le compte réel des tickets ouverts.
>
> > [!tip]- Indice facultatif
> > Transmets la chaîne de connexion au constructeur ; utilise `Convert.ToInt32(commande.ExecuteScalar())`.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > using Microsoft.Data.SqlClient;
> > using System.Data;
> > public sealed class TicketRepository(string chaine)
> > {
> >     public int CompterOuverts()
> >     {
> >         using SqlConnection connexion = new(chaine);
> >         connexion.Open();
> >         using SqlCommand commande = new("SELECT COUNT(*) FROM dbo.Tickets WHERE EstClos = @clos", connexion);
> >         commande.Parameters.Add("@clos", SqlDbType.Bit).Value = false;
> >         return Convert.ToInt32(commande.ExecuteScalar());
> >     }
> > }
> > // Program.cs :
> > // var depot = new TicketRepository(Environment.GetEnvironmentVariable("HELPDESK_SQL_CONNECTION")!);
> > // Console.WriteLine(depot.CompterOuverts());
> > ```
> >
> > **Pourquoi :** Le dépôt protège l’appelant des détails SqlCommand et rend le code plus simple à isoler pour les tests.
> >
> > **Tests complémentaires :** Compte après insertion d’un ticket ouvert, puis d’un ticket clos.
>


## Bilan et prochaine étape

**Tu dois savoir :** Organiser la solution en couches et lire ou ajouter des tickets dans une base SQL Server locale à l’aide de requêtes paramétrées.

**Pour vérifier ta maîtrise :** refais au moins un exercice sans regarder la solution, explique chaque nouvelle API de ce chapitre et confirme les cas limites. Ne coche la validation qu'après cette vérification.

**Transition :** Les tickets sont stockés dans SQL Server. Nous allons maintenant les présenter dans un tableau graphique sans réimplémenter une grille cellule par cellule.

- [ ] J'ai réalisé les trois ateliers, expliqué les solutions et vérifié les cas limites. #suivi-csharp-apps-v1

[[00 - Sommaire des applications professionnelles|Retour au sommaire]] · [[01 - Tableau de bord|Progression]]


**Précédent :** [[Chapitre 27 - Exécuter des traitements asynchrones et des requêtes HTTP]]

**Suivant :** [[Chapitre 29 - Afficher et actualiser les données dans DataGridView]]
