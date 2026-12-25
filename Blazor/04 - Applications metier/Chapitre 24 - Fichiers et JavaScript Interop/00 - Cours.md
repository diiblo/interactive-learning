---
type: cours
parcours: blazor
lot: 8
chapitre: 24
tags: [blazor, cours, lot-08]
---


# Chapitre 24 — Fichiers et JavaScript Interop

**Objectif :** permettre à l'utilisateur d'importer un justificatif simple, l'enregistrer sans vulnérabilité évidente, puis déclencher une fonction navigateur depuis C#.

## 1. Manipuler un fichier avec `InputFile`

```razor
@using Microsoft.AspNetCore.Components.Forms
<InputFile OnChange="OnSelected" accept=".txt" />
```

Un `IBrowserFile` fournit une taille **déclarée par le client**, son nom et son flux. Il ne garantit pas que le contenu est sûr. N'utilise ni l'extension ni la taille déclarée seules comme barrière de sécurité.

## 2. Limiter le flux côté serveur

```csharp
private const long MaxBytes = 1_048_576; // 1 Mio

private async Task OnSelected(InputFileChangeEventArgs e)
{
    var file = e.File;
    if (file.Size > MaxBytes)
    {
        message = "Fichier trop volumineux.";
        return;
    }

    var root = Path.Combine(builder.Environment.ContentRootPath, "PrivateUploads");
    Directory.CreateDirectory(root);
    var safeName = Path.GetRandomFileName();
    var destination = Path.Combine(root, safeName);
    await using var output = File.Create(destination);
    await file.OpenReadStream(MaxBytes).CopyToAsync(output);
}
```

*Extrait conceptuel :* `builder.Environment` n'est accessible que dans `Program.cs`. Dans un composant, injecte un service serveur `IFileStorage` qui reçoit le répertoire du serveur via l'environnement d'hébergement. **Ne copie pas ce code tel quel dans `@code`** : utilise le fichier de référence `UploadNotes.razor` et `PrivateFileStorage.cs` joints à ce lot.

## 3. Règles de sécurité des fichiers

- Stocker hors de `wwwroot` pour les fichiers privés.
- Générer le **nom physique** côté serveur ; conserver le nom affiché éventuellement après nettoyage.
- Limiter taille, nombre et types acceptés. Valider le contenu pour un usage réel ; envisager une analyse antivirus et des quotas.
- N'autoriser lecture/téléchargement qu'après vérification de l'identité et du propriétaire.
- Ne jamais accepter un chemin libre fourni par le client.
- Éviter la lecture de gros fichiers en `byte[]` ou `MemoryStream` ; préférer le streaming.

## 4. Quand utiliser JavaScript Interop ?

Blazor fournit l'interactivité en C#. Utilise JS pour ce qui dépend vraiment d'API du navigateur : focus, presse-papiers, certains objets DOM ou bibliothèques JS. N'utilise pas JS pour lire directement le SQL ou appliquer des règles d'autorisation.

Place `browserTools.js` dans `wwwroot/js/` :

```javascript
export function focusElement(element) {
  if (element) element.focus();
}
```

Puis importe-le depuis un composant **après le rendu initial** :

```csharp
module = await JS.InvokeAsync<IJSObjectReference>("import", "./js/browserTools.js");
await module.InvokeVoidAsync("focusElement", elementRef);
```

Le composant complet doit injecter `IJSRuntime`, obtenir `elementRef` via `@ref`, et libérer `IJSObjectReference` dans `DisposeAsync`, en tolérant la déconnexion côté serveur.

## 5. Protéger le cycle de vie

Une page pré-rendue n'a pas encore de DOM exploitable. Appeler JS depuis `OnInitialized` est une erreur courante ; place l'initialisation dans `OnAfterRenderAsync(firstRender)` et teste le cas où l'utilisateur ferme l'onglet avant l'appel.

## 6. Défi : raccourci vers un champ de saisie

Créer un bouton « Placer le curseur dans le titre ». Le bouton appelle JS via un module chargé, sélectionne le champ de saisie et laisse le reste de la page fonctionnel après navigation. Proposer un retour neutre si JS n'est pas prêt.

## Validation du chapitre

Je sais imposer une taille maximale à un flux, stocker des fichiers privés avec un nom sûr, identifier une API navigateur utile, importer un module JS et libérer ses ressources.


## Ateliers progressifs

- [[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/01 - Ateliers/TP 24.01 - Choisir un fichier avec InputFile|TP 24.01 — Choisir un fichier avec InputFile]] · [[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/02 - Corriges/Correction TP 24.01 - Choisir un fichier avec InputFile|Corrigé]]
- [[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/01 - Ateliers/TP 24.02 - Imposer une limite de taille|TP 24.02 — Imposer une limite de taille]] · [[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/02 - Corriges/Correction TP 24.02 - Imposer une limite de taille|Corrigé]]
- [[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/01 - Ateliers/TP 24.03 - Générer un nom physique sûr|TP 24.03 — Générer un nom physique sûr]] · [[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/02 - Corriges/Correction TP 24.03 - Générer un nom physique sûr|Corrigé]]
- [[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/01 - Ateliers/TP 24.04 - Isoler les fichiers par propriétaire|TP 24.04 — Isoler les fichiers par propriétaire]] · [[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/02 - Corriges/Correction TP 24.04 - Isoler les fichiers par propriétaire|Corrigé]]
- [[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/01 - Ateliers/TP 24.05 - Importer un module JavaScript|TP 24.05 — Importer un module JavaScript]] · [[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/02 - Corriges/Correction TP 24.05 - Importer un module JavaScript|Corrigé]]
- [[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/01 - Ateliers/TP 24.06 - Libérer les ressources JS|TP 24.06 — Libérer les ressources JS]] · [[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/02 - Corriges/Correction TP 24.06 - Libérer les ressources JS|Corrigé]]

## Références et navigation

[[90 - Ressources/22 - Sources officielles - Lot 08.md|Documentation Microsoft (lot 08)]] · [[01 - Tableau de bord|Suivi unique]]

[[04 - Applications metier/Chapitre 23 - Gestion des erreurs et journalisation/00 - Cours|← Chapitre précédent]] · [[80 - Projets/Projet 03 - TimeFlow/00 - Présentation|Suite →]]
