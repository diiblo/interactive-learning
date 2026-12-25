# Plan Détaillé & Maquette Figcraft — Cours Interactif et Gamifié T-SQL

Ce dossier rassemble l'analyse pédagogique, le plan d'architecture ReactJS + TailwindCSS, la conception ludopédagogique (arbre de compétences, XP, badges, quiz, défis SQL) et la maquette Figcraft du **cours interactif et gamifié** bâti à partir du cours pilote `formation-ms-sql-server-tsql/`, tout en assurant la compatibilité future avec les 8 autres formations du dépôt.

> **Périmètre strict :** Ce livrable est composé exclusivement de documents d'architecture/conception (`.md`), d'un modèle Figcraft (`.figcraft`) et de rendus visuels (`.png`). **Aucun fichier de code applicatif ReactJS / TailwindCSS** (`.js`, `.jsx`, `.ts`, `.tsx`, `package.json`, `tailwind.config.*`, etc.) n'est généré dans le dépôt.

---

## 1. Index complet des livrables

| # | Livrable | Contenu principal |
|---:|---|---|
| 1 | [`01-analyse-pedagogique-et-compatibilite.md`](./01-analyse-pedagogique-et-compatibilite.md) | Inventaire exact des 9 chapitres/dossiers du cours pilote (`262` fichiers hors `.git`, `51` sections, `182` sous-sections, `70` exercices, schéma `Boutique`, annexes `A–H`) et matrice de compatibilité des 8 autres cours + `Docker_Note.md`. |
| 2 | [`02-plan-architecture-react-tailwind.md`](./02-plan-architecture-react-tailwind.md) | Architecture cible ReactJS + TailwindCSS modulaire et réutilisable (`CourseManifest` canonique, adaptateurs pour 3 familles, parseur dual Markdown/Wikilinks/Callouts/`quiz`, `ExecutionProvider` pluggable, Design System WCAG AA). |
| 3 | [`03-parcours-gamification-xp-badges-quiz.md`](./03-parcours-gamification-xp-badges-quiz.md) | Découpage des 9 chapitres en arbre de compétences (`M1`–`M7` linéaires, `M8` modulaire à 4 priorités, `09-annexes` A–H), économie XP (`11 530 XP` max, `8` rangs, `14` badges), moteur de quiz multi-types et contrats des Écrans 1 & 2. |
| 4 | [`04-defis-sql-et-moteurs-execution.md`](./04-defis-sql-et-moteurs-execution.md) | Pipeline de défis SQL interactifs sur `Boutique` (`6` tables, `73` lignes) avec feedback immédiat, comparaison argumentée moteur SQL réel vs simulé, recommandation hybride à 4 niveaux et contrat de l'Écran 3. |
| 5 | [`05-maquette-figcraft.md`](./05-maquette-figcraft.md) | Documentation de la maquette Figcraft : correspondance exacte des 3 frames (`id: 2`, `179`, `304`), tokens Design System, audit `design.audit` (`0` erreur `high`/`medium`) et guide d'inspection MCP local. |
| 6 | [`maquette/formation-tsql-gamifie.figcraft`](./maquette/formation-tsql-gamifie.figcraft) | Modèle Figcraft natif (`440` nœuds sur `1` page, polices intégrées `Inter` et `Liberation Mono`, `0` police manquante). |
| 7 | [`maquette/exports/`](./maquette/exports/) | Rendus PNG exportés en `1440 × 900 px` (`--no-system-fonts`) pour chacun des 3 écrans clés : [`01-Carte-Progression-Arbre.png`](./maquette/exports/01-Carte-Progression-Arbre.png), [`02-Lecon-Quiz-Interactif.png`](./maquette/exports/02-Lecon-Quiz-Interactif.png), [`03-Defi-SQL-Boutique.png`](./maquette/exports/03-Defi-SQL-Boutique.png). |

---

## 2. Synthèse exécutive du cours pilote (`formation-ms-sql-server-tsql`)

- **Structure vérifiée sur disque :** `9` répertoires (`01-introduction-et-concepts-fondamentaux` à `08-sujets-complementaires-et-ecosysteme` + `09-annexes`) + `3` fichiers racine (`LICENSE`, `README.md`, `SOMMAIRE.md`), soit `262` fichiers hors `.git`, `51` sections, `182` sous-sections, `70` exercices (`09-annexes/C-exercices/01..08`) et `118` diagrammes ASCII Unicode (`U+2500..U+257F`).
- **Base d'entraînement `Boutique` :** `6` tables (`Categories` `5`, `Produits` `15`, `Clients` `10`, `Employes` `7`, `Commandes` `12`, `LignesCommande` `24` = `73` lignes), complétée par `WideWorldImporters` pour les gros volumes / plans d'exécution du module `M7`.
- **Normalisation pédagogique & adaptabilité :** la somme réelle des sections (`55–75 h` en Parcours Cœur `M1–M7 + M8 Haute`, `70–95 h` en complétion `100 %`) dépasse l'estimation racine (`40–50 h`). Le plan propose un arbre hybride (`M1–M7` séquentiel + couronne modulaire `M8` en 4 priorités) tout en laissant l'équipe pédagogique libre d'ajuster les prérequis, les seuils XP et les modes (`Guidé` / `Libre`).
- **Gamification & évaluation :** le cours pilote contenant `0` QCM natif, le plan introduit un moteur de quiz multi-types (QCM, ordonnancement logique, diagnostic SARGability, association) avec seuil `>= 75 %`, économie de `11 530 XP` (`8` rangs, `14` badges, séries quotidiennes) et validation immédiate.
- **Moteurs d'exécution SQL (Option C Hybride recommandée) :**
  1. **Niveau 1 :** Lint AST T-SQL côté navigateur (`TSQL-01..07`, `< 5 ms`, hors-ligne).
  2. **Niveau 2 :** Aperçu rapide en mémoire via `sql.js` / SQLite WASM (`#EFF6FF` / `#1D4ED8`, transpilation T-SQL limitée).
  3. **Niveau 3 :** Oracle autoritaire sur **SQL Server 2022 Linux (Docker API)** réinitialisé de manière déterministe sur `Boutique` (support complet des `CTE` récursives, `OVER()`, `PIVOT`, `MERGE`, `TRY...CATCH`, plans d'exécution).
  4. **Niveau 4 :** Validation déclarative assistée pour les défis conceptuels/HA/DR non exécutables en sandbox.

---

## 3. Compatibilité multi-cours (8 formations sœurs + `Docker_Note.md`)

L'architecture `CourseManifest` + adaptateurs d'ingestion et `ExecutionProvider` pluggable permet d'absorber sans réécriture d'interface les **3 familles** recensées à la racine de `/run/media/alone/Data/projects/e-learning` :

| Famille | Cours couverts | Particularités prises en charge par les adaptateurs |
|---|---|---|
| **Famille A — Vaults DataviewJS LBD** | `C#/`, `SQL Server/`, `SSIS/` | Frontmatter YAML riche, tableaux de bord `dataviewjs`, callouts repliables imbriqués (`[!question]`, `[!tip]`, `[!success]`), déduplication Lot-1 vs v3 de `SSIS/` et ignore de l'archive `C#/C#.zip`. |
| **Famille B — Vaults 30 chapitres / 10 lots** | `Blazor/`, `Developpeur agnostique/`, `JavaScript/`, `React/`, `Rust & Dioxus/` | Découpage `5 parties × 6 chapitres`, `180 TP + 180 Corrigés`, `[[wikilinks]]`, cases `- [ ]`, double syntaxe `QCM` de `Rust & Dioxus/` (`quiz` Ch 01–24 et `[!answer]` Ch 25–30), `Questions flash` Ch 01–06 de `JavaScript/`, évaluations `/20` et `/100`. |
| **Famille C — Repo GitHub Markdown** | `formation-ms-sql-server-tsql/` | Hiérarchie `Module → Section → Sous-section`, liens racine-relatifs GitHub, exercices externalisés (`09-annexes/C-exercices/`), base `Boutique`. |
| **Note autonome** | `Docker_Note.md` | Intégrée via le tiroir `SupplementaryNotesDrawer` sans casser le graphe de navigation (wikilink orphelin `[[DDEV]]` isolé). |

---

## 4. Guide rapide d'inspection de la maquette Figcraft

- **Vérifier la structure et les polices (CLI) :**
  ```bash
  figcraft-cli info --json --no-system-fonts \
    --automation-read-root /run/media/alone/Data/projects/e-learning/plan-cours-tsql-gamifie \
    /run/media/alone/Data/projects/e-learning/plan-cours-tsql-gamifie/maquette/formation-tsql-gamifie.figcraft
  ```
- **Inspecter via le serveur MCP Figcraft local (mode headless) :**
  ```bash
  figcraft-cli mcp --headless --no-system-fonts \
    --automation-read-root /run/media/alone/Data/projects/e-learning/plan-cours-tsql-gamifie \
    --automation-write-root /run/media/alone/Data/projects/e-learning/plan-cours-tsql-gamifie/maquette
  ```
  Consulter [`05-maquette-figcraft.md`](./05-maquette-figcraft.md) pour la séquence complète d'appels MCP (`open_file` → `inspect_document` → `get_node` → `design.audit` → `screenshot`) et la commande d'export PNG.
