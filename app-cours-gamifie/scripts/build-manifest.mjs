import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildCsharpManifest } from './csharp-adapter.mjs';
import { buildCsharpQuizBank } from './csharp-quiz-bank.mjs';

import { buildBlazorManifest } from './blazor-pedagogy.mjs';
import { buildBlazorQuizBank } from './blazor-quiz-bank.mjs';
import { buildVault30Manifest } from './vault30-adapter.mjs';
import { alignJavascriptGuidance } from './javascript-pedagogy.mjs';
import { buildJavascriptQuizBank } from './javascript-quiz-bank.mjs';
import { buildSqlLbdExercises, buildSqlLbdProjects } from './sql-lbd-exercises-adapter.mjs';
import { buildSsisManifest } from './ssis-adapter.mjs';
import { buildSsisQuizBank } from './ssis-quiz-bank.mjs';
import { buildImmobilierManifest } from './immobilier-adapter.mjs';
import { buildImmobilierQuizBank } from './immobilier-quiz-bank.mjs';
import { buildBourseEtfManifest } from './bourse-etf-adapter.mjs';
import { buildBourseEtfQuizBank } from './bourse-etf-quiz-bank.mjs';
import { buildSoftwareArchitectManifest } from './software-architect-adapter.mjs';
import { buildSoftwareArchitectQuizBank } from './software-architect-quiz-bank.mjs';
import { buildSchopenhauerManifest } from './schopenhauer-adapter.mjs';
import { buildSchopenhauerQuizBank } from './schopenhauer-quiz-bank.mjs';
import { buildRepartieManifest } from './repartie-adapter.mjs';
import { buildRepartieQuizBank } from './repartie-quiz-bank.mjs';
import { buildRhetorique60jManifest } from './rhetorique-60j-adapter.mjs';
import { buildRhetorique60jQuizBank } from './rhetorique-60j-quiz-bank.mjs';
import { buildAyezLeDernierMotManifest } from './ayez-le-dernier-mot-adapter.mjs';
import { buildAyezLeDernierMotQuizBank } from './ayez-le-dernier-mot-quiz-bank.mjs';
import { buildCriticalThinkingManifest } from './critical-thinking-adapter.mjs';
import { buildCriticalThinkingQuizBank } from './critical-thinking-quiz-bank.mjs';
import { buildFrancais100jManifest } from './francais-100j-adapter.mjs';
import { buildFrancais100jQuizBank } from './francais-100j-quiz-bank.mjs';
import { buildAnglaisChocManifest } from './anglais-methode-choc-adapter.mjs';
import { buildAnglaisChocQuizBank } from './anglais-methode-choc-quiz-bank.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_ROOT = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(APP_ROOT, '..');
const COURSE_ROOT = path.join(WORKSPACE_ROOT, 'formation-ms-sql-server-tsql');
const OUT_DIR = path.join(APP_ROOT, 'src/generated');

const MICRO_CHALLENGES = [
  ['1.7', '1.2', 'Éditions et architecture SQL Server',
    'Une équipe développe une application en local (sans budget licence), une PME déploie une petite base de 4 Go en production, et un DBA cherche où SQL Server stocke les objets temporaires. Associez Express, Developer et tempdb à chaque cas.',
    'Utiliser SQL Server Developer en local (complet et gratuit hors production), Express pour une petite base <= 10 Go, et tempdb pour les objets temporaires (recréée à chaque redémarrage de l’instance).',
    'Chaque édition répond à un cadre licence/capacité précis, et chaque base système (master, model, msdb, tempdb) a un rôle distinct.'],
  ['1.8', '1.3', 'Sous-langages SQL et apports de T-SQL',
    'Classez CREATE TABLE, SELECT, GRANT et ROLLBACK dans leur sous-langage (DDL, DML, DCL, TCL), puis citez deux apports propres à T-SQL par rapport au SQL standard.',
    'CREATE TABLE = DDL, SELECT = DML, GRANT = DCL, ROLLBACK = TCL. T-SQL ajoute notamment les variables locales (@var), les structures de contrôle (IF/WHILE), TRY...CATCH et les fonctions intégrées SQL Server.',
    'Distinguer les 4 familles évite les confusions entre définition de schéma, manipulation de lignes, permissions et transactions.'],
  ['2.10', '2.1', 'Choisir les bons types de données SQL Server',
    'Vous concevez les colonnes d’un catalogue : un prix unitaire exact (ex. 19,90 €), un libellé contenant des accents et caractères internationaux, une date de commande précise à la seconde et un indicateur actif/inactif. Quel type SQL Server choisir pour chaque colonne et pourquoi éviter FLOAT sur le prix ?',
    'Prix : DECIMAL(10,2) (jamais FLOAT, qui introduit des erreurs d’arrondi binaire). Libellé : NVARCHAR(100) (Unicode). Date : DATETIME2 (plus précis et moderne que DATETIME). Indicateur : BIT.',
    'Le choix du type conditionne la précision des calculs, l’encodage des caractères et la taille des pages sur disque.'],
  ['4.11', '4.4', 'Opérateurs d’ensemble (UNION, INTERSECT, EXCEPT)',
    'On dispose des listes de clients 2024 et 2025 (mêmes colonnes). Quel opérateur choisir pour : a) fusionner sans doublons, b) fusionner rapidement en gardant les doublons, c) trouver les clients fidèles présents les deux années, d) trouver ceux perdus entre 2024 et 2025 ?',
    'a) UNION (déduplique), b) UNION ALL (sans coût de tri/dédoublonnage), c) INTERSECT (communs aux deux ensembles), d) EXCEPT (présents dans 2024 mais absents de 2025). Les deux SELECT doivent avoir le même nombre de colonnes et des types compatibles.',
    'Préférer UNION ALL dès que les doublons sont impossibles ou souhaités pour éviter un tri coûteux.'],
  ['4.12', '4.6', 'Choisir entre PIVOT, CROSS APPLY et MERGE',
    'Associez PIVOT, CROSS APPLY et MERGE à trois besoins : synchroniser une table cible depuis un lot source (insert/update/delete), transformer des catégories de lignes en colonnes de rapport, récupérer les 2 dernières commandes de chaque client.',
    'MERGE pour synchroniser (UPSERT), PIVOT pour croiser lignes en colonnes, et CROSS APPLY pour évaluer une sous-requête corrélée TOP (2) par client (comme une jointure vers une expression table dépendante de la ligne courante).',
    'Chaque opérateur avancé résout une famille précise de problèmes qu’un simple JOIN exprime mal.'],
  ['5.11', '5.8', 'Sécuriser le SQL dynamique (sp_executesql)',
    'Un collègue écrit : EXEC(\'SELECT Nom FROM Clients WHERE Ville = \'\'\' + @Ville + \'\'\'\'). Expliquez le risque majeur et comment réécrire l’appel avec sp_executesql.',
    'Risque critique d’injection SQL (et pollution du cache de plans). Réécriture sécurisée : EXEC sp_executesql N\'SELECT Nom FROM dbo.Clients WHERE Ville = @VilleParam;\', N\'@VilleParam NVARCHAR(100)\', @VilleParam = @Ville;.',
    'La paramétrisation avec sp_executesql sépare strictement le code SQL des données utilisateur et permet la réutilisation du plan d’exécution.'],
  ['7.10', '7.7', 'Diagnostic Maintenance',
    'Deux grands index de taille comparable présentent 18 % et 45 % de fragmentation. La charge tolère une fenêtre de maintenance. Quelle action proposer pour chacun ? L’équipe soupçonne aussi une corruption : quel contrôle lancer ?',
    'En première estimation, envisager REORGANIZE à 18 % et REBUILD à 45 %. Confirmer le choix avec la densité des pages, la charge et la fenêtre disponible. Exécuter DBCC CHECKDB pour vérifier l’intégrité de la base.',
    'La fragmentation concerne l’organisation des pages. Une reconstruction d’index ne remplace jamais un contrôle d’intégrité.'],
  ['7.11', '7.4', 'Statistiques et estimation de cardinalité',
    'Après un import massif multipliant par 10 la table Commandes, une procédure devient brusquement lente. Quel rôle jouent les statistiques, que peut provoquer le parameter sniffing et quelle commande rafraîchit les statistiques ?',
    'L’optimiseur s’appuie sur l’histogramme des statistiques pour estimer le nombre de lignes (cardinalité) et choisir Seek vs Scan ou le type de jointure. Des statistiques obsolètes ou un plan compilé pour un paramètre atypique (parameter sniffing) dégradent le plan. Utiliser UPDATE STATISTICS dbo.Commandes;.',
    'Des statistiques à jour sont indispensables pour que l’optimiseur choisisse le bon plan d’exécution.'],
  ['7.12', '7.5', 'Détecter et corriger une régression avec Query Store',
    'Une requête habituellement exécutée en 15 ms passe soudainement à 4 secondes après une mise à jour. Comment utiliser le Query Store pour diagnostiquer la cause et rétablir rapidement la performance ?',
    'Consulter les rapports du Query Store (Regressed Queries) pour comparer les plans historiques et leurs métriques (durée, lectures logiques), puis forcer le plan performant via sp_query_store_force_plan le temps d’analyser la cause racine.',
    'Le Query Store conserve l’historique des plans et métriques même après redémarrage, offrant un filet de sécurité rapide contre les régressions.'],
  ['8.13', '8.5', 'Haute Disponibilité (AlwaysOn, Log Shipping, FCI)',
    'Une application critique exige un basculement rapide en cas de panne serveur et souhaite décharger ses rapports lourds sur un réplica en lecture seule. Quelle architecture HA/DR choisir et quel paramètre ajouter dans la chaîne de connexion ?',
    'Choisir un Groupe de disponibilité AlwaysOn (Availability Group) avec un réplica secondaire lisible, et configurer ApplicationIntent=ReadOnly (avec MultiSubnetFailover=True si multi-sous-réseaux) dans la chaîne de connexion des rapports.',
    'AlwaysOn assure à la fois la haute disponibilité au niveau base et le déchargement des lectures analytiques.'],
  ['8.9', '8.6', 'Choix d’architecture Azure SQL',
    'Attribuez une offre à chaque scénario et justifiez la répartition des responsabilités : une application exige un accès à Windows, une API neuve utilise une seule base, une migration exige SQL Server Agent et des requêtes interbases.',
    'Choisir SQL Server sur VM Azure (IaaS) pour contrôler Windows. Choisir Azure SQL Database (PaaS) pour la base autonome. Évaluer Azure SQL Managed Instance (PaaS) pour SQL Server Agent et les requêtes interbases, en vérifiant la compatibilité. Comparez aussi qui gère les sauvegardes et la haute disponibilité.',
    'Le contrôle du système d’exploitation, la compatibilité au niveau instance et la charge d’exploitation guident le choix.'],
  ['8.10', '8.8', 'Recherche plein texte',
    "Associez CONTAINS, FREETEXT et LIKE '%...%' à trois besoins : retrouver une expression exacte, chercher des formes ou termes apparentés selon la langue, détecter une sous-chaîne au milieu d’un code produit.",
    "Utiliser CONTAINS pour l’expression, FREETEXT pour la recherche linguistique plus souple et LIKE '%...%' pour la sous-chaîne littérale. Les deux premiers demandent un index plein texte.",
    'Une recherche plein texte travaille sur des termes. Une sous-chaîne arbitraire au milieu d’un mot ou d’un code relève d’une recherche de motif.'],
  ['8.11', '8.9', 'Types spatiaux',
    'Vous stockez le plan métrique 2D d’un entrepôt et les points GPS des livraisons. Choisissez un type pour chaque jeu de données et expliquez comment obtenir une distance avec STDistance.',
    'Utiliser GEOMETRY pour le plan cartésien et GEOGRAPHY pour les coordonnées GPS sur l’ellipsoïde. Appliquer STDistance à deux instances du même SRID. Le résultat est dans l’unité du plan pour GEOMETRY et en mètres pour GEOGRAPHY avec le SRID 4326.',
    'Vérifier le SRID et l’unité avant d’interpréter une distance. Avec GEOMETRY, des coordonnées en degrés ne donnent pas une distance en mètres.'],
  ['8.12', '8.10', 'In-Memory OLTP',
    'Une petite table durable de sessions subit des écritures concurrentes fréquentes. Une autre table archive plusieurs années de données rarement modifiées. Où tester In-Memory OLTP et quelles limites vérifier ?',
    'Tester une table optimisée en mémoire pour les sessions si les mesures confirment la contention. Garder l’archive sur disque. Vérifier la capacité mémoire, la compatibilité des fonctionnalités et la configuration pour la durabilité SCHEMA_AND_DATA, puis comparer sous charge.',
    'Les tables optimisées en mémoire ciblent des points de contention mesurés. Leur coût mémoire et leurs contraintes de compatibilité doivent être vérifiés.'],
].map(([id, sectionId, title, promptMd, solutionMd, explanationMd]) => ({
  id, sectionId, title, promptMd, solutionMd, explanationMd,
  moduleId: `M${sectionId.split('.')[0]}`, sectionRefs: [`§${sectionId}`],
  stars: 1, xp: 40, exerciseClass: 'A', pedagogicalRole: 'core',
  starterSql: '', solutionSql: '', ordered: false, nativeHint: null,
  hints: [
    'Pour chaque cas, repérez la contrainte qui change la décision.',
    'Comparez les options une à une en vous appuyant sur la section.',
    'Vérifiez votre justification avec le corrigé.',
  ],
}));

const MODULE_META = {
  1: {
    id: 'M1',
    num: 1,
    dir: '01-introduction-et-concepts-fondamentaux',
    shortTitle: 'Fondamentaux & Modèle Relationnel',
    level: 'Débutant',
    tier: 1,
    masteryBonusXp: 150,
    prerequisites: [],
    estimatedHours: '4–6 h',
  },
  2: {
    id: 'M2',
    num: 2,
    dir: '02-definition-et-manipulation-des-donnees',
    shortTitle: 'DDL, Contraintes & DML',
    level: 'Débutant',
    tier: 1,
    masteryBonusXp: 150,
    prerequisites: ['M1'],
    estimatedHours: '7–9 h',
  },
  3: {
    id: 'M3',
    num: 3,
    dir: '03-interrogation-des-donnees-select',
    shortTitle: 'Interrogation SELECT & Agrégations',
    level: 'Débutant–Intermédiaire',
    tier: 1,
    masteryBonusXp: 150,
    prerequisites: ['M2'],
    estimatedHours: '7–9 h',
  },
  4: {
    id: 'M4',
    num: 4,
    dir: '04-techniques-de-requetage-avancees',
    shortTitle: 'Jointures, CTE & Fenêtrage',
    level: 'Intermédiaire',
    tier: 2,
    masteryBonusXp: 200,
    prerequisites: ['M3'],
    estimatedHours: '10–13 h',
  },
  5: {
    id: 'M5',
    num: 5,
    dir: '05-programmabilite-en-tsql',
    shortTitle: 'Programmabilité T-SQL',
    level: 'Avancé',
    tier: 3,
    masteryBonusXp: 200,
    prerequisites: ['M4'],
    estimatedHours: '11–15 h',
  },
  6: {
    id: 'M6',
    num: 6,
    dir: '06-gestion-des-transactions-et-concurrence',
    shortTitle: 'Transactions ACID & Isolation',
    level: 'Avancé',
    tier: 3,
    masteryBonusXp: 150,
    prerequisites: ['M5'],
    estimatedHours: '6–8 h',
  },
  7: {
    id: 'M7',
    num: 7,
    dir: '07-optimisation-performance-et-maintenance',
    shortTitle: 'Index, Plans, SARGability & Backup',
    level: 'Avancé',
    tier: 3,
    masteryBonusXp: 200,
    prerequisites: ['M6'],
    estimatedHours: '10–13 h',
  },
  8: {
    id: 'M8',
    num: 8,
    dir: '08-sujets-complementaires-et-ecosysteme',
    shortTitle: 'Écosystème JSON, DCL, Cloud & BI',
    level: 'Modulaire à la carte',
    tier: 4,
    masteryBonusXp: 200,
    prerequisites: ['M4'],
    estimatedHours: '15–22 h',
  },
};

const M8_PRIORITIES = {
  '8.2': 'HAUTE',
  '8.4': 'HAUTE',
  '8.6': 'HAUTE',
  '8.3': 'MOYENNE',
  '8.1': 'MOYENNE',
  '8.5': 'CONCEPTUELLE',
  '8.7': 'SPÉCIALISÉE',
  '8.8': 'SPÉCIALISÉE',
  '8.9': 'SPÉCIALISÉE',
  '8.10': 'SPÉCIALISÉE',
};

const SECTION_ROLES = {
  '2.2': ['dev', 'dba'],
  '2.4': ['dev', 'dba'],
  '2.5': ['dev', 'dba'],
  '2.6': ['dev', 'dba'],
  '4.5': ['dev', 'analyst', 'dba'],
  '4.6': ['dev', 'dba'],
  '5.1': ['dev', 'dba'],
  '5.2': ['dev', 'dba'],
  '5.3': ['dev', 'dba'],
  '5.5': ['dev', 'dba'],
  '5.6': ['dev', 'analyst'],
  '5.7': ['dev', 'dba'],
  '5.8': ['dev', 'dba'],
  '6.2': ['dev', 'dba'],
  '6.3': ['dev', 'dba'],
  '6.4': ['dev', 'dba'],
  '7.7': ['dba'],
  '7.8': ['dba'],
  '8.4': ['dev', 'dba'],
  '8.5': ['dba'],
  '8.7': ['analyst', 'dba'],
  '8.10': ['dba'],
};

const EXERCISE_SECTION_MAP = {
  '1.1': '1.1', '1.2': '1.1', '1.3': '1.1', '1.4': '1.1', '1.5': '1.4', '1.6': '1.4',
  '2.1': '2.3', '2.2': '2.2', '2.3': '2.4', '2.4': '2.4', '2.5': '2.5', '2.6': '2.5', '2.7': '2.6', '2.8': '2.3', '2.9': '2.6',
  '3.1': '3.1', '3.2': '3.2', '3.3': '3.2', '3.4': '3.2', '3.5': '3.3', '3.6': '3.3', '3.7': '3.4', '3.8': '3.5', '3.9': '3.5', '3.10': '3.4', '3.11': '3.5',
  '4.1': '4.1', '4.2': '4.1', '4.3': '4.1', '4.4': '4.1', '4.5': '4.2', '4.6': '4.2', '4.7': '4.3', '4.8': '4.3', '4.9': '4.5', '4.10': '4.5',
  '5.1': '5.1', '5.2': '5.2', '5.3': '5.2', '5.4': '5.4', '5.5': '5.5', '5.6': '5.5', '5.7': '5.6', '5.8': '5.6', '5.9': '5.7', '5.10': '5.3',
  '6.1': '6.2', '6.2': '6.2', '6.3': '6.2', '6.4': '6.2', '6.5': '6.1', '6.6': '6.4', '6.7': '6.3',
  '7.1': '7.1', '7.2': '7.2', '7.3': '7.6', '7.4': '7.2', '7.5': '7.3', '7.6': '7.6', '7.7': '7.8', '7.8': '7.8', '7.9': '7.8',
  '8.1': '8.2', '8.2': '8.2', '8.3': '8.2', '8.4': '8.1', '8.5': '8.3', '8.6': '8.7', '8.7': '8.4', '8.8': '8.4',
};

const CLASS_A_IDS = new Set([
  '1.1', '1.2', '1.3', '1.4', '1.5', '1.6',
  '2.8', '2.9',
  '6.5', '6.6', '6.7',
  '7.5', '7.6', '7.9',
]);
const CLASS_B_IDS = new Set([
  '3.1', '3.2', '3.3', '3.4', '3.5', '3.6', '3.7', '3.8', '3.9', '3.10', '3.11',
  '4.1', '4.2', '4.3', '4.4', '4.5', '4.6', '4.7', '4.8', '4.9', '4.10',
  '5.3',
  '7.3',
]);
const READ_ONLY_D_IDS = new Set(['5.1', '5.2', '8.1', '8.2', '8.3', '8.4', '8.5']);
const CLASS_C_IDS = new Set(['2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '2.7']);

const ORDERED_EXERCISES = new Set([
  '3.5', '3.6', '3.10', '3.11', '4.9',
]);

function classifyExercise(id) {
  if (CLASS_A_IDS.has(id)) return 'A';
  if (CLASS_B_IDS.has(id)) return 'B';
  if (CLASS_C_IDS.has(id)) return 'C';
  return 'D';
}

function cleanMarkdown(md) {
  return md
    .replace(/^🔝\s*Retour au \[Sommaire\].*$/gm, '')
    .replace(/^(?:⏮️|⏭️|⬆️).*$/gm, '')
    .trim();
}

function extractChecklists(md, fileRelPath) {
  const items = [];
  const lines = md.split('\n');
  let inFence = false;
  lines.forEach((line) => {
    if (/^\s*(?:>\s?)*```/.test(line)) {
      inFence = !inFence;
      return;
    }
    const m = line.match(/^\s*-\s*\[([ xX])\]\s+(.+)$/);
    if (!inFence && m) {
      items.push({
        id: `${fileRelPath}#chk-${items.length}`,
        text: m[2].trim(),
      });
    }
  });
  return items;
}

function maskSqlForHint3(sqlCode) {
  if (!sqlCode) return '';
  return sqlCode
    .replace(/\b(INNER JOIN|LEFT JOIN|RIGHT JOIN|GROUP BY|ORDER BY|HAVING|WHERE|IS NULL|IS NOT NULL|UNION ALL|OVER|PARTITION BY|OUTPUT|AFTER INSERT|BEGIN TRANSACTION|COMMIT TRANSACTION|ROLLBACK TRANSACTION|OPENJSON|FOR JSON PATH|FOR XML PATH|FOR SYSTEM_TIME AS OF)\b/gi, '____')
    .trim();
}

function buildHints(ex) {
  const refText = ex.sectionRefs.length > 0 ? ` (voir ${ex.sectionRefs.join(', ')})` : '';
  const level1 = ex.nativeHint
    ? ex.nativeHint
    : ex.exerciseClass === 'A'
      ? `Analysez chaque affirmation sous l’angle des garanties du modèle relationnel et de SQL Server${refText}.`
      : `Identifiez d’abord les tables et colonnes exactes dans l’explorateur de schéma à gauche${refText}.`;

  let level2 = '';
  if (ex.exerciseClass === 'A') {
    level2 = `Structurez votre raisonnement point par point en distinguant la règle théorique et son effet concret dans SQL Server.`;
  } else if (ex.solutionSql) {
    const clauses = [
      'WITH', 'SELECT', 'TOP', 'DISTINCT', 'FROM', 'JOIN', 'LEFT JOIN',
      'WHERE', 'GROUP BY', 'HAVING', 'ORDER BY', 'OVER', 'INSERT INTO',
      'UPDATE', 'DELETE FROM', 'CREATE', 'ALTER', 'BEGIN TRY', 'BEGIN TRANSACTION',
      'FOR JSON', 'OPENJSON', 'FOR XML', 'GRANT', 'DENY',
    ].filter((kw) => new RegExp(`\\b${kw.replace(' ', '\\s+')}\\b`, 'i').test(ex.solutionSql));
    level2 = clauses.length > 0
      ? `Clauses / constructions T-SQL attendues dans votre solution : ${clauses.join(' → ')}.`
      : `Vérifiez la syntaxe T-SQL de la section ${ex.sectionId}.`;
  } else {
    level2 = `Consultez le mémo T-SQL (Annexe D) pour vérifier la syntaxe exacte.`;
  }

  const level3 = ex.solutionSql
    ? maskSqlForHint3(ex.solutionSql)
    : ex.solutionMd.split('\n').slice(0, 2).join('\n');

  return [level1, level2, level3];
}

async function parseExercises() {
  const exDir = path.join(COURSE_ROOT, '09-annexes/C-exercices');
  const files = (await fs.readdir(exDir))
    .filter((f) => /^\d{2}-.*\.md$/.test(f))
    .sort();

  const exercises = [];

  for (const file of files) {
    const moduleNum = Number(file.slice(0, 2));
    const moduleId = `M${moduleNum}`;
    const raw = await fs.readFile(path.join(exDir, file), 'utf8');
    const blocks = raw.split(/^##\s+/m).slice(1);

    for (const block of blocks) {
      const lines = block.split('\n');
      const header = lines[0].trim();
      const body = lines.slice(1).join('\n').trim();

      let exId = null;
      let title = '';
      const starCount = (header.match(/⭐/g) || []).length || 1;

      const mEx = header.match(/^Exercice\s+(\d+\.\d+)\s+[⭐]+\s*—\s*(.+)$/);
      if (mEx) {
        exId = mEx[1];
        title = mEx[2].trim();
      } else if (/^Défi de synthèse/i.test(header)) {
        exId = `${moduleNum}.11`;
        title = 'Défi de synthèse';
      } else {
        continue;
      }

      const promptMatch = body.match(/📝\s*\*\*Énoncé\*\*\s*:\s*([\s\S]*?)(?=(?:💡\s*\*\*Indice\*\*|✅\s*\*\*Corrigé\*\*))/);
      const hintMatch = body.match(/💡\s*\*\*Indice\*\*\s*:\s*([\s\S]*?)(?=✅\s*\*\*Corrigé\*\*)/);
      const solMatch = body.match(/✅\s*\*\*Corrigé\*\*[^:]*:\s*([\s\S]*?)(?=🧠\s*\*\*Explication\*\*|$)/);
      const expMatch = body.match(/🧠\s*\*\*Explication\*\*\s*:\s*([\s\S]*?)(?=\n---[ \t]*(?:\n|$)|$)/);

      let promptMd = promptMatch ? promptMatch[1].trim() : body;
      const nativeHint = hintMatch ? hintMatch[1].trim() : null;
      let solutionMd = solMatch ? solMatch[1].trim() : '';
      let explanationMd = expMatch ? expMatch[1].replace(/---[\s\S]*$/, '').trim() : '';

      if (exId === '5.6') promptMd = promptMd.replace('une procédure', 'la procédure `usp_TotalCommande`');
      if (exId === '5.9') promptMd = promptMd.replace('un trigger', 'le trigger `trg_MajStock`');
      if (exId === '6.2') {
        solutionMd = solutionMd.replace('    DELETE FROM Clients;',
          '    DELETE FROM LignesCommande; -- d’abord les tables enfants\n    DELETE FROM Commandes;\n    DELETE FROM Clients;');
        explanationMd = 'Les clés étrangères imposent de supprimer les lignes de commande, puis les commandes et enfin les clients. `ROLLBACK` restaure ces trois tables.';
      }

      const sqlBlocksInSol = [...solutionMd.matchAll(/```sql\s*([\s\S]*?)```/g)].map((m) => m[1].trim());
      const sqlBlocksInPrompt = [...promptMd.matchAll(/```sql\s*([\s\S]*?)```/g)].map((m) => m[1].trim());

      // If prompt declares setup variables (e.g. DECLARE @j in 8.2 / 8.3) and solution uses them without re-declaring, prepend them for execution
      let solutionSql = sqlBlocksInSol.join('\n');
      let starterSql = `-- Défi ${exId} : ${title}\n`;
      if (sqlBlocksInPrompt.length > 0 && /DECLARE\s+@/i.test(sqlBlocksInPrompt[0])) {
        starterSql += `${sqlBlocksInPrompt[0]}\n\n-- Votre requête T-SQL ci-dessous :\n`;
        if (solutionSql && !/DECLARE\s+@/i.test(solutionSql)) {
          solutionSql = `${sqlBlocksInPrompt[0]}\n${solutionSql}`;
        }
      }

      const refs = [...new Set([...explanationMd.matchAll(/§\s*(\d+(?:\.\d+)*)/g)].map((m) => `§${m[1]}`))];
      const xp = starCount === 1 ? 40 : starCount === 2 ? 75 : 120;
      const exerciseClass = classifyExercise(exId);
      const sectionId = EXERCISE_SECTION_MAP[exId] || `${moduleNum}.1`;

      const exObj = {
        id: exId,
        pedagogicalRole: 'core',
        moduleId,
        sectionId,
        title,
        stars: starCount,
        xp,
        exerciseClass,
        readOnly: exerciseClass === 'B' || READ_ONLY_D_IDS.has(exId),
        ...(['7.7', '7.8'].includes(exId) ? { manualReview: true } : {}),
        ordered: ORDERED_EXERCISES.has(exId),
        promptMd,
        sourcePath: `09-annexes/C-exercices/${file}`,
        starterSql,
        solutionMd,
        solutionSql,
        explanationMd,
        sectionRefs: refs,
        nativeHint,
        hints: [],
      };
      exObj.hints = buildHints(exObj);
      exercises.push(exObj);
    }
  }

  return exercises;
}

async function parseCourseFromSommaire(exercises) {
  const sommaire = await fs.readFile(path.join(COURSE_ROOT, 'SOMMAIRE.md'), 'utf8');
  const lines = sommaire.split('\n');

  const modulesMap = new Map();
  let currentModule = null;
  let currentSection = null;
  const checklistFiles = [];

  for (const line of lines) {
    const modMatch = line.match(/^###\s+(\d+)\.\s+\[([^\]]+)\]\(([^)]+)\)/);
    if (modMatch) {
      const num = Number(modMatch[1]);
      const meta = MODULE_META[num];
      const readmeRel = modMatch[3];
      const readmeMd = await fs.readFile(path.join(COURSE_ROOT, readmeRel), 'utf8');
      const chk = extractChecklists(readmeMd, readmeRel);
      if (chk.length > 0) checklistFiles.push({ file: readmeRel, moduleId: meta.id, sectionId: null, items: chk });

      currentModule = {
        ...meta,
        fullTitle: modMatch[2].trim(),
        readmePath: readmeRel,
        sections: [],
      };
      modulesMap.set(num, currentModule);
      currentSection = null;
      continue;
    }

    const secMatch = line.match(/^-\s+(\d+\.\d+)\s+\[([^\]]+)\]\(([^)]+)\)/);
    if (secMatch && currentModule) {
      const secId = secMatch[1];
      const secTitle = secMatch[2].trim();
      const secRel = secMatch[3];
      const rawMd = await fs.readFile(path.join(COURSE_ROOT, secRel), 'utf8');
      const chk = extractChecklists(rawMd, secRel);
      if (chk.length > 0) checklistFiles.push({ file: secRel, moduleId: currentModule.id, sectionId: secId, items: chk });

      currentSection = {
        id: secId,
        moduleId: currentModule.id,
        title: secTitle,
        filePath: secRel,
        overviewMd: cleanMarkdown(rawMd),
        checklists: chk,
        roles: SECTION_ROLES[secId] || ['dev', 'analyst', 'dba'],
        m8Priority: M8_PRIORITIES[secId] || null,
        subsections: [],
        exerciseIds: exercises.filter((e) => e.sectionId === secId).map((e) => e.id),
      };
      currentModule.sections.push(currentSection);
      continue;
    }

    const subMatch = line.match(/^\s+-\s+(\d+\.\d+\.\d+)\s+\[([^\]]+)\]\(([^)]+)\)/);
    if (subMatch && currentSection) {
      const subId = subMatch[1];
      const subTitle = subMatch[2].trim();
      const subRel = subMatch[3];
      const rawMd = await fs.readFile(path.join(COURSE_ROOT, subRel), 'utf8');
      const chk = extractChecklists(rawMd, subRel);
      if (chk.length > 0) checklistFiles.push({ file: subRel, moduleId: currentModule.id, sectionId: currentSection.id, items: chk });

      currentSection.subsections.push({
        id: subId,
        sectionId: currentSection.id,
        moduleId: currentModule.id,
        title: subTitle,
        filePath: subRel,
        xp: 15,
        contentMd: cleanMarkdown(rawMd),
        checklists: chk,
      });
    }
  }

  return {
    modules: [...modulesMap.values()],
    checklistFiles,
  };
}

async function parseAnnexes() {
  const annexSpecs = [
    { id: 'A', title: 'Guide d’installation (Windows, Docker, Azure)', rel: '09-annexes/A-guide-installation.md' },
    { id: 'B', title: 'Base de données d’exemple (6 tables, 73 lignes)', rel: '09-annexes/B-base-exemple/README.md' },
    { id: 'C', title: 'Index des 70 exercices et TP corrigés', rel: '09-annexes/C-exercices/README.md' },
    { id: 'D', title: 'Aide-mémoire T-SQL (Cheat Sheet)', rel: '09-annexes/D-aide-memoire-tsql.md' },
    { id: 'E', title: 'Types de données SQL Server', rel: '09-annexes/E-types-de-donnees.md' },
    { id: 'F', title: 'Mots-clés réservés & Conventions', rel: '09-annexes/F-mots-cles-et-conventions.md' },
    { id: 'G', title: 'Glossaire T-SQL (109 entrées)', rel: '09-annexes/G-glossaire.md' },
    { id: 'H', title: 'Ressources & Bibliographie', rel: '09-annexes/H-ressources.md' },
  ];

  const annexes = [];
  const glossary = [];

  for (const spec of annexSpecs) {
    const raw = await fs.readFile(path.join(COURSE_ROOT, spec.rel), 'utf8');
    const files = spec.id === 'B' ? [{
      filePath: 'boutique-creation.sql',
      text: await fs.readFile(path.join(COURSE_ROOT, '09-annexes/B-base-exemple/boutique-creation.sql'), 'utf8'),
    }] : undefined;
    annexes.push({
      id: spec.id,
      title: spec.title,
      filePath: spec.rel,
      contentMd: cleanMarkdown(raw),
      files,
    });

    if (spec.id === 'G') {
      for (const line of raw.split('\n')) {
        const m = line.match(/^\*\*([^*]+)\*\*\s*—\s*(.+)$/);
        if (m) {
          const refMatch = m[2].match(/\(§([\d.]+)\)/);
          glossary.push({
            term: m[1].trim(),
            definition: m[2].trim(),
            sectionRef: refMatch ? refMatch[1] : null,
          });
        }
      }
    }
  }

  let dockerNoteMd = '';
  try {
    dockerNoteMd = await fs.readFile(path.join(WORKSPACE_ROOT, 'Docker_Note.md'), 'utf8');
  } catch {}

  return { annexes, glossary, dockerNoteMd };
}

async function countMdFiles(dirPath) {
  let count = 0;
  async function walk(d) {
    const entries = await fs.readdir(d, { withFileTypes: true });
    for (const e of entries) {
      if (e.name === '.git' || e.name === 'node_modules') continue;
      const full = path.join(d, e.name);
      if (e.isDirectory()) await walk(full);
      else if (e.name.endsWith('.md')) count++;
    }
  }
  try {
    await walk(dirPath);
  } catch {}
  return count;
}

async function scanSiblingCourses() {
  const catalog = [
    { id: 'formation-ms-sql-server-tsql', name: 'MS SQL Server & T-SQL (2022+)', dir: 'formation-ms-sql-server-tsql', family: 'C', adapter: 'GithubMarkdownAdapter', provider: 'sql-tsql', active: true },
    { id: 'ssis', name: 'SSIS — Intégration de Données', dir: 'SSIS', family: 'A', adapter: 'DataviewJSLbdAdapter', provider: 'conceptual-quiz', active: true },
    { id: 'csharp', name: 'C# & .NET', dir: 'C#', family: 'A', adapter: 'DataviewJSLbdAdapter', provider: 'dotnet-blazor-csharp', active: true },
    { id: 'blazor', name: 'Blazor', dir: 'Blazor', family: 'B', adapter: 'Vault30Ch10LotsAdapter', provider: 'dotnet-blazor-csharp', active: true },
    { id: 'javascript', name: 'JavaScript Moderne (30 ch / 10 lots)', dir: 'JavaScript', family: 'B', adapter: 'Vault30Ch10LotsAdapter', provider: 'js-browser-sandbox', active: true },
    { id: 'immobilier', name: 'Immobilier — 10 Stratégies Gagnantes', dir: 'Immobilier', family: 'A', adapter: 'LearningByDoingBookAdapter', provider: 'conceptual-quiz', active: true },
    { id: 'bourse-etf', name: 'Bourse & ETF (10 min/mois)', dir: 'Bourse-ETF', family: 'A', adapter: 'LearningByDoingBookAdapter', provider: 'conceptual-quiz', active: true },
    { id: 'software-architect', name: 'Software Architect (Michael Bell)', dir: 'Software-Architect', family: 'A', adapter: 'LearningByDoingBookAdapter', provider: 'conceptual-quiz', active: true },
    { id: 'schopenhauer', name: 'L’Art d’avoir toujours raison', dir: 'L-Art-d-Avoir-Toujours-Raison', family: 'A', adapter: 'LearningByDoingBookAdapter', provider: 'conceptual-quiz', active: true },
    { id: 'rhetorique-60j', name: 'La Maîtrise de la Rhétorique (60j)', dir: 'Maitrise-Rhetorique-60j', family: 'A', adapter: 'LearningByDoingBookAdapter', provider: 'conceptual-quiz', active: true },
    { id: 'repartie', name: 'Avoir de la Répartie', dir: 'Avoir-de-la-Repartie', family: 'A', adapter: 'LearningByDoingBookAdapter', provider: 'conceptual-quiz', active: true },
    { id: 'ayez-le-dernier-mot', name: 'Ayez le dernier mot !', dir: 'Ayez-le-Dernier-Mot', family: 'A', adapter: 'LearningByDoingBookAdapter', provider: 'conceptual-quiz', active: true },
    { id: 'critical-thinking', name: 'Pensée Critique & Méthode Socratique', dir: 'Critical-Thinking-Socratic', family: 'A', adapter: 'LearningByDoingBookAdapter', provider: 'conceptual-quiz', active: true },
    { id: 'francais-100j', name: '100 jours pour ne plus faire de fautes', dir: '100-Jours-Sans-Fautes', family: 'A', adapter: 'LearningByDoingBookAdapter', provider: 'conceptual-quiz', active: true },
    { id: 'anglais-methode-choc', name: 'Apprendre l’anglais — Méthode « choc »', dir: 'Anglais-Methode-Choc', family: 'A', adapter: 'LearningByDoingBookAdapter', provider: 'conceptual-quiz', active: true },
    { id: 'react', name: 'ReactJS (30 ch / 10 lots)', dir: 'React', family: 'B', adapter: 'Vault30Ch10LotsAdapter', provider: 'js-browser-sandbox', active: false },
    { id: 'rust-dioxus', name: 'Rust & Dioxus (30 ch / 10 lots)', dir: 'Rust & Dioxus', family: 'B', adapter: 'Vault30Ch10LotsAdapter', provider: 'rust-sandbox', active: false },
  ];

  for (const item of catalog) {
    item.markdownFiles = await countMdFiles(path.join(WORKSPACE_ROOT, item.dir));
  }
  return catalog;
}

function buildQuizBank() {
  return {
    M1: [
      {
        id: 'm1-q1',
        type: 'matching',
        prompt: 'Associez chaque sous-langage T-SQL à l’instruction qui lui correspond.',
        explanation: 'DDL définit la structure des objets (CREATE/ALTER/DROP), DML manipule les données (SELECT/INSERT/UPDATE/DELETE), TCL gère les transactions (COMMIT/ROLLBACK) et DCL contrôle les accès (GRANT/DENY/REVOKE).',
        sectionRef: '1.3.2',
        pairs: [
          { leftId: 'ddl', left: 'DDL (Définition)', rightId: 'r1', right: 'CREATE TABLE Produits (...)' },
          { leftId: 'dml', left: 'DML (Manipulation)', rightId: 'r2', right: 'INSERT INTO Clients (...) VALUES (...)' },
          { leftId: 'tcl', left: 'TCL (Transactions)', rightId: 'r3', right: 'BEGIN TRANSACTION ... COMMIT' },
          { leftId: 'dcl', left: 'DCL (Sécurité)', rightId: 'r4', right: 'GRANT SELECT ON Produits TO analyste' },
        ],
      },
      {
        id: 'm1-q2',
        type: 'mcq',
        prompt: 'Comment modélise-t-on proprement une relation plusieurs-à-plusieurs (N:M) comme Commandes ↔ Produits dans un SGBDR ?',
        explanation: 'Une relation N:M se matérialise par une table de jonction (ici LignesCommande) portant deux clés étrangères vers les clés primaires des deux tables parentes.',
        sectionRef: '1.1.2',
        options: [
          { id: 'a', label: 'En stockant une liste d’identifiants séparés par des virgules dans une colonne texte.', correct: false },
          { id: 'b', label: 'À l’aide d’une table de jonction contenant les clés étrangères des deux entités.', correct: true },
          { id: 'c', label: 'En dupliquant la table Produits pour chaque commande.', correct: false },
          { id: 'd', label: 'SQL Server interdit les relations N:M.', correct: false },
        ],
      },
      {
        id: 'm1-q3',
        type: 'mcq',
        prompt: 'Quel est le schéma par défaut d’une table créée sans préfixe explicite par un utilisateur standard dans SQL Server ?',
        explanation: 'Le schéma par défaut historique et standard dans SQL Server est dbo (Database Owner). Préfixer explicitement dbo.Produits évite toute ambiguïté de résolution.',
        sectionRef: '1.4.2',
        options: [
          { id: 'a', label: 'public', correct: false },
          { id: 'b', label: 'dbo', correct: true },
          { id: 'c', label: 'master', correct: false },
          { id: 'd', label: 'sys', correct: false },
        ],
      },
      {
        id: 'm1-q4',
        type: 'mcq',
        prompt: 'Quelle base système SQL Server sert de modèle lors de l’exécution d’un CREATE DATABASE ?',
        explanation: 'La base système model sert de gabarit à toute nouvelle base utilisateur créée sur l’instance, tandis que tempdb stocke les objets temporaires et le versionnement de lignes.',
        sectionRef: '1.2.2',
        options: [
          { id: 'a', label: 'master', correct: false },
          { id: 'b', label: 'msdb', correct: false },
          { id: 'c', label: 'model', correct: true },
          { id: 'd', label: 'tempdb', correct: false },
        ],
      },
    ],
    M2: [
      {
        id: 'm2-q1',
        type: 'mcq',
        prompt: 'Vous exécutez DELETE FROM Commandes WHERE CommandeID = 1; alors que LignesCommande référence cette commande (sans ON DELETE CASCADE). Que fait SQL Server ?',
        explanation: 'Par défaut (NO ACTION), la contrainte FK_Lignes_Commandes protège l’intégrité référentielle et rejette la suppression avec l’erreur 547 tant que des lignes enfants existent.',
        sectionRef: '2.3.2',
        options: [
          { id: 'a', label: 'Il supprime silencieusement les lignes enfants dans LignesCommande.', correct: false },
          { id: 'b', label: 'Il bloque la suppression et lève une erreur de violation de clé étrangère (erreur 547).', correct: true },
          { id: 'c', label: 'Il remplace CommandeID par NULL dans LignesCommande.', correct: false },
          { id: 'd', label: 'Il convertit automatiquement DELETE en TRUNCATE.', correct: false },
        ],
      },
      {
        id: 'm2-q2',
        type: 'mcq',
        prompt: 'Quel type numérique SQL Server faut-il impérativement choisir pour stocker un prix unitaire financier exact (ex: 19,90 €) sans erreur d’arrondi binaire ?',
        explanation: 'FLOAT/REAL sont des types approximatifs en virgule flottante binaire. Pour les montants financiers, utilisez toujours DECIMAL(p, s) (ex: DECIMAL(10,2)).',
        sectionRef: '2.1.1',
        options: [
          { id: 'a', label: 'FLOAT(53)', correct: false },
          { id: 'b', label: 'DECIMAL(10, 2)', correct: true },
          { id: 'c', label: 'REAL', correct: false },
          { id: 'd', label: 'INT', correct: false },
        ],
      },
      {
        id: 'm2-q3',
        type: 'sargability_antipattern',
        prompt: 'Cette instruction UPDATE visant à modifier le prix d’un seul produit respecte-t-elle les règles de sécurité DML ?',
        explanation: 'Danger critique : sans clause WHERE, UPDATE modifie TOUTES les lignes de la table Produits ! Toujours filtrer sur la clé primaire (WHERE ProduitID = ...) ou un critère précis.',
        sectionRef: '2.5.2',
        snippetSql: "UPDATE dbo.Produits\nSET PrixUnitaire = 17.90;",
        verdict: 'antipattern',
        correctedSql: "UPDATE dbo.Produits\nSET PrixUnitaire = 17.90\nWHERE ProduitID = 2;",
      },
      {
        id: 'm2-q4',
        type: 'mcq',
        prompt: 'Pourquoi préfixe-t-on une chaîne littérale par N (ex: N\'Économique\') lors d’une insertion dans une colonne NVARCHAR ?',
        explanation: 'Sans le préfixe N, SQL Server interprète le littéral selon la page de codes VARCHAR non-Unicode, risquant de remplacer certains caractères internationaux par des "?".',
        sectionRef: '2.1.2',
        options: [
          { id: 'a', label: 'Pour indiquer que la colonne accepte NULL.', correct: false },
          { id: 'b', label: 'Pour encoder le littéral en Unicode (UTF-16) compatible NVARCHAR.', correct: true },
          { id: 'c', label: 'Pour convertir le texte en nombre.', correct: false },
          { id: 'd', label: 'Pour désactiver la vérification des contraintes CHECK.', correct: false },
        ],
      },
    ],
    M3: [
      {
        id: 'm3-q1',
        type: 'logical_order',
        prompt: 'Ordonnez les 6 clauses principales d’une requête SELECT selon leur ordre logique d’exécution par SQL Server.',
        explanation: 'SELECT est évalué en 5e étape seulement ! C’est pourquoi un alias défini dans SELECT ne peut pas être utilisé dans WHERE (étape 2) ni dans HAVING (étape 4), mais fonctionne dans ORDER BY (étape 6).',
        sectionRef: '3.5.3',
        items: [
          { id: 'from', label: 'FROM — Chargement des tables sources' },
          { id: 'where', label: 'WHERE — Filtrage des lignes individuelles' },
          { id: 'group_by', label: 'GROUP BY — Regroupement des lignes' },
          { id: 'having', label: 'HAVING — Filtrage des groupes agrégés' },
          { id: 'select', label: 'SELECT — Projection des colonnes et alias' },
          { id: 'order_by', label: 'ORDER BY — Tri final du jeu de résultats' },
        ],
        expectedOrder: ['from', 'where', 'group_by', 'having', 'select', 'order_by'],
      },
      {
        id: 'm3-q2',
        type: 'sargability_antipattern',
        prompt: 'Cette requête cherche les commandes dont EmployeID n’est pas renseigné (NULL). Est-elle correcte en T-SQL ?',
        explanation: 'En logique tri-valuée SQL, toute comparaison avec = NULL ou != NULL retourne UNKNOWN (0 ligne). Il faut obligatoirement utiliser IS NULL ou IS NOT NULL.',
        sectionRef: '3.2.5',
        snippetSql: "SELECT CommandeID, ClientID\nFROM dbo.Commandes\nWHERE EmployeID = NULL;",
        verdict: 'antipattern',
        correctedSql: "SELECT CommandeID, ClientID\nFROM dbo.Commandes\nWHERE EmployeID IS NULL;",
      },
      {
        id: 'm3-q3',
        type: 'mcq',
        prompt: 'Quelle clause T-SQL moderne permet d’implémenter une pagination standard (ignorer 20 lignes puis prendre les 10 suivantes) ?',
        explanation: 'OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY (obligatoirement accompagné d’un ORDER BY) est la syntaxe ANSI/T-SQL dédiée à la pagination.',
        sectionRef: '3.3.3',
        options: [
          { id: 'a', label: 'LIMIT 10 OFFSET 20', correct: false },
          { id: 'b', label: 'ORDER BY ProduitID OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY', correct: true },
          { id: 'c', label: 'SELECT TOP (20, 10)', correct: false },
          { id: 'd', label: 'SKIP 20 TAKE 10', correct: false },
        ],
      },
      {
        id: 'm3-q4',
        type: 'mcq',
        prompt: 'Quelle est la différence fondamentale entre WHERE et HAVING ?',
        explanation: 'WHERE filtre les lignes brutes avant le regroupement GROUP BY (et n’accepte pas d’agrégats), tandis que HAVING filtre les groupes après GROUP BY.',
        sectionRef: '3.5.2',
        options: [
          { id: 'a', label: 'WHERE filtre les lignes avant GROUP BY ; HAVING filtre les groupes après agrégation.', correct: true },
          { id: 'b', label: 'HAVING est plus rapide que WHERE pour filtrer une colonne indexée simple.', correct: false },
          { id: 'c', label: 'WHERE ne fonctionne que sur les nombres et HAVING sur le texte.', correct: false },
          { id: 'd', label: 'Il n’y a aucune différence en T-SQL.', correct: false },
        ],
      },
    ],
    M4: [
      {
        id: 'm4-q1',
        type: 'mcq',
        prompt: 'Pour lister TOUS les clients avec leur nombre de commandes (0 pour un client sans commande), quelle écriture est exacte ?',
        explanation: 'Avec LEFT JOIN, un client sans commande génère 1 ligne dont les colonnes Commandes sont NULL : COUNT(*) renverrait 1 à tort, alors que COUNT(cmd.CommandeID) ignore les NULL et renvoie 0.',
        sectionRef: '4.1.3',
        options: [
          { id: 'a', label: 'LEFT JOIN Commandes cmd ... avec COUNT(*)', correct: false },
          { id: 'b', label: 'LEFT JOIN Commandes cmd ... avec COUNT(cmd.CommandeID)', correct: true },
          { id: 'c', label: 'INNER JOIN Commandes cmd ... avec COUNT(cmd.CommandeID)', correct: false },
          { id: 'd', label: 'LEFT JOIN Commandes cmd ... WHERE cmd.DateCommande IS NOT NULL', correct: false },
        ],
      },
      {
        id: 'm4-q2',
        type: 'mcq',
        prompt: 'Dans une CTE récursive en T-SQL (SQL Server), quel opérateur relie le membre ancre au membre récursif, et faut-il écrire le mot-clé RECURSIVE ?',
        explanation: 'En T-SQL, on n’écrit JAMAIS le mot-clé RECURSIVE (contrairement à PostgreSQL), et l’opérateur reliant l’ancre à la partie récursive doit être UNION ALL.',
        sectionRef: '4.3.3',
        options: [
          { id: 'a', label: 'WITH RECURSIVE ... relié par UNION', correct: false },
          { id: 'b', label: 'WITH NomCTE AS (...) sans mot-clé RECURSIVE, relié par UNION ALL', correct: true },
          { id: 'c', label: 'WITH NomCTE AS (...) relié par INTERSECT', correct: false },
          { id: 'd', label: 'CREATE RECURSIVE VIEW ...', correct: false },
        ],
      },
      {
        id: 'm4-q3',
        type: 'matching',
        prompt: 'Reliez chaque fonction de fenêtrage à son comportement exact sur des ex-aequo ou décalages.',
        explanation: 'ROW_NUMBER numérote sans ex-aequo (1,2,3), RANK laisse un trou après ex-aequo (1,1,3), DENSE_RANK ne laisse aucun trou (1,1,2) et LAG lit la ligne précédente.',
        sectionRef: '4.5.3',
        pairs: [
          { leftId: 'rn', left: 'ROW_NUMBER()', rightId: 'r1', right: 'Numéro unique séquentiel (1, 2, 3) même en cas d’égalité' },
          { leftId: 'rk', left: 'RANK()', rightId: 'r2', right: 'Même rang aux ex-aequo avec saut ensuite (1, 1, 3)' },
          { leftId: 'dr', left: 'DENSE_RANK()', rightId: 'r3', right: 'Même rang aux ex-aequo sans saut (1, 1, 2)' },
          { leftId: 'lg', left: 'LAG(col, 1)', rightId: 'r4', right: 'Accède à la valeur de la ligne précédente dans la fenêtre' },
        ],
      },
      {
        id: 'm4-q4',
        type: 'mcq',
        prompt: 'Quelle différence distingue UNION de UNION ALL ?',
        explanation: 'UNION élimine les doublons (ce qui implique un tri/hachage coûteux), tandis que UNION ALL concatène directement tous les résultats sans déduplication.',
        sectionRef: '4.4.2',
        options: [
          { id: 'a', label: 'UNION ALL supprime les doublons alors que UNION les conserve.', correct: false },
          { id: 'b', label: 'UNION supprime les doublons (plus coûteux) alors que UNION ALL conserve toutes les lignes.', correct: true },
          { id: 'c', label: 'UNION ALL accepte des nombres de colonnes différents.', correct: false },
          { id: 'd', label: 'UNION ne fonctionne que sur deux tables identiques.', correct: false },
        ],
      },
    ],
    M5: [
      {
        id: 'm5-q1',
        type: 'sargability_antipattern',
        prompt: 'Analysez cette procédure stockée dynamique : respecte-t-elle les bonnes pratiques de sécurité et de nommage SQL Server ?',
        explanation: 'Double anti-pattern : (1) concaténer @Ville expose à l’injection SQL (utilisez sp_executesql avec paramètres typés) ; (2) le préfixe sp_ est réservé à master (préférez usp_).',
        sectionRef: '5.8.3',
        snippetSql: "CREATE PROCEDURE sp_RechercherClient @Ville NVARCHAR(100)\nAS\nBEGIN\n    DECLARE @sql NVARCHAR(MAX) = N'SELECT ClientID, Nom FROM Clients WHERE Ville = ''' + @Ville + N'''';\n    EXEC(@sql);\nEND;",
        verdict: 'antipattern',
        correctedSql: "CREATE PROCEDURE dbo.usp_RechercherClient @Ville NVARCHAR(100)\nAS\nBEGIN\n    DECLARE @sql NVARCHAR(MAX) = N'SELECT ClientID, Nom FROM dbo.Clients WHERE Ville = @VilleParam;';\n    EXEC sp_executesql @sql, N'@VilleParam NVARCHAR(100)', @VilleParam = @Ville;\nEND;",
      },
      {
        id: 'm5-q2',
        type: 'mcq',
        prompt: 'Dans un trigger DML AFTER INSERT sur SQL Server, quel piège classique faut-il absolument éviter ?',
        explanation: 'Un trigger s’exécute UNE fois par instruction DML (qui peut insérer 0, 1 ou 1 000 lignes), pas une fois par ligne ! Il faut joindre la table virtuelle inserted en mode ensembliste.',
        sectionRef: '5.7.3',
        options: [
          { id: 'a', label: 'Supposer que la table virtuelle inserted ne contient qu’une seule ligne (SELECT @id = ID FROM inserted).', correct: true },
          { id: 'b', label: 'Ajouter SET NOCOUNT ON au début du trigger.', correct: false },
          { id: 'c', label: 'Faire une jointure ensembliste avec inserted.', correct: false },
          { id: 'd', label: 'Lire la table deleted dans un trigger AFTER UPDATE.', correct: false },
        ],
      },
      {
        id: 'm5-q3',
        type: 'mcq',
        prompt: 'Quelle instruction moderne de gestion d’erreurs T-SQL permet de relancer exactement l’exception capturée dans un bloc CATCH ?',
        explanation: 'THROW; (sans argument dans un bloc CATCH) relance l’erreur d’origine avec son numéro et sa pile exacts, remplaçant avantageusement l’ancien RAISERROR.',
        sectionRef: '5.3.3',
        options: [
          { id: 'a', label: 'RAISE AGAIN;', correct: false },
          { id: 'b', label: 'THROW;', correct: true },
          { id: 'c', label: 'GOTO ERROR;', correct: false },
          { id: 'd', label: 'RETURN -1;', correct: false },
        ],
      },
      {
        id: 'm5-q4',
        type: 'mcq',
        prompt: 'Pourquoi une fonction table en ligne (Inline TVF) est-elle généralement bien plus performante qu’une fonction scalaire ou multi-instructions ?',
        explanation: 'Une Inline TVF (RETURN SELECT ...) est expansée par l’optimiseur comme une vue paramétrée directement dans le plan d’exécution principal.',
        sectionRef: '5.6.2',
        options: [
          { id: 'a', label: 'Elle est stockée uniquement dans tempdb.', correct: false },
          { id: 'b', label: 'L’optimiseur intègre (inline) sa requête directement dans le plan d’exécution global.', correct: true },
          { id: 'c', label: 'Elle désactive les verrous de lecture.', correct: false },
          { id: 'd', label: 'Elle pré-calcule ses résultats au démarrage du serveur.', correct: false },
        ],
      },
    ],
    M6: [
      {
        id: 'm6-q1',
        type: 'matching',
        prompt: 'Reliez chaque niveau d’isolation SQL Server à son comportement face aux lectures concurrentes.',
        explanation: 'READ COMMITTED bloque sur les verrous exclusifs actifs ; RCSI lit la dernière version validée dans tempdb sans bloquer ; SERIALIZABLE pose des verrous de plage contre les lectures fantômes.',
        sectionRef: '6.4.3',
        pairs: [
          { leftId: 'ru', left: 'READ UNCOMMITTED', rightId: 'r1', right: 'Autorise les lectures sales (Dirty Reads, non validées)' },
          { leftId: 'rc', left: 'READ COMMITTED (défaut)', rightId: 'r2', right: 'Empêche les Dirty Reads via verrous partagés bloquants' },
          { leftId: 'rcsi', left: 'READ COMMITTED SNAPSHOT (RCSI)', rightId: 'r3', right: 'Lectures cohérentes non bloquantes via versionnement tempdb' },
          { leftId: 'ser', left: 'SERIALIZABLE', rightId: 'r4', right: 'Verrous de plage (Range Locks) éliminant les Phantom Reads' },
        ],
      },
      {
        id: 'm6-q2',
        type: 'mcq',
        prompt: 'Lorsqu’un deadlock (interblocage) survient entre deux sessions SQL Server, que fait le moteur et quel numéro d’erreur reçoit la victime ?',
        explanation: 'Le moniteur de verrous détecte le cycle, choisit une transaction victime (la moins coûteuse à annuler), effectue son ROLLBACK et lui renvoie l’erreur 1205.',
        sectionRef: '6.3.3',
        options: [
          { id: 'a', label: 'Les deux sessions attendent indéfiniment jusqu’au redémarrage.', correct: false },
          { id: 'b', label: 'SQL Server annule la transaction victime et lui renvoie l’erreur 1205 (à réessayer côté applicatif).', correct: true },
          { id: 'c', label: 'SQL Server valide de force les deux transactions sans verrou.', correct: false },
          { id: 'd', label: 'La base passe en mode SINGLE_USER.', correct: false },
        ],
      },
      {
        id: 'm6-q3',
        type: 'matching',
        prompt: 'Associez chacune des 4 lettres ACID à sa définition exacte.',
        explanation: 'Atomicité (tout ou rien), Cohérence (respect de toutes les contraintes), Isolation (étanchéité entre transactions concurrentes) et Durabilité (survie après panne grâce au journal LDF).',
        sectionRef: '6.1.2',
        pairs: [
          { leftId: 'a', left: 'Atomicité', rightId: 'r1', right: 'La transaction s’exécute intégralement ou pas du tout' },
          { leftId: 'c', left: 'Cohérence', rightId: 'r2', right: 'La base passe d’un état valide à un autre état valide' },
          { leftId: 'i', left: 'Isolation', rightId: 'r3', right: 'Les transactions concurrentes n’interfèrent pas de façon incohérente' },
          { leftId: 'd', left: 'Durabilité', rightId: 'r4', right: 'Une transaction validée (COMMIT) survit à un crash système' },
        ],
      },
      {
        id: 'm6-q4',
        type: 'mcq',
        prompt: 'Dans un bloc CATCH après une erreur survenue au milieu d’une transaction, quelle vérification précède le ROLLBACK TRANSACTION ?',
        explanation: 'Vérifier IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION; garantit que l’on n’appelle ROLLBACK que si une transaction est effectivement ouverte.',
        sectionRef: '6.2.3',
        options: [
          { id: 'a', label: 'IF @@ROWCOUNT = 0', correct: false },
          { id: 'b', label: 'IF @@TRANCOUNT > 0', correct: true },
          { id: 'c', label: 'IF ERROR_STATE() = 0', correct: false },
          { id: 'd', label: 'IF XACT_ABORT = OFF', correct: false },
        ],
      },
    ],
    M7: [
      {
        id: 'm7-q1',
        type: 'sargability_antipattern',
        prompt: 'Ce filtre sur une colonne indexée DateCommande est-il SARGable (capable d’exploiter un Index Seek) ?',
        explanation: 'Envelopper DateCommande dans YEAR() empêche l’utilisation de l’ordre B-Tree de l’index et force un Index Scan complet. Utilisez toujours des bornes >= et <.',
        sectionRef: '7.6.1',
        snippetSql: "SELECT CommandeID, ClientID, DateCommande\nFROM dbo.Commandes\nWHERE YEAR(DateCommande) = 2025;",
        verdict: 'antipattern',
        correctedSql: "SELECT CommandeID, ClientID, DateCommande\nFROM dbo.Commandes\nWHERE DateCommande >= '2025-01-01'\n  AND DateCommande < '2026-01-01';",
      },
      {
        id: 'm7-q2',
        type: 'logical_order',
        prompt: 'Ordonnez la séquence exacte de restauration SQL Server pour revenir à un instant T après un sinistre en mode de récupération FULL.',
        explanation: 'Toute restauration intermédiaire (FULL puis DIFF) doit rester ouverte avec WITH NORECOVERY afin de pouvoir rejouer les journaux LOG jusqu’au dernier RESTORE LOG ... WITH RECOVERY.',
        sectionRef: '7.8.4',
        items: [
          { id: 's1', label: 'RESTORE DATABASE ... FROM sauvegarde complète (FULL) WITH NORECOVERY' },
          { id: 's2', label: 'RESTORE DATABASE ... FROM dernière sauvegarde différentielle (DIFF) WITH NORECOVERY' },
          { id: 's3', label: 'RESTORE LOG ... des journaux successifs intermédiaires WITH NORECOVERY' },
          { id: 's4', label: 'RESTORE LOG ... du dernier journal avec STOPAT et WITH RECOVERY' },
        ],
        expectedOrder: ['s1', 's2', 's3', 's4'],
      },
      {
        id: 'm7-q3',
        type: 'mcq',
        prompt: 'À quoi sert la clause INCLUDE (colA, colB) lors de la création d’un index non-cluster ?',
        explanation: 'INCLUDE embarque des colonnes non-clés au niveau feuille de l’index B-Tree pour couvrir la requête et éliminer les coûteux Key Lookups.',
        sectionRef: '7.2.3',
        options: [
          { id: 'a', label: 'À chiffrer les colonnes incluses sur le disque.', correct: false },
          { id: 'b', label: 'À créer un index couvrant au niveau feuille pour éviter les Key Lookups sans alourdir la clé de tri.', correct: true },
          { id: 'c', label: 'À transformer l’index en index Cluster.', correct: false },
          { id: 'd', label: 'À autoriser les valeurs NULL dans une clé primaire.', correct: false },
        ],
      },
      {
        id: 'm7-q4',
        type: 'mcq',
        prompt: 'Combien d’index Cluster (Clustered Index) une table SQL Server peut-elle posséder au maximum ?',
        explanation: 'Un seul ! L’index Cluster définit l’ordre physique/logique des lignes de la table elle-même (les feuilles du Cluster SONT les pages de données).',
        sectionRef: '7.1.2',
        options: [
          { id: 'a', label: 'Un seul par table.', correct: true },
          { id: 'b', label: 'Autant que de colonnes.', correct: false },
          { id: 'c', label: 'Jusqu’à 999 par table.', correct: false },
          { id: 'd', label: 'Deux : un croissant et un décroissant.', correct: false },
        ],
      },
    ],
    M8: [
      {
        id: 'm8-q1',
        type: 'mcq',
        prompt: 'Quelle paire de fonctions T-SQL distingue l’extraction d’une valeur scalaire JSON (ex: "Paris") de l’extraction d’un sous-objet ou tableau JSON ?',
        explanation: 'JSON_VALUE extrait une valeur scalaire (chaîne, nombre, booléen), tandis que JSON_QUERY extrait un objet {...} ou tableau [...] JSON valide.',
        sectionRef: '8.2.2',
        options: [
          { id: 'a', label: 'JSON_VALUE pour un scalaire, et JSON_QUERY pour un objet ou tableau JSON.', correct: true },
          { id: 'b', label: 'JSON_QUERY pour un scalaire, et JSON_VALUE pour un tableau JSON.', correct: false },
          { id: 'c', label: 'FOR JSON PATH pour lire un champ scalaire.', correct: false },
          { id: 'd', label: 'ISJSON pour projeter un tableau en lignes.', correct: false },
        ],
      },
      {
        id: 'm8-q2',
        type: 'mcq',
        prompt: 'Dans le modèle de sécurité DCL de SQL Server, quelle autorisation l’emporte lorsqu’un utilisateur reçoit à la fois un GRANT SELECT (via un rôle) et un DENY SELECT ?',
        explanation: 'DENY est prioritaire sur tout GRANT hérité d’un rôle (à l’exception de sysadmin). REVOKE quant à lui retire simplement une règle GRANT ou DENY existante.',
        sectionRef: '8.4.3',
        options: [
          { id: 'a', label: 'GRANT l’emporte toujours sur DENY.', correct: false },
          { id: 'b', label: 'DENY est prioritaire et bloque l’accès même si un rôle accorde GRANT.', correct: true },
          { id: 'c', label: 'La dernière commande exécutée écrase toutes les permissions des rôles.', correct: false },
          { id: 'd', label: 'SQL Server demande confirmation à l’exécution.', correct: false },
        ],
      },
      {
        id: 'm8-q3',
        type: 'mcq',
        prompt: 'Quelle clause T-SQL interroge nativement l’état passé d’une table temporelle (System-Versioned Temporal Table) au 1er janvier 2025 ?',
        explanation: 'FOR SYSTEM_TIME AS OF \'2025-01-01T00:00:00\' combine de façon transparente la table courante et sa table d’historique système.',
        sectionRef: '8.3.3',
        options: [
          { id: 'a', label: 'WHERE SYSTEM_DATE = \'2025-01-01\'', correct: false },
          { id: 'b', label: 'FOR SYSTEM_TIME AS OF \'2025-01-01T00:00:00\'', correct: true },
          { id: 'c', label: 'RESTORE TABLE AS OF \'2025-01-01\'', correct: false },
          { id: 'd', label: 'WITH HISTORY(\'2025-01-01\')', correct: false },
        ],
      },
      {
        id: 'm8-q4',
        type: 'mcq',
        prompt: 'Quel type d’index Columnstore ajouter sur une table transactionnelle OLTP existante pour accélérer les agrégations analytiques tout en conservant sa clé primaire B-Tree ?',
        explanation: 'Un NONCLUSTERED COLUMNSTORE INDEX (NCCI) cohabite avec la table OLTP B-Tree pour le HTAP (analytique temps réel sans perdre les recherches unitaires).',
        sectionRef: '8.7.2',
        options: [
          { id: 'a', label: 'CREATE NONCLUSTERED COLUMNSTORE INDEX', correct: true },
          { id: 'b', label: 'CREATE FULLTEXT INDEX', correct: false },
          { id: 'c', label: 'CREATE SPATIAL INDEX', correct: false },
          { id: 'd', label: 'CREATE XML INDEX', correct: false },
        ],
      },
    ],
  };
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  const vaultRoot = path.join(WORKSPACE_ROOT, 'SQL Server');
  const [boutiqueExercises, vaultExercises, projectExercises] = await Promise.all([
    parseExercises(),
    buildSqlLbdExercises(vaultRoot),
    buildSqlLbdProjects(vaultRoot),
  ]);
  const exercises = [...boutiqueExercises, ...MICRO_CHALLENGES, ...vaultExercises, ...projectExercises];
  const { modules, checklistFiles } = await parseCourseFromSommaire(exercises);
  const sections = new Set(modules.flatMap((mod) => mod.sections.map((sec) => `${mod.id}/${sec.id}`)));
  for (const exercise of exercises) {
    if (!sections.has(`${exercise.moduleId}/${exercise.sectionId}`)) {
      throw new Error(`Section introuvable pour ${exercise.id} : ${exercise.sectionId}.`);
    }
  }
  const coreIds = new Set(exercises.filter((exercise) => exercise.pedagogicalRole === 'core').map(({ id }) => id));
  for (const section of modules.flatMap((mod) => mod.sections)) {
    if (!section.exerciseIds.some((id) => coreIds.has(id))) {
      throw new Error(`Défi essentiel manquant pour §${section.id}.`);
    }
  }
  const { annexes, glossary, dockerNoteMd } = await parseAnnexes();
  const referencePaths = [
    'SOMMAIRE.md', ...modules.map((mod) => mod.readmePath),
    ...new Set(boutiqueExercises.map((exercise) => exercise.sourcePath)),
  ];
  const references = await Promise.all(referencePaths.map(async (filePath) => {
    const raw = await fs.readFile(path.join(COURSE_ROOT, filePath), 'utf8');
    return { id: filePath, filePath, title: raw.match(/^# (.+)$/m)?.[1] ?? filePath,
      contentMd: cleanMarkdown(raw), checklists: extractChecklists(raw, filePath) };
  }));
  const siblingCourses = await scanSiblingCourses();
  const quizBank = buildQuizBank();
  const csharpManifest = await buildCsharpManifest(path.join(WORKSPACE_ROOT, 'C#'));
  const csharpQuizBank = buildCsharpQuizBank(csharpManifest);

  const javascriptManifest = alignJavascriptGuidance(await buildVault30Manifest(path.join(WORKSPACE_ROOT, 'JavaScript'), {
    courseId: 'javascript', provider: 'js-browser-sandbox', title: 'JavaScript moderne',
    targetVersion: 'JavaScript moderne · Navigateur et Node.js',
    coreDurationLabel: '30 chapitres et cinq projets',
    fullDurationLabel: 'Tous les TP et projets',
    exerciseLanguage: 'javascript', starterExtensions: ['.js', '.mjs', '.cjs'],
    projectPrerequisites: ['M1', 'M2', 'M3', 'M4', 'M5'],
  }));
  const javascriptQuizBank = buildJavascriptQuizBank(javascriptManifest);

  const blazorManifest = await buildBlazorManifest(path.join(WORKSPACE_ROOT, 'Blazor'));
  const blazorQuizBank = buildBlazorQuizBank(blazorManifest);

  const ssisManifest = await buildSsisManifest(path.join(WORKSPACE_ROOT, 'SSIS'));
  const ssisQuizBank = buildSsisQuizBank();

  const immobilierManifest = await buildImmobilierManifest(path.join(WORKSPACE_ROOT, 'Immobilier'));
  const immobilierQuizBank = buildImmobilierQuizBank();

  const bourseEtfManifest = await buildBourseEtfManifest(path.join(WORKSPACE_ROOT, 'Bourse-ETF'));
  const bourseEtfQuizBank = buildBourseEtfQuizBank();

  const softwareArchitectManifest = await buildSoftwareArchitectManifest(path.join(WORKSPACE_ROOT, 'Software-Architect'));
  const softwareArchitectQuizBank = buildSoftwareArchitectQuizBank();
  const schopenhauerManifest = await buildSchopenhauerManifest(path.join(WORKSPACE_ROOT, 'L-Art-d-Avoir-Toujours-Raison'));
  const schopenhauerQuizBank = buildSchopenhauerQuizBank();
  const rhetorique60jManifest = await buildRhetorique60jManifest(path.join(WORKSPACE_ROOT, 'Maitrise-Rhetorique-60j'));
  const rhetorique60jQuizBank = buildRhetorique60jQuizBank();
  const repartieManifest = await buildRepartieManifest(path.join(WORKSPACE_ROOT, 'Avoir-de-la-Repartie'));
  const repartieQuizBank = buildRepartieQuizBank();
  const ayezLeDernierMotManifest = await buildAyezLeDernierMotManifest(path.join(WORKSPACE_ROOT, 'Ayez-le-Dernier-Mot'));
  const ayezLeDernierMotQuizBank = buildAyezLeDernierMotQuizBank();
  const criticalThinkingManifest = await buildCriticalThinkingManifest(path.join(WORKSPACE_ROOT, 'Critical-Thinking-Socratic'));
  const criticalThinkingQuizBank = buildCriticalThinkingQuizBank();
  const francais100jManifest = await buildFrancais100jManifest(path.join(WORKSPACE_ROOT, '100-Jours-Sans-Fautes'));
  const francais100jQuizBank = buildFrancais100jQuizBank();
  const anglaisChocManifest = await buildAnglaisChocManifest(path.join(WORKSPACE_ROOT, 'Anglais-Methode-Choc'));
  const anglaisChocQuizBank = buildAnglaisChocQuizBank();

  const totalSections = modules.reduce((acc, m) => acc + m.sections.length, 0);
  const totalSubsections = modules.reduce(
    (acc, m) => acc + m.sections.reduce((sAcc, s) => sAcc + s.subsections.length, 0),
    0
  );

  const manifest = {
    courseId: 'formation-ms-sql-server-tsql',
    provider: 'sql-tsql',
    title: 'Formation MS SQL Server & T-SQL',
    targetVersion: 'SQL Server 2022+ / 2025',
    coreDurationLabel: '~55–75 h (Parcours Cœur)',
    fullDurationLabel: '~70–95 h (Complétion 100 %)',
    maxTheoreticalXp: 11530 + MICRO_CHALLENGES.reduce((xp, exercise) => xp + exercise.xp, 0),
    counts: {
      modules: modules.length,
      directories: 9,
      sections: totalSections,
      subsections: totalSubsections,
      exercises: exercises.length,
      checklistFiles: checklistFiles.length,
      annexes: annexes.length,
      glossaryEntries: glossary.length,
    },
    modules,
    exercises,
    annexes,
    references,
    glossary,
    dockerNoteMd,
  };

  await fs.writeFile(path.join(OUT_DIR, 'course-manifest.json'), JSON.stringify(manifest, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'quiz-bank.json'), JSON.stringify(quizBank, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'sibling-courses.json'), JSON.stringify(siblingCourses, null, 2));

  await fs.writeFile(path.join(OUT_DIR, 'csharp-manifest.json'), JSON.stringify(csharpManifest, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'csharp-quiz-bank.json'), JSON.stringify(csharpQuizBank, null, 2));

  await fs.writeFile(path.join(OUT_DIR, 'javascript-manifest.json'), JSON.stringify(javascriptManifest, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'javascript-quiz-bank.json'), JSON.stringify(javascriptQuizBank, null, 2));

  await fs.writeFile(path.join(OUT_DIR, 'blazor-manifest.json'), JSON.stringify(blazorManifest, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'blazor-quiz-bank.json'), JSON.stringify(blazorQuizBank, null, 2));

  await fs.writeFile(path.join(OUT_DIR, 'ssis-manifest.json'), JSON.stringify(ssisManifest, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'ssis-quiz-bank.json'), JSON.stringify(ssisQuizBank, null, 2));

  await fs.writeFile(path.join(OUT_DIR, 'immobilier-manifest.json'), JSON.stringify(immobilierManifest, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'immobilier-quiz-bank.json'), JSON.stringify(immobilierQuizBank, null, 2));

  await fs.writeFile(path.join(OUT_DIR, 'bourse-etf-manifest.json'), JSON.stringify(bourseEtfManifest, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'bourse-etf-quiz-bank.json'), JSON.stringify(bourseEtfQuizBank, null, 2));

  await fs.writeFile(path.join(OUT_DIR, 'software-architect-manifest.json'), JSON.stringify(softwareArchitectManifest, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'software-architect-quiz-bank.json'), JSON.stringify(softwareArchitectQuizBank, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'schopenhauer-manifest.json'), JSON.stringify(schopenhauerManifest, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'schopenhauer-quiz-bank.json'), JSON.stringify(schopenhauerQuizBank, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'rhetorique-60j-manifest.json'), JSON.stringify(rhetorique60jManifest, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'rhetorique-60j-quiz-bank.json'), JSON.stringify(rhetorique60jQuizBank, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'repartie-manifest.json'), JSON.stringify(repartieManifest, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'repartie-quiz-bank.json'), JSON.stringify(repartieQuizBank, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'ayez-le-dernier-mot-manifest.json'), JSON.stringify(ayezLeDernierMotManifest, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'ayez-le-dernier-mot-quiz-bank.json'), JSON.stringify(ayezLeDernierMotQuizBank, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'critical-thinking-manifest.json'), JSON.stringify(criticalThinkingManifest, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'critical-thinking-quiz-bank.json'), JSON.stringify(criticalThinkingQuizBank, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'francais-100j-manifest.json'), JSON.stringify(francais100jManifest, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'francais-100j-quiz-bank.json'), JSON.stringify(francais100jQuizBank, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'anglais-methode-choc-manifest.json'), JSON.stringify(anglaisChocManifest, null, 2));
  await fs.writeFile(path.join(OUT_DIR, 'anglais-methode-choc-quiz-bank.json'), JSON.stringify(anglaisChocQuizBank, null, 2));

  console.log('[Ingest Anglais-Choc]', anglaisChocManifest.counts);
  console.log('[Ingest Français-100j]', francais100jManifest.counts);

  console.log('[Ingest Software Architect]', softwareArchitectManifest.counts);
  console.log('[Ingest Bourse-ETF]', bourseEtfManifest.counts);
  console.log('[Ingest Immobilier]', immobilierManifest.counts);
  console.log('[Ingest SSIS]', ssisManifest.counts);
  console.log('[Ingest Blazor]', blazorManifest.counts);
  console.log('[Ingest JavaScript]', javascriptManifest.counts);
  console.log('[Ingest T-SQL]', manifest.counts);
  console.log('[Ingest C#]', csharpManifest.counts);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
