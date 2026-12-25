---
type: cours
parcours: blazor
lot: 10
chapitre: 30
tags: [blazor, cours, lot-10]
---


# Chapitre 30 — Structurer, tester et livrer une solution Blazor avec CI/CD

**Objectif :** préparer un dépôt transmissible : architecture compréhensible, tests exécutables, pipeline vérifiable et déploiement contrôlé. Le projet fil rouge devient un produit livrable.

**Prérequis :** chapitres 15, 21–27, 29. Tu as déjà pratiqué services, EF Core, Identity, sécurité et bUnit. Le chapitre 30 les fait fonctionner **ensemble**.

## 1. Choisir une structure simple

Pour une équipe débutante, ne crée pas dix projets pour impressionner. Exemple pour TeamDesk :

```text
TeamDesk/
├── TeamDesk.slnx                 # si ton SDK produit ce format
├── src/TeamDesk.Web/             # Blazor Web App, Identity, endpoints
│   ├── Components/               # Pages, Layout, petits composants
│   ├── Domain/                   # Entités métier simples
│   ├── Data/                     # EF Core, migrations, requêtes
│   └── Services/                 # opérations métier, contrôles d'accès
├── tests/TeamDesk.Tests/         # règles C# et composants bUnit
├── docs/                         # ADR, recette, runbook, schémas
└── .github/workflows/ci.yml
```

Une solution `.sln` reste également valable. Si tu suis le modèle de formation `dotnet new blazor -n TeamDesk`, tu peux commencer avec un seul projet `TeamDesk` + un projet de tests. La séparation en projets physiques n'est justifiée que si les dépendances le demandent.

## 2. Responsabilités et dépendances

| Couche | Doit contenir | Ne doit pas contenir |
|---|---|---|
| Page/composant | affichage, `EditForm`, interactions | SQL brut, secrets |
| Service métier | décisions, règles, contrôle des droits | HTML, accès direct au DOM |
| Accès aux données | requêtes EF Core, transactions | logique de navigation UI |
| Tests | scénarios précis, données factices | base de production |

Dans Blazor Interactive Server, évite un `DbContext` partagé dans plusieurs opérations asynchrones d'un même circuit. Le patron du cours est `IDbContextFactory<T>` ou un contexte à durée de vie contrôlée **par opération**. Le service filtre les données selon l'utilisateur authentifié : le contrôle d'accès n'est jamais délégué au seul composant Razor.

## 3. Décision d'architecture (ADR)

Documente les choix qui auraient des conséquences futures. Un ADR court : contexte, options, décision, conséquences, date. Exemple :

```markdown
# ADR-001 — Mode d'interactivité
Contexte : tableau de tâches à accès authentifié, SQL côté serveur.
Décision : Interactive Server pour la V1.
Raisons : simplicité de déploiement des services sécurisés.
Conséquences : dépendance au circuit réseau et suivi SignalR.
Révision : comparer WebAssembly si une exigence offline apparaît.
```

Ne qualifie pas « microservices » ou « Clean Architecture » d'obligatoires. L'architecture doit permettre de travailler et de tester sans multiplier les couches sans bénéfice.

## 4. Test pyramid adapté à la V1

1. **Unitaires** : règles de durée/état, filtre d'autorisation, validation des demandes.
2. **Composants bUnit** : état vide, formulaire invalide, clic et callback, état de chargement.
3. **Intégration** : requêtes EF Core (avec une vraie base de test), endpoints authentifiés et refus d'accès.
4. **Recette manuelle** : parcours au clavier, navigateur, connexion, déconnexion, déploiement.

Pour les requêtes dépendantes du comportement SQL, une base en mémoire EF Core peut donner des résultats trompeurs. Préfère une base de test du fournisseur réel ou une SQLite jetable si cette différence est explicitement acceptée. Ne prétends pas qu'un test bUnit remplace une autorisation d'API.

## 5. Automatiser la qualité avec GitHub Actions

Le fichier `.github/workflows/ci.yml` fourni dans les ressources lance restauration, compilation, tests et publication. Exemple minimal :

```yaml
name: CI Blazor
on:
  push:
  pull_request:
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-dotnet@v4
        with:
          dotnet-version: '10.0.x'
      - run: dotnet restore
      - run: dotnet build -c Release --no-restore
      - run: dotnet test -c Release --no-build
```

Le workflow suppose que les projets nécessaires sont repérables à la racine et que les tests ne réclament ni SQL Server local ni clé secrète. Adapte le chemin ou fournis des services de test ; **ne laisse pas des tests d'intégration échouer parce que l'environnement n'a pas été préparé**. Pour éviter les coûts ou les permissions excessives, n'active pas de déploiement automatique avant d'avoir stabilisé le pipeline de vérification.

## 6. CD : déployer seulement ce qui a été vérifié

Exemple de politique : branche de travail → pull request → CI verte → revue → merge → package versionné → approbation manuelle → publication → recette → possibilité de revenir en arrière. L'action `azure/login@v2` peut utiliser une identité fédérée OIDC et `azure/webapps-deploy@v3` le package généré, à condition de configurer préalablement la fédération et les autorisations Azure. Les ressources contiennent **la CI locale au dépôt**, pas de fausse identité Azure ni de credentials inventés.

Le pipeline doit distinguer l'environnement de test et celui de production. Une migration destructrice sans sauvegarde n'est pas un « déploiement automatisé réussi ».

## 7. Critères de livraison

Le livrable final contient : README d'installation, variables à fournir (sans secrets), diagramme des composants, modèle de données, ADR, démonstration des cas métier, tests, checklist sécurité, publication testée, procédure de rollback et limites connues. Une capture de page d'accueil n'est pas une recette d'application.

**Application :** commence [[80 - Projets/Projet 04 - TeamDesk/00 - Présentation|TeamDesk]] pour appliquer les trois derniers chapitres. Réalise ensuite [[80 - Projets/Projet 05 - Application autonome/00 - Mission|le projet autonome]] sans copier un corrigé final.

### Documentation officielle

- [Déployer avec GitHub Actions sur Azure](https://learn.microsoft.com/en-us/azure/app-service/deploy-github-actions)
- [Conseils de performances ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/performance/performance-best-practices)
