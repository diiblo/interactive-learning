# Recette technique — Lot 10

Les commandes suivantes sont à exécuter **sur une machine dotée du SDK .NET 10**. L'archive fournit des cours et des exemples **non compilés ici**.

## Chapitre 28

- [ ] Le `Virtualize` réduit le DOM par rapport à la boucle complète.
- [ ] Une liste de 10 000 éléments reste navigable sans perdre la cohérence.
- [ ] Une requête EF paginée n'exécute pas `ToList` avant `Skip`/`Take`.
- [ ] Les formulaires sont navigables au clavier avec erreurs textuelles.

## Chapitre 29

- [ ] `dotnet build -c Release` aboutit dans le projet réel.
- [ ] `dotnet test` exécute les tests disponibles.
- [ ] `dotnet publish` génère un package exploitable.
- [ ] Une cible locale (IIS ou Docker) a été démarrée et testée.
- [ ] La route de vie répond, le login fonctionne, aucune chaîne secrète n'est publiée.

## Chapitre 30

- [ ] La solution possède un README et un ADR.
- [ ] Une méthode sensible contrôle le droit sur l'enregistrement concerné.
- [ ] Les tests C#, bUnit et d'accès croisé ont été réalisés.
- [ ] GitHub Actions réussit dans l'environnement réellement configuré (sinon : non testé).
- [ ] Une version et un rollback de test sont documentés.

## Projets

- [ ] TeamDesk suit sa [[80 - Projets/Projet 04 - TeamDesk/05 - Recette et evaluation|recette d'acceptation]].
- [ ] L'application autonome a un [[80 - Projets/Projet 05 - Application autonome/03 - Dossier de livraison|dossier de livraison]] et sa grille remplie.

Le contrôle des liens Markdown dans le ZIP n'est **pas** un test d'exécution de C#/Razor.
