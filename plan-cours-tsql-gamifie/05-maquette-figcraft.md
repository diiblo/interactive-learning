# 05 — Maquette Figcraft & Guide d'Inspection MCP

**Artefact principal :** [`maquette/formation-tsql-gamifie.figcraft`](./maquette/formation-tsql-gamifie.figcraft)  
**Rendus exportés :** [`maquette/exports/`](./maquette/exports/) (`3` écrans PNG `1440 × 900`, sans polices système externes)  
**Contrats respectés :** `02-plan-architecture-react-tailwind.md` (§6 Design System), `03-parcours-gamification-xp-badges-quiz.md` (§8 Écrans 1 & 2), `04-defis-sql-et-moteurs-execution.md` (§5 Écran 3)

---

## 1. Vue d'ensemble & Inventaire des fichiers

La maquette visuelle du cours interactif et gamifié **MS SQL Server & T-SQL** a été construite via le serveur **MCP Figcraft** local (`figcraft-cli 0.19.0`, mode headless `--no-system-fonts`) sur **1 page unique** (`Page 1`, `440` nœuds au total, `0` police manquante).

| Artefact | Chemin relatif | Format / Dimensions | Rôle |
|---|---|---|---|
| Modèle source Figcraft | [`maquette/formation-tsql-gamifie.figcraft`](./maquette/formation-tsql-gamifie.figcraft) | `.figcraft` (archive ZIP inspectable MCP) | Source vectorielle éditable des 3 écrans clés |
| Rendu PNG — Écran 1 | [`maquette/exports/01-Carte-Progression-Arbre.png`](./maquette/exports/01-Carte-Progression-Arbre.png) | PNG `1440 × 900 px` | `SkillTreeView` — Carte de progression, XP, rangs, badges et 9 modules (`01`..`09`) |
| Rendu PNG — Écran 2 | [`maquette/exports/02-Lecon-Quiz-Interactif.png`](./maquette/exports/02-Lecon-Quiz-Interactif.png) | PNG `1440 × 900 px` | `LessonQuizView` — Lecteur de leçon, diagramme ASCII, quiz et feedback immédiat |
| Rendu PNG — Écran 3 | [`maquette/exports/03-Defi-SQL-Boutique.png`](./maquette/exports/03-Defi-SQL-Boutique.png) | PNG `1440 × 900 px` | `ChallengeWorkspaceView` — Bac à sable T-SQL sur `Boutique`, badges moteur et feedback |

---

## 2. Correspondance Écrans Figcraft ↔ Spécifications M2

Le tableau ci-dessous relie chaque frame top-level du document Figcraft (`figcraft-cli info --json --no-system-fonts`) à sa vue cible ReactJS / TailwindCSS définie dans les livrables `02-*`, `03-*` et `04-*` :

| Frame ID | Nom exact de la frame Figcraft | Dimensions | Position (`x, y`) | Vue React cible | Contrat M2 & Éléments métier vérifiés |
|---:|---|---|---|---|---|
| `2` | `01-Carte-Progression-Arbre` | `1440 × 900` | `0, 0` | `SkillTreeView` | `03-* §8.1` — Barre XP (`3 750 / 4 200 XP`, `72 %`), `Rang 4 : Maître Jointures`, série `★ 5 jours`, `Badges 4/14`, double jauge (`Parcours Cœur : 34 % • ~55–75 h` et `Complétion 100 % : 31 % • ~70–95 h`), labo `09-A + 09-B`, tronc linéaire `M1`–`M7`, couronne modulaire `M8` en 4 priorités (`HAUTE`, `MOYENNE`, `CONCEPTUELLE`, `SPÉCIALISÉE`), tiroirs `09-annexes` (`A–H`), panneau détail `M4` (`4.1`–`4.6`), vitrine des badges (`Fondations Solides`, `Architecte DDL/DML`, `Virtuose SELECT`, `Sans-Faute SELECT`, `Gardien de Boutique`). |
| `179` | `02-Lecon-Quiz-Interactif` | `1440 × 900` | `1560, 0` | `LessonQuizView` | `03-* §8.2` — Continuité topbar XP/rang/badges, sommaire gauche `M3 — Interrogation SELECT` (`3.1`..`3.5.3` + `Défis liés C.3`), fil d'Ariane `Sommaire > M3 > §3.5.3`, bloc `AsciiDiagramBlock` (`1. FROM` → `6. ORDER BY`), bloc `CompareDoDontBlock` (`✕ Mauvais` `WHERE PrixTTC > 100` vs `✓ Bon` `ORDER BY PrixTTC DESC`), widget `Quiz Module M3 — Question 3 / 5` (`Ordonnancement logique`, `+100 XP (+25 XP sans-faute)`), 6 clauses réordonnables (`↑ ↓`), zone de feedback immédiat (`✓ Exact — Seuil >= 75 % atteint`), carte `✦ Explication pédagogique` + liens `§3.5.3` / `Annexe D`, tiroir persistant `A–H` (`D Mémo`, `E Types`, `F Conv.`, `G Gloss.`, rappel `Boutique`). |
| `304` | `03-Defi-SQL-Boutique` | `1440 × 900` | `3120, 0` | `ChallengeWorkspaceView` | `04-* §5` — Barre supérieure `Défi 4.8 — CTE récursive (hiérarchie) ★★★` (`+120 XP`), badges moteur (`SQL Server 2022 (Docker API)` vert `#047857`/`#ECFDF5` et `Aperçu local (SQLite WASM)` bleu `#1D4ED8`/`#EFF6FF`), badge ciblé `Spécialiste Récursif`, panneau gauche avec énoncé + 3 niveaux d'indices progressifs (`1/3 Directionnel 0 %`, `2/3 Structurel -20 %`, `3/3 Quasi-solution`) + explorateur complet des 6 tables de `Boutique` (`Categories (5)`, `Produits (15)`, `Clients (10)`, `Employes (7 · self-join ManagerID)` déplié, `Commandes (12)`, `LignesCommande (24)` — `73 lignes`), éditeur T-SQL sombre (`#0F172A`) avec requête `WITH Hierarchie AS (...)` et lint AST `TSQL-01..07 OK`, zone de feedback immédiat à 4 onglets (`Résultats & Diff`, `Messages & Lint`, `Plan d'exécution`, `✦ Explication & Corrigé`), tableau oracle 7 lignes (`✓ Match exact`), explication `UNION ALL` et action `✕ Aperçu écart (Ex. 3.4 / 4.2)`. |

### Détail des choix d'illustration par écran

1. **Écran 1 (`01-Carte-Progression-Arbre`) :**
   - Illustre un apprenant type en cours de `M4 — Requêtage Avancé` (`3 750 XP` sur un plafond théorique de `11 530 XP`), montrant la coexistence des 4 états visuels canoniques : `✓ Maîtrisé` (`M1`–`M3`), `◆ En cours` (`M4` à `35 %`), `○ Disponible` (`M8` priorités Haute/Moyenne et `4.2 Sous-requêtes`) et `▪ Verrouillé` (`M5`–`M7`, `M8` Conceptuelle/Spécialisée).
   - Met en évidence la normalisation horaire (`~55–75 h` / `~70–95 h` pour `51` sections, `182` sous-sections, `70` défis) face à l'estimation initiale `40–50 h` de la racine du cours pilote.

2. **Écran 2 (`02-Lecon-Quiz-Interactif`) :**
   - Illustre la double boucle d'apprentissage : lecture enrichie (`+15 XP lecture`, diagramme Unicode `U+2500..U+257F` aligné en monospace, comparaison `✕ Mauvais` / `✓ Bon`) couplée immédiatement au moteur de quiz typés (`Ordonnancement logique`, seuil de validation `>= 75 %`, feedback immédiat et renvoi contextualisé vers l'Annexe `D`).

3. **Écran 3 (`03-Defi-SQL-Boutique`) :**
   - Illustre le scénario canonique `Défi 4.8` sur `Boutique` (auto-jointure hiérarchique `Employes.ManagerID -> Employes(EmployeID)`), démontrant la complémentarité entre validation statique immédiate (`Lint AST < 5 ms`), exécution SQL autoritaire (`SQL Server 2022 Docker API`, `38 ms`), aperçu local (`SQLite WASM`), indices progressifs à 3 paliers et diff ligne à ligne.

---

## 3. Cohérence Design System (`02-* §6`) & Décisions typographiques

### 3.1 Palette chromatique WCAG AA (`>= 4.5:1`)

| Rôle sémantique | Hex exact | Token Tailwind cible | Contraste vérifié |
|---|---|---|---|
| Canvas global (surface claire) | `#F8FAFC` | `bg-slate-50` | Base anti-fatigue |
| Cartes & panneaux clairs | `#FFFFFF` | `bg-white` | `17.9:1` avec `#0F172A` |
| Bordures & séparateurs | `#E2E8F0` | `border-slate-200` | Délimitation sobre |
| Texte principal | `#0F172A` | `text-slate-900` | `17.9:1` sur `#FFFFFF` |
| Texte secondaire / verrouillé | `#475569` | `text-slate-600` | `6.9:1` sur `#F1F5F9` (`AA PASS`) |
| Fond éditeur IDE sombre | `#0F172A` | `bg-slate-900` | `17.1:1` avec `#F8FAFC` |
| Barre outils / onglets IDE | `#1E293B` | `bg-slate-800` | `14.0:1` avec `#F8FAFC` |
| Primaire / SQL Server / Focus | `#1D4ED8` / `#2563EB` | `bg-blue-700` / `border-blue-600` | `6.7:1` (`#FFFFFF` sur `#1D4ED8`) |
| Badge moteur Aperçu local | `#1D4ED8` sur `#EFF6FF` | `text-blue-700 bg-blue-50` | `6.2:1` (`AA PASS`) |
| Succès / Maîtrisé | `#047857` / `#ECFDF5` / `#10B981` | `text-emerald-700 bg-emerald-50 border-emerald-500` | `5.2:1` sur `#ECFDF5` |
| XP / Série / Indice | `#B45309` / `#FFFBEB` / `#F59E0B` | `text-amber-700 bg-amber-50 border-amber-500` | `4.8:1` sur `#FFFBEB` |
| Erreur / Anti-pattern | `#BE123C` / `#FFF1F2` / `#F43F5E` | `text-rose-700 bg-rose-50 border-rose-500` | `5.7:1` sur `#FFF1F2` |
| Explication pédagogique | `#6D28D9` / `#F5F3FF` | `text-violet-700 bg-violet-50` | `6.5:1` sur `#F5F3FF` |
| État verrouillé (fond + bordure pointillée) | `#F1F5F9` / `#CBD5E1` (`[6, 4]`) | `bg-slate-100 border-slate-300 border-dashed` | Texte `#475569` (`6.9:1` `AA PASS`) |

### 3.2 Typographie, grille et rendu déterministe `--no-system-fonts`

- **Polices utilisées dans Figcraft :**
  - **`Inter`** (UI, titres, énoncés, quiz, feedback — graisses `400`, `500`, `600`, échelle stricte à 5 tailles : `12`, `13`, `14`, `16`, `20 px`, avec `tnum` activé sur tous les compteurs XP et pourcentages).
  - **`Liberation Mono`** (éditeur T-SQL, schéma `Boutique`, résultats tabulaires et diagramme ASCII `U+2500..U+257F`).
  - *Correspondance avec `02-* §6.2` :* le Design System cible ReactJS/TailwindCSS spécifie **`JetBrains Mono`** comme jeton CSS `font-mono`. Dans Figcraft (`0.19.0`), `JetBrains Mono` n'étant pas embarqué dans les polices intégrées `--no-system-fonts`, la maquette le mappe sur **`Liberation Mono`** (intégrée), garantissant `missingFonts: []` et un rendu déterministe pixel-identique (`MAE = 0.000000`) entre environnement headless et poste développeur.
- **Iconographie sans glyphes cassés :** lors du test de rendu headless `--no-system-fonts`, les emojis couleur (`✅`, `❌`, `💡`, `🧠`, `🔥`, `📝`, `⭐`) produisent des rectangles de substitution. La maquette utilise donc exclusivement les symboles vectoriels natifs d'`Inter` (`✓`, `✕`, `✔`, `★`, `☆`, `◆`, `○`, `▪`, `▸`, `▾`, `▶`, `●`, `✦`, `←`, `→`, `↑`, `↓`, `↻`) qui rendent net à 100 % sur les 3 PNG exportés.
- **Grille & rayons :** espacements et marges alignés sur la grille `4 px` (`4`, `8`, `12`, `16`, `20`, `24 px`) ; rayons `4`, `8`, `12`, `16 px`.

### 3.3 Résultat de l'audit Figcraft (`design.audit`)

Exécution de `run_command("design.audit", {"scope": "page"})` sur `formation-tsql-gamifie.figcraft` :
- **Critiques (`high`) :** `0`
- **Moyens (`medium`) :** `0`
- **Mineurs (`low`) :** `73` (uniquement des alertes stylistiques non bloquantes : `icon.emoji: 50` sur les symboles typographiques `✓`/`★`/`◆`/`▸`, `color.border-opacity: 21` lié aux bordures contrastées `#CBD5E1`/`#E2E8F0` du Design System, et `copy.trailing-period: 2` sur les libellés abrégés `F Conv.` / `G Gloss.`).
- **Polices manquantes (`missingFonts`) :** `[]` (`0` couche manquante).
- **Inspection visuelle PNG :** les 3 exports (`01-Carte-Progression-Arbre.png`, `02-Lecon-Quiz-Interactif.png`, `03-Defi-SQL-Boutique.png`) ont été contrôlés visuellement sans aucun chevauchement, troncature ou zone cassée.

---

## 4. Procédure d'inspection via serveur MCP Figcraft local & Export CLI

### 4.1 Inspection rapide des métadonnées (`figcraft-cli info`)

```bash
figcraft-cli info --json --no-system-fonts \
  --automation-read-root /run/media/alone/Data/projects/e-learning/plan-cours-tsql-gamifie \
  /run/media/alone/Data/projects/e-learning/plan-cours-tsql-gamifie/maquette/formation-tsql-gamifie.figcraft
```

### 4.2 Inspection interactive via MCP headless (ou GUI sur port `9223`)

1. **Démarrer / interroger le serveur MCP headless :**
   ```bash
   figcraft-cli mcp --headless --no-system-fonts \
     --automation-read-root /run/media/alone/Data/projects/e-learning/plan-cours-tsql-gamifie \
     --automation-write-root /run/media/alone/Data/projects/e-learning/plan-cours-tsql-gamifie/maquette
   ```
   Enchaîner les requêtes JSON-RPC :
   - `initialize` → `notifications/initialized`
   - `tools/call` → `open_file` (`path: ".../maquette/formation-tsql-gamifie.figcraft"`)
   - `tools/call` → `inspect_document` (découverte des 3 frames `id: 2`, `179`, `304`)
   - `tools/call` → `get_node` (inspection détaillée de chaque écran)
   - `tools/call` → `run_command` (`command: "design.audit"`, `params: {"scope": "page"}`)
   - `tools/call` → `screenshot` (rendu visuel direct via MCP)

2. **Ouverture dans l'application graphique Figcraft + Codex MCP (`--attach 9223`) :**
   ```bash
   figcraft --control 9223 \
     --automation-read-root /run/media/alone/Data/projects/e-learning/plan-cours-tsql-gamifie \
     --automation-write-root /run/media/alone/Data/projects/e-learning/plan-cours-tsql-gamifie/maquette \
     /run/media/alone/Data/projects/e-learning/plan-cours-tsql-gamifie/maquette/formation-tsql-gamifie.figcraft &
   ```
   Une fois la fenêtre ouverte, l'entrée `[mcp_servers.figcraft]` de `~/.codex/config.toml` (`figcraft-cli mcp --attach 9223`) permet à Codex d'inspecter ou d'étendre les 3 frames en direct.

### 4.3 Ré-export déterministe des PNG

```bash
figcraft-cli export --no-system-fonts --format png \
  --automation-read-root /run/media/alone/Data/projects/e-learning/plan-cours-tsql-gamifie \
  --automation-write-root /run/media/alone/Data/projects/e-learning/plan-cours-tsql-gamifie/maquette/exports \
  /run/media/alone/Data/projects/e-learning/plan-cours-tsql-gamifie/maquette/formation-tsql-gamifie.figcraft \
  -o /run/media/alone/Data/projects/e-learning/plan-cours-tsql-gamifie/maquette/exports
```
