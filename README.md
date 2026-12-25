# Interactive Learning — Plateforme de Cours Gamifiés

Plateforme d'apprentissage interactive (*Learning by Doing*, cycle réflexif de Gibbs, suivi XP/rangs/badges, éditeurs CodeMirror 6) regroupant **15 parcours actifs** (Tech, Architecture, Finance, Rhétorique, Français et Anglais).

## Démarrage rapide avec Docker (recommandé)

### 1. Lancer l'application (tous les cours)

```bash
git clone https://github.com/diiblo/interactive-learning.git
cd interactive-learning
docker compose up -d --build
```

Ouvrez ensuite **http://localhost:8080**.

### 2. Lancer avec SQL Server 2022 (pour exécuter les défis T-SQL en direct)

```bash
cp .env.example .env
docker compose --profile sql up -d --build
```

> Pour changer le port ou brancher une instance SQL Server existante, éditez `.env` (`APP_PORT`, `MSSQL_HOST`, `MSSQL_PORT`, `MSSQL_USER`, `MSSQL_PASSWORD`).

### Arrêter les conteneurs

```bash
docker compose --profile sql down
```

---

## Développement local (sans Docker)

Prérequis : Node.js 22+

```bash
cd app-cours-gamifie
npm install
npm run ingest
npm run dev
```

- Frontend Vite : `http://localhost:5173`
- Pont API SQL : `http://127.0.0.1:3001`
- Tests : `npm test`
- Build complet : `npm run build`

---

## Parcours inclus (15 actifs)

- **MS SQL Server & T-SQL (2022+)** · **SSIS** · **C# & .NET** · **Blazor** · **JavaScript Moderne**
- **Software Architect** (Michael Bell)
- **Immobilier — 10 Stratégies Gagnantes** (Nathalie Coulaud) · **Bourse & ETF** (Gabriel Massias)
- **L'Art d'avoir toujours raison** (Schopenhauer) · **Ayez le dernier mot !** · **Avoir de la Répartie** · **La Maîtrise de la Rhétorique (60j)** · **Pensée Critique & Méthode Socratique**
- **100 jours pour ne plus faire de fautes** (Bénédicte Gaillard) · **Apprendre l'anglais — Méthode « choc »** (Éric Cartier)
