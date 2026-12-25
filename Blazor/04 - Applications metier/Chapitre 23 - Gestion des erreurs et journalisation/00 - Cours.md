---
type: cours
parcours: blazor
lot: 8
chapitre: 23
tags: [blazor, cours, lot-08]
---


# Chapitre 23 — Gestion des erreurs et journalisation

**Objectif :** distinguer erreurs métier, erreurs techniques et comportements de reprise. Une application fiable doit donner un message compréhensible à l'utilisateur et garder les détails utiles au diagnostic **côté serveur**.

## 1. Trois catégories

| Type | Exemple | Traitement |
|---|---|---|
| Validation | Durée de saisie négative | Refuser l'enregistrement, montrer une règle métier |
| Fonctionnement | Ressource absente, dépendance indisponible | Message neutre, log contextualisé, reprise si possible |
| Sécurité | Lecture d'un autre utilisateur | Refuser l'accès, ne pas révéler si la donnée existe |

Ne transforme jamais toutes les exceptions en « succès » ou en simple `return null` silencieux. Ne retourne pas `ex.ToString()` à l'utilisateur.

## 2. `ILogger<T>` et informations utiles

```csharp
public sealed class TempsService
{
    private readonly ILogger<TempsService> _logger;
    public TempsService(ILogger<TempsService> logger) => _logger = logger;

    public async Task ImporterAsync(string correlationId, CancellationToken ct)
    {
        try
        {
            await Task.Delay(50, ct); // Remplacer par l'opération réelle
            _logger.LogInformation("Import terminé. CorrelationId={Id}", correlationId);
        }
        catch (OperationCanceledException) when (ct.IsCancellationRequested)
        {
            _logger.LogInformation("Import annulé. CorrelationId={Id}", correlationId);
            throw;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Échec import. CorrelationId={Id}", correlationId);
            throw;
        }
    }
}
```

Le **logging structuré** utilise des champs (`{Id}`), pas des chaînes concaténées. Ne loggue ni mot de passe, ni jeton, ni fichier confidentiel, ni chaîne de connexion. Les logs doivent être accessibles aux personnes autorisées seulement.

## 3. Afficher un état d'erreur compréhensible

```razor
@if (erreur is not null)
{
    <p role="alert">@erreur</p>
}
```

Dans le gestionnaire d'un bouton :

```csharp
try
{
    await service.SauverAsync();
    erreur = null;
}
catch (DbUpdateException ex)
{
    logger.LogError(ex, "Enregistrement impossible");
    erreur = "Enregistrement indisponible. Réessaie plus tard.";
}
```

Cet extrait suppose `using Microsoft.EntityFrameworkCore;` et l'injection des services. N'utilise pas un catch général pour dissimuler une erreur de programmation.

## 4. `ErrorBoundary`

Une `ErrorBoundary` capture les exceptions non gérées de ses descendants et affiche une interface de repli :

```razor
<ErrorBoundary>
    <ChildContent>
        <ComposantFragile />
    </ChildContent>
    <ErrorContent>
        <p role="alert">Cette zone est momentanément indisponible.</p>
    </ErrorContent>
</ErrorBoundary>
```

**Attention au mode de rendu :** avec rendu statique uniquement, la frontière ne capture pas les événements interactifs ultérieurs. Place-la dans une partie **réellement interactive** et teste les actions. Récupérer après une erreur peut impliquer `Recover()` et la réinitialisation de l'état.

## 5. Différencier développement / production

En développement, utilise les journaux détaillés pour identifier le problème. En production, ne renvoie pas de traces d'exception ou de chaînes de connexion au navigateur. Configure les fournisseurs de logs et une politique de conservation/rétention adaptée au contexte. Le bandeau d'erreur Blazor signale au client un incident, pas nécessairement sa cause technique.

## 6. Prévenir les doubles écritures

Une exception peut se produire **après** que SQL a accepté une écriture. Ne relance pas aveuglément un `POST` ni une insertion après timeout. Pour TimeFlow, distingue : validation, écriture unique, confirmation ; privilégie un identifiant d'opération ou une contrainte d'unicité lorsque le métier exige une déduplication.

## 7. Organiser une recette de diagnostic

Déclenche volontairement : validation invalide, connexion DB indisponible en local, cancellation, retour 403, fichier trop grand. Pour chaque cas, note la catégorie, le message UI attendu, le log serveur attendu et l'état des données. Après le test, rétablis un environnement normal.

## Validation du chapitre

Je sais expliquer la différence entre `ILogger` et message UI, ajouter une `ErrorBoundary`, tester un scénario d'erreur et éviter les journaux sensibles.


## Ateliers progressifs

- [[04 - Applications metier/Chapitre 23 - Gestion des erreurs et journalisation/01 - Ateliers/TP 23.01 - Classer les erreurs métier et techniques|TP 23.01 — Classer les erreurs métier et techniques]] · [[04 - Applications metier/Chapitre 23 - Gestion des erreurs et journalisation/02 - Corriges/Correction TP 23.01 - Classer les erreurs métier et techniques|Corrigé]]
- [[04 - Applications metier/Chapitre 23 - Gestion des erreurs et journalisation/01 - Ateliers/TP 23.02 - Ajouter un logger structuré|TP 23.02 — Ajouter un logger structuré]] · [[04 - Applications metier/Chapitre 23 - Gestion des erreurs et journalisation/02 - Corriges/Correction TP 23.02 - Ajouter un logger structuré|Corrigé]]
- [[04 - Applications metier/Chapitre 23 - Gestion des erreurs et journalisation/01 - Ateliers/TP 23.03 - Afficher un message utile|TP 23.03 — Afficher un message utile]] · [[04 - Applications metier/Chapitre 23 - Gestion des erreurs et journalisation/02 - Corriges/Correction TP 23.03 - Afficher un message utile|Corrigé]]
- [[04 - Applications metier/Chapitre 23 - Gestion des erreurs et journalisation/01 - Ateliers/TP 23.04 - Ajouter une ErrorBoundary|TP 23.04 — Ajouter une ErrorBoundary]] · [[04 - Applications metier/Chapitre 23 - Gestion des erreurs et journalisation/02 - Corriges/Correction TP 23.04 - Ajouter une ErrorBoundary|Corrigé]]
- [[04 - Applications metier/Chapitre 23 - Gestion des erreurs et journalisation/01 - Ateliers/TP 23.05 - Distinguer annulation et erreur|TP 23.05 — Distinguer annulation et erreur]] · [[04 - Applications metier/Chapitre 23 - Gestion des erreurs et journalisation/02 - Corriges/Correction TP 23.05 - Distinguer annulation et erreur|Corrigé]]
- [[04 - Applications metier/Chapitre 23 - Gestion des erreurs et journalisation/01 - Ateliers/TP 23.06 - Construire la recette des incidents|TP 23.06 — Construire la recette des incidents]] · [[04 - Applications metier/Chapitre 23 - Gestion des erreurs et journalisation/02 - Corriges/Correction TP 23.06 - Construire la recette des incidents|Corrigé]]

## Références et navigation

[[90 - Ressources/22 - Sources officielles - Lot 08.md|Documentation Microsoft (lot 08)]] · [[01 - Tableau de bord|Suivi unique]]

[[04 - Applications metier/Chapitre 22 - Roles et autorisations/00 - Cours|← Chapitre précédent]] · [[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/00 - Cours|Suite →]]
