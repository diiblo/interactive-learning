# 02 — Plan d'architecture cible ReactJS + TailwindCSS (Multi-cours & Extensible)

> **Livrable M2 (F4 / AC3 & AC4) — Contrat d'architecture `02-* ↔ 03-* ↔ 04-* → M3`**  
> **Cours pilote :** `/run/media/alone/Data/projects/e-learning/formation-ms-sql-server-tsql`  
> **Socle amont (`M1 → M2`) :** `01-analyse-pedagogique-et-compatibilite.md`  
> **Périmètre multi-cours :** 9 formations réparties en 3 familles (`A`, `B`, `C`) + `Docker_Note.md`  
> **Contrainte stricte :** Spécification d'architecture exclusivement rédigée en Markdown (schémas, diagrammes, contrats TypeScript conceptuels et tableaux de tokens). Aucun fichier de code applicatif ReactJS, TypeScript ou TailwindCSS n'est généré sur disque.

---

## Table des matières

- [Synthèse exécutive & invariants contractuels](#synthèse-exécutive--invariants-contractuels)
- [1. Architecture logicielle cible ReactJS + TailwindCSS](#1-architecture-logicielle-cible-reactjs--tailwindcss)
  - [1.1 Choix de pile applicative et principes de découplage](#11-choix-de-pile-applicative-et-principes-de-découplage)
  - [1.2 Arborescence modulaire cible (`src/core/*`, `src/features/*`, `src/ui/*`)](#12-arborescence-modulaire-cible-srccore-srcfeatures-srcui)
  - [1.3 Architecture de routage SPA](#13-architecture-de-routage-spa)
  - [1.4 Gestion d'état, persistance locale, portabilité JSON et synchronisation optionnelle](#14-gestion-détat-persistance-locale-portabilité-json-et-synchronisation-optionnelle)
  - [1.5 Accessibilité WCAG AA et gabarit responsive à 3 zones](#15-accessibilité-wcag-aa-et-gabarit-responsive-à-3-zones)
- [2. Contrats de données canoniques (`CourseManifest` & `UserProgressState`)](#2-contrats-de-données-canoniques-coursemanifest--userprogressstate)
  - [2.1 Modèle canonique du graphe de formation](#21-modèle-canonique-du-graphe-de-formation)
  - [2.2 Union discriminée `ActivityNode` et sous-types pédagogiques](#22-union-discriminée-activitynode-et-sous-types-pédagogiques)
  - [2.3 Contrat d'état utilisateur `UserProgressState`](#23-contrat-détat-utilisateur-userprogressstate)
  - [2.4 Ancrage des invariants vérifiés du cours pilote](#24-ancrage-des-invariants-vérifiés-du-cours-pilote)
- [3. Couche d'ingestion multi-cours (3 familles & notes annexes)](#3-couche-dingestion-multi-cours-3-familles--notes-annexes)
  - [3.1 Contrat d'adaptateur et registre des 9 formations](#31-contrat-dadaptateur-et-registre-des-9-formations)
  - [3.2 Adaptateur Famille A — `DataviewJSLbdAdapter` (`C#`, `SQL Server`, `SSIS`)](#32-adaptateur-famille-a--dataviewjslbdadapter-c-sql-server-ssis)
  - [3.3 Adaptateur Famille B — `Vault30Ch10LotsAdapter` (`Blazor`, `Developpeur agnostique`, `JavaScript`, `React`, `Rust & Dioxus`)](#33-adaptateur-famille-b--vault30ch10lotsadapter-blazor-developpeur-agnostique-javascript-react-rust--dioxus)
  - [3.4 Adaptateur Famille C — `GithubMarkdownAdapter` (`formation-ms-sql-server-tsql`)](#34-adaptateur-famille-c--githubmarkdownadapter-formation-ms-sql-server-tsql)
  - [3.5 Adaptateur transverse — `SupplementaryNotes` (`Docker_Note.md`)](#35-adaptateur-transverse--supplementarynotes-docker_notemd)
- [4. Pipeline de parsing dual en 4 étapes](#4-pipeline-de-parsing-dual-en-4-étapes)
  - [4.1 Vue d'ensemble du pipeline](#41-vue-densemble-du-pipeline)
  - [4.2 Étape 1 — Extracteur YAML et repli déterministe](#42-étape-1--extracteur-yaml-et-repli-déterministe)
  - [4.3 Étape 2 — Résolveur de liens unifié (GitHub, relatif, Obsidian, `§x.y.z`, orphelins)](#43-étape-2--résolveur-de-liens-unifié-github-relatif-obsidian-xyz-orphelins)
  - [4.4 Étape 3 — Normaliseur AST des blocs pédagogiques](#44-étape-3--normaliseur-ast-des-blocs-pédagogiques)
  - [4.5 Étape 4 — Parseur QCM unifié (4 formats)](#45-étape-4--parseur-qcm-unifié-4-formats)
- [5. Interface `ExecutionProvider` pluggable et matrice des 6 providers](#5-interface-executionprovider-pluggable-et-matrice-des-6-providers)
  - [5.1 Contrat d'interface `ExecutionProvider`](#51-contrat-dinterface-executionprovider)
  - [5.2 Matrice complète des 6 providers sur les 9 cours](#52-matrice-complète-des-6-providers-sur-les-9-cours)
  - [5.3 Alignement `sql-tsql` avec l'architecture hybride de `04-*`](#53-alignement-sql-tsql-avec-larchitecture-hybride-de-04-)
- [6. Design System & tokens TailwindCSS (Contrat `M2 → M3` pour Figcraft)](#6-design-system--tokens-tailwindcss-contrat-m2--m3-pour-figcraft)
  - [6.1 Palette chromatique WCAG AA (`>= 4.5:1`)](#61-palette-chromatique-wcag-aa--451)
  - [6.2 Typographie, échelle d'espacement et règles de rendu](#62-typographie-échelle-despacement-et-règles-de-rendu)
  - [6.3 Sémantique visuelle des 4 états de nœuds](#63-sémantique-visuelle-des-4-états-de-nœuds)
  - [6.4 Composants UI partagés et contrat d'assemblage des Écrans 1, 2 et 3](#64-composants-ui-partagés-et-contrat-dassemblage-des-écrans-1-2-et-3)
- [7. Points de flexibilité explicites et gouvernance d'adaptation](#7-points-de-flexibilité-explicites-et-gouvernance-dadaptation)

---

## Synthèse exécutive & invariants contractuels

L'audit du dépôt `/run/media/alone/Data/projects/e-learning` documenté dans `01-analyse-pedagogique-et-compatibilite.md` montre que le cours pilote **`formation-ms-sql-server-tsql`** et les **8 autres cours** (`C#`, `SQL Server`, `SSIS`, `Blazor`, `Developpeur agnostique`, `JavaScript`, `React`, `Rust & Dioxus`, plus `Docker_Note.md`) obéissent à **3 grammaires structurelles très différentes** : des coffres Obsidian pilotés par `dataviewjs` (Famille A), des coffres à cadence fixe de 30 chapitres / 10 lots avec suivis statiques et quiz hétérogènes (Famille B), et un dépôt GitHub Markdown pur à 3 niveaux avec exercices externalisés (Famille C).

Pour éviter de coupler l'interface ReactJS + TailwindCSS aux particularités syntaxiques d'un seul cours, l'architecture cible repose sur **cinq invariants structurants** :

1. **Un modèle canonique unique (`CourseManifest`) :** toute formation est normalisée à l'ingestion (build-time ou pré-compilation JSON) dans un graphe hiérarchique unique (`CourseManifest → ModuleNode → ChapterNode → ActivityNode`). Les écrans React ne consomment jamais de fichiers Markdown bruts spécifiques à une famille.
2. **Trois adaptateurs d'ingestion isolés + assainissement déterministe :** chaque famille dispose de son adaptateur (`DataviewJSLbdAdapter`, `Vault30Ch10LotsAdapter`, `GithubMarkdownAdapter`) complété par `SupplementaryNotes` pour `Docker_Note.md`. Les anomalies vérifiées sur disque (exclusion de `C#/C#.zip`, déduplication `SSIS` v3 vs Lot-1 sur les chapitres `01..03`, dualité QCM/barèmes de `Rust & Dioxus`, portée limitée des `Questions flash` à `JavaScript` Ch `01–06`) sont résolues une seule fois dans cette couche.
3. **Un pipeline de parsing dual en 4 étapes :** extraction YAML avec repli déterministe, résolution unifiée des liens (`relatifs`, racine-relatifs `/SOMMAIRE.md`, `[[wikilinks]]`, `§x.y.z`, badge orphelin `[[DDEV]]`), normalisation AST des composants pédagogiques (`RevealBlock`, `AsciiDiagramBlock`, `CompareDoDontBlock`, `InteractiveChecklist`) et parseur QCM unifié à 4 formats.
4. **Une couche d'exécution pluggable (`ExecutionProvider`) :** 6 fournisseurs typés (`sql-tsql`, `js-browser-sandbox`, `dotnet-blazor-csharp`, `rust-sandbox`, `polyglot-cli`, `conceptual-quiz`) découplent l'interface de défi du moteur d'exécution sous-jacent. En particulier, `sql-tsql` implémente l'architecture hybride spécifiée dans `04-defis-sql-et-moteurs-execution.md`.
5. **Un Design System verrouillé (`M2 → M3`) :** tokens TailwindCSS contrastés WCAG AA (`>= 4.5:1`), typographie `Inter` + `JetBrains Mono` (`tabular-nums`, préservation stricte des diagrammes ASCII `U+2500..U+257F`), et 4 états de nœuds homogènes (`locked`, `unlocked`, `in_progress`, `mastered`) partagés avec `03-parcours-gamification-xp-badges-quiz.md`, `04-defis-sql-et-moteurs-execution.md` et la maquette Figcraft (`M3`).

---

## 1. Architecture logicielle cible ReactJS + TailwindCSS

### 1.1 Choix de pile applicative et principes de découplage

L'application cible est conçue comme une **Single Page Application (SPA) ReactJS + TailwindCSS** capable de fonctionner :
- **en mode 100 % statique (Phase 1)** pour la lecture des leçons, l'arbre de compétences, les quiz multi-types, les défis conceptuels (`Classe A`) et l'aperçu SQL navigateur (`sql.js` borné pour `Classe B`) ;
- **en mode connecté à une passerelle API / BFF légère (Phase 2)** lorsque des exercices exigent un compilateur ou SGBD réel conteneurisé (SQL Server 2022 Docker `mcr.microsoft.com/mssql/server:2022-latest`, `.NET 10`, `rustc`/`cargo`, polyglotte CLI) ou une synchronisation serveur de la progression.

| Couche | Choix technique recommandé | Rôle architectural | Alternative compatible (sans casser les contrats) |
|---|---|---|---|
| **UI & Rendu** | React 19 + TypeScript strict | Composants fonctionnels typés sur les contrats `CourseManifest` et `UserProgressState` | React 18 LTS |
| **Stylisation** | TailwindCSS (v4 ou v3.4+) avec tokens sémantiques | Classes utilitaires gouvernées par une palette WCAG AA unique et un thème dual (surface claire lecture / surface IDE sombre) | CSS Variables natives mappées sur les mêmes tokens |
| **Build & Bundling** | Vite (pipeline statique + pré-compilation JSON des manifestes) | Génération d'un bundle rapide avec découpage par route (`lazy`) et scripts d'ingestion build-time des Markdown | Next.js en export statique ou Astro + React islands |
| **Routage SPA** | React Router (routes hiérarchiques par `courseId`, `moduleId`, `lessonId`, `exerciseId`) | Navigation profonde conservant les liens `§x.y.z`, les favoris et l'état du tiroir de référence | TanStack Router |
| **État applicatif** | Zustand (ou React Context + `useReducer`) avec sélecteurs atomiques | Stockage réactif de `UserProgressState`, du rôle actif, du mode `guided`/`free_roam` et des résultats temporaires | Redux Toolkit |
| **Rendu Markdown & AST** | Pipeline `remark` / `rehype` (ou parseur AST dédié exécuté au build) | Transformation déterministe des callouts, `<details>`, blocs `❌`/`✅`, diagrammes `U+2500..U+257F` et blocs `quiz` en nœuds React | Pré-rendu AST JSON au build + moteur léger client |
| **Éditeur de code** | CodeMirror 6 (mode T-SQL, JS/TS, C#, Rust) | Coloration syntaxique, numérotation de lignes, diagnostics lint temps réel, accessibilité clavier | Monaco Editor (chargement paresseux sur Écran 3) |

**Principe d'isolation stricte (`Core` vs `Features` vs `UI`) :**
- `src/core/*` ne contient **aucun composant React ni classe TailwindCSS** : il porte uniquement les schémas canoniques, les adaptateurs d'ingestion, le parseur, le moteur XP/rangs/badges, le registre `ExecutionProvider` et les adaptateurs de persistance.
- `src/features/*` assemble les vues métier en consommant `src/core/*` par hooks et interfaces stables.
- `src/ui/*` expose les primitives de présentation pures (Design System, coquille `AppShell`, badges d'état, barres XP, modales et tiroirs accessibles).

### 1.2 Arborescence modulaire cible (`src/core/*`, `src/features/*`, `src/ui/*`)

```text
app/
├── content-pipeline/                     # Scripts build-time (Node) convertissant les cours .md en manifestes JSON
│   ├── adapters/                         # Implémentations DataviewJSLbdAdapter, Vault30Ch10LotsAdapter, GithubMarkdownAdapter
│   ├── parser/                           # Pipeline dual 4 étapes (YAML, liens, AST pédagogique, QCM 4 formats)
│   └── output/                           # Manifestes JSON générés par cours + index SupplementaryNotes
└── src/
    ├── core/                             # Logique métier pure (0 dépendance React/DOM)
    │   ├── manifest/
    │   │   ├── schema.ts                 # Contrats CourseManifest, ModuleNode, ChapterNode, ActivityNode
    │   │   ├── registry.ts               # Catalogue des 9 cours + métadonnées SupplementaryNotes
    │   │   ├── link-resolver.ts          # Résolution /, ./, [[wikilinks]], §x.y.z et détection orphelins
    │   │   └── course-config.ts          # Paramètres configurables par l'équipe pédagogique
    │   ├── gamification/
    │   │   ├── xp-engine.ts              # Calcul déterministe XP, anti-farming, bonus de module et streaks
    │   │   ├── rank-calculator.ts        # Résolution des 8 rangs nommés (M1..M8)
    │   │   ├── badge-evaluator.ts        # Évaluation des 14 badges (8 modules + 6 transversaux)
    │   │   └── unlock-graph.ts           # Calcul des états locked / unlocked / in_progress / mastered
    │   ├── execution/
    │   │   ├── provider-interface.ts     # Contrat ExecutionProvider, ExecutionRequest, ExecutionResult
    │   │   ├── provider-registry.ts      # Registre des 6 providers (sql-tsql, js-browser-sandbox, etc.)
    │   │   ├── tsql-static-linter.ts     # Lint AST client (< 5 ms) : SELECT *, = NULL, YEAR(), sp_, UPDATE sans WHERE
    │   │   └── tsql-wasm-transpiler.ts   # Pré-processeur borné T-SQL -> SQLite pour aperçu Classe B
    │   └── persistence/
    │       ├── progress-store.ts         # Store réactif UserProgressState + actions métier
    │       ├── storage-adapter.ts        # Contrat StorageAdapter (LocalStorageAdapter, RemoteSyncAdapter)
    │       └── json-portability.ts       # Export / Import JSON validé et versionné
    ├── features/                         # Écrans et sous-systèmes fonctionnels
    │   ├── hub/                          # Sélecteur multi-cours (9 formations) & onboarding laboratoire (Annexes A+B)
    │   ├── skill-tree/                   # Écran 1 : Carte de progression & Arbre de compétences
    │   │   ├── SkillTreeCanvas.tsx       # Graphe M1->M7 linéaire + grille modulaire M8 à 4 priorités
    │   │   ├── ModuleCluster.tsx         # Regroupement visuel par module / partie / lot
    │   │   ├── SkillNodeCard.tsx         # Nœud cliquable avec état, compteur leçons/quiz/défis, barre progression
    │   │   ├── PrerequisiteEdge.tsx      # Connecteurs SVG accessibles entre prérequis
    │   │   └── RoleFilterBar.tsx         # Filtres Tous | Développeur | Analyste | DBA + Mode Guidé | Libre
    │   ├── lesson-reader/                # Écran 2 (partie Leçon) : Lecteur pédagogique structuré
    │   │   ├── MarkdownAstRenderer.tsx   # Rendu sécurisé de l'AST normalisé
    │   │   ├── AsciiDiagramBlock.tsx     # Bloc U+2500..U+257F (JetBrains Mono, whitespace-pre, zoom/copie)
    │   │   ├── CompareDoDontBlock.tsx    # Carte comparative accessible ❌ Mauvais vs ✅ Bon
    │   │   ├── RevealBlock.tsx           # Accordéon unifié prompt/hint/solution/explanation/info/warning
    │   │   ├── InteractiveChecklist.tsx  # Auto-checklists persistées (- [ ]) avec filtrage des tags #suivi-*
    │   │   ├── GlossaryTooltip.tsx       # Infobulle instantanée reliée aux 109 entrées de l'Annexe G
    │   │   ├── SectionCrossRefLink.tsx   # Lien routé pour les références §x.y.z
    │   │   └── UnresolvedRefBadge.tsx    # Badge non bloquant pour références externes (ex. [[DDEV]])
    │   ├── quiz-engine/                  # Écran 2 (partie Quiz) : Moteur multi-types
    │   │   ├── QuizRunner.tsx            # Orchestration d'une session, score, anti-farming, seuils
    │   │   ├── McqQuestion.tsx           # QCM choix unique/multiple (```quiz, [!answer]-, synthesized-json)
    │   │   ├── LogicalOrderQuestion.tsx  # Réordonnancement clavier/drag (FROM->WHERE->GROUP BY->HAVING->SELECT->ORDER BY)
    │   │   ├── MatchingQuestion.tsx      # Appariement 1-à-1 (ACID, isolation, préfixes Annexe F)
    │   │   ├── AntiPatternQuestion.tsx   # Diagnostic SARGability & anti-patterns ❌ vs ✅
    │   │   ├── FlashQaQuestion.tsx       # Questions flash auto-évaluées (JS Ch 01–06)
    │   │   └── QuizFeedbackBanner.tsx    # Verdict immédiat + 🧠 Explication + lien §x.y.z + delta XP
    │   ├── sql-challenge/                # Écran 3 : Workspace défis interactifs (spécifié en détail dans 04-*)
    │   │   ├── ChallengeWorkspaceShell.tsx # Coquille 2 colonnes (contexte/Boutique + éditeur/feedback)
    │   │   ├── BoutiqueSchemaDrawer.tsx  # Explorateur 6 tables / 73 lignes + aperçu 5 lignes + WideWorldImporters
    │   │   ├── TsqlCodeEditor.tsx        # Éditeur coloré avec diagnostics lint temps réel
    │   │   ├── EngineSelectorBadge.tsx   # Sélecteur & indicateur SQL Server 2022 Docker / SQLite WASM / Hors-ligne
    │   │   └── ImmediateFeedbackPanel.tsx # Verdict ✅/❌, onglets Résultats & Diff, Messages & Lint, Plan, 🧠 Corrigé
    │   ├── evaluation-runner/            # Évaluations de palier /20 et /100 (Developpeur agnostique, Rust & Dioxus)
    │   ├── reference-drawers/            # Tiroirs persistants sans perte de contexte
    │   │   ├── CompanionDrawer.tsx       # Onglets Aide-mémoire (D), Types (E), Conventions (F), Glossaire (G), Ressources (H)
    │   │   └── SupplementaryNotesDrawer.tsx # Consultation rapide de Docker_Note.md depuis n'importe quel écran
    │   └── profile/                      # Tableau de bord apprenant, vitrine des 14 badges, export/import JSON
    └── ui/                               # Primitives Design System sans logique métier
        ├── layout/                       # AppShell (3 zones), Topbar (64px), LeftNav (260px), RightDrawer (320-360px)
        └── design-system/                # Tokens Tailwind, StatusBadge, XpProgressBar, RankPill, ToastXpNotification
```

### 1.3 Architecture de routage SPA

Le routeur gère des URL lisibles et bookmarkables, indépendantes de l'arborescence physique des fichiers Markdown sur disque :

| Route SPA | Vue associée | Paramètres & état restauré | Cas d'usage |
|---|---|---|---|
| `/` | `CourseHubView` | Liste des 9 cours (groupés par famille ou thème) + progression résumée + accès `Docker_Note.md` | Choix du cours (`formation-ms-sql-server-tsql` par défaut) |
| `/courses/:courseId/tree` | `SkillTreeView` (**Écran 1**) | `?role=all\|dev\|analyst\|dba`, `?mode=guided\|free_roam`, `?selected=M4` | Carte de progression, arbre M1–M7, grille modulaire M8, badges |
| `/courses/:courseId/module/:moduleId/lesson/:lessonId` | `LessonQuizView` (**Écran 2**) | `#section-3-5-3` (ancre `§x.y.z`), `?tab=lesson\|quiz`, tiroir `CompanionDrawer` | Lecture enrichie, checklists, quiz interactif avec feedback immédiat |
| `/courses/:courseId/challenge/:exerciseId` | `ChallengeWorkspaceView` (**Écran 3**) | `?engine=hybrid\|docker\|wasm`, `?tab=results\|messages\|plan\|solution` | Défis T-SQL sur `Boutique` / `WideWorldImporters` ou exercices frères |
| `/courses/:courseId/eval/:lotId` | `EvaluationRunnerView` | `?scale=20\|100` | Évaluations de palier Famille B (`Developpeur agnostique`, `Rust`) |
| `/courses/:courseId/annexes/:annexId` | `AnnexesView` | `A`..`H` (incluant Lab onboarding `A+B`) | Consultation plein écran des annexes A à H |
| `/notes/:noteSlug` | `SupplementaryNoteView` | `docker-note` (`Docker_Note.md`) | Consultation directe des notes transverses |
| `/profile` | `LearnerProfileView` | Export/Import JSON, historique XP, catalogue des 14 badges | Gestion du profil et sauvegarde portable |

**Résolution des liens historiques :** toute URL interne issue d'un Markdown (`/SOMMAIRE.md`, `03-interrogation-des-donnees-select/05.3-ordre-logique-execution.md`, `§3.5.3`) est traduite à la compilation du manifeste vers la route SPA canonique correspondante, garantissant zéro erreur `404` sur les 260 fichiers du cours pilote.

### 1.4 Gestion d'état, persistance locale, portabilité JSON et synchronisation optionnelle

L'état applicatif distingue strictement **trois cycles de vie** :

1. **État de catalogue (Immuable en session) :** les manifestes JSON pré-compilés (`CourseManifest`) et les banques de quiz/indices sont chargés à la demande par `courseId`.
2. **État de progression persisté (`UserProgressState`) :** centralisé dans un store unique (`progress-store.ts`), persisté automatiquement dans `localStorage` sous la clé versionnée `tsql_elearning_progress_v1` (avec écriture débouncée à 250 ms et vérification d'intégrité de version de schéma).
3. **État éphémère d'exécution (Non persisté entre sessions, sauf dernier essai validé) :** brouillon courant de l'éditeur SQL, onglet actif du panneau de résultats, sortie brute `SHOWPLAN_XML` ou jeu de résultats temporaire.

Pour garantir qu'un apprenant ne perde jamais sa progression entre postes ou lors d'un passage à une version serveur, la couche `src/core/persistence/` impose l'interface suivante :

```ts
export interface StorageAdapter {
  readonly id: "local-storage" | "remote-sync";
  load(): Promise<UserProgressState | null>;
  save(state: UserProgressState): Promise<void>;
  clear(): Promise<void>;
}

export interface PortableProgressEnvelope {
  schemaVersion: 1;
  exportedAtIso: string;
  appVersion: string;
  checksumSha256: string;
  payload: UserProgressState;
}
```

- **Mode local par défaut (`LocalStorageAdapter`) :** zéro authentification requise au démarrage, fonctionnement 100 % hors-ligne.
- **Export / Import JSON (`json-portability.ts`) :** bouton dans `/profile` générant un fichier `progression-formation-YYYY-MM-DD.json` encapsulé dans `PortableProgressEnvelope` ; à l'import, validation structurelle stricte (rejet propre si `schemaVersion` invalide ou JSON corrompu, avec option de fusion ou remplacement).
- **Synchronisation backend optionnelle (`RemoteSyncAdapter`) :** activable par configuration lorsqu'une équipe déploie la plateforme avec authentification et API SQL Server 2022. Une file locale *last-write-wins* par nœud (`updatedAtIso`) réconcilie la reprise hors-ligne dès le retour du réseau.

### 1.5 Accessibilité WCAG AA et gabarit responsive à 3 zones

L'interface respecte le niveau **WCAG 2.1 AA** sur l'ensemble des 3 écrans :

- **Contraste minimal vérifié :** tout couple texte/fond satisfait `>= 4.5:1` pour le texte courant et `>= 3:1` pour les grands titres et bordures actives (voir palette section 6.1).
- **Double codage obligatoire (zéro information par la couleur seule) :** chaque statut (`locked`, `unlocked`, `in_progress`, `mastered`), chaque bloc `❌ Mauvais` / `✅ Bon`, et chaque verdict de quiz ou de défi SQL combine systématiquement **une icône explicite**, **un libellé textuel**, et **un style de bordure ou motif distinct** (ex. bordure pointillée pour `Verrouillé`, pleine épaisse pour `En cours`).
- **Navigation clavier et lecteurs d'écran :**
  - `Skip to main content` en première tabulation ;
  - Raccourcis documentés : `Ctrl+Entrée` (exécuter la requête sur Écran 3), `Esc` (fermer le tiroir latéral ou une modale), flèches haut/bas pour réordonner les clauses dans `LogicalOrderQuestion` (alternative complète au glisser-déposer) ;
  - Régions `aria-live="polite"` pour les notifications d'XP gagnés et les verdicts immédiats de quiz/défis ;
  - Focus visible persistant (`ring-2 ring-blue-600 ring-offset-2`).

**Gabarit responsive à 3 zones (`AppShell`) :**

| Point de rupture | Zone Topbar (`64px`) | Colonne gauche (Nav / Contexte) | Zone centrale (Travail) | Tiroir droit (Références `D`–`H` / `Boutique`) |
|---|---|---|---|---|
| **Desktop (`>= 1280px`)** | Complète : cours, rôle, mode, série, barre XP, rang, profil | Fixe repliable (`260px` sur Écran 2 ; `38%` sur Écran 3) | Fluide (`max-w-[760px]` pour lecture confort sur Écran 2 ; split vertical sur Écran 3) | Tiroir ancré repliable (`320px`–`360px`) |
| **Tablette (`768px–1279px`)** | Compacte (barre XP condensée) | Tiroir coulissant (`overlay` ou replié par défaut) | Pleine largeur utile | Tiroir modal coulissant à droite |
| **Mobile (`< 768px`)** | 2 lignes compactes (retour + XP/rang) | Onglet ou menu tiroir | Pleine largeur ; diagrammes ASCII en défilement horizontal (`overflow-x-auto`) | Feuille inférieure (`bottom sheet`) ou onglet dédié |

---

## 2. Contrats de données canoniques (`CourseManifest` & `UserProgressState`)

### 2.1 Modèle canonique du graphe de formation

Les contrats ci-dessous définissent les structures TypeScript conceptuelles manipulées par `src/core/manifest/` et partagées avec `03-*` et `04-*`.

```ts
export type CourseFamily =
  | "A_DATAVIEW_LBD"
  | "B_VAULT_30CH"
  | "C_GITHUB_REPO";

export type ExecutionProviderId =
  | "sql-tsql"
  | "js-browser-sandbox"
  | "dotnet-blazor-csharp"
  | "rust-sandbox"
  | "polyglot-cli"
  | "conceptual-quiz";

export type NodeStatus =
  | "locked"
  | "unlocked"
  | "in_progress"
  | "mastered";

export type RoleTrackId = "all" | "dev" | "analyst" | "dba";

export type PriorityTier =
  | "HAUTE"
  | "MOYENNE"
  | "CONCEPTUELLE"
  | "SPECIALISEE";

export interface CourseManifest {
  id: string;                            // ex. "formation-ms-sql-server-tsql"
  slug: string;
  title: string;
  description: string;
  language: "fr";
  family: CourseFamily;
  targetEngine: string;                  // ex. "SQL Server 2022+"
  trackingMode:
    | "tag_checkbox"                     // Famille A (C#, SQL Server, SSIS-lbd)
    | "lot_checklist"                    // Famille B (30 ch / 10 lots)
    | "section_exercise_quiz";           // Famille C (formation-ms-sql-server-tsql)
  executionProfiles: ExecutionProviderId[];
  durationEstimate: {
    coreHours: [number, number];         // ex. [55, 75] pour Parcours Cœur T-SQL
    fullHours: [number, number];         // ex. [70, 95] pour 100 % M1–M8 + 70 exos
    sourceReadmeHours?: [number, number];// ex. [40, 50] conservé pour traçabilité d'audit
    normalizationNote?: string;
  };
  roleTracks: Array<{
    id: Exclude<RoleTrackId, "all">;
    label: string;                       // "Développeur" | "Analyste" | "DBA"
    recommendedModuleIds: string[];
    recommendedChapterIds: string[];
  }>;
  datasets: DatasetSpec[];               // ex. Boutique (6 tables, 73 lignes), WideWorldImporters
  modules: ModuleNode[];
  evaluations: EvaluationNode[];
  projects: ProjectNode[];
  companionRefs: CompanionRef[];         // Annexes A–H ou dossiers Ressources
}

export interface DatasetSpec {
  id: "Boutique" | "WideWorldImporters" | string;
  title: string;
  sourceScriptPath?: string;             // ex. "09-annexes/B-base-exemple/boutique-creation.sql"
  tablesCount: number;
  seedRowsCount: number;
  recommendedModules: string[];
  notes: string;
}

export interface CompanionRef {
  id: string;                            // ex. "annexe-d" .. "annexe-h"
  code: string;                          // "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H"
  title: string;
  sourcePath: string;
  drawerEnabled: boolean;                // true pour D, E, F, G, H
}

export interface ModuleNode {
  id: string;                            // ex. "M1" .. "M8"
  code: string;                          // ex. "01-introduction-et-concepts-fondamentaux"
  order: number;
  title: string;
  level: "debutant" | "intermediaire" | "avance";
  isSequential: boolean;                 // true pour M1–M7, false pour M8 (modulaire)
  priorityTier?: PriorityTier;           // Utilisé quand le module porte une priorisation globale
  estimatedHours: [number, number];
  prerequisites: string[];               // IDs de modules requis en mode "guided"
  moduleBonusXp: number;                 // ex. 150 ou 200 XP
  chapters: ChapterNode[];
}

export interface ChapterNode {
  id: string;                            // ex. "3.5" ou "ch-01"
  moduleId: string;
  order: number;
  title: string;
  sourcePath: string;
  difficultyStars?: 1 | 2 | 3 | 4;       // M5/M7
  impactRating?: 1 | 2 | 3 | 4 | 5;      // M7 (⚡⚡ à ⚡⚡⚡⚡⚡)
  priorityTag?: "MUST_HAVE" | "VERY_IMPORTANT" | "IMPORTANT" | "UTILE" | "SPECIALISE"; // M4
  priorityTier?: PriorityTier;           // Sections 8.1..8.10 de M8
  roleRelevance: Array<Exclude<RoleTrackId, "all">>;
  prerequisites: string[];               // IDs de ChapterNode
  unlockAfter?: number | string;         // ex. debloque_apres / prerequis + 0.5
  completionMarker?: string;             // ex. "#suivi-sql-server-lbd"
  activities: ActivityNode[];
}
```

### 2.2 Union discriminée `ActivityNode` et sous-types pédagogiques

Chaque chapitre agrège une liste ordonnée d'`ActivityNode` typés par le discriminant `kind`, couvrant sans exception les 7 formes d'activités pédagogiques recensées sur les 3 familles :

```ts
export type ActivityNode =
  | LessonActivity
  | AtelierActivity
  | QuizActivity
  | ChallengeActivity
  | EvaluationActivity
  | MilestoneActivity
  | ProjectActivity;

export interface SubSectionRef {
  id: string;                            // ex. "3.5.3"
  title: string;
  sourcePath: string;
  anchorId: string;                      // ex. "section-3-5-3"
  xpReward: number;                      // 15 XP par sous-section lue & validée
}

export interface LessonActivity {
  kind: "lesson";
  id: string;
  title: string;
  sourcePath: string;
  subSections: SubSectionRef[];
  checklists: ChecklistItem[];           // Issus des "- [ ]" (24 fichiers T-SQL + bilans Famille A/B)
  hasAsciiDiagrams: boolean;             // Présence de U+2500..U+257F
  hasDoDontBlocks: boolean;              // Présence de paires ❌ / ✅
  xpReward: number;
}

export interface AtelierActivity {
  kind: "atelier";
  id: string;
  title: string;
  sourceOrigin: "obsidian-callout" | "html-details" | "lot-tp-pair";
  promptBlocks: RevealBlock[];
  hintBlocks: RevealBlock[];
  solutionBlocks: RevealBlock[];
  criteria: string[];
  completionTag?: string;                // ex. "#suivi-ssis-v3"
  xpReward: number;
}

export interface QuizActivity {
  kind: "quiz";
  id: string;
  title: string;
  sourceFormat:
    | "better-quiz-box"                  // Rust Ch 01–24 (```quiz)
    | "callout-answer"                   // Rust Ch 25–30 (- [ ] A./B./C. + [!answer]-)
    | "flash-qa"                         // JavaScript Ch 01–06 uniquement
    | "synthesized-json";                // Banque générée pour T-SQL et cours sans QCM natif
  quizPassThresholdPct: number;          // Défaut : 75 (configurable 70 / 75 / 80, aligné CourseConfig)
  items: QuizItem[];
  xpReward: number;                      // 100 XP réussite + 25 XP sans-faute
}

export interface ChallengeActivity {
  kind: "challenge";
  id: string;                            // ex. "challenge-4-8"
  exerciseRef: string;                   // ex. "4.8" (1.1 .. 8.8, incluant 3.11 Défi de synthèse)
  title: string;
  difficulty: 1 | 2 | 3;                 // ⭐ | ⭐⭐ | ⭐⭐⭐
  executabilityClass: "A" | "B" | "C" | "D";
  providerId: ExecutionProviderId;
  datasetId?: "Boutique" | "WideWorldImporters" | string;
  targetTables: string[];                // ex. ["Employes"]
  dialectFlags: Array<
    | "tsql-unicode-n-literal"           // N'...' (3.3, 5.3)
    | "tsql-top-clause"                  // TOP (n) (3.6)
    | "tsql-plus-concat"                 // + sur chaînes (4.3, 4.4)
    | "tsql-cte-no-recursive-kw"         // WITH ... UNION ALL sans RECURSIVE (4.8)
    | "tsql-window-functions"            // OVER() SQLite >= 3.25 (4.9, 4.10)
    | "tsql-sargability-rewrite"         // YEAR() vs plage (7.3)
    | "tsql-ddl-dml-side-effects"        // Classe C (2.1..2.7)
    | "tsql-programmability-admin"       // Classe D (5.x, 6.x, 7.x, 8.x)
  >;
  promptMd: string;                      // 📝 Énoncé
  hints: RevealBlock[];                  // 💡 3 niveaux (3 natifs + 67 complétés)
  solutionSql?: string;                  // ✅ Corrigé
  explanationMd: string;                 // 🧠 Explication
  sectionRefs: string[];                 // Renvois cliquables ex. ["§4.3.3"]
  xpReward: number;                      // 40 (⭐) | 75 (⭐⭐) | 120 (⭐⭐⭐)
}

export interface EvaluationActivity {
  kind: "evaluation";
  id: string;
  lotNumber: number;
  title: string;
  rawScale: 20 | 100;                    // /20 (DA, Rust Lots 01–02) vs /100 (Rust Lots 03–10)
  normalizedMasteryPct: number;          // Or >= 80 %, Argent 60–79 %, Révision < 60 %
  sections: Array<{ title: string; maxPoints: number }>;
  hasCorrectionCallout: boolean;         // false sur Rust Lots 03, 05–08 -> grille d'auto-évaluation (Lots 01–02, 04 : [!success]- ; Lots 09–10 : [!answer]-)
  xpReward: number;
}

export interface MilestoneActivity {
  kind: "milestone";
  id: string;
  title: string;                         // ex. "CarnetDev V1 (TP 03.06)", "Jalon Helpdesk 04"
  mandatory: true;
  unlockAfter?: string;
  criteria: string[];
  xpReward: number;
}

export interface ProjectActivity {
  kind: "project";
  id: string;
  title: string;
  mandatory: boolean;                    // true pour Projet fil rouge / final, false pour consolidation
  criteria: string[];
  xpReward: number;
}
```

### 2.3 Contrat d'état utilisateur `UserProgressState`

```ts
export interface UserProgressState {
  version: 1;
  activeCourseId: string;                // Défaut : "formation-ms-sql-server-tsql"
  activeRoleFilter: RoleTrackId;         // "all" | "dev" | "analyst" | "dba"
  guidanceMode: "guided" | "free_roam";  // Défaut : "guided"
  themePreference: {
    appSurface: "light" | "dark";        // Défaut : "light" (lecture WCAG AA)
    ideSurface: "dark";                  // Toujours sombre pour l'éditeur SQL
  };
  totalXp: number;
  currentRankId: string;                 // "rank-1" .. "rank-8"
  streak: {
    currentDays: number;
    longestDays: number;
    lastActiveDateIso: string | null;
    weekendFreezeEnabled: boolean;
  };
  nodes: Record<string, NodeProgressRecord>;
  unlockedBadges: Record<string, { unlockedAtIso: string }>;
  updatedAtIso: string;
}

export interface NodeProgressRecord {
  status: NodeStatus;                    // "locked" | "unlocked" | "in_progress" | "mastered"
  completedActivities: string[];         // IDs de sous-sections et activités validées
  bestQuizScores: Record<string, number>;// % meilleur score par quizId (anti-farming)
  checklistState: Record<string, boolean>; // État des cases - [ ]
  challengeAttempts: Record<
    string,
    {
      passed: boolean;
      attempts: number;
      hintLevelUnlocked: 0 | 1 | 2 | 3;
      lastQuery?: string;
      validatedByProvider?: ExecutionProviderId;
      xpClaimed: number;
    }
  >;
}
```

### 2.4 Ancrage des invariants vérifiés du cours pilote

Le manifeste généré pour `formation-ms-sql-server-tsql` doit respecter strictement les grandeurs physiques mesurées sur disque :

| Grandeur contractuelle | Valeur exacte verrouillée | Contrôle de cohérence au build du manifeste |
|---|---|---|
| Identifiant du cours pilote | `formation-ms-sql-server-tsql` | Correspondance exacte avec le dossier racine |
| Répertoires de premier niveau | **9** (`01-introduction-et-concepts-fondamentaux` .. `09-annexes`) | Échec de build si un répertoire manque ou change d'identifiant |
| Fichiers source du cours pilote | **262** hors `.git` (**260 `.md`**, **1 `.sql`**, **1 `LICENSE`**) | Vérification d'inventaire à l'ingestion |
| Sections & sous-sections | **51 sections** (`NN-*.md`) et **182 sous-sections** (`NN.M-*.md`) | Concordance 1-pour-1 avec `SOMMAIRE.md` |
| Exercices centralisés | **70 exercices** (`14` Classe A, `23` Classe B, `7` Classe C, `26` Classe D ; `13 ⭐`, `32 ⭐⭐`, `25 ⭐⭐⭐`) | Vérification de couverture `1.1`..`8.8` (incluant `3.11 Défi de synthèse`) |
| Indices natifs vs enrichis | **3 / 70** natifs (`1.1`, `1.6`, `2.5`) + **67** enrichis via `hints` | Assertion que 100 % des 70 défis exposent au moins 1 indice |
| Base d'exemple `Boutique` | **6 tables** (`Categories`, `Produits`, `Clients`, `Employes`, `Commandes`, `LignesCommande`), **31 colonnes**, **24 contraintes nommées**, **73 lignes** | Somme des lignes seed vérifiée avant empaquetage |
| Base analytique complémentaire | `WideWorldImporters` (`M7`, `§8.1–8.3`, `§8.7`) | Déclarée dans `datasets[]` avec bascule contextuelle |

---

## 3. Couche d'ingestion multi-cours (3 familles & notes annexes)

### 3.1 Contrat d'adaptateur et registre des 9 formations

```ts
export interface CourseIngestionAdapter {
  readonly family: CourseFamily;
  supports(courseRootPath: string): boolean;
  ingest(courseRootPath: string): Promise<CourseManifest>;
}
```

Le tableau ci-dessous récapitule la couverture exhaustive des **9 cours + `Docker_Note.md`** recensés dans `/run/media/alone/Data/projects/e-learning` :

| Cours / Fichier | Famille | Adaptateur responsable | Fichiers `.md` / Total | Particularité majeure traitée à l'ingestion |
|---|---|---|---:|---|
| `C#` | **A** | `DataviewJSLbdAdapter` | 104 / 178 | Exclusion stricte de `C#/C#.zip` (150 entrées) ; 4 `parcours` ; 52 obligatoires + 16 optionnels |
| `SQL Server` | **A** | `DataviewJSLbdAdapter` | 81 / 165 | 32 chapitres + 24 jalons ordonnés par `prerequis + 0.5` + 1 projet final + `#suivi-sql-server-lbd` |
| `SSIS` | **A** | `DataviewJSLbdAdapter` | 418 / 541 | Déduplication stricte **v3 vs Lot-1** (`Tableau de bord.md`, `#suivi-ssis-v3`, `01..03/Chapitre 01..03` vs fichiers plats) + `<details>` Ch 04–30 |
| `Blazor` | **B** | `Vault30Ch10LotsAdapter` | 462 / 570 | YAML riche sans `dataviewjs` ; `#suivi-blazor-v1` ; `CarnetDev V1..V4` (`TP 03.06`, `06.06`, `09.06`, `11.06`) |
| `Developpeur agnostique` | **B** | `Vault30Ch10LotsAdapter` | 486 / 589 | 30 ch. / 10 lots ; 10 paires `Evaluations/Lot XX` sur `/20` ; multilingue `.py`/`.mjs`/`.cs`/`.go`/`.sql` |
| `JavaScript` | **B** | `Vault30Ch10LotsAdapter` | 536 / 1 074 | `Questions flash` + `[!success]- Réponses` uniquement sur Ch `01–06` ; checklists & `Défi de sortie` sur Ch `07–30` |
| `React` | **B** | `Vault30Ch10LotsAdapter` | 547 / 771 | 0 YAML, 0 callout, 0 QCM ; `03 - Bilan et validation.md` (`Checklists` + `Recette` / `Défi de sortie`) |
| `Rust & Dioxus` | **B** | `Vault30Ch10LotsAdapter` | 515 / 515 | Dualité QCM (` ```quiz ` Ch `01–24` vs `- [ ] A./B./C.` + `[!answer]-` Ch `25–30`) et barèmes (`/20` Lots `01–02` vs `/100` Lots `03–10`) |
| `formation-ms-sql-server-tsql` | **C** | `GithubMarkdownAdapter` | 260 / 262 | Cours pilote : `SOMMAIRE.md`, 0 YAML, liens `/`, 70 exercices externalisés dans `09-annexes/C-exercices/`, `Boutique` |
| `Docker_Note.md` | **Hors famille** | `SupplementaryNotes` | 1 / 1 | Tiroir global d'aide-mémoire CLI Docker, lien orphelin `[[DDEV]]` toléré |

### 3.2 Adaptateur Famille A — `DataviewJSLbdAdapter` (`C#`, `SQL Server`, `SSIS`)

L'adaptateur Famille A **n'exécute pas** le JavaScript embarqué dans les blocs ` ```dataviewjs ` d'Obsidian : il extrait les métadonnées YAML déclaratives des fiches et reconstruit en TypeScript déterministe les requêtes de regroupement et de tri.

1. **Extraction des entités YAML et du suivi :**
   - Lecture des clés `title`, `type`, `parcours`, `partie`, `ordre`, `obligatoire`, `prerequis`, `debloque_apres`, `suivi_parcours`, `tags`.
   - Liaison des cases `- [ ] ... #suivi-*` comme ancres de complétion de chapitre ou de jalon (`completionMarker`).
   - Extraction des ateliers imbriqués (`> [!question]- Atelier` → `> > [!tip]- Indice` → `> > [!success]- Corrigé`) en `AtelierActivity`.
2. **Règle d'exclusion d'archives (`C#`) :**
   - Ignorer systématiquement `*.zip`, `*.tar.gz`, `*.7z` avant parcours AST afin d'exclure `C#/C#.zip` (187 783 octets, 150 entrées) et d'éviter l'ingestion de projets `.csproj`/`.cs` compressés en double.
   - Agréger les 4 `parcours` (`fondamentaux-csharp`, `collections-csharp`, `csharp-poo`, `csharp-applications-v1`) en `52` validations obligatoires (`32` chapitres + `19` jalons Helpdesk + `1` projet final) et marquer les `16` projets de consolidation avec `mandatory: false`.
3. **Règle d'ordonnancement des jalons (`SQL Server`) :**
   - Appliquer la formule exacte du tableau de bord : clé de tri d'un jalon = `Number(prerequis) + 0.5`, et `32.75` pour le projet final, produisant la séquence exacte des `57` validations obligatoires (`32` chapitres + `24` jalons + `1` projet final) et `12` projets optionnels sous `#suivi-sql-server-lbd`.
4. **Règle critique de déduplication `SSIS` (v3 canonique vs Lot-1 hérité) :**
   - **Ancrage canonique v3 :** retenir uniquement `Tableau de bord.md` (`suivi_parcours: ssis-v3`, `#suivi-ssis-v3`, **180 ateliers** sur 30 chapitres), `Accueil.md`, `Programme.md`, `Guide du laboratoire.md`, `À propos de la formation.md`, les dossiers `01..05`, `06 - Projets et défis/` et `07 - Ressources/`.
   - **Déduplication des chapitres `01`–`03` :** ingérer exclusivement les fichiers situés dans les sous-dossiers `01..03/Chapitre 01..03 - *.md` (ex. `01 - Comprendre ETL et SSIS/Chapitre 01 - Comprendre ETL et SSIS.md`, qui embarquent déjà les 6 callouts `> [!question]-` et les liens v3 `[[Accueil]]`, `[[Programme]]`, `[[Tableau de bord]]`) et **exclure les fichiers plats racine de partie** `Chapitre 01..03 - *.md` (qui utilisent `#suivi-ssis-lbd` et `[[00 - Accueil]]`), ce qui empêche le double comptage des 18 ateliers initiaux.
   - **Exclusion des artefacts Lot-1 redondants :** ignorer `01 - Tableau de bord.md` (`#suivi-ssis-lbd`), `00 - Accueil.md`, `06 - Projets de consolidation/`, `07 - Projet fil rouge/` et `09 - Ressources et laboratoires/`.
   - **Normalisation HTML des chapitres `04`–`30` :** dans `Ateliers/Atelier XX-YY - *.md`, convertir `<details><summary>Indice ...</summary>...</details>` en `RevealBlock` de type `hint`, à parité exacte avec `> [!tip]-` des chapitres `01`–`03`.

### 3.3 Adaptateur Famille B — `Vault30Ch10LotsAdapter` (`Blazor`, `Developpeur agnostique`, `JavaScript`, `React`, `Rust & Dioxus`)

L'adaptateur Famille B exploite l'architecture invariante **5 parties × 6 chapitres = 30 chapitres**, regroupés en **10 lots** (`Lot 01 = Ch 01–03` à `Lot 10 = Ch 28–30`), avec **180 TP + 180 Corrigés** (6 par chapitre) et **5 projets** par cours.

1. **Appariement `TP` ↔ `Corrigé` :** chaque fichier `TP` d'un chapitre est fusionné avec son fichier `Corrigé` correspondant dans un unique `AtelierActivity` (`promptBlocks` + `solutionBlocks`), en conservant la numérotation `01..06` par chapitre.
2. **Cas particulier `Blazor` (YAML sans `dataviewjs` + `CarnetDev V1..V4`) :**
   - Lire le frontmatter YAML présent sur `431 / 462` fichiers (`chapitre`, `atelier`, `lot`, `partie`, `etat`, `numero`, `statut`, `projet`, `version`, `suivi_parcours`) et mapper `#suivi-blazor-v1` (181) et `#suivi-blazor-projets` (4) sans nécessiter de bloc `dataviewjs`.
   - Identifier les TP jalons **`CarnetDev V1..V4`** (`TP 03.06`, `TP 06.06`, `TP 09.06`, `TP 11.06`) comme des `MilestoneActivity` obligatoires verrouillant l'avancement du lot correspondant, distincts des 5 projets de `80 - Projets/`.
3. **Cas particulier `JavaScript` vs `React` (`Questions flash` Ch `01–06` uniquement) :**
   - Dans `JavaScript/`, le parseur active l'extraction de `## Questions flash (sans ouvrir le cours)` + `> [!success]- Réponses` **uniquement sur la Partie 1 (`01 - Fondamentaux`, Chapitres `01–06`)** pour produire des `QuizActivity` de format `flash-qa`.
   - Pour `JavaScript` Ch `07–30` et pour **l'intégralité des 30 chapitres de `React`**, `03 - Bilan et validation.md` ne contient ni `Questions flash` ni callout `[!success]` : l'adaptateur en extrait les listes `"Ce que tu dois savoir expliquer"` / `"Savoir faire sans notes"` en `InteractiveChecklist`, ainsi que `"Défi de sortie"` / `"Recette"` en `AtelierActivity` de validation de chapitre.
4. **Cas particulier `Rust & Dioxus` (QCM dual Ch `01–24` vs Ch `25–30`) et barèmes d'évaluations (`/20` vs `/100`) :**
   - **QCM Chapitres `01–24` :** routés vers le parseur `better-quiz-box` (` ```quiz `, `<!-- id: ... -->`, `[ ]`, `[c]`, `[h]`).
   - **QCM Chapitres `25–30` (Partie 05) :** routés vers le parseur `callout-answer` (`### Question N` + `- [ ] A./B./C.` + `> [!answer]- Correction N`).
   - **Évaluations `Evaluations/` :**
     - `Developpeur agnostique` (10 paires `Lot XX - Evaluation.md` + `Lot XX - Corrige evaluation.md`) et `Rust & Dioxus` **Lots `01–02`** (`Evaluation du lot 01.md`, `Evaluation du lot 02.md`) sont ingérés avec `rawScale: 20`.
     - `Rust & Dioxus` **Lots `03–10`** (`Evaluation du lot 03.md`, `04.md` et `Evaluation Lot 05..10 - Chapitres XX a YY.md`) sont ingérés avec `rawScale: 100` (`Lot 04` parse `> [!success]-`, et **`Lots 09–10`** parsent les callouts de correction `> [!answer]-`). Seuls les **Lots `03, 05–08`** sont dépourvus de callout de correction (`hasCorrectionCallout: false`) : l'adaptateur génère alors automatiquement une **grille d'auto-évaluation pondérée** à partir des points déclarés (notamment `Partie A 30 pts + Partie B 70 pts` sur `Lots 04–06` ou barème par exercice) afin d'éviter un bloc de correction vide.
     - **Normalisation unifiée des seuils de maîtrise :** `>= 80 %` (`16–20/20`) → Palier **Or** (`mastered` avec mention) ; `60–79 %` (`12–15/20`) → Palier **Argent** (`mastered`) ; `< 60 %` (`< 12/20`) → **Révision requise** (`in_progress`).

### 3.4 Adaptateur Famille C — `GithubMarkdownAdapter` (`formation-ms-sql-server-tsql`)

L'adaptateur Famille C traite le cours pilote sans dépendre d'Obsidian :

1. **Parsing du `SOMMAIRE.md` comme index maître :** construction des **8 modules** (`01-introduction-et-concepts-fondamentaux` à `08-sujets-complementaires-et-ecosysteme`), des **51 sections** (`NN-*.md`) et des **182 sous-sections** (`NN.M-*.md`), avec vérification que chaque entrée du sommaire existe sur disque.
2. **Extraction des métadonnées modulaires depuis les `README.md` de module :**
   - Lecture des durées explicites (`M1` `4–5h`, `M5` `16–24h`, `M7` `12–16h`, `M8` `19h15–30h`) et application de la **règle de normalisation horaire** (`Parcours Cœur ~55–75h` vs `Complétion 100 % ~70–95h`, tout en conservant les `40–50h` du `README.md` racine en métadonnée d'audit).
   - Capture de la matrice de priorité de `M4` (`MUST_HAVE`, `VERY_IMPORTANT`, `IMPORTANT`, `UTILE`, `SPECIALISE`) et des 3 parcours par rôle (`Développeur`, `Analyste`, `DBA`), des gradients d'étoiles `M5` (`1..4`), d'impact/difficulté `M7`, et de la structure non-séquentielle à 4 niveaux de priorité de `M8` (`HAUTE` : `8.2, 8.4, 8.6` ; `MOYENNE` : `8.3, 8.1` ; `CONCEPTUELLE` : `8.5` ; `SPÉCIALISÉE` : `8.7–8.10`).
3. **Réattachement des 70 exercices (`09-annexes/C-exercices/01..08.md`) :**
   - Chaque exercice `X.Y` (incluant `3.11 Défi de synthèse`) est extrait et rattaché au `ModuleNode` parent `MX` (et relié par `sectionRefs` aux sous-sections `§x.y.z` citées dans le bloc `🧠 Explication`).
   - Marquage systématique de `executabilityClass` (`14 A / 23 B / 7 C / 26 D`), des `dialectFlags` (`N'...'`, `TOP`, `+`, `OVER()`, `SAVE TRANSACTION`, `FOR JSON`, etc.), et fusion avec la couche d'indices progressifs M2/M3 pour combler les `67 / 70` exercices sans `💡 Indice` sur disque.
4. **Enregistrement des bases de données et annexes :**
   - `09-annexes/B-base-exemple/boutique-creation.sql` → `DatasetSpec` `Boutique` (`6 tables`, `73 lignes`).
   - `09-annexes/B-base-exemple/README.md` → `DatasetSpec` `WideWorldImporters` (`M7`, `§8.1–8.3`, `§8.7`).
   - `09-annexes/A-guide-installation.md` + `B` → Quête d'accueil *Préparer votre laboratoire*.
   - `09-annexes/D..H` → `CompanionRef[]` alimentant le tiroir de référence persistant `CompanionDrawer`.

### 3.5 Adaptateur transverse — `SupplementaryNotes` (`Docker_Note.md`)

Le fichier racine `Docker_Note.md` (132 lignes, 4 sections CLI `bash`, lien non résolu `[[DDEV]]` à la ligne 132) n'appartient à aucune des 9 formations et ne génère ni XP ni nœud dans l'arbre de compétences. Il est ingéré dans un registre global `SupplementaryNotes` accessible depuis le Hub et via un bouton utilitaire discret dans l'en-tête (ou depuis l'Annexe A lorsque Docker Linux est évoqué).

---

## 4. Pipeline de parsing dual en 4 étapes

### 4.1 Vue d'ensemble du pipeline

```text
  Fichier .md brut (Famille A / B / C / Note)
       │
       ▼
  ┌─────────────────────────────────────────────────────────────────────┐
  │ Étape 1 — Extracteur YAML + Repli Déterministe                      │
  │   • Frontmatter "---" présent -> parse YAML                         │
  │   • Absent (260/260 T-SQL, JS, React, DA, Rust) -> chemin + SOMMAIRE│
  └───────────────────────────────┬─────────────────────────────────────┘
                                  ▼
  ┌─────────────────────────────────────────────────────────────────────┐
  │ Étape 2 — Résolveur de Liens Unifié                                 │
  │   • Relatif (../x.md) · Racine GitHub (/SOMMAIRE.md -> courseRoot)  │
  │   • Wikilinks [[Cible|Alias#Ancre]] · Renvois §x.y.z                │
  │   • Orphelins (ex. [[DDEV]]) -> <UnresolvedRefBadge /> non bloquant │
  └───────────────────────────────┬─────────────────────────────────────┘
                                  ▼
  ┌─────────────────────────────────────────────────────────────────────┐
  │ Étape 3 — Normaliseur AST Pédagogique                               │
  │   • Callouts [!...] + <details> + 📝💡✅🧠 -> <RevealBlock />         │
  │   • Boîtes U+2500..U+257F (118/260 T-SQL) -> <AsciiDiagramBlock />  │
  │   • Paires ❌ / ✅ (199/226 T-SQL) -> <CompareDoDontBlock />         │
  │   • Listes - [ ] (24 T-SQL + A/B) -> <InteractiveChecklist />       │
  └───────────────────────────────┬─────────────────────────────────────┘
                                  ▼
  ┌─────────────────────────────────────────────────────────────────────┐
  │ Étape 4 — Parseur QCM Unifié (4 formats)                            │
  │   • ```quiz (Rust 01–24) · - [ ] A/B/C + [!answer]- (Rust 25–30)    │
  │   • Questions flash + [!success]- (JS 01–06) · JSON synthétisé      │
  └─────────────────────────────────────────────────────────────────────┘
```

### 4.2 Étape 1 — Extracteur YAML et repli déterministe

- **Cas avec frontmatter (`C#`, `SQL Server`, `SSIS`, `Blazor`) :** détection stricte de `---` en ligne 1, extraction des champs typés avec tolérance aux doubles schémas de `SSIS` (`type/parcours/partie/ordre` vs `title/formation/suivi_parcours/tags`).
- **Cas sans frontmatter (`formation-ms-sql-server-tsql` 0/260, `JavaScript`, `React`, `Developpeur agnostique`, `Rust & Dioxus`) :** synthèse automatique des métadonnées à partir du chemin relatif :
  - Famille C : regex `^(\d{2})-[^/]+/(\d{2})(?:\.(\d+))?-([^/]+)\.md$` extrayant `moduleOrder`, `sectionOrder`, `subSectionOrder` et croisant le titre officiel dans `SOMMAIRE.md`. Suppression propre des en-têtes/pieds de page GitHub redondants (`🔝 Retour au [Sommaire](/SOMMAIRE.md)` en ligne 1 sur `258/260` fichiers et lien `⏭️` final) pour les remplacer par le fil d'Ariane et la pagination SPA natifs.
  - Famille B : regex sur `Partie XX / Chapitre YY` et extraction du titre `H1` (`# ...`).

### 4.3 Étape 2 — Résolveur de liens unifié (GitHub, relatif, Obsidian, `§x.y.z`, orphelins)

Le résolveur normalise cinq syntaxes distinctes vers une cible unique `ResolvedTarget` :

| Syntaxe source | Exemple réel du corpus | Règle de résolution | Rendu / Comportement SPA |
|---|---|---|---|
| **Lien Markdown relatif** | `[Suivant](./02.1-types-numeriques.md)` | Résolu par rapport au répertoire du fichier courant | Navigation SPA vers la route canonique cible |
| **Lien racine-relatif GitHub** | `[Sommaire](/SOMMAIRE.md)`, `(/09-annexes/A-guide-installation.md)` | Préfixé par `<courseRoot>` (ne jamais laisser le navigateur résoudre vers `/` racine du domaine SPA) | Navigation SPA vers la carte ou l'annexe du cours actif |
| **Wikilink Obsidian** | `[[Programme]]`, `[[Chemin/Note\|Alias]]`, `[[Chapitre 01#Section]]` | Lookup dans l'index par chemin complet, puis par nom de fichier normalisé (sans accent, insensible à la casse) au sein du cours actif | Navigation SPA + scroll vers ancre si `#Ancre` présent |
| **Renvoi de section `§x.y.z`** | `§3.5.3`, `§7.6.1`, `§4.3.3` (Glossaire `G`, corrigés `C-exercices`) | Regex `\b§(\d+)\.(\d+)(?:\.(\d+))?\b` mappée sur l'index `ChapterNode` / `SubSectionRef` du cours pilote | Lien interne cliquable ouvrant la sous-section dans Écran 2 ou dans un aperçu latéral |
| **Lien orphelin non résolu** | `[[DDEV]]` (`Docker_Note.md:132`) | Aucune entrée correspondante dans l'index du cours ni dans `SupplementaryNotes` | Rendu `<UnresolvedRefBadge label="DDEV" />` (pilule neutre grisée + infobulle *« Référence externe absente du dépôt »*) — **zéro crash, zéro erreur 404** |

> **Garde-fou d'échappement SQL :** la séquence `[[` à l'intérieur d'un bloc de code ou d'une chaîne SQL littérale (ex. `LIKE '%[[]Nouveau]%'` dans `03-interrogation-des-donnees-select/02.4-in-between-like.md:927`) **ne doit jamais** être interprétée comme un wikilink Obsidian. L'étape 2 opère uniquement sur les nœuds textuels hors `code` / `inlineCode`.

### 4.4 Étape 3 — Normaliseur AST des blocs pédagogiques

Quatre transformateurs AST convertissent les idiomes rédactionnels hétérogènes en composants React uniques :

1. **`RevealBlock` (divulgation progressive unifiée) :**
   ```ts
   export interface RevealBlock {
     id: string;
     kind: "prompt" | "hint" | "solution" | "explanation" | "info" | "warning" | "danger" | "note" | "abstract";
     title: string;
     defaultOpen: boolean;                // false pour "-]" ou <details> ; true pour callouts informatifs
     childrenAst: MarkdownAstNode[];
     nestedBlocks?: RevealBlock[];        // Supporte question -> tip -> success de Famille A
   }
   ```
   - **Famille A & Rust :** callouts `> [!question]-`, `> [!tip]-`, `> [!success]-`, `> [!answer]-`, `> [!info]`, `> [!warning]`, `> [!danger]`, `> [!note]`, `> [!abstract]`, `> [!important]`.
   - **`SSIS` Ch 04–30 :** balises HTML `<details><summary>...</summary>...</details>` converties avec le même `kind` (`hint` ou `solution` selon le texte du `<summary>`).
   - **Famille C (`09-annexes/C-exercices/`) :** sections délimitées par les marqueurs `📝` (`prompt`), `💡` (`hint`), `✅` (`solution`) et `🧠` (`explanation`).
2. **`AsciiDiagramBlock` (préservation des 118 diagrammes Unicode) :**
   - Détecte tout bloc de code ou bloc indenté contenant des caractères de la plage Unicode `U+2500..U+257F` (`┌`, `─`, `┐`, `│`, `└`, `┘`, `═`, etc.), vérifiés dans **118 / 260** fichiers du cours pilote.
   - Applique strictement la police `JetBrains Mono`, `whitespace-pre`, `leading-[1.25]`, `overflow-x-auto` et un bouton d'agrandissement/copie afin qu'aucune largeur d'écran ne brise l'alignement vertical des boîtes ou pipelines (`FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`).
3. **`CompareDoDontBlock` (cartes comparatives `❌` / `✅`) :**
   - Apparie les paires consécutives `❌` (`199` fichiers) et `✅` (`226` fichiers) dans une grille à 2 colonnes sur desktop (empilée sur mobile) avec badges accessibles `❌ À éviter` (`rose-700` sur `rose-50`) et `✅ Bonne pratique` (`emerald-700` sur `emerald-50`).
4. **`InteractiveChecklist` (auto-checklists `- [ ]`) :**
   - Convertit les listes de tâches (`24` fichiers du cours pilote + bilans Famille A/B) en cases interactives reliées à `checklistState`.
   - Retire de l'affichage utilisateur les tags techniques `#suivi-*` tout en conservant leur identifiant pour le moteur d'état.

### 4.5 Étape 4 — Parseur QCM unifié (4 formats)

Toutes les évaluations rapides et quiz sont normalisés vers un contrat unique `QuizItem` :

```ts
export type QuizQuestionType =
  | "mcq"
  | "logical_order"
  | "matching"
  | "sargability_antipattern"
  | "flash_qa";

export interface QuizItem {
  id: string;
  type: QuizQuestionType;
  promptMd: string;
  hintMd?: string;
  explanationMd: string;
  sectionRefs: string[];                 // ex. ["§3.5.3"]
  payload:
    | { kind: "mcq"; multiSelect: boolean; options: Array<{ id: string; labelMd: string; isCorrect: boolean }> }
    | { kind: "logical_order"; items: Array<{ id: string; label: string }>; expectedOrder: string[] }
    | { kind: "matching"; leftItems: Array<{ id: string; label: string }>; rightItems: Array<{ id: string; label: string }>; expectedPairs: Record<string, string> }
    | { kind: "sargability_antipattern"; snippetSql: string; verdict: "good" | "antipattern"; correctedSql?: string }
    | { kind: "flash_qa"; answerMd: string };
}
```

| Format source | Origine corpus | Règle d'extraction | Type `QuizItem` produit |
|---|---|---|---|
| **1. Better Quiz Box (` ```quiz `)** | `Rust & Dioxus` Ch `01–24` (24 fichiers) | Extraction `<!-- id: ... -->`, question, options `[ ]` (distracteur) vs `[c]` (correct, mono ou multi), indice `[h]` | `mcq` |
| **2. Checklist + `[!answer]-`** | `Rust & Dioxus` Ch `25–30` (6 fichiers) | Extraction `### Question N`, options `- [ ] A./B./C.`, appariement par numéro avec `> [!answer]- Correction N` | `mcq` |
| **3. Questions flash** | `JavaScript` Ch `01–06` uniquement | Extraction des items numérotés sous `## Questions flash` + appariement 1-à-1 avec la liste sous `> [!success]- Réponses` | `flash_qa` |
| **4. Banque JSON canonique** | `formation-ms-sql-server-tsql` (0 natif) & cours sans QCM (`React`, `C#`, `SQL Server`, `SSIS`, `Blazor`, `DA`) | Chargement direct de schémas `synthesized-json` validés (spécifiés en détail dans `03-*`) | `mcq`, `logical_order`, `matching`, `sargability_antipattern` |

---

## 5. Interface `ExecutionProvider` pluggable et matrice des 6 providers

### 5.1 Contrat d'interface `ExecutionProvider`

Afin que l'espace de défi (Écran 3) reste agnostique vis-à-vis du langage ou du SGBD exécuté, toute exécution passe par le contrat `ExecutionProvider` :

```ts
export interface ProviderCapabilities {
  supportsLiveExecution: boolean;
  supportsStatefulReset: boolean;
  supportsExecutionPlan: boolean;        // true pour SQL Server 2022 SHOWPLAN_XML
  supportsStaticLint: boolean;
  offlineCapable: boolean;
}

export interface ExecutionRequest {
  courseId: string;
  challengeId: string;                   // ex. "4.8", "3.4", "2.7", "7.3"
  language: "tsql" | "javascript" | "jsx" | "csharp" | "rust" | "python" | "go" | "conceptual";
  code: string;
  executabilityClass?: "A" | "B" | "C" | "D";
  datasetId?: string;                    // ex. "Boutique", "WideWorldImporters"
  fixtureId?: string;                    // ex. "fx-6.2" | "fx-7.7" | "fx-8.5" | "fx-8.7"
  preferredMode?: "auto" | "preview" | "submit_certify" | "browser" | "container-api" | "offline-static";
  includeExecutionPlan?: boolean;        // true sur M7 (SHOWPLAN_XML + STATISTICS IO)
}

export interface ExecutionDiagnostic {
  ruleCode: "TSQL-01" | "TSQL-02" | "TSQL-03" | "TSQL-04" | "TSQL-05" | "TSQL-06" | "TSQL-07" | string;
  severity: "info" | "warning" | "error";
  message: string;                       // Message immédiat en français affiché dans l'éditeur
  line?: number;
  sectionRef?: string;                   // ex. "§3.2.5", "§7.6.3"
}

export interface ExecutionResult {
  providerId: ExecutionProviderId;
  status: "passed" | "preview_passed" | "failed" | "lint_blocked" | "error" | "offline_checked";
  executionModeUsed: "tsql-wasm-preview" | "tsql-mssql-docker" | "tsql-offline-ast" | string; // Inclut "browser-sandbox" / "static-validation" pour les autres providers
  durationMs: number;
  columns?: string[];
  rows?: Record<string, unknown>[];
  rowCount?: number;
  stdoutMessages?: string[];             // Flux PRINT, @@ROWCOUNT, console.log, statistiques IO
  diagnostics: ExecutionDiagnostic[];
  oracleDiff?: {
    matched: boolean;
    expectedRowCount?: number;
    actualRowCount?: number;
    missingRowsSample?: Record<string, unknown>[];
    extraRowsSample?: Record<string, unknown>[];
    orderMismatch?: boolean;
    astAssertionsFailed?: string[];
    summaryFr: string;
  };
  executionPlanXmlOrSummary?: string;    // Plan d'exécution M7 (SHOWPLAN_XML)
  statisticsIo?: Array<{ table: string; logicalReads: number; physicalReads: number }>;
  sqlError?: { number?: number; message: string };
  dialectAdaptationNotice?: string;      // Affiché quand tsql-wasm-preview adapte N'...' / TOP / +
}

export interface ExecutionProvider {
  readonly id: ExecutionProviderId;
  readonly displayName: string;
  readonly supportedCourses: string[];
  readonly capabilities: ProviderCapabilities;

  initSession(courseId: string, datasetId?: string): Promise<void>;
  lint?(request: ExecutionRequest): ExecutionDiagnostic[];
  execute(request: ExecutionRequest): Promise<ExecutionResult>;
  resetWorkspace(datasetId?: string): Promise<void>;
  dispose(): Promise<void>;
}
```

### 5.2 Matrice complète des 6 providers sur les 9 cours

| ID `ExecutionProvider` | Cours couverts | Stratégie nominale d'exécution | Mode dégradé / Hors-ligne garanti |
|---|---|---|---|
| **`sql-tsql`** | `formation-ms-sql-server-tsql`, `SQL Server`, scripts `.sql` de `SSIS` | **Hybride 4 niveaux (voir §5.3 & `04-*`) :** Lint AST client + `sql.js` WASM borné (aperçu `Classe B`) + API Docker SQL Server 2022 (`mcr.microsoft.com/mssql/server:2022-latest`, autoritaire `B/C/D` + `WideWorldImporters` + `SHOWPLAN_XML`) | Validation statique AST T-SQL + comparaison déclarative du jeu de résultats attendu + export script local Annexe A |
| **`js-browser-sandbox`** | `JavaScript`, `React`, scripts `.js`/`.mjs` de `Developpeur agnostique` | Web Worker isolé + `iframe` sandboxée (`sandbox="allow-scripts"`) avec transpilation JSX en navigateur (Ch `01–24` JS & `React`) ; runner Node / Vitest API pour `JavaScript` Ch `25–30` | Validation syntaxique AST + assertions unitaires côté navigateur sur fonctions pures |
| **`dotnet-blazor-csharp`** | `C#`, `Blazor` | Runner conteneurisé `.NET 10` (`dotnet build` / `dotnet test`) + aperçu isolé de rendu Razor | Checklist structurée de critères de réussite et vérification d'entrées/sorties guidée |
| **`rust-sandbox`** | `Rust & Dioxus` | Passerelle serveur `cargo check` / `cargo test` (ou bridge Rust Playground) avec limite mémoire/CPU | Exploitation des `30` QCM natifs + grille d'auto-évaluation sur pistes de correction |
| **`polyglot-cli`** | `Developpeur agnostique` | Exécuteur multi-runtime conteneurisé (`.py`, `.mjs`, `.cs`, `.go`, `.sql`) sélectionné par extension du TP | Évaluations `/20` + grilles de correction + validation de pseudo-code |
| **`conceptual-quiz`** | Modules conceptuels transverses (`T-SQL` M1, `SSIS` Ch `01–03`, `Blazor` Ch `01`, `DA` Ch `01–03`) | Aucun moteur externe : exercices de modélisation, classification, appariement et diagnostic (14 ex. Classe A en T-SQL) | 100 % natif hors-ligne par défaut |

### 5.3 Alignement `sql-tsql` avec l'architecture hybride de `04-*`

Le provider `sql-tsql` implémente strictement le contrat détaillé dans `04-defis-sql-et-moteurs-execution.md` afin qu'aucune incompatibilité dialectale ne trompe l'apprenant :

- **Niveau 1 (Client, `< 5 ms`, toujours actif) :** `tsql-static-linter.ts` intercepte avant exécution les 7 règles unifiées `TSQL-01`..`TSQL-07` (`= NULL` / `<> NULL` `TSQL-01` `§3.2.5`, `UPDATE`/`DELETE` sans `WHERE` `TSQL-02` `§2.5.2`, `SELECT *` `TSQL-03` `§7.6.3`, prédicats non-SARGables `YEAR(col)` `TSQL-04` `§7.6.1`, préfixe `sp_` interdit `TSQL-05` `Annexe F`, mots réservés non échappés `TSQL-06` `Annexe F`, `INSERT` sans liste de colonnes `TSQL-07` `§2.4.1`).
- **Niveau 2 (Client, `sql.js` / SQLite WASM strictement borné) :** activé **uniquement** sur une liste d'autorisation couvrant les **23 exercices `Classe B` (`SELECT` sur `Boutique`)** avec le transpileur typé `tsql-wasm-transpiler.ts` traitant les **5 incompatibilités vérifiées sur disque** :
  - `N'...'` → `'...'` (sinon rejet syntaxique sur `3.3`, `5.3`) ;
  - `SELECT TOP (n)` → `LIMIT n` (sinon rejet syntaxique sur `3.6`) ;
  - Concaténation `+` entre chaînes typées `Boutique` (`cl.Nom + ' ' + cl.Prenom`) → `||` (sinon SQLite évalue silencieusement `0` sur `4.3` et `4.4`) ;
  - Activation systématique de `PRAGMA foreign_keys = ON` ;
  - Affichage obligatoire du badge `Aperçu local (SQLite WASM) — Syntaxe T-SQL adaptée` (`dialectAdaptationNotice`).
- **Niveau 3 (Backend autoritaire — Docker SQL Server 2022) :** conteneur durci `mcr.microsoft.com/mssql/server:2022-latest` (`tsql-mssql-docker`) exécutant en isolation les **7 exercices `Classe C`** (DDL/DML), les **26 exercices `Classe D`** (`DECLARE`, `GO`, `TRY/CATCH`, `OUTPUT`, `TRIGGER` + `inserted`, `SAVE TRANSACTION`, `INCLUDE`, `BACKUP/RESTORE`, `FOR JSON`/`OPENJSON`, `FOR XML`, `FOR SYSTEM_TIME`, `COLUMNSTORE`, `GRANT/DENY/REVOKE`), `WideWorldImporters`, `SHOWPLAN_XML`/`STATISTICS IO` et la certification XP officielle `Classe B`.
- **Niveau 4 (Mode dégradé hors-ligne) :** lorsque l'API Docker est absente, `Classe B` reste testable via Niveau 2 (`tsql-wasm-preview`) et `Classe C/D` basculent en `tsql-offline-ast` (validation AST + comparaison déclarative + bouton copier vers l'instance locale Annexe A).

---

## 6. Design System & tokens TailwindCSS (Contrat `M2 → M3` pour Figcraft)

Cette section constitue le **contrat visuel normatif (`M2 → M3`)** que la maquette Figcraft (`formation-tsql-gamifie.figcraft` et `05-maquette-figcraft.md`) et les spécifications d'écrans de `03-*` (Écrans 1 & 2) et `04-*` (Écran 3) doivent respecter à l'identique.

### 6.1 Palette chromatique WCAG AA (`>= 4.5:1`)

| Catégorie | Rôle sémantique | Hex exact | Équivalent TailwindCSS | Ratio de contraste vérifié (WCAG 2.1) |
|---|---|---|---|---|
| **Surface Claire** *(Lecture & Arbre)* | Fond global (Canvas) | `#F8FAFC` | `bg-slate-50` | Base claire neutre anti-fatigue |
| Surface Claire | Fond de carte / nœud | `#FFFFFF` | `bg-white` | Base carte |
| Surface Claire | Bordures & séparateurs | `#E2E8F0` | `border-slate-200` | Séparation nette sans dureté |
| Surface Claire | Texte principal | `#0F172A` | `text-slate-900` | `17.9:1` (`17.85:1`) sur `#FFFFFF` / `17.1:1` sur `#F8FAFC` (`AA PASS`) |
| Surface Claire | Texte secondaire / méta | `#475569` | `text-slate-600` | `7.6:1` (`7.58:1`) sur `#FFFFFF` / `7.2:1` sur `#F8FAFC` / `6.9:1` (`6.92:1`) sur `#F1F5F9` (`AA PASS`) |
| **Surface IDE Sombre** *(Éditeur SQL / Terminal)* | Fond éditeur de code | `#0F172A` | `bg-slate-900` | Base IDE sombre |
| Surface IDE Sombre | Fond panneau résultats / barre IDE | `#1E293B` | `bg-slate-800` | Hiérarchie IDE |
| Surface IDE Sombre | Texte code & sorties | `#F8FAFC` | `text-slate-50` | `17.1:1` sur `#0F172A` / `14.0:1` sur `#1E293B` (`AA PASS`) |
| **Primaire / SQL Server** | Action principale, focus, liens | `#1D4ED8` | `text-blue-700` / `bg-blue-700` | `6.7:1` (`#1D4ED8` sur `#FFFFFF` et `#FFFFFF` sur `#1D4ED8` — `AA PASS`) |
| Primaire / SQL Server | Fond d'encart moteur hybride / info légère | `#EFF6FF` | `bg-blue-50` | `6.2:1` (`6.16:1`) avec `#1D4ED8` et `16.4:1` (`16.40:1`, `>= 15.8:1`) avec `#0F172A` (`AA PASS`) |
| Primaire / SQL Server | Anneau de focus & icônes larges | `#2563EB` | `ring-blue-600` / `text-blue-600` | `5.2:1` (`5.17:1`) sur `#FFFFFF` (`AA PASS`) |
| **Succès / Maîtrisé `✅`** | Texte & icône maîtrise | `#047857` | `text-emerald-700` | `5.2:1` sur `#ECFDF5` / `5.5:1` sur `#FFFFFF` (`AA PASS`) |
| Succès / Maîtrisé `✅` | Fond & bordure maîtrise | `#ECFDF5` / `#10B981` | `bg-emerald-50` / `border-emerald-500` | Double codage + bordure pleine |
| **XP / Or / Indice `💡`** | Texte & badge XP / Indice | `#B45309` | `text-amber-700` | `4.8:1` (`4.84:1`) sur `#FFFBEB` / `5.0:1` sur `#FFFFFF` (`AA PASS`) |
| XP / Or / Indice `💡` | Fond & accentuation barre XP | `#FFFBEB` / `#F59E0B` | `bg-amber-50` / `bg-amber-500` | Utilisé uniquement en accent graphique / bordure |
| **Erreur / Anti-pattern `❌`** | Texte & icône erreur | `#BE123C` | `text-rose-700` | `5.7:1` sur `#FFF1F2` / `6.3:1` sur `#FFFFFF` (`AA PASS`) |
| Erreur / Anti-pattern `❌` | Fond & bordure erreur | `#FFF1F2` / `#F43F5E` | `bg-rose-50` / `border-rose-500` | Double codage `❌` + bordure |
| **Verrouillé `🔒`** | Icône / élément graphique *(ou texte sur `#FFFFFF` uniquement)* | `#64748B` | `text-slate-500` | `4.8:1` (`4.76:1`) sur `#FFFFFF` ; **`4.3:1` (`4.34:1`) sur `#F1F5F9` → icône/élément graphique uniquement (`>= 3.0:1`), texte verrouillé obligatoirement en `#475569` = `6.9:1` (`AA PASS`)** |
| Verrouillé `🔒` | Fond & bordure pointillée | `#F1F5F9` / `#CBD5E1` | `bg-slate-100` / `border-slate-300 border-dashed` | Bordure pointillée distinctive (`texte en #475569`) |
| **Explication / Tuteur `🧠`** | Texte & fond explication `🧠` | `#6D28D9` / `#F5F3FF` | `text-violet-700` / `bg-violet-50` | `6.5:1` (`6.48:1`) sur `#F5F3FF` (`AA PASS`) |

> **Précision d'accessibilité sur `#64748B` :** sur fond `#F1F5F9` (`slate-100`), `#64748B` atteint exactement `4.3:1` (`4.34:1 < 4.5:1`, conforme uniquement pour icône/élément graphique `>= 3.0:1`) ; les composants d'interface doivent donc associer `bg-slate-100` à un libellé textuel en `#475569` (`slate-600`, `6.9:1` / `6.92:1` — `AA PASS`) et réserver `#64748B` aux icônes décoratives / texte sur `#FFFFFF` (`4.8:1` / `4.76:1`), garantissant ainsi `>= 4.5:1` sur chaque libellé textuel.

### 6.2 Typographie, échelle d'espacement et règles de rendu

- **Familles de polices :**
  - **`Inter`** (`font-sans`) : interface, titres, navigation, énoncés pédagogiques et feedback.
  - **`JetBrains Mono`** (`font-mono`) : code T-SQL, résultats tabulaires techniques, noms de tables/colonnes (`Boutique`), et diagrammes Unicode `U+2500..U+257F`.
- **Règles typographiques obligatoires :**
  - **`tabular-nums`** (`font-variant-numeric: tabular-nums`) sur tous les compteurs d'XP, pourcentages de quiz, chronomètres, numéros de lignes et durées (`~55–75h`, `3 750 / 4 200 XP`).
  - **Conteneur de diagramme ASCII (`U+2500..U+257F`) :** `font-mono text-[13px] whitespace-pre leading-[1.25] overflow-x-auto` sur fond `#0F172A` (`slate-900`) ou carte neutre contrastée, garantissant l'alignement pixel des 118 diagrammes du cours pilote.
- **Échelle de rayons, d'espacements et de grille :**
  - Base d'espacement `4px` (`gap-2` `8px`, `p-4` `16px`, `p-6` `24px`) ;
  - Rayons : `rounded-lg` (`8px`) pour boutons/badges/inputs, `rounded-xl` (`12px`) pour cartes de nœuds et panneaux, `rounded-full` pour pilules d'état et barres de progression.

### 6.3 Sémantique visuelle des 4 états de nœuds

Les 4 états canoniques de `NodeStatus` sont strictement identiques dans `02-*`, `03-*`, `04-*` et la maquette Figcraft (`M3`) :

| État (`NodeStatus`) | Libellé UI exact | Fond (`bg`) | Bordure (`border`) | Texte (`text`) | Usage fonctionnel |
|---|---|---|---|---|---|
| `locked` | `🔒 Verrouillé` | `#F1F5F9` (`slate-100`) | `#CBD5E1` (`slate-300`, **pointillée `dashed`**) | `#475569` (`slate-600`) / icône `#64748B` | Prérequis non validés en mode `Guidé` (action bloquée avec infobulle indiquant le prérequis manquant) |
| `unlocked` | `🔓 Disponible` | `#FFFFFF` (`white`) | `#2563EB` (`blue-600`, pleine `1.5px`) | `#1D4ED8` (`blue-700`) | Prérequis satisfaits, prêt à démarrer |
| `in_progress` | `⚡ En cours` | `#FFFBEB` (`amber-50`) | `#F59E0B` (`amber-500`, pleine `2px`) | `#B45309` (`amber-700`) | Au moins 1 sous-section, checklist, quiz ou tentative commencée |
| `mastered` | `✅ Maîtrisé` | `#ECFDF5` (`emerald-50`) | `#10B981` (`emerald-500`, pleine `2px`) | `#047857` (`emerald-700`) | Leçons validées + quiz `>= 75 %` + défis requis réussis |

### 6.4 Composants UI partagés et contrat d'assemblage des Écrans 1, 2 et 3

Le tableau ci-dessous verrouille la responsabilité de chaque document sur les 3 écrans modélisés en `M3` (Figcraft) :

| Composant / Zone | Contrat défini dans `02-*` | Spécification détaillée dans | Écrans concernés |
|---|---|---|---|
| `Topbar` (`64px`), `AppShell` 3 zones, `StatusBadge`, `XpProgressBar`, `RankPill`, `ToastXpNotification` | Tokens, dimensions, contrastes WCAG AA, libellés d'états | `02-*` (présent document) | Écrans 1, 2, 3 |
| `CompanionDrawer` (`Aide-mémoire D`, `Types E`, `Conventions F`, `Glossaire G`, `Ressources H`) & `SupplementaryNotesDrawer` (`Docker_Note.md`) | Structure repliable sans perte d'état | `02-*` + `03-*` | Écrans 1, 2, 3 |
| **Écran 1 :** `SkillTreeView` (Arbre `M1→M7` + grille modulaire `M8` 4 priorités + filtres rôle/mode + panneau badges) | Layout 3 zones & tokens d'états | `03-parcours-gamification-xp-badges-quiz.md` | Écran 1 (Figcraft M3) |
| **Écran 2 :** `LessonQuizView` (Sommaire gauche `260px` + `AsciiDiagramBlock` + `CompareDoDontBlock` + `QuizRunner` 4 types + feedback immédiat) | AST normalisé + palette sémantique | `03-parcours-gamification-xp-badges-quiz.md` | Écran 2 (Figcraft M3) |
| **Écran 3 :** `ChallengeWorkspaceView` (Énoncé + `💡` 3 niveaux + explorateur `Boutique` 6 tables / 73 lignes + éditeur T-SQL sombre + sélecteur moteur hybride + 4 onglets de feedback immédiat) | Contrat `ExecutionProvider` `sql-tsql` + surface IDE sombre (`#0F172A` / `#1E293B`) | `04-defis-sql-et-moteurs-execution.md` | Écran 3 (Figcraft M3) |

---

## 7. Points de flexibilité explicites et gouvernance d'adaptation

Conformément à l'objectif de laisser l'équipe adapter les choix architecturaux et pédagogiques sans réécrire le socle applicatif, le système expose des points de variation isolés dans `CourseConfig` et les registres `src/core/*` :

| Axe de décision | Valeur par défaut recommandée | Alternative configurable sans refonte | Couche impactée |
|---|---|---|---|
| **Règle de déblocage** | `guided` (M1→M7 séquentiel, M8 modulaire après M4) | `free_roam` (tous nœuds débloqués pour profils expérimentés ou révision ciblée) | `unlock-graph.ts` / `UserProgressState` |
| **Seuil de maîtrise Quiz** | `75 %` | `70 %` (souple) ou `80 %` (exigeant, aligné palier Or des évaluations `/20`) | `CourseConfig.quizPassThresholdPct` |
| **Impact XP des indices `💡`** | `80 %` de l'XP défi conservé si indice consulté | `100 %` (mode bienveillant sans pénalité) ou paliers différenciés par niveau `1/2/3` | `xp-engine.ts` |
| **Stratégie d'exécution SQL** | Phase 1 (`sql.js` borné Classe B + statique C/D) → Phase 2 (Hybride + Docker SQL Server 2022) | Déploiement direct Docker SQL Server 2022 en intranet entreprise / université | `provider-registry.ts` (`sql-tsql`) |
| **Gestion d'état React** | Zustand (léger, sélecteurs atomiques) | React Context + `useReducer` (zéro dépendance externe) | `progress-store.ts` |
| **Persistance & Authentification** | `LocalStorageAdapter` + Export/Import JSON | Activation du `RemoteSyncAdapter` vers API LMS / PostgreSQL / SQL Server | `storage-adapter.ts` |
| **Thème visuel de lecture** | Surface claire `#F8FAFC` / `#FFFFFF` + IDE sombre `#0F172A` | Activation d'un mode sombre global pour la lecture via permutation des variables CSS `slate-*` | `src/ui/design-system/` |
| **Accueil d'un 10e cours** | Réutilisation de l'un des 3 adaptateurs (`A`, `B`, `C`) | Enregistrement d'un 4e `CourseIngestionAdapter` produisant un `CourseManifest` conforme | `content-pipeline/adapters/` |
