---
type: sources
parcours: blazor
lot: 9
tags: [blazor, references, lot-09]
---
# Sources techniques — lot 09

Références consultées pour préparer ce lot, en complément des cours antérieurs. Elles servent à vérifier les exemples et les comportements de .NET 10 ; les TP et explications sont reformulés pour le parcours.

- [Microsoft — Modes de rendu dans une Blazor Web App (.NET 10)](https://learn.microsoft.com/fr-fr/aspnet/core/blazor/components/render-modes?view=aspnetcore-10.0) : Static SSR, Interactive Server, WebAssembly, Auto, prérendu et `RendererInfo`.
- [Microsoft — Authentification et autorisation Blazor (.NET 10)](https://learn.microsoft.com/fr-fr/aspnet/core/blazor/security/?view=aspnetcore-10.0) : protection des données sensibles, `AuthorizeView`, attributs et vérification serveur.
- [Microsoft — Scénarios de sécurité côté serveur (.NET 10)](https://learn.microsoft.com/en-us/aspnet/core/blazor/security/additional-scenarios?view=aspnetcore-10.0) : autorisation globale ou localisée.
- [Microsoft — Sécurité WebAssembly (.NET 10)](https://learn.microsoft.com/en-us/aspnet/core/blazor/security/webassembly/?view=aspnetcore-10.0) : application cliente non fiable et API autorisée.
- [bUnit — Créer un projet de tests](https://bunit.dev/docs/getting-started/create-test-project.html) : modèle bUnit et intégration dans une solution.
- [bUnit — Écrire des tests de composants](https://bunit.dev/docs/getting-started/writing-tests.html) : `BunitContext`, rendu et assertions.
- [bUnit — Vérifier le HTML](https://bunit.dev/docs/verification/verify-markup.html) : sélecteurs et comparaison sémantique.
- [bUnit — Simuler authentification et autorisation](https://bunit.dev/docs/test-doubles/auth.html) : `AddAuthorization`, rôles, politiques et tests d'affichage.

> **Compatibilité :** tutoriel ciblé sur .NET 10. Les API de bUnit ayant évolué, les exemples du lot suivent `BunitContext`/`Render<T>` plutôt que les anciennes variantes `TestContext`/`RenderComponent<T>`. Vérifier la documentation pour la version installée.

[[01 - Tableau de bord|Tableau de bord]] · [[02 - Programme|Programme]]
