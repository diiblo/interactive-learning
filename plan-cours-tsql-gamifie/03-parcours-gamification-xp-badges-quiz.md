# 03 — Parcours Pédagogique Gamifié, Arbre de Compétences, Économie XP, Badges et Moteur de Quiz

> **Livrable M2 (`F3`, `F5` / `AC3`, `AC4`) — Contrat d'interface `M2 → M3` (Écran 1 & Écran 2)**  
> **Cours pilote :** `/run/media/alone/Data/projects/e-learning/formation-ms-sql-server-tsql`  
> **Contrat amont :** `01-analyse-pedagogique-et-compatibilite.md` (invariants `M1 → M2`)  
> **Documents frères :** `02-plan-architecture-react-tailwind.md` (architecture & design system) • `04-defis-sql-et-moteurs-execution.md` (défis SQL `Boutique` & moteurs d'exécution, Écran 3)  
> **Contrainte stricte :** Document de spécification pédagogique et fonctionnelle en Markdown exclusivement (aucun code applicatif ReactJS/TailwindCSS sur disque).

---

## Table des matières

- [1. Synthèse des invariants & contrat inter-documents (`02-*` ↔ `03-*` ↔ `04-*` ↔ `M3`)](#1-synthèse-des-invariants--contrat-inter-documents-02--03--04--m3)
- [2. Cartographie pédagogique des 9 chapitres, 51 sections et 182 sous-sections](#2-cartographie-pédagogique-des-9-chapitres-51-sections-et-182-sous-sections)
  - [2.1 Topologie hybride à 4 paliers : tronc linéaire (`M1 → M7`) et branchement modulaire (`M8`)](#21-topologie-hybride-à-4-paliers--tronc-linéaire-m1--m7-et-branchement-modulaire-m8)
  - [2.2 Référentiel exhaustif des 51 sections (`1.1` à `8.10`) dans le graphe de compétences](#22-référentiel-exhaustif-des-51-sections-11-à-810-dans-le-graphe-de-compétences)
  - [2.3 Branchement modulaire non-séquentiel de `M8` et scénarios métiers](#23-branchement-modulaire-non-séquentiel-de-m8-et-scénarios-métiers)
  - [2.4 Intégration de `09-annexes/` (`A`–`H`), de `Boutique` et de `WideWorldImporters`](#24-intégration-de-09-annexes-ah-de-boutique-et-de-wideworldimporters)
- [3. Normalisation des durées & options d'adaptation pour l'équipe pédagogique](#3-normalisation-des-durées--options-dadaptation-pour-léquipe-pédagogique)
  - [3.1 Diagnostic de l'écart horaire et double indicateur officiel (`~55–75 h` / `~70–95 h`)](#31-diagnostic-de-lécart-horaire-et-double-indicateur-officiel-5575-h--7095-h)
  - [3.2 Matrice d'adaptabilité (`CourseConfig`) et personnalisation par rôle](#32-matrice-dadaptabilité-courseconfig-et-personnalisation-par-rôle)
  - [3.3 Transposition multi-cours (Familles A, B, C et normalisation `/20` vs `/100`)](#33-transposition-multi-cours-familles-a-b-c-et-normalisation-20-vs-100)
- [4. Capitalisation sur les micro-patterns pédagogiques existants](#4-capitalisation-sur-les-micro-patterns-existants)
- [5. Arbre de compétences visuel & états des nœuds](#5-arbre-de-compétences-visuel--états-des-nœuds)
  - [5.1 Représentation visuelle du graphe (`Onboarding` + `M1 → M7` + `M8` modulaire)](#51-représentation-visuelle-du-graphe-onboarding--m1--m7--m8-modulaire)
  - [5.2 Machine à états des nœuds et tokens UI verrouillés](#52-machine-à-états-des-nœuds-et-tokens-ui-verrouillés)
- [6. Économie XP quantitative, 8 rangs, 14 badges et séries (`Streaks`)](#6-économie-xp-quantitative-8-rangs-14-badges-et-séries-streaks)
  - [6.1 Barème XP déterministe (total théorique `11 530 XP`) et règles anti-farming](#61-barème-xp-déterministe-total-théorique-11-530-xp-et-règles-anti-farming)
  - [6.2 Échelle des 8 rangs nommés (`M1–M8`)](#62-échelle-des-8-rangs-nommés-m1m8)
  - [6.3 Système de séries (`Streaks`) et récompenses de régularité](#63-système-de-séries-streaks-et-récompenses-de-régularité)
  - [6.4 Catalogue complet des 14 badges concrets (8 modules + 6 transversaux)](#64-catalogue-complet-des-14-badges-concrets-8-modules--6-transversaux)
- [7. Moteur de quiz interactifs multi-types (comblant le `0/260` QCM du cours pilote)](#7-moteur-de-quiz-interactifs-multi-types-comblant-le-0260-qcm-du-cours-pilote)
  - [7.1 Architecture des 4 types de questions et boucle de feedback immédiat](#71-architecture-des-4-types-de-questions-et-boucle-de-feedback-immédiat)
  - [7.2 Compatibilité native avec `Rust & Dioxus` et `JavaScript` (Famille B)](#72-compatibilité-native-avec-rust--dioxus-et-javascript-famille-b)
  - [7.3 Banque exemplaire : 8 questions complètes en français (`M1` à `M8`, 4 types)](#73-banque-exemplaire--8-questions-complètes-en-français-m1-à-m8-4-types)
- [8. Spécification contractuelle `M2 → M3` pour Figcraft (Écran 1 & Écran 2)](#8-spécification-contractuelle-m2--m3-pour-figcraft-écran-1--écran-2)
  - [8.1 Écran 1 : Carte de progression / Arbre de compétences (`SkillTreeView`)](#81-écran-1--carte-de-progression--arbre-de-compétences-skilltreeview)
  - [8.2 Écran 2 : Leçon & Quiz interactif (`LessonQuizView`)](#82-écran-2--leçon--quiz-interactif-lessonquizview)

---

## 1. Synthèse des invariants & contrat inter-documents (`02-*` ↔ `03-*` ↔ `04-*` ↔ `M3`)

Conformément au contrat amont issu de `01-analyse-pedagogique-et-compatibilite.md`, l'ensemble de l'ingénierie pédagogique et de la gamification repose sur les invariants vérifiés sur disque ci-dessous :

- **Périmètre exact du cours pilote (`formation-ms-sql-server-tsql`) :** **9 répertoires de premier niveau** (`01-introduction-et-concepts-fondamentaux` à `09-annexes`), regroupant **51 sections** (`NN-*.md`), **182 sous-sections** (`NN.M-*.md`), **70 exercices** (`13 ⭐`, `32 ⭐⭐`, `25 ⭐⭐⭐` ; Classes d'exécutabilité `14 A / 23 B / 7 C / 26 D`), **24 fichiers avec checklists `- [ ]`**, **8 annexes (`A`–`H`)**, la base d'exemple **`Boutique`** (**6 tables**, **73 lignes** d'amorçage : `Categories`, `Produits`, `Clients`, `Employes`, `Commandes`, `LignesCommande`) et la base **`WideWorldImporters`** pour les volumes analytiques (`M7`, `§ 8.1–8.3`, `§ 8.7`).
- **Durées normalisées :** **Parcours Cœur** (`M1–M7` + `M8` Priorité Haute `8.2, 8.4, 8.6`) = **`~55–75 h`** ; **Complétion Intégrale 100 %** (`M1–M8` complet + 70 exercices) = **`~70–95 h`** (en remplacement de l'estimation racine obsolète `40–50 h`).
- **Économie XP verrouillée :** Total théorique maximal à 100 % = **`11 530 XP`** (dont **`~10 515 – 10 915 XP`** pour le Parcours Cœur : `9 730 XP` sur `M1–M7` + `785–985 XP` sur `M8` Priorité Haute, hors/avec bonus sans-faute `+25 XP`/quiz, soit `~91–95 %` du plafond `11 530 XP`), répartis entre **8 rangs nommés**, **14 badges concrets** (8 badges de module + 6 badges transversaux) et des **séries (`Streaks`)** hors plafond de base.
- **Tokens UI partagés (`02-*` → `M3`) :**
  - États de nœuds : `locked` (`🔒 Verrouillé`, texte `#475569` sur `#F1F5F9` [`6.9:1` AA], icône `🔒` `#64748B`), `unlocked` (`🔓 Disponible`, `#1D4ED8`), `in_progress` (`⚡ En cours`, `#B45309`), `mastered` (`✅ Maîtrisé`, `#047857`).
  - Feedback pédagogique : Explication `🧠` (`#6D28D9`), Anti-pattern `❌` (`#BE123C`).
  - Typographie : `Inter` (interface et titres), `JetBrains Mono` (code SQL, diagrammes ASCII `U+2500..U+257F`), `tabular-nums` (tous les compteurs XP, scores, durées et pourcentages).
- **Frontière de maquettage (`M2 → M3`) :** Le présent document (`03-*`) spécifie contractuellement **l'Écran 1 (Carte de progression / Arbre de compétences)** et **l'Écran 2 (Leçon & Quiz interactif)** pour Figcraft ; `04-defis-sql-et-moteurs-execution.md` spécifie **l'Écran 3 (Défi SQL interactif sur `Boutique` et feedback immédiat)**.

---

## 2. Cartographie pédagogique des 9 chapitres, 51 sections et 182 sous-sections

### 2.1 Topologie hybride à 4 paliers : tronc linéaire (`M1 → M7`) et branchement modulaire (`M8`)

La progression native de `formation-ms-sql-server-tsql` combine une **chaîne de prérequis stricte sur les modules `01-` à `07-`** et un **éclatement modulaire non-séquentiel sur le module `08-`**, complété par les ressources transversales du répertoire **`09-annexes/`**. L'arbre de compétences respecte fidèlement cette double nature :

| Palier | Répertoire(s) exact(s) | Sections | Sous-sections | Exercices (`C-exercices`) | Logique de graphe & prérequis |
|---|---|---:|---:|---:|---|
| **Onboarding Lab** | `09-annexes/` (`A-guide-installation.md`, `B-base-exemple/`) | — | — | — | Quête d'accueil facultative mais recommandée (« Préparer votre laboratoire » : SSMS / VS Code + MSSQL / Docker `2022-latest` + amorçage `Boutique`). |
| **Palier 1 — Débutant (`M1–M3`)** | `01-introduction-et-concepts-fondamentaux`<br>`02-definition-et-manipulation-des-donnees`<br>`03-interrogation-des-donnees-select` | **15**<br>(4 + 6 + 5) | **47**<br>(10 + 21 + 16) | **26**<br>(6 `A` + 9 [`7C,2A`] + 11 `B`) | **Tronc linéaire strict :** `M1` (zéro prérequis) → `M2` (DDL/DML, contraintes, `NULL`) → `M3` (`SELECT`, filtrage, agrégation, ordre logique `§3.5.3`). |
| **Palier 2 — Intermédiaire (`M4`)** | `04-techniques-de-requetage-avancees` | **6** | **26** | **10**<br>(10 `B`) | **Tronc linéaire avec matrice de priorités & parcours par rôle :** prérequis `M2–M3`. Introduit les priorités `MUST HAVE ⭐⭐⭐` à `SPÉCIALISÉ ⭐` et les filtres `Développeur`, `Analyste`, `DBA`. |
| **Palier 3 — Avancé séquentiel (`M5–M7`)** | `05-programmabilite-en-tsql`<br>`06-gestion-des-transactions-et-concurrence`<br>`07-optimisation-performance-et-maintenance` | **20**<br>(8 + 4 + 8) | **78**<br>(31 + 16 + 31) | **26**<br>(10 [`1B,9D`] + 7 [`3A,4D`] + 9 [`3A,1B,5D`]) | **Tronc linéaire avancé :** `M5` gradué `★☆☆☆☆` → `★★★★☆` (prérequis `M1–M4`) → `M6` ACID/TCL/verrous/isolation (prérequis `M2–M5`) → `M7` double échelle impact `⚡⚡–⚡⚡⚡⚡⚡` / difficulté `⭐⭐–⭐⭐⭐⭐` (prérequis `M1–M6`). |
| **Palier 4 — Avancé modulaire (`M8`)** | `08-sujets-complementaires-et-ecosysteme` | **10** | **31** | **8**<br>(8 `D`) | **Branchement non-séquentiel en 4 niveaux de priorité** (`Haute`, `Moyenne`, `Conceptuelle`, `Spécialisée`). Déverrouillé dès `M4` validé (+ bases `M6` recommandées ; `M7` conseillé pour `8.7` et `8.10`). |
| **Tiroirs persistants** | `09-annexes/` (`D`, `E`, `F`, `G`, `H`) | — | — | — | **Accessibles à tout moment** depuis le tiroir latéral droit : Aide-mémoire (`D`), Types (`E`), Mots-clés/Conventions (`F`), Glossaire 109 entrées (`G`), Ressources (`H`). |
| **Total exact** | **9 répertoires (`01-` à `09-`)** | **51** | **182** | **70** | **Graphe complet = 1 nœud Lab + 51 nœuds de section + 8 quiz de module + 70 défis.** |

---

### 2.2 Référentiel exhaustif des 51 sections (`1.1` à `8.10`) dans le graphe de compétences

Chaque fichier de section `NN-*.md` devient un **nœud de compétence** (`ChapterNode` dans le `CourseManifest` défini en `02-*`), regroupant ses sous-sections `NN.M-*.md`, ses checklists `- [ ]`, ses défis `C-exercices` rattachés, son profil de difficulté et sa pertinence métier.

#### Module 1 (`M1`) — `01-introduction-et-concepts-fondamentaux` (4 sections, 10 sous-sections, 6 exercices, 2 checklists)

| ID Nœud | Section (`NN-*.md`) | Sous-sections (`NN.M`) | Checklists `- [ ]` | Défis rattachés | Rôles | Niveau / Prérequis |
|---|---|---:|---:|---|---|---|
| `M1-1.1` | `1.1` Qu'est-ce qu'une base de données ? | 3 (`1.1.1`–`1.1.3`) | 0 | `1.1` (`⭐`, A), `1.2` (`⭐`, A), `1.3` (`⭐⭐`, A), `1.4` (`⭐⭐`, A) | Tous | Débutant • Aucun prérequis |
| `M1-1.2` | `1.2` Présentation de Microsoft SQL Server | 3 (`1.2.1`–`1.2.3`) | 0 | — *(couvert par Onboarding A+B)* | Tous | Débutant • `M1-1.1` |
| `M1-1.3` | `1.3` Le langage SQL et T-SQL | 2 (`1.3.1`–`1.3.2`) | 0 | — *(couvert par Quiz M1)* | Tous | Débutant • `M1-1.2` |
| `M1-1.4` | `1.4` Concepts de base des tables | 2 (`1.4.1`–`1.4.2`) | 1 (`04-`) + 1 (`README.md` M1) | `1.5` (`⭐⭐`, A), `1.6` (`⭐⭐⭐`, A) | Tous | Débutant • `M1-1.3` |

#### Module 2 (`M2`) — `02-definition-et-manipulation-des-donnees` (6 sections, 21 sous-sections, 9 exercices, 6 checklists)

| ID Nœud | Section (`NN-*.md`) | Sous-sections (`NN.M`) | Checklists `- [ ]` | Défis rattachés | Rôles | Niveau / Prérequis |
|---|---|---:|---:|---|---|---|
| `M2-2.1` | `2.1` Les types de données (Data Types) | 4 (`2.1.1`–`2.1.4`) | 0 | — *(lien direct Annexe E)* | Tous | Débutant • `M1` |
| `M2-2.2` | `2.2` DDL : Création et Gestion des objets | 4 (`2.2.1`–`2.2.4`) | 0 | `2.1` (`⭐`, C), `2.2` (`⭐`, C) | Dev, DBA | Débutant • `M2-2.1` |
| `M2-2.3` | `2.3` Contraintes d'intégrité (Constraints) | 6 (`2.3.1`–`2.3.6`) | 0 | `2.8` (`⭐⭐`, A) | Tous | Débutant • `M2-2.2` |
| `M2-2.4` | `2.4` DML : Insertion de données | 3 (`2.4.1`–`2.4.3`) | 1 (`02.4`) | `2.3` (`⭐`, C), `2.4` (`⭐⭐`, C) | Dev, DBA | Débutant • `M2-2.3` |
| `M2-2.5` | `2.5` DML : Modification de données | 2 (`2.5.1`–`2.5.2`) | 2 (`05`, `05.2`) | `2.5` (`⭐⭐`, C), `2.6` (`⭐⭐`, C) | Dev, DBA | Débutant • `M2-2.4` |
| `M2-2.6` | `2.6` DML : Suppression de données | 2 (`2.6.1`–`2.6.2`) | 3 (`06`, `06.1`, `06.2`) | `2.7` (`⭐⭐⭐`, C), `2.9` (`⭐`, A) | Dev, DBA | Débutant • `M2-2.5` |

#### Module 3 (`M3`) — `03-interrogation-des-donnees-select` (5 sections, 16 sous-sections, 11 exercices, 0 checklist)

| ID Nœud | Section (`NN-*.md`) | Sous-sections (`NN.M`) | Checklists `- [ ]` | Défis rattachés | Rôles | Niveau / Prérequis |
|---|---|---:|---:|---|---|---|
| `M3-3.1` | `3.1` La structure de base de SELECT | 3 (`3.1.1`–`3.1.3`) | 0 | `3.1` (`⭐`, B) | Tous | Débutant–Inter. • `M2` |
| `M3-3.2` | `3.2` Filtrage des données | 5 (`3.2.1`–`3.2.5`) | 0 | `3.2` (`⭐`, B), `3.3` (`⭐⭐`, B), `3.4` (`⭐⭐`, B) | Tous | Débutant–Inter. • `M3-3.1` |
| `M3-3.3` | `3.3` Tri et limitation des résultats | 3 (`3.3.1`–`3.3.3`) | 0 | `3.5` (`⭐`, B), `3.6` (`⭐⭐`, B) | Tous | Débutant–Inter. • `M3-3.2` |
| `M3-3.4` | `3.4` Fonctions d'agrégation | 2 (`3.4.1`–`3.4.2`) | 0 | `3.7` (`⭐⭐`, B), `3.10` (`⭐⭐⭐`, B) | Tous | Débutant–Inter. • `M3-3.3` |
| `M3-3.5` | `3.5` Regroupement des données | 3 (`3.5.1`–`3.5.3`) | 0 | `3.8` (`⭐⭐`, B), `3.9` (`⭐⭐⭐`, B), `3.11` (`⭐⭐⭐`, B — Défi synthèse) | Tous | Débutant–Inter. • `M3-3.4` |

#### Module 4 (`M4`) — `04-techniques-de-requetage-avancees` (6 sections, 26 sous-sections, 10 exercices, 0 checklist)

Conformément à `04-techniques-de-requetage-avancees/README.md` (lignes 275–309), chaque nœud porte explicitement son étiquette de priorité et sa pondération par rôle (`Développeur`, `Analyste`, `DBA`) :

| ID Nœud | Section (`NN-*.md`) | Sous-sections (`NN.M`) | Priorité `04-/README.md` | Défis rattachés | Pertinence par rôle | Prérequis |
|---|---|---:|---|---|---|---|
| `M4-4.1` | `4.1` Jointures (Joins) | 7 (`4.1.1`–`4.1.7`) | **MUST HAVE ⭐⭐⭐** | `4.1` (`⭐`, B), `4.2` (`⭐⭐`, B), `4.3` (`⭐⭐⭐`, B), `4.4` (`⭐⭐⭐`, B) | Dev **P1**, Analyste **P1**, DBA **P1** | `M3` |
| `M4-4.2` | `4.2` Sous-requêtes (Subqueries) | 4 (`4.2.1`–`4.2.4`) | **IMPORTANT ⭐⭐** | `4.5` (`⭐⭐`, B), `4.6` (`⭐⭐⭐`, B) | Dev **P2**, Analyste **P3**, DBA **P1** | `M4-4.1` |
| `M4-4.3` | `4.3` Expressions de Table Communes (CTE) | 3 (`4.3.1`–`4.3.3`) | **IMPORTANT ⭐⭐** | `4.7` (`⭐⭐`, B), `4.8` (`⭐⭐⭐`, B) | Dev **P2**, Analyste **P3**, DBA **P1** | `M4-4.2` |
| `M4-4.4` | `4.4` Opérateurs d'ensemble (Set Operators) | 4 (`4.4.1`–`4.4.4`) | **UTILE ⭐** | — *(couvert par Quiz M4)* | Dev **P3**, Analyste **P3**, DBA **P1** | `M4-4.1` |
| `M4-4.5` | `4.5` Fonctions de fenêtrage (Window Functions) | 5 (`4.5.1`–`4.5.5`) | **VERY IMPORTANT ⭐⭐⭐** | `4.9` (`⭐⭐⭐`, B), `4.10` (`⭐⭐⭐`, B) | Dev **P3**, Analyste **P2**, DBA **P1** | `M4-4.3` |
| `M4-4.6` | `4.6` Manipulation de données avancée (`PIVOT`/`APPLY`/`MERGE`) | 3 (`4.6.1`–`4.6.3`) | **SPÉCIALISÉ ⭐** | — *(couvert par Quiz M4)* | Dev **P3**, Analyste Optionnel, DBA **P1** | `M4-4.5` |

#### Module 5 (`M5`) — `05-programmabilite-en-tsql` (8 sections, 31 sous-sections, 10 exercices, 0 checklist)

| ID Nœud | Section (`NN-*.md`) | Sous-sections (`NN.M`) | Difficulté native | Défis rattachés | Rôles | Prérequis |
|---|---|---:|---|---|---|---|
| `M5-5.1` | `5.1` Variables et Lots (Batches) | 3 (`5.1.1`–`5.1.3`) | `★☆☆☆☆` | `5.1` (`⭐`, D) | Dev, DBA | `M4` |
| `M5-5.2` | `5.2` Structures de contrôle (`IF`/`WHILE`/`CASE`) | 4 (`5.2.1`–`5.2.4`) | `★★☆☆☆` | `5.2` (`⭐⭐`, D), `5.3` (`⭐⭐`, B) | Dev, DBA | `M5-5.1` |
| `M5-5.3` | `5.3` Gestion des erreurs (`TRY/CATCH`/`THROW`) | 3 (`5.3.1`–`5.3.3`) | `★★★☆☆` | `5.10` (`⭐⭐⭐`, D) | Dev, DBA | `M5-5.2` |
| `M5-5.4` | `5.4` Vues (Views) | 4 (`5.4.1`–`5.4.4`) | `★★☆☆☆` | `5.4` (`⭐⭐`, D) | Tous | `M5-5.1` |
| `M5-5.5` | `5.5` Procédures Stockées (Stored Procedures) | 5 (`5.5.1`–`5.5.5`) | `★★★☆☆` | `5.5` (`⭐⭐⭐`, D), `5.6` (`⭐⭐⭐`, D) | Dev, DBA | `M5-5.3` |
| `M5-5.6` | `5.6` Fonctions Utilisateur (UDF / TVF) | 4 (`5.6.1`–`5.6.4`) | `★★★☆☆` | `5.7` (`⭐⭐`, D), `5.8` (`⭐⭐⭐`, D) | Dev, Analyste | `M5-5.5` |
| `M5-5.7` | `5.7` Triggers (Déclencheurs) | 5 (`5.7.1`–`5.7.5`) | `★★★★☆` | `5.9` (`⭐⭐⭐`, D) | Dev, DBA | `M5-5.5` |
| `M5-5.8` | `5.8` SQL Dynamique (`sp_executesql`) | 3 (`5.8.1`–`5.8.3`) | `★★★★☆` | — *(couvert par Quiz M5)* | Dev, DBA | `M5-5.5` |

#### Module 6 (`M6`) — `06-gestion-des-transactions-et-concurrence` (4 sections, 16 sous-sections, 7 exercices, 0 checklist)

| ID Nœud | Section (`NN-*.md`) | Sous-sections (`NN.M`) | Checklists `- [ ]` | Défis rattachés | Rôles | Prérequis |
|---|---|---:|---:|---|---|---|
| `M6-6.1` | `6.1` Transactions et ACID | 2 (`6.1.1`–`6.1.2`) | 0 | `6.5` (`⭐⭐`, A) | Tous | `M5` (ou `M2–M4` + `5.3`) |
| `M6-6.2` | `6.2` Contrôle des transactions (TCL) | 5 (`6.2.1`–`6.2.5`) | 0 | `6.1` (`⭐`, D), `6.2` (`⭐⭐`, D), `6.3` (`⭐⭐⭐`, D), `6.4` (`⭐⭐⭐`, D) | Dev, DBA | `M6-6.1` |
| `M6-6.3` | `6.3` Concurrence et Verrouillage (Locking) | 3 (`6.3.1`–`6.3.3`) | 0 | `6.7` (`⭐⭐⭐`, A) | Dev, DBA | `M6-6.2` |
| `M6-6.4` | `6.4` Niveaux d'isolation des transactions | 6 (`6.4.1`–`6.4.6`) | 0 | `6.6` (`⭐⭐⭐`, A) | Dev, DBA | `M6-6.3` |

#### Module 7 (`M7`) — `07-optimisation-performance-et-maintenance` (8 sections, 31 sous-sections, 9 exercices, 11 checklists)

| ID Nœud | Section (`NN-*.md`) | Sous-sections (`NN.M`) | Impact / Difficulté (`07-/README.md`) | Checklists `- [ ]` | Défis rattachés | Prérequis |
|---|---|---:|---|---:|---|---|
| `M7-7.1` | `7.1` Index : Concepts fondamentaux | 4 (`7.1.1`–`7.1.4`) | `⚡⚡⚡⚡⚡` / `⭐⭐⭐` | 1 (`01.4`) | `7.1` (`⭐`, D) | `M6` |
| `M7-7.2` | `7.2` Index : Concepts avancés | 4 (`7.2.1`–`7.2.4`) | `⚡⚡⚡⚡⚡` / `⭐⭐⭐⭐` | 4 (`02.1`–`02.4`) | `7.2` (`⭐⭐`, D), `7.4` (`⭐⭐`, D) | `M7-7.1` |
| `M7-7.3` | `7.3` Plans d'exécution (Execution Plans) | 4 (`7.3.1`–`7.3.4`) | `⚡⚡⚡⚡` / `⭐⭐⭐⭐` | 1 (`03.4`) | `7.5` (`⭐⭐`, A) | `M7-7.2` |
| `M7-7.4` | `7.4` Statistiques | 3 (`7.4.1`–`7.4.3`) | `⚡⚡⚡` / `⭐⭐⭐` | 0 | — *(couvert par Quiz M7)* | `M7-7.3` |
| `M7-7.5` | `7.5` Query Store (Magasin de requêtes) | 4 (`7.5.1`–`7.5.4`) | `⚡⚡⚡⚡` / `⭐⭐` | 0 | — *(couvert par Quiz M7)* | `M7-7.3` |
| `M7-7.6` | `7.6` Bonnes pratiques T-SQL (SARGability) | 3 (`7.6.1`–`7.6.3`) | `⚡⚡⚡⚡` / `⭐⭐` | 2 (`06.2`, `06.3`) | `7.3` (`⭐⭐⭐`, B), `7.6` (`⭐⭐`, A) | `M7-7.1` |
| `M7-7.7` | `7.7` Maintenance et Intégrité (`DBCC CHECKDB`) | 3 (`7.7.1`–`7.7.3`) | `⚡⚡⚡` / `⭐⭐` | 2 (`07`, `07.3`) | — *(couvert par Quiz M7)* | `M7-7.2` |
| `M7-7.8` | `7.8` Sauvegarde et Restauration (`BACKUP`/`RESTORE`) | 6 (`7.8.1`–`7.8.6`) | `⚡⚡⚡⚡⚡` / `⭐⭐⭐` | 1 (`08.6`) | `7.7` (`⭐⭐`, D), `7.8` (`⭐⭐⭐`, D), `7.9` (`⭐⭐`, A) | `M6` |

#### Module 8 (`M8`) — `08-sujets-complementaires-et-ecosysteme` (10 sections, 31 sous-sections, 8 exercices, 5 checklists)

| ID Nœud | Section (`NN-*.md`) | Sous-sections (`NN.M`) | Priorité (`08-/README.md`) | Checklists `- [ ]` | Défis rattachés | Prérequis conseillés |
|---|---|---:|---|---:|---|---|
| `M8-8.2` | `8.2` Gestion des données JSON | 4 (`8.2.1`–`8.2.4`) | **HAUTE** | 0 | `8.1` (`⭐⭐`, D), `8.2` (`⭐⭐`, D), `8.3` (`⭐⭐⭐`, D) | `M4` |
| `M8-8.4` | `8.4` Sécurité au niveau T-SQL (DCL) | 5 (`8.4.1`–`8.4.5`) | **HAUTE** | 0 | `8.7` (`⭐⭐`, D), `8.8` (`⭐⭐⭐`, D) | `M4` |
| `M8-8.6` | `8.6` SQL Server et le Cloud (Azure) | 3 (`8.6.1`–`8.6.3`) | **HAUTE** | 2 (`06`, `06.3`) | — *(Quiz M8)* | `M4` |
| `M8-8.3` | `8.3` Tables temporelles (Temporal Tables) | 3 (`8.3.1`–`8.3.3`) | **MOYENNE** | 1 (`03.2`) | `8.5` (`⭐⭐⭐`, D) | `M4` (+ `M5-5.7` Triggers) |
| `M8-8.1` | `8.1` Gestion des données XML | 3 (`8.1.1`–`8.1.3`) | **MOYENNE** | 0 | `8.4` (`⭐⭐`, D) | `M4` |
| `M8-8.5` | `8.5` Concepts de Haute Disponibilité (HA/DR) | 3 (`8.5.1`–`8.5.3`) | **CONCEPTUELLE** | 2 (`05`, `05.2`) | — *(Quiz M8)* | `M6` (+ `M7-7.8`) |
| `M8-8.7` | `8.7` Index Columnstore (analytique & DWH) | 3 (`8.7.1`–`8.7.3`) | **SPÉCIALISÉE** | 0 | `8.6` (`⭐⭐`, D) | `M7-7.1` |
| `M8-8.8` | `8.8` Recherche plein texte (Full-Text Search) | 2 (`8.8.1`–`8.8.2`) | **SPÉCIALISÉE** | 0 | — *(Quiz M8)* | `M4` |
| `M8-8.9` | `8.9` Types spatiaux (`GEOGRAPHY` et `GEOMETRY`) | 2 (`8.9.1`–`8.9.2`) | **SPÉCIALISÉE** | 0 | — *(Quiz M8)* | `M4` |
| `M8-8.10` | `8.10` In-Memory OLTP | 3 (`8.10.1`–`8.10.3`) | **SPÉCIALISÉE** | 0 | — *(Quiz M8)* | `M6` + `M7` |

*(Vérification des totaux : `4 + 6 + 5 + 6 + 8 + 4 + 8 + 10 = 51` sections ; `10 + 21 + 16 + 26 + 31 + 16 + 31 + 31 = 182` sous-sections ; `6 + 9 + 11 + 10 + 10 + 7 + 9 + 8 = 70` exercices ; `2 + 6 + 0 + 0 + 0 + 0 + 11 + 5 = 24` fichiers avec checklists `- [ ]`.)*

---

### 2.3 Branchement modulaire non-séquentiel de `M8` et scénarios métiers

À la différence de `M1 → M7`, le fichier `08-sujets-complementaires-et-ecosysteme/README.md` (lignes 383–409) précise que les 10 sections de `M8` sont **indépendantes** et destinées à être choisies à la carte selon le contexte professionnel de l'apprenant. L'application matérialise ce principe de trois manières :

1. **Déblocage en éventail dès la validation de `M4` (ou `M6` en mode strict) :** En mode `Guidé` par défaut, la réussite du palier intermédiaire `M4` (complétée des notions transactionnelles de base) déverrouille simultanément l'accès aux **3 sections de Priorité HAUTE (`8.2`, `8.4`, `8.6`)**, ainsi qu'aux sections **`8.1`**, **`8.3`**, **`8.8`**, **`8.9`**. Les sections **`8.5`**, **`8.7`** et **`8.10`** affichent une recommandation explicite de prérequis (`M6` / `M7`) tout en restant consultables en lecture.
2. **Regroupement visuel en 4 grappes de priorité :** `Haute` (`8.2`, `8.4`, `8.6`), `Moyenne` (`8.3`, `8.1`), `Conceptuelle` (`8.5`), `Spécialisée` (`8.7`–`8.10`).
3. **5 raccourcis « Scénario Métier » (`08-.../README.md:458-493`) :** Un menu rapide propose à l'apprenant de surligner sur l'arbre les nœuds répondant à son besoin immédiat :
   - *Développeur d'API REST* → `8.2 JSON` + `8.4 Sécurité` ;
   - *Conformité RGPD & Audit* → `8.3 Tables temporelles` + `8.4 Sécurité` ;
   - *Migration Cloud Azure* → `8.6 Cloud Azure` + `8.5 Haute Disponibilité` ;
   - *Intégration Système Legacy* → `8.1 XML` ;
   - *Application critique 24/7* → `8.5 Haute Disponibilité`.

---

### 2.4 Intégration de `09-annexes/` (`A`–`H`), de `Boutique` et de `WideWorldImporters`

Le répertoire `09-annexes/` (18 fichiers) n'est pas traité comme un 9e module séquentiel à la fin du parcours, mais ventilé selon la fonction pédagogique réelle de chacune des **8 annexes (`A` à `H`)** :

| Annexe | Fichier(s) source | Rôle dans l'application gamifiée | Intégration UX & Progression |
|---|---|---|---|
| **A** | `A-guide-installation.md` | **Quête d'accueil — Étape 1** | Assistant interactif de choix d'environnement (Windows `SSMS`, macOS/Linux `Docker 2022-latest`, `VS Code + MSSQL` en remplacement d'Azure Data Studio retiré le 28/02/2026) et test `SELECT @@VERSION`. |
| **B** | `B-base-exemple/README.md`<br>`B-base-exemple/boutique-creation.sql` | **Quête d'accueil — Étape 2 & Schéma de référence** | Amorçage de la base **`Boutique`** (**6 tables**, **31 colonnes**, **73 lignes**, hiérarchie réflexive `Employes.ManagerID`). Bouton permanent « Schéma `Boutique` » dans le tiroir droit et dans Écran 3. Orientation vers **`WideWorldImporters`** pour les labs de volumétrie (`M7`, `§ 8.1–8.3`, `§ 8.7`). |
| **C** | `C-exercices/README.md` + `01..08.md` | **70 Défis SQL & Conceptuels** | Chaque série `C.1`..`C.8` est injectée directement dans les nœuds `M1`..`M8` correspondants (et accessible par vue transversale « Tous les défis »). |
| **D** | `D-aide-memoire-tsql.md` | **Tiroir Référence — Onglet 1** | Fiche mémo syntaxique épinglable (DDL, DML, `SELECT`, ordre logique, CTE, fenêtrage, `TRY/CATCH`, `BACKUP`, vues `sys.*`) sans quitter la leçon ni le défi. |
| **E** | `E-types-de-donnees.md` | **Tiroir Référence — Onglet 2** | Tableaux de précision/octets (`INT`, `DECIMAL`, `NVARCHAR`, `DATETIME2`, `UNIQUEIDENTIFIER`, dépréciations `TEXT`/`NTEXT`/`IMAGE`). |
| **F** | `F-mots-cles-et-conventions.md` | **Tiroir Référence — Onglet 3** | Mots-clés réservés + échappement `[ ]`, alerte `sp_` vs `usp_`, préfixes `PK_`, `FK_`, `UQ_`, `CK_`, `DF_`, `IX_`, `v_`/`vw_`, `fn_`, `trg_`. |
| **G** | `G-glossaire.md` | **Tiroir Référence — Onglet 4 + Infobulles** | **109 entrées (`A` à `X`)** indexées avec renvois `§x.y.z`, affichables en survol contextuel dans le lecteur de cours. |
| **H** | `H-ressources.md` | **Tiroir Référence — Onglet 5** | Liens officiels Microsoft Learn, outils (`dbatools`, Ola Hallengren, First Responder Kit, `sp_WhoIsActive`) et préparation certifications `DP-300` / `DP-900`. |

---

## 3. Normalisation des durées & options d'adaptation pour l'équipe pédagogique

### 3.1 Diagnostic de l'écart horaire et double indicateur officiel (`~55–75 h` / `~70–95 h`)

L'audit comparatif du dépôt (`01-analyse-pedagogique-et-compatibilite.md`, § 1.2.3) démontre une contradiction majeure entre le `README.md` racine et les `README.md` de modules :

- Le `README.md` racine annonce **`40–50 h`** au total (dont `12–15 h` pour `M1–M3`, `6–8 h` pour `M4`, et **`22–27 h`** pour l'ensemble `M5–M8`).
- Or la somme des durées explicitement publiées dans les `README.md` de trois modules seuls atteint déjà **`47 h 15 – 70 h`** : **`M5`** (`16–24 h`), **`M7`** (`12–16 h`) et **`M8`** (`8 h 15–13 h` de lecture + `11–17 h` de pratique = `19 h 15–30 h`), **sans compter `M6`** ni `M1–M4`.

Afin d'éviter toute frustration des apprenants due à une sous-estimation de 25 à 43 heures, l'interface **remplace l'estimation racine unique `40–50 h` par un double indicateur calibré**, attribuant des fourchettes réalistes aux modules non chiffrés sur disque (`M2`, `M3`, `M6`) d'après leur volumétrie en mots et le nombre d'exercices :

| Module | Durée source module (`README.md`) | Durée normalisée retenue | Inclus dans Parcours Cœur ? | Inclus dans Complétion 100 % ? |
|---|---|---|---|---|
| **M1** (`01-`) | `4–5 h` *(somme 3 h 30–4 h 45)* | **4–5 h** | Oui | Oui |
| **M2** (`02-`) | Non chiffré *(6 sec, 21 s-s, 9 exos)* | **4–5 h** *(calibré)* | Oui | Oui |
| **M3** (`03-`) | Non chiffré *(5 sec, 16 s-s, 11 exos)* | **4–5 h** *(calibré)* | Oui | Oui |
| **M4** (`04-`) | Qualitatif *(6–8 h racine)* | **6–8 h** | Oui | Oui |
| **M5** (`05-`) | **`16–24 h`** | **16–24 h** | Oui | Oui |
| **M6** (`06-`) | Non chiffré *(4 sec, 16 s-s, 7 exos)* | **4–6 h** *(calibré)* | Oui | Oui |
| **M7** (`07-`) | **`12–16 h`** | **12–16 h** | Oui | Oui |
| **M8 (Priorité Haute)** (`8.2, 8.4, 8.6`) | `3 h 45–6 h` lecture + `5–7 h` pratique | **5–6 h** *(cible essentielle)* | Oui | Oui |
| **M8 (Moyenne / Conceptuelle / Spécialisée)** (`8.1, 8.3, 8.5, 8.7–8.10`) | Complément jusqu'à `19 h 15–30 h` M8 | **14–20 h** | Optionnel *(à la carte)* | Oui |
| **Total normalisé** | — | — | **`~55–75 h`** | **`~70–95 h`** |

Une info-bulle pédagogique transparente dans l'écran de synthèse précise l'origine de cet écart (« *Inclut les modules avancés M5–M7 et les 70 défis pratiques ; le dépôt source mentionne 40–50 h pour un parcours allégé* »).

---

### 3.2 Matrice d'adaptabilité (`CourseConfig`) et personnalisation par rôle

Conformément à l'exigence R2 (« *laisser l'équipe adapter les choix à l'architecture pédagogique existante* »), aucune règle de progression ou de pondération n'est figée en dur dans l'interface. Un objet déclaratif **`CourseConfig`** (éditable en JSON par l'équipe pédagogique ou via un panneau d'administration) gouverne les comportements suivants :

| Paramètre `CourseConfig` | Valeurs possibles | Valeur par défaut (Pilote T-SQL) | Impact sur l'expérience apprenant |
|---|---|---|---|
| `guidanceMode` | `"guided"` \| `"free_roam"` | `"guided"` | **`Guidé` :** verrouillage séquentiel `M1 → M7`, ouverture parallèle de `M8` après `M4`. **`Libre` :** tous les 51 nœuds débloqués immédiatement (idéal en formation continue ou révision ciblée). |
| `defaultRoleFilter` | `"all"` \| `"dev"` \| `"analyst"` \| `"dba"` | `"all"` | Filtre visuel de recommandation : met en surbrillance les sections prioritaires du rôle choisi (`Développeur` : `4.1–4.3, M5, 8.2, 8.4` ; `Analyste` : `M3, 4.1, 4.5, 8.7` ; `DBA` : `M1–M7, 7.7, 7.8, 8.4–8.6`) sans masquer les autres nœuds. |
| `m8UnlockAfterModule` | `"M3"` \| `"M4"` \| `"M6"` \| `"M7"` | `"M4"` | Définit le palier minimum avant déblocage de l'éventail modulaire `M8` en mode `Guidé`. |
| `quizPassThresholdPct` | `70` \| `75` \| `80` | `75` | Seuil de score requis pour obtenir le statut `✅ Maîtrisé` sur un module et débloquer le badge associé. |
| `hintXpPolicy` | `"standard_80pct"` \| `"benevolent_100pct"` \| `"strict_50pct"` | `"standard_80pct"` | Conservation de `80 %` de l'XP du défi lorsqu'un indice `💡` est ouvert (ou `100 %` en mode bienveillant pour l'auto-apprentissage sans pression). |
| `xpWeights` | `{ subSection, checklist, quizPass, quizPerfectBonus, challengeStar1, challengeStar2, challengeStar3 }` | `{ 15, 20, 100, 25, 40, 75, 120 }` | Permet d'ajuster la pondération entre théorie (lecture/quiz) et pratique (défis SQL) selon la cohorte. |
| `streakPolicy` | `{ enabled: boolean, weekendFreeze: boolean }` | `{ enabled: true, weekendFreeze: true }` | Active ou désactive les séries journalières et protège la série le samedi/dimanche pour les parcours en entreprise. |
| `evaluationScaleDefault` | `"percentage"` \| `"out_of_20"` \| `"out_of_100"` | `"percentage"` | Permet d'afficher les résultats de paliers en `%` (T-SQL), sur `/20` (`Developpeur agnostique`, `Rust` Lots `01–02`) ou sur `/100` (`Rust` Lots `03–10`). |

---

### 3.3 Transposition multi-cours (Familles A, B, C et normalisation `/20` vs `/100`)

Le modèle de parcours de `03-*` s'étend sans refonte aux 8 autres formations de `/run/media/alone/Data/projects/e-learning` grâce aux règles de transposition ci-dessous :

- **Famille A (`DataviewJS LBD` : `C#`, `SQL Server`, `SSIS`) :**
  - Les champs YAML `prerequis` / `debloque_apres` alimentent directement les arêtes de prérequis du graphe en mode `Guidé`.
  - Dans `SSIS/`, l'arbre canonique applique strictement la règle de déduplication **v3** (ingérant uniquement les 30 dossiers chapitres + `#suivi-ssis-v3` pour `180` ateliers, en ignorant les fichiers plats Lot-1 `Chapitre 01..03 - *.md` et `01 - Tableau de bord.md`).
  - Dans `C#/`, l'archive `C#.zip` est exclue avant construction de l'arbre ; les `19` jalons Helpdesk (`C#`) et `24` jalons fil rouge (`SQL Server`) deviennent des nœuds `milestone` obligatoires dans le tronc principal, tandis que les projets de consolidation (`16` en `C#`, `12` en `SQL Server`) apparaissent comme nœuds optionnels latéraux (à l'image de `M8 Spécialisée`).
- **Famille B (`Vaults 30 chapitres / 10 lots` : `Blazor`, `Developpeur agnostique`, `JavaScript`, `React`, `Rust & Dioxus`) :**
  - Les `5 parties × 6 chapitres` forment **5 grappes** de **10 lots** (`Lot 01 = Ch 01–03` à `Lot 10 = Ch 28–30`), chaque chapitre contenant 6 TP/Ateliers (`180` au total).
  - Pour **`Blazor`**, les jalons `CarnetDev V1..V4` (`TP 03.06`, `TP 06.06`, `TP 09.06`, `TP 11.06`) jouent le rôle de verrous de palier entre lots.
  - Pour **`Developpeur agnostique`** (10 lots sur `/20`) et **`Rust & Dioxus`** (`Lots 01–02` sur `/20` et `Lots 03–10` sur `/100`), les examens `Evaluations/Lot XX` deviennent des nœuds « Boss de Lot » dont le score brut est **normalisé en pourcentage canonique** selon 3 paliers uniformes : **`≥ 80 %`** (`16–20/20`, palier Or), **`60–79 %`** (`12–15/20`, palier Argent) et **`< 60 %`** (`< 12/20`, palier Révision). Pour **`Rust & Dioxus`**, les **`Lots 01–02, 04`** exploitent `> [!success]-` et les **`Lots 09–10`** exploitent leurs callouts natifs **`> [!answer]-`** de correction ; seuls les **`Lots 03, 05–08`** (dépourvus de callout de correction) basculent en grille d'auto-évaluation pondérée (rubrique **`Partie A` 30 pts + `Partie B` 70 pts** sur les **`Lots 04–06`** ou barème par exercice selon le lot).

---

## 4. Capitalisation sur les micro-patterns pédagogiques existants

Plutôt que d'inventer une couche ludique déconnectée du texte rédigé, la gamification s'appuie directement sur les **5 micro-patterns déjà présents dans les 260 fichiers Markdown** du cours pilote :

1. **Les 24 checklists d'auto-évaluation (`- [ ]`) → Portes de micro-validation (`+20 XP`) :**
   - Vérifiées sur disque dans 4 modules (`2` dans `01-`, `6` dans `02-`, `11` dans `07-`, `5` dans `08-`, soit **24 fichiers** exactement).
   - Chaque bloc de cases à cocher en fin de fiche devient un widget `InteractiveChecklist` persistant. Lorsque l'apprenant coche l'ensemble des critères d'une fiche, il valide le bloc et reçoit **`+20 XP`** (`480 XP` max sur l'ensemble du cours).
2. **Les paires antinomiques `❌` / `✅` (`199` / `226` fichiers) → Cartes comparatives & Quiz `sargability_antipattern` :**
   - Chaque contraste `❌ Mauvais` / `✅ Bon` est rendu en carte côte-à-côte accessible (`CompareDoDontBlock` : icône + libellé + bordure sémantique, jamais la couleur seule) et alimente directement la banque de questions de type *Diagnostic d'anti-pattern* (ex. `= NULL` vs `IS NULL`, `YEAR(DateCommande)` vs plage bornée, `sp_` vs `usp_`).
3. **Les 118 diagrammes ASCII / Unicode (`U+2500..U+257F`) → Support visuel interactif :**
   - Les 113 schémas encadrés (`┌─┐│└─┘`) et 5 filets (`─`/`═`) (ERD, B-Tree, pipeline logique `§3.5.3`, chronologies de verrous `§6.3`) sont rendus dans un conteneur `JetBrains Mono` strict (`whitespace-pre`, défilement horizontal protégé, bouton de zoom plein écran) et servent de support visuel aux quiz d'ordonnancement.
4. **Les marqueurs `📝` / `💡` / `✅` / `🧠` (`09-annexes/C-exercices`) → Dévoilement progressif (`RevealBlock`) :**
   - Les 70 exercices disposent tous de `📝`, `✅` et `🧠`, mais seulement **3 / 70** (`1.1`, `1.6`, `2.5`) disposent d'un `💡 Indice` natif sur disque. L'application exploite cette structure en 4 temps et intègre les **67 indices progressifs complémentaires** conçus dans `04-defis-sql-et-moteurs-execution.md`.
5. **Les 109 entrées du glossaire (`Annexe G`) & les renvois `§x.y.z` → Remédiation en 1 clic :**
   - Chaque occurrence de `§x.y.z` (dans le glossaire `G`, les corrigés `C-exercices` ou les feedbacks `🧠` de quiz) devient un **lien interne direct** vers la sous-section cible (`LessonQuizView`), tandis que les 109 termes du glossaire affichent une infobulle instantanée dans le texte des leçons.

---

## 5. Arbre de compétences visuel & états des nœuds

### 5.1 Représentation visuelle du graphe (`Onboarding` + `M1 → M7` + `M8` modulaire)

L'arbre de compétences combine un **tronc principal progressif (`M1` à `M7`)** et une **couronne modulaire en 4 niveaux (`M8`)**, ancrés sur un nœud de préparation (`Onboarding A+B`) et complétés par le tiroir permanent des annexes (`D–H`) :

```text
                    ┌──────────────────────────────────────┐
                    │   [09-A + 09-B] LABORATOIRE D'ACCUEIL│
                    │   SQL Server 2022 + Base Boutique    │
                    │         (Quête d'installation)       │
                    └──────────────────┬───────────────────┘
                                       │ (recommandé)
                                       ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│ TRONC LINÉAIRE SÉQUENTIEL (M1 → M7)                                         │
│                                                                             │
│  [M1] Fondations        ──► [M2] DDL & DML         ──► [M3] Requêtes SELECT │
│  (4 sec / 10 ss / 6ex)      (6 sec / 21 ss / 9ex)      (5 sec / 16 ss / 11ex│
│  ✅ Maîtrisé                ✅ Maîtrisé                ✅ Maîtrisé          │
│                                                               │             │
│  ┌────────────────────────────────────────────────────────────┘             │
│  ▼                                                                          │
│  [M4] Requêtage Avancé  ──► [M5] Programmabilité   ──► [M6] Transactions    │
│  (6 sec / 26 ss / 10ex)     (8 sec / 31 ss / 10ex)     (4 sec / 16 ss / 7ex)│
│  ⚡ En cours                🔒 Verrouillé              🔒 Verrouillé        │
│       │                                                       │             │
│       │ (Débloque l'éventail M8)                              ▼             │
│       │                                                [M7] Performance     │
│       │                                                (8 sec / 31 ss / 9ex)│
│       │                                                🔒 Verrouillé        │
└───────┼─────────────────────────────────────────────────────────────────────┘
        │
        ▼ (Branchement Modulaire Non-Séquentiel — Choix à la carte)
┌─────────────────────────────────────────────────────────────────────────────┐
│ COURONNE MODULAIRE M8 — 10 SECTIONS EN 4 NIVEAUX DE PRIORITÉ                │
│                                                                             │
│  ┌─ PRIORITÉ HAUTE ──────────┐   ┌─ PRIORITÉ MOYENNE ───────────────────┐   │
│  │ 8.2 JSON (4 ss / 3ex)     │   │ 8.3 Tables temporelles (3 ss / 1ex)  │   │
│  │ 8.4 Sécurité DCL (5 / 2ex)│   │ 8.1 XML (3 ss / 1ex)                 │   │
│  │ 8.6 Cloud Azure (3 ss)    │   └──────────────────────────────────────┘   │
│  └───────────────────────────┘                                              │
│  ┌─ PRIORITÉ CONCEPTUELLE ───┐   ┌─ PRIORITÉ SPÉCIALISÉE ───────────────┐   │
│  │ 8.5 Haute Dispo. (3 ss)   │   │ 8.7 Columnstore  • 8.8 Full-Text     │   │
│  │   (M6/M7.8 conseillés)    │   │ 8.9 Spatial      • 8.10 In-Memory    │   │
│  └───────────────────────────┘   └──────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
```

Chaque carte de module `M1..M8` se déplie pour révéler ses **51 nœuds de section** (`1.1`..`8.10`) avec leurs sous-sections, checklists et défis associés.

---

### 5.2 Machine à états des nœuds et tokens UI verrouillés

Pour garantir l'accessibilité (WCAG AA) et la cohérence stricte avec `02-plan-architecture-react-tailwind.md` et la maquette Figcraft (`M3`), chaque nœud (module ou section) exprime son état via **quatre canaux simultanés** (icône + libellé français exact + couleur sémantique + style de bordure) :

| État canonique | Badge affiché | Couleur texte / accent (`02-*`) | Fond & Bordure | Règle de transition |
|---|---|---|---|---|
| `locked` | **`🔒 Verrouillé`** | Texte `#475569` (`slate-600`, `6.9:1` AA) ; icône `🔒` `#64748B` (`slate-500`) uniquement sur `#F1F5F9` ou texte sur `#FFFFFF` | Fond `#F1F5F9` (`slate-100`), bordure pointillée `#CBD5E1` | État initial en mode `Guidé` tant qu'un prérequis amont (`M_{n-1}` ou section précédente) n'est pas `mastered`. Affiche l'infobulle du prérequis manquant. |
| `unlocked` | **`🔓 Disponible`** | `#1D4ED8` (`blue-700`) | Fond `#FFFFFF`, bordure pleine #2563EB (blue-600, texte #1D4ED8, focus #1D4ED8) | Tous les prérequis sont satisfaits (ou mode `Libre` activé) ; aucune activité encore validée sur le nœud. |
| `in_progress` | **`⚡ En cours`** | `#B45309` (`amber-700`) | Fond `#FFFBEB` (`amber-50`), bordure `#F59E0B` (2 px) | Au moins 1 sous-section lue, 1 checklist cochée, 1 tentative de quiz ou 1 défi résolu sur le nœud. |
| `mastered` | **`✅ Maîtrisé`** | `#047857` (`emerald-700`) | Fond `#ECFDF5` (`emerald-50`), bordure `#10B981` (2 px) | **Conditions cumulatives par module :** 100 % des sous-sections lues + 100 % des checklists `- [ ]` du module validées + quiz de module `>= 75 %` + défis obligatoires du module réussis. |

---

## 6. Économie XP quantitative, 8 rangs, 14 badges et séries (`Streaks`)

### 6.1 Barème XP déterministe (total théorique `11 530 XP`) et règles anti-farming

L'économie XP équilibre l'acquisition conceptuelle (lecture, checklists, quiz) et la mise en pratique SQL/T-SQL (défis `C-exercices`). Pour empêcher toute inflation artificielle (*farming*), chaque source d'XP est **plafonnée et versée une seule fois** (ou par **delta d'amélioration** sur les quiz) :

| Source d'XP | Volume exact du cours | Barème unitaire | Plafond exact (`100 %`) | Règle anti-farming & modulation |
|---|---:|---|---:|---|
| **Sous-section lue & validée** (`NN.M-*.md`) | **182** sous-sections | **`+15 XP`** | **`2 730 XP`** | Versé 1 seule fois lors de la validation de lecture (scroll/temps minimal + bouton « Marquer comme lu »). |
| **Bloc checklist `- [ ]`** | **24** fichiers | **`+20 XP`** | **`480 XP`** | Versé 1 seule fois lorsque toutes les cases du fichier sont cochées. |
| **Quiz de module** (`M1`–`M8`) | **8** quiz principaux | **`+100 XP`** si score `>= 75 %`<br>+ **`+25 XP`** bonus sans-faute (`100 %`) | **`1 000 XP`** | **Règle delta stricte :** si un apprenant obtient `80 %` (`+100 XP`) puis réessaie et obtient `100 %`, seul le delta (`+25 XP`) est versé. Les mini-quiz de section servent à l'entraînement sans dépasser ce plafond de `1 000 XP`. |
| **Défis `09-annexes/C-exercices` — Niveau `⭐`** | **13** exercices | **`+40 XP`** | **`520 XP`** | Validation unique par défi réussi. En mode standard, l'ouverture d'un indice `💡` conserve **`80 %`** (`+32 XP`) ; en mode bienveillant, **`100 %`**. |
| **Défis `09-annexes/C-exercices` — Niveau `⭐⭐`** | **32** exercices | **`+75 XP`** | **`2 400 XP`** | Idem : `75 XP` plein tarif ; `60 XP` (`80 %`) avec indice `💡` en mode standard. |
| **Défis `09-annexes/C-exercices` — Niveau `⭐⭐⭐`** | **25** exercices | **`+120 XP`** | **`3 000 XP`** | Idem : `120 XP` plein tarif ; `96 XP` (`80 %`) avec indice `💡` en mode standard *(sous-total défis = **`5 920 XP`**)*. |
| **Bonus maîtrise de module (`M1, M2, M3, M6`)** | **4** modules | **`+150 XP`** | **`600 XP`** | Versé automatiquement au passage du module à l'état `✅ Maîtrisé`. |
| **Bonus maîtrise de module (`M4, M5, M7, M8` complet)** | **4** modules | **`+200 XP`** | **`800 XP`** | Versé automatiquement au passage du module à l'état `✅ Maîtrisé` *(sous-total bonus = **`1 400 XP`**)*. |
| **TOTAL THÉORIQUE DE PROGRESSION (100 %)** | — | — | **`11 530 XP`** | **Parcours Cœur (`M1–M7` + `M8` Haute) : `~10 515 – 10 915 XP`** *(`9 730 XP` pour `M1–M7` + `785–985 XP` pour `M8` Haute + jusqu'à `200 XP` de bonus 100 % quiz, soit `~91–95 %` du plafond `11 530 XP`)*. |

*(Vérification arithmétique : `2 730 + 480 + 1 000 + (520 + 2 400 + 3 000) + (600 + 800) = 2 730 + 480 + 1 000 + 5 920 + 1 400 = 11 530 XP`.)*

---

### 6.2 Échelle des 8 rangs nommés (`M1–M8`)

Les paliers d'XP traduisent l'évolution métier de l'apprenant le long des 8 modules, en laissant une marge réaliste face à l'usage occasionnel des indices `💡` :

| # | Rang nommé | Seuil XP requis | Palier / Module associé | Compétence clé incarnée |
|---:|---|---:|---|---|
| **1** | **Apprenti des Données** | **`0 XP`** | `M1` | Modélisation relationnelle, SGBDR, tables et schémas. |
| **2** | **Bâtisseur de Schémas** | **`500 XP`** | `M2` | Typage SQL Server, DDL, contraintes `PK`/`FK`/`CK` et DML sécurisé. |
| **3** | **Explorateur SELECT** | **`1 400 XP`** | `M3` | Filtrage, pagination `TOP`/`OFFSET`, agrégations et ordre logique `§3.5.3`. |
| **4** | **Maître des Jointures & Fenêtres** | **`2 600 XP`** | `M4` | Jointures complexes, CTE récursives, `OVER()`, `ROW_NUMBER`, `LAG`/`LEAD`. |
| **5** | **Programmeur T-SQL** | **`4 200 XP`** | `M5` | Procédures `OUTPUT`, UDF/TVF, triggers `inserted`, `TRY/CATCH`, `sp_executesql`. |
| **6** | **Gardien ACID** | **`6 000 XP`** | `M6` | Contrôle TCL (`SAVE TRANSACTION`), verrous, deadlocks `1205`, isolation & `RCSI`. |
| **7** | **Optimiseur de Plans** | **`7 500 XP`** | `M7` | Index `INCLUDE`/filtrés, plans Seek/Scan, Query Store, SARGability, `BACKUP`/`RESTORE`. |
| **8** | **Architecte SQL Server** | **`9 500+ XP`** | `M8` & Maîtrise globale | Écosystème `JSON`, DCL, Azure, tables temporelles, HA/DR et Columnstore. |

---

### 6.3 Système de séries (`Streaks`) et récompenses de régularité

Afin d'encourager la pratique régulière sans fausser l'échelle des 8 rangs ni dépasser le plafond de base `11 530 XP` :

- **Déclenchement quotidien :** Validation d'au moins **1 activité** par jour calendaire (1 sous-section lue, 1 quiz complété ou 1 défi résolu).
- **Bonus de régularité (comptabilisés en XP bonus de série distincts du plafond de progression `11 530 XP`) :**
  - Palier **3 jours consécutifs** : **`+25 XP`** (badge visuel flamme ambre `🔥 3j`).
  - Palier **7 jours consécutifs** : **`+50 XP`** (badge visuel flamme dorée `🔥 7j`).
- **Gel de série optionnel le week-end :** Activé par défaut dans `CourseConfig.streakPolicy.weekendFreeze`, afin que le samedi et le dimanche ne cassent pas une série hebdomadaire chez les apprenants en contexte professionnel.

---

### 6.4 Catalogue complet des 14 badges concrets (8 modules + 6 transversaux)

#### A. Les 8 Badges de Module (ancrés sur `M1` à `M8`)

| # | Nom exact du badge | Module cible | Condition exacte de déblocage |
|---:|---|---|---|
| **1** | **Fondations Solides** | `M1` (`01-`) | `M1` à l'état `✅ Maîtrisé` (`10/10` sous-sections, `2` checklists, défis `1.1–1.6`, quiz `M1 >= 75 %`). |
| **2** | **Architecte DDL/DML** | `M2` (`02-`) | `M2` à l'état `✅ Maîtrisé` (`21/21` sous-sections, `6` checklists, défis `2.1–2.9`, quiz `M2 >= 75 %`). |
| **3** | **Virtuose SELECT** | `M3` (`03-`) | `M3` à l'état `✅ Maîtrisé` (`16/16` sous-sections, défis `3.1–3.11` dont Défi de synthèse, quiz `M3 >= 75 %`). |
| **4** | **Tacticien du Fenêtrage** | `M4` (`04-`) | `M4` à l'état `✅ Maîtrisé` (`26/26` sous-sections, défis `4.1–4.10`, quiz `M4 >= 75 %`). |
| **5** | **Forgeron T-SQL** | `M5` (`05-`) | `M5` à l'état `✅ Maîtrisé` (`31/31` sous-sections, défis `5.1–5.10`, quiz `M5 >= 75 %`). |
| **6** | **Bouclier Transactionnel** | `M6` (`06-`) | `M6` à l'état `✅ Maîtrisé` (`16/16` sous-sections, défis `6.1–6.7`, quiz `M6 >= 75 %`). |
| **7** | **Chasseur de Table Scan** | `M7` (`07-`) | `M7` à l'état `✅ Maîtrisé` (`31/31` sous-sections, `11` checklists, défis `7.1–7.9`, quiz `M7 >= 75 %`). |
| **8** | **Pionnier Écosystème** | `M8` (`08-`) | Valider **au moins 3 sections de `M8`** dont les sections de **Priorité Haute (`8.2`, `8.4`, `8.6`)** + quiz `M8 >= 75 %`. |

#### B. Les 6 Badges Transversaux (compétences de maîtrise ciblée)

| # | Nom exact du badge | Condition exacte de déblocage liée au cours pilote |
|---:|---|---|
| **9** | **Gardien de Boutique** | Réussir 100 % des défis exécutables portant sur les **6 tables** de `Boutique` (`Categories`, `Produits`, `Clients`, `Employes`, `Commandes`, `LignesCommande`) sans corrompre l'intégrité référentielle hors bac à sable réinitialisable. |
| **10** | **Maître SARGable** | Réussir le défi **`7.3`** (`SARGability` sur `Commandes.DateCommande`) et obtenir **100 %** aux questions de diagnostic SARGability (`§ 7.6`). |
| **11** | **Architecte ACID** | Maîtriser `M6` (`6.1`–`6.4`) et obtenir un sans-faute sur les défis conceptuels **`6.5`** (ACID), **`6.6`** (niveaux d'isolation / `RCSI`) et **`6.7`** (deadlock erreur `1205`). |
| **12** | **Sans-Faute SELECT** | Obtenir **100 %** au quiz de `M3` incluant la question d'ordonnancement logique `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY` (`§ 3.5.3`). |
| **13** | **Spécialiste Récursif** | Résoudre le défi **`4.8`** (CTE récursive hiérarchique sur `Employes.ManagerID` à 3 niveaux sans mot-clé `RECURSIVE`) **sans utiliser d'indice `💡`**. |
| **14** | **Explorateur M8** | Compléter **au moins 1 section dans chacun des 4 niveaux de priorité** de `M8` (`Haute`, `Moyenne`, `Conceptuelle`, `Spécialisée`). |

---

## 7. Moteur de quiz interactifs multi-types (comblant le `0/260` QCM du cours pilote)

### 7.1 Architecture des 4 types de questions et boucle de feedback immédiat

L'audit M1 a établi que `formation-ms-sql-server-tsql` comporte **0 / 260 fichiers avec QCM ou quiz**. Pour combler ce manque sans dénaturer les sources Markdown existantes, l'application embarque une banque JSON structurée (`synthesized-json`) pilotée par un composant unifié **`QuizRunner`** gérant **4 types de questions interactives** :

| Type `QuizItem.type` | Mécanique d'interaction UI | Usage pédagogique privilégié dans T-SQL |
|---|---|---|
| `mcq` | Choix unique (boutons radio stylés en cartes) ou choix multiple (cases à cocher avec indication explicite « *Plusieurs réponses attendues* »). | Vérification de concepts (`M1`, `M2`, `M5`, `M8`), syntaxe `TRY/CATCH`/`THROW`, choix `EXEC` vs `sp_executesql`. |
| `logical_order` | Liste d'étapes mélangeables réordonnée par glisser-déposer **et** boutons accessibles `↑` / `↓` (navigation clavier obligatoire). | Ordre logique d'exécution SQL (`FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`, `§ 3.5.3`) ou séquence de restauration (`FULL NORECOVERY → DIFF NORECOVERY → LOG RECOVERY`, `§ 7.8.4`). |
| `matching` | Paires 1-à-1 à associer entre deux colonnes (clic source → clic cible ou liste déroulante accessible). | Propriétés ACID (`6.5`), anomalies de concurrence ↔ niveaux d'isolation (`6.6`), préfixes d'objets `PK_`/`FK_`/`IX_`/`usp_` ↔ rôles (`Annexe F`). |
| `sargability_antipattern` | Bascule binaire `❌ Mauvais / Non-SARGable` vs `✅ Bon / SARGable` sur un extrait T-SQL colorisé (`JetBrains Mono`), avec surlignage de la clause fautive après validation. | Prédicats `WHERE YEAR(...)` vs bornes de dates (`§ 7.6.1`), `= NULL` vs `IS NULL` (`§ 3.2.5`), `SELECT *`, préfixe `sp_` vs `usp_`. |

**Boucle de feedback immédiat (à chaque soumission de question) :**
1. Verrouillage de la réponse soumise et affichage instantané d'un bandeau sémantique : **`✅ Exact`** (`#047857` sur `#ECFDF5`) ou **`❌ À revoir`** (`#BE123C` sur `#FFF1F2`), suivi de l'indication de la réponse attendue.
2. Affichage immédiat du bloc **`🧠 Explication`** (`#6D28D9` sur `#F5F3FF`), rédigé en langage clair et citant la règle T-SQL exacte.
3. Affichage d'un **lien cliquable de remédiation `§x.y.z`** ouvrant la sous-section source correspondante (ainsi qu'un raccourci vers l'Annexe `D`, `E`, `F` ou `G` si pertinente).
4. En fin de quiz : calcul du score en `%`, vérification du seuil `>= 75 %`, versement du **delta XP** (`+100 XP` / `+25 XP` bonus `100 %`) et proposition directe soit de **réviser les questions échouées via leurs liens `§x.y.z`**, soit de **passer au défi `Boutique` suivant**.

---

### 7.2 Compatibilité native avec `Rust & Dioxus` et `JavaScript` (Famille B)

Le même modèle canonique `QuizItem` absorbe sans divergence les formats natifs des autres cours du dépôt (cf. contrat `02-*`) :

| Format source (`sourceFormat`) | Cours & périmètre exact | Règle d'adaptation vers le moteur `QuizRunner` |
|---|---|---|
| `better-quiz-box` | **`Rust & Dioxus`** Ch `01–24` (` ```quiz `, `<!-- id: rust0101 -->`, `[ ]`, `[c]`, `[h]`) | Converti en `QuizItem` de type `mcq` ; les lignes `[h]` alimentent le tiroir facultatif `💡 Indice` avant validation. |
| `callout-answer` | **`Rust & Dioxus`** Ch `25–30` (`### Question N` + `- [ ] A./B./C.` + `> [!answer]- Correction N`) | Converti en `QuizItem` de type `mcq` ; le callout `> [!answer]-` alimente la réponse attendue + le bloc `🧠 Explication`. |
| `flash-qa` | **`JavaScript`** Ch `01–06` (`## Questions flash` + `> [!success]- Réponses` dans `03 - Bilan et validation.md`) | Converti en mode carte-mémoire / auto-évaluation rapide (« Afficher la réponse » → bouton `✅ Su / ❌ À revoir`), sans bloquer les chapitres `JS 07–30` ni `React 01–30` qui basculent sur leurs checklists de bilan. |
| `synthesized-json` | **`formation-ms-sql-server-tsql`** (`M1–M8`) et cours sans QCM natif | Charge directement les 4 types (`mcq`, `logical_order`, `matching`, `sargability_antipattern`). |

---

### 7.3 Banque exemplaire : 8 questions complètes en français (`M1` à `M8`, 4 types)

Les 8 exemples ci-dessous illustrent le format canonique complet (`QuizItem` de `02-*` §4.5) de la banque de quiz générée pour `formation-ms-sql-server-tsql` (1 question par module `M1` à `M8`, couvrant les 4 types interactifs) :

```json
[
  {
    "id": "quiz-m1-q1",
    "type": "matching",
    "promptMd": "Associez chaque sous-langage T-SQL à l'instruction qui lui correspond dans la base Boutique.",
    "explanationMd": "Le DDL définit la structure des objets (CREATE/ALTER/DROP), le DML lit et modifie les données (SELECT/INSERT/UPDATE/DELETE), le TCL contrôle les transactions (COMMIT/ROLLBACK) et le DCL gère les permissions (GRANT/DENY/REVOKE).",
    "sectionRefs": ["§1.3.2", "Annexe G (DDL/DML/DCL)"],
    "payload": {
      "kind": "matching",
      "leftItems": [
        { "id": "ddl", "label": "DDL (Data Definition Language)" },
        { "id": "dml", "label": "DML (Data Manipulation Language)" },
        { "id": "tcl", "label": "TCL (Transaction Control Language)" },
        { "id": "dcl", "label": "DCL (Data Control Language)" }
      ],
      "rightItems": [
        { "id": "create", "label": "CREATE TABLE Produits (...)" },
        { "id": "insert", "label": "INSERT INTO Clients (...) VALUES (...)" },
        { "id": "commit", "label": "BEGIN TRANSACTION ... COMMIT" },
        { "id": "grant", "label": "GRANT SELECT ON Produits TO analyste" }
      ],
      "expectedPairs": {
        "ddl": "create",
        "dml": "insert",
        "tcl": "commit",
        "dcl": "grant"
      }
    }
  },
  {
    "id": "quiz-m2-q1",
    "type": "mcq",
    "promptMd": "Dans Boutique, vous exécutez `DELETE FROM Commandes WHERE CommandeID = 1;` sans supprimer au préalable les lignes associées dans LignesCommande. Que se passe-t-il ?",
    "explanationMd": "Dans boutique-creation.sql, la contrainte FK_Lignes_Commandes est définie sans ON DELETE CASCADE ni ON DELETE SET NULL. SQL Server applique le comportement par défaut NO ACTION et rejette toute suppression d'une commande référencée par LignesCommande (voir aussi défi 2.7).",
    "sectionRefs": ["§2.3.2", "Annexe F (Préfixes FK_)"],
    "payload": {
      "kind": "mcq",
      "multiSelect": false,
      "options": [
        { "id": "a", "labelMd": "SQL Server supprime automatiquement les lignes enfants de LignesCommande par défaut.", "isCorrect": false },
        { "id": "b", "labelMd": "SQL Server bloque la suppression et lève une erreur de violation de contrainte FK_Lignes_Commandes.", "isCorrect": true },
        { "id": "c", "labelMd": "SQL Server met CommandeID à NULL dans LignesCommande.", "isCorrect": false },
        { "id": "d", "labelMd": "La commande est supprimée uniquement si son Statut vaut N'Annulée'.", "isCorrect": false }
      ]
    }
  },
  {
    "id": "quiz-m3-q1",
    "type": "logical_order",
    "promptMd": "Replacez les 6 clauses principales d'une requête SELECT dans leur ordre logique d'exécution par le moteur SQL Server (de la 1re à la dernière étape).",
    "explanationMd": "SELECT est évalué en 5e position seulement, après WHERE et HAVING. C'est pourquoi un alias défini dans SELECT (ex. AS PrixTTC) est reconnu dans ORDER BY (étape 6) mais rejeté s'il est utilisé dans WHERE (étape 2) ou HAVING (étape 4).",
    "sectionRefs": ["§3.5.3", "Annexe D (Ordre logique)"],
    "payload": {
      "kind": "logical_order",
      "items": [
        { "id": "from", "label": "FROM (chargement des tables sources)" },
        { "id": "where", "label": "WHERE (filtrage des lignes individuelles)" },
        { "id": "group_by", "label": "GROUP BY (regroupement des lignes)" },
        { "id": "having", "label": "HAVING (filtrage des groupes)" },
        { "id": "select", "label": "SELECT (projection des colonnes et alias)" },
        { "id": "order_by", "label": "ORDER BY (tri du résultat final)" }
      ],
      "expectedOrder": ["from", "where", "group_by", "having", "select", "order_by"]
    }
  },
  {
    "id": "quiz-m4-q1",
    "type": "mcq",
    "promptMd": "Sur les données initiales de Boutique (10 clients dont ClientID = 10 Camille Garcia sans commande), quelle requête affiche tous les clients avec le nombre exact de commandes (0 pour Camille Garcia) ?",
    "explanationMd": "COUNT(*) compterait 1 ligne pour Camille Garcia même avec des colonnes NULL issues du LEFT JOIN. Il faut compter une colonne non-nulle de la table droite, COUNT(cmd.CommandeID), pour obtenir 0. L'option C exclut le client 10 (INNER JOIN) et l'option D annule le LEFT JOIN via WHERE cmd.Statut IS NOT NULL.",
    "sectionRefs": ["§4.1.3", "Annexe B (Clients / Commandes)"],
    "payload": {
      "kind": "mcq",
      "multiSelect": false,
      "options": [
        { "id": "a", "labelMd": "SELECT c.Nom, COUNT(*) FROM Clients c LEFT JOIN Commandes cmd ON c.ClientID = cmd.ClientID GROUP BY c.ClientID, c.Nom;", "isCorrect": false },
        { "id": "b", "labelMd": "SELECT c.Nom, COUNT(cmd.CommandeID) FROM Clients c LEFT JOIN Commandes cmd ON c.ClientID = cmd.ClientID GROUP BY c.ClientID, c.Nom;", "isCorrect": true },
        { "id": "c", "labelMd": "SELECT c.Nom, COUNT(cmd.CommandeID) FROM Clients c INNER JOIN Commandes cmd ON c.ClientID = cmd.ClientID GROUP BY c.ClientID, c.Nom;", "isCorrect": false },
        { "id": "d", "labelMd": "SELECT c.Nom, COUNT(cmd.CommandeID) FROM Clients c LEFT JOIN Commandes cmd ON c.ClientID = cmd.ClientID WHERE cmd.Statut IS NOT NULL GROUP BY c.ClientID, c.Nom;", "isCorrect": false }
      ]
    }
  },
  {
    "id": "quiz-m5-q1",
    "type": "sargability_antipattern",
    "promptMd": "Analysez cet extrait de procédure stockée dynamique T-SQL et indiquez s'il suit les bonnes pratiques de sécurité et de nommage.",
    "explanationMd": "Double anti-pattern critique : (1) la concaténation directe de @Ville expose la requête à une injection SQL — il faut utiliser sp_executesql avec paramètre typé (@VilleParam NVARCHAR(100)) ; (2) le préfixe sp_ est réservé aux procédures système dans master, utilisez usp_RechercherClient.",
    "sectionRefs": ["§5.8.3", "Annexe F (Préfixe sp_ vs usp_)"],
    "payload": {
      "kind": "sargability_antipattern",
      "snippetSql": "CREATE PROCEDURE sp_RechercherClient @Ville NVARCHAR(100)\nAS\nBEGIN\n    DECLARE @sql NVARCHAR(MAX) = N'SELECT ClientID, Nom FROM Clients WHERE Ville = ''' + @Ville + N'''';\n    EXEC(@sql);\nEND;",
      "verdict": "antipattern",
      "correctedSql": "CREATE PROCEDURE dbo.usp_RechercherClient @Ville NVARCHAR(100)\nAS\nBEGIN\n    DECLARE @sql NVARCHAR(MAX) = N'SELECT ClientID, Nom FROM dbo.Clients WHERE Ville = @VilleParam;';\n    EXEC sp_executesql @sql, N'@VilleParam NVARCHAR(100)', @VilleParam = @Ville;\nEND;"
    }
  },
  {
    "id": "quiz-m6-q1",
    "type": "matching",
    "promptMd": "Reliez chaque mécanisme d'isolation SQL Server à son comportement face aux lectures concurrentes.",
    "explanationMd": "En mode READ COMMITTED classique, lecteurs et écrivains se bloquent mutuellement. RCSI active le versionnement de lignes dans tempdb pour offrir une lecture cohérente non bloquante, tandis que SERIALIZABLE utilise des verrous de plage pour éliminer les lectures fantômes.",
    "sectionRefs": ["§6.4.3", "Annexe G (Dirty Read / RCSI)"],
    "payload": {
      "kind": "matching",
      "leftItems": [
        { "id": "ru", "label": "READ UNCOMMITTED" },
        { "id": "rc", "label": "READ COMMITTED (par défaut)" },
        { "id": "rcsi", "label": "READ COMMITTED SNAPSHOT (RCSI)" },
        { "id": "ser", "label": "SERIALIZABLE" }
      ],
      "rightItems": [
        { "id": "dirty", "label": "Autorise les lectures sales (Dirty Reads), équivalent à NOLOCK" },
        { "id": "shared_lock", "label": "Empêche les Dirty Reads via verrous partagés bloquants pendant la lecture" },
        { "id": "tempdb_ver", "label": "Empêche les Dirty Reads sans bloquer les lecteurs grâce au versionnement tempdb" },
        { "id": "range_lock", "label": "Verrouille des plages de clés (Range Locks) pour empêcher même les Phantom Reads" }
      ],
      "expectedPairs": {
        "ru": "dirty",
        "rc": "shared_lock",
        "rcsi": "tempdb_ver",
        "ser": "range_lock"
      }
    }
  },
  {
    "id": "quiz-m7-q1",
    "type": "sargability_antipattern",
    "promptMd": "Cette requête filtre les commandes de 2025 sur Boutique. Est-elle SARGable (capable d'utiliser un Index Seek sur DateCommande) ?",
    "explanationMd": "Appliquer la fonction YEAR() sur la colonne indexée DateCommande empêche SQL Server d'exploiter un Index Seek et force un Index Scan complet. Réécriture SARGable attendue : WHERE DateCommande >= '2025-01-01' AND DateCommande < '2026-01-01' (voir défi 7.3).",
    "sectionRefs": ["§7.6.1", "Annexe D (SARGability)"],
    "payload": {
      "kind": "sargability_antipattern",
      "snippetSql": "SELECT CommandeID, ClientID, DateCommande\nFROM Commandes\nWHERE YEAR(DateCommande) = 2025;",
      "verdict": "antipattern",
      "correctedSql": "SELECT CommandeID, ClientID, DateCommande\nFROM Commandes\nWHERE DateCommande >= '2025-01-01'\n  AND DateCommande < '2026-01-01';"
    }
  },
  {
    "id": "quiz-m8-q1",
    "type": "mcq",
    "promptMd": "Vous devez extraire le champ scalaire 'ville' d'une colonne NVARCHAR(MAX) contenant '{\"nom\":\"Dupont\",\"ville\":\"Lyon\"}' et garantir que les tableaux imbriqués restent utilisables en JSON. Quelle paire de fonctions T-SQL est adaptée ?",
    "explanationMd": "JSON_VALUE retourne uniquement une valeur scalaire (texte/nombre) et renvoie NULL (ou une erreur en mode strict) sur un objet/tableau ; inversement, JSON_QUERY extrait un fragment JSON (objet ou tableau) sans échappement. OPENJSON projette un JSON en ensemble relationnel de lignes (voir défis 8.2 et 8.3).",
    "sectionRefs": ["§8.2.2", "Annexe E (NVARCHAR(MAX) + JSON)"],
    "payload": {
      "kind": "mcq",
      "multiSelect": false,
      "options": [
        { "id": "a", "labelMd": "JSON_VALUE pour extraire 'Lyon' (valeur scalaire) et JSON_QUERY pour extraire un objet ou tableau JSON.", "isCorrect": true },
        { "id": "b", "labelMd": "JSON_QUERY pour extraire 'Lyon' et JSON_VALUE pour extraire un tableau JSON.", "isCorrect": false },
        { "id": "c", "labelMd": "OPENJSON uniquement pour une chaîne scalaire et ISJSON pour la modifier.", "isCorrect": false },
        { "id": "d", "labelMd": "FOR JSON PATH pour lire un champ dans une chaîne existante.", "isCorrect": false }
      ]
    }
  }
]
```

---

## 8. Spécification contractuelle `M2 → M3` pour Figcraft (Écran 1 & Écran 2)

Afin que la maquette Figcraft réalisée en M3 (`formation-tsql-gamifie.figcraft`) soit rigoureusement fidèle aux plans `02-*` et `03-*`, les deux écrans ci-dessous définissent l'agencement exact, les dimensions de référence (desktop `1440 × 900`), les libellés français et les métriques cohérentes d'un apprenant type situé au début du Module 4 (`M1–M3 ✅ Maîtrisé` + `M4 ⚡ En cours` avec `9/26` sous-sections et défis `4.1 ⭐` + `4.2 ⭐⭐` réussis : `865 + 1 265 + (1 345 + 25) + (135 + 40 + 75) = 3 750 XP`, **`Rang 4 : Maître des Jointures & Fenêtres`**, Série `5 jours`, `4/14` badges).

### 8.1 Écran 1 : Carte de progression / Arbre de compétences (`SkillTreeView`)

#### A. Structure et cotes de layout (`1440 × 900`)
- **Topbar globale (`h: 64px`, fond `#FFFFFF`, bordure basse `#E2E8F0`) :**
  - Gauche : Logo + sélecteur de cours **`MS SQL Server & T-SQL ▾`** (badge `Cours pilote`).
  - Centre-gauche : Filtre par rôle en pilules segmentées (**`Tous`** [actif `#1D4ED8`] | `Développeur` | `Analyste` | `DBA`) + interrupteur de mode (**`Guidé`** [actif] | `Libre`).
  - Droite : Compteur Série **`🔥 5 jours`** (`tabular-nums`), barre XP **`3 750 / 4 200 XP`** (`72 %` dans le palier `[2 600 – 4 199 XP]`, seuil suivant `4 200 XP`) + pilule **`Rang 4 : Maître des Jointures & Fenêtres`**, bouton **`🏆 Badges (4/14)`**, icône profil.
- **Bandeau Synthèse Parcours (`h: 88px`, fond `#FFFFFF`, bordure `#E2E8F0`, marge `24px`) :**
  - Indicateur 1 : **`Parcours Cœur (M1–M7 + M8 Haute) : 34 % • ~55–75 h`** (barre `#1D4ED8`).
  - Indicateur 2 : **`Complétion 100 % (M1–M8 + 70 défis) : 31 % • ~70–95 h`** (barre `#047857`).
  - CTA principal à droite (`#1D4ED8`, texte `#FFFFFF`) : **`▶ Reprendre : §4.1 Jointures`**.
- **Zone Principale Arbre (`flex-1`, fond `#F8FAFC`) :**
  - **Rail Tronc Séquentiel `M1 → M7` :** 7 cartes de module reliées par connecteurs directionnels :
    - `M1` Fondations (`4 sec / 10 ss / 6 défis` — **`✅ Maîtrisé`** `#047857`)
    - `M2` DDL & DML (`6 sec / 21 ss / 9 défis` — **`✅ Maîtrisé`** `#047857`)
    - `M3` SELECT (`5 sec / 16 ss / 11 défis` — **`✅ Maîtrisé`** `#047857`)
    - `M4` Requêtage Avancé (`6 sec / 26 ss / 10 défis` — **`⚡ En cours — 35 %`** `#B45309`, sélectionné/actif)
    - `M5` Programmabilité T-SQL (`8 sec / 31 ss / 10 défis` — **`🔒 Verrouillé`** texte `#475569` sur `#F1F5F9` [`6.9:1` AA], icône `🔒` `#64748B`, prérequis `M4`)
    - `M6` Transactions & Concurrence (`4 sec / 16 ss / 7 défis` — **`🔒 Verrouillé`** texte `#475569` sur `#F1F5F9` [`6.9:1` AA], icône `🔒` `#64748B`)
    - `M7` Performance & Maintenance (`8 sec / 31 ss / 9 défis` — **`🔒 Verrouillé`** texte `#475569` sur `#F1F5F9` [`6.9:1` AA], icône `🔒` `#64748B`)
  - **Zone Couronne Modulaire `M8` (séparateur visuel « Parcours modulaire à la carte — Déblocage après M4 ») :** 4 groupes explicites :
    - `Priorité HAUTE` : `8.2 JSON`, `8.4 Sécurité DCL`, `8.6 Cloud Azure`
    - `Priorité MOYENNE` : `8.3 Tables temporelles`, `8.1 XML`
    - `Priorité CONCEPTUELLE` : `8.5 Haute Disponibilité`
    - `Priorité SPÉCIALISÉE` : `8.7 Columnstore`, `8.8 Full-Text`, `8.9 Spatial`, `8.10 In-Memory OLTP`
- **Panneau Latéral Droit (`w: 340px`, fond `#FFFFFF`, bordure gauche `#E2E8F0`) :**
  - Détail du nœud sélectionné (`M4 — Techniques de requêtage avancées`) : liste des 6 sections (`4.1 MUST HAVE ⭐⭐⭐` .. `4.6 SPÉCIALISÉ ⭐`) avec états individuels (`⚡`, `🔓`, `🔒`), accès au Quiz `M4 (+100 XP)`, vitrine **Badges débloqués (`4/14`)** (`Fondations Solides`, `Architecte DDL/DML`, `Virtuose SELECT`, `Sans-Faute SELECT` ; prochain objectif verrouillé : `🔒 Gardien de Boutique` — en progression), et raccourcis vers les **Annexes (`A–H`)** dont **`Quête Lab (A+B)`**.

#### B. Wireframe contractuel Écran 1

```text
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ [SQL] MS SQL Server & T-SQL ▾ │ Rôle: (Tous)|Dev|Analyste|DBA │ Mode: [Guidé|Libre]      │
│                        🔥 5 jours │ [███████░░░] 3 750/4 200 XP (72 %) • Rang 4 │ 🏆 4/14 │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ Parcours Cœur (M1–M7 + M8 Haute) : [███░░░░░░░] 34 % (~55–75 h)   [▶ Reprendre : §4.1 ]  │
│ Complétion 100 % (M1–M8 + 70 défis): [███░░░░░░░] 31 % (~70–95 h)                        │
├───────────────────────────────────────────────────────────┬──────────────────────────────┤
│ ARBRE DE COMPÉTENCES — TRONC LINÉAIRE (M1 → M7)           │ DÉTAIL : M4 Requêtage Avancé │
│                                                           │ 6 sections • 26 ss • 10 défis│
│  ┌──────────────┐   ┌──────────────┐   ┌──────────────┐   │ ──────────────────────────── │
│  │ M1 Fondations│──►│ M2 DDL & DML │──►│ M3 SELECT    │   │ ⚡ 4.1 Jointures (MUST ⭐⭐⭐)│
│  │ ✅ Maîtrisé  │   │ ✅ Maîtrisé  │   │ ✅ Maîtrisé  │   │ 🔓 4.2 Sous-requêtes (⭐⭐)  │
│  │ 10/10 • 6/6  │   │ 21/21 • 9/9  │   │ 16/16 • 11/11│   │ 🔒 4.3 CTE (⭐⭐)            │
│  └──────────────┘   └──────────────┘   └──────┬───────┘   │ 🔒 4.4 Ensembles (⭐)        │
│                                               ▼           │ 🔒 4.5 Fenêtrage (⭐⭐⭐)    │
│  ┌──────────────┐   ┌──────────────┐   ┌──────────────┐   │ 🔒 4.6 PIVOT/MERGE (⭐)      │
│  │ M6 Transact. │◄──│ M5 Prog T-SQL│◄──│ M4 Req. Av.  │   │ ──────────────────────────── │
│  │ 🔒 Verrouillé│   │ 🔒 Verrouillé│   │ ⚡ En cours  │   │ [ 📝 Lancer Quiz M4 (+100XP)]│
│  └──────┬───────┘   └──────────────┘   │ 9/26 • 2/10  │   │ ──────────────────────────── │
│         ▼                              └──────┬───────┘   │ BADGES DÉBLOQUÉS (4/14)      │
│  ┌──────────────┐                             │           │ 🏅 Fondations Solides        │
│  │ M7 Perf/Maint│                             │           │ 🏅 Architecte DDL/DML        │
│  │ 🔒 Verrouillé│                             ▼           │ 🏅 Virtuose SELECT           │
│  └──────────────┘   BRANCHEMENT MODULAIRE M8 (après M4)   │ 🏅 Sans-Faute SELECT         │
│                     [Haute] 8.2 JSON | 8.4 DCL | 8.6 Cloud│ 🔒 Gardien de Boutique       │
│                     [Moyen] 8.3 Temp | 8.1 XML            │ ──────────────────────────── │
│                     [Conc.] 8.5 HA/DR  [Spéc.] 8.7–8.10   │ ANNEXES & LAB                │
│                                                           │ • Lab A+B (Boutique / WWI)   │
│                                                           │ • D Aide-mémoire • G Glossaire│
└───────────────────────────────────────────────────────────┴──────────────────────────────┘
```

---

### 8.2 Écran 2 : Leçon & Quiz interactif (`LessonQuizView`)

#### A. Structure et cotes de layout (`1440 × 900`)
- **Topbar globale (`h: 64px`) :** Identique à l'Écran 1 (continuité de navigation : **`🔥 5 jours`**, barre XP **`3 750 / 4 200 XP`** [`72 %` dans `[2 600 – 4 199 XP]`], pilule **`Rang 4 : Maître des Jointures & Fenêtres`**, bouton **`🏆 Badges (4/14)`**), avec bouton de retour **`← Arbre des compétences`**.
- **Colonne Gauche — Sommaire du module actif (`w: 260px`, fond `#FFFFFF`, bordure droite `#E2E8F0`) :**
  - Titre : `M3 — Interrogation SELECT` (`✅ Maîtrisé` en révision ou `⚡ En cours`).
  - Liste des sections (`3.1`..`3.5`) dépliées sur `3.5 Regroupement des données` (`3.5.1 GROUP BY`, `3.5.2 HAVING`, **`3.5.3 Ordre logique d'exécution`** [actif]).
  - Bloc bas de colonne : **`Défis liés (C.3)`** (`3.8`, `3.9`, `3.11 Défi de synthèse` avec lien vers Écran 3) et **`Quiz du module M3`**.
- **Zone Centrale — Lecteur & Quiz (`flex-1`, contenu centré `max-width: 760px`, fond `#F8FAFC`) :**
  - **Fil d'Ariane :** `Sommaire > M3 > §3.5.3 Ordre logique d'exécution`.
  - **Bloc Leçon enrichi :**
    - `AsciiDiagramBlock` (`JetBrains Mono`, `whitespace-pre`) affichant la chaîne `1. FROM → 2. WHERE → 3. GROUP BY → 4. HAVING → 5. SELECT → 6. ORDER BY`.
    - `CompareDoDontBlock` : carte **`❌ Mauvais`** (`#BE123C` / `#FFF1F2` : `WHERE PrixTTC > 100` avec alias) vs **`✅ Bon`** (`#047857` / `#ECFDF5` : `ORDER BY PrixTTC DESC`).
    - Bouton de validation lecture **`✓ Marquer la sous-section comme lue (+15 XP)`** (ou checklist `- [ ]` interactive `+20 XP` sur les fiches qui en contiennent).
  - **Widget Quiz Interactif intégré (exemple sur question `logical_order` `quiz-m3-q1`) :**
    - En-tête : **`Quiz de Module M3 — Question 3 / 5`** • Type badge **`Ordonnancement logique`** • Enjeu **`+100 XP (+25 XP sans-faute)`**.
    - Zone interactive : 6 cartes déplaçables (`FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`) avec poignée drag-and-drop et flèches `↑` `↓`.
    - Zone de **Feedback Immédiat** (affichée après clic sur `Valider ma réponse`) :
      - Bandeau **`✅ Exact ! (+100 XP débloqués)`** (`#047857` / `#ECFDF5`).
      - Carte **`🧠 Explication`** (`#6D28D9` / `#F5F3FF`) : « *`SELECT` est évalué en 5e position seulement...* » + lien cliquable **`Revoir §3.5.3`** + lien **`Annexe D — Aide-mémoire`**.
- **Tiroir Droit Repliable — Références Persistantes (`w: 320px`, fond `#FFFFFF`, bordure gauche `#E2E8F0`) :**
  - 4 onglets compacts : **`Aide-mémoire (D)`** [actif] | **`Types (E)`** | **`Conventions (F)`** | **`Glossaire (G)`** (recherche parmi les 109 entrées).

#### B. Wireframe contractuel Écran 2

```text
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ ← Arbre │ M3 — Interrogation SELECT                                                      │
│                        🔥 5 jours │ [███████░░░] 3 750/4 200 XP (72 %) • Rang 4 │ 🏆 4/14 │
├────────────────────┬───────────────────────────────────────────────┬─────────────────────┤
│ SOMMAIRE MODULE M3 │ Sommaire > M3 > §3.5.3 Ordre logique          │ RÉFÉRENCES (A–H)    │
│                    │ ───────────────────────────────────────────── │ [D Mémo][E][F][G]   │
│ ✅ 3.1 SELECT      │ 3.5.3 Ordre logique d'exécution               │ ─────────────────── │
│ ✅ 3.2 Filtrage    │                                               │ 🔍 Chercher...      │
│ ✅ 3.3 Tri/Limite  │ ┌───────────────────────────────────────────┐ │                     │
│ ✅ 3.4 Agrégation  │ │ 1. FROM ─► 2. WHERE ─► 3. GROUP BY        │ │ Ordre d'exécution : │
│ ▼  3.5 Regroupement│ │   ─► 4. HAVING ─► 5. SELECT ─► 6. ORDER BY│ │ 1. FROM             │
│   ✅ 3.5.1 GROUP BY│ └───────────────────────────────────────────┘ │ 2. WHERE            │
│   ✅ 3.5.2 HAVING  │                                               │ 3. GROUP BY         │
│   ⚡ 3.5.3 Ordre   │ ┌── ❌ Mauvais ───────┬── ✅ Bon ───────────┐ │ 4. HAVING           │
│                    │ │ WHERE PrixTTC > 100 │ ORDER BY PrixTTC    │ │ 5. SELECT           │
│ ────────────────── │ └─────────────────────┴─────────────────────┘ │ 6. ORDER BY         │
│ DÉFIS LIÉS (C.3)   │ ───────────────────────────────────────────── │                     │
│ • 3.8 GROUP BY ⭐⭐ │ QUIZ MODULE M3 • Question 3/5 [Ordonnancement]│ ─────────────────── │
│ • 3.9 HAVING  ⭐⭐⭐│ Replacez les 6 clauses dans l'ordre logique : │ Glossaire lié :     │
│ • 3.11 Synthèse ⭐⭐⭐│  [1] FROM      [↑][↓]  [4] HAVING    [↑][↓] │ • Agrégation (§3.4) │
│                    │  [2] WHERE     [↑][↓]  [5] SELECT    [↑][↓] │ • Alias (§3.1.3)    │
│ [ 📝 Quiz M3 ]     │  [3] GROUP BY  [↑][↓]  [6] ORDER BY  [↑][↓] │                     │
│                    │                                               │ ─────────────────── │
│                    │ ┌───────────────────────────────────────────┐ │ Base Boutique :     │
│                    │ │ ✅ Exact ! • Seuil >= 75 % atteint (+100XP)│ │ 6 tables • 73 lignes│
│                    │ │ 🧠 Explication : SELECT est évalué en 5e  │ │ [Voir schéma B]     │
│                    │ │    position après WHERE et HAVING.        │ │                     │
│                    │ │    [Voir §3.5.3] • [Ouvrir Annexe D]      │ │                     │
│                    │ └───────────────────────────────────────────┘ │                     │
└────────────────────┴───────────────────────────────────────────────┴─────────────────────┘
```
