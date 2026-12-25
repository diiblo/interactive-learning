import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { ADVENTURE_WORKS, allowedLocalRequest, checkAdventureWorksSelect, parseExecution, splitBatches } from './sql-policy.mjs';
import { compareResultSets, displayColumns, displayRows } from './sql-results.mjs';
import { FIXTURES, restrictAdventureWorksSession, restrictSession, withSession } from './sql-session.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../..');
const BOUTIQUE_SCRIPT_PATH = path.join(
  REPO_ROOT,
  'formation-ms-sql-server-tsql/09-annexes/B-base-exemple/boutique-creation.sql'
);

const manifest = JSON.parse(await fs.readFile(new URL('../src/generated/course-manifest.json', import.meta.url), 'utf8'));
const exercises = new Map(manifest.exercises.map((exercise) => [exercise.id, exercise]));
const app = express();
app.disable('x-powered-by');
app.use('/api/sql', (req, res, next) => {
  if (!allowedLocalRequest(req.get('Origin'))) {
    return res.status(403).json({ ok: false, error: 'Origine non autorisée.' });
  }
  if (req.method === 'POST' && !req.is('application/json')) {
    return res.status(415).json({ ok: false, error: 'Un corps JSON est attendu.' });
  }
  next();
});
app.use(express.json({ limit: '512kb' }));
app.get('/api/health', (_req, res) => res.json({ ok: true }));

let busy = false;
function exclusive(handler) {
  return async (req, res) => {
    if (busy) return res.status(409).json({ ok: false, error: 'Le pont SQL traite déjà une opération.' });
    busy = true;
    try {
      return await handler(req, res);
    } finally {
      busy = false;
    }
  };
}

const CONTAINER_NAME = process.env.MSSQL_CONTAINER || 'kind_feynman';

// Discover dynamic port & SA password from local Docker container if not explicitly provided via env
// shortcut: auto-inspects local Docker container when MSSQL_PORT/MSSQL_PASSWORD unset, set explicit env vars in remote prod
async function resolveSqlConfig(database = 'Boutique') {
  const host = process.env.MSSQL_HOST || 'localhost';
  let port = process.env.MSSQL_PORT ? Number(process.env.MSSQL_PORT) : null;
  let password = process.env.MSSQL_PASSWORD || null;
  const user = process.env.MSSQL_USER || 'sa';

  if (process.env.MSSQL_HOST || (process.env.MSSQL_USER && user !== 'sa')) {
    if (!password) throw new Error('MSSQL_PASSWORD est requis pour la connexion SQL explicite.');
  } else if (!port || !password) {
    try {
      const { stdout: statusOut } = await execFileAsync('docker', [
        'inspect',
        CONTAINER_NAME,
        '--format',
        '{{.State.Running}}|{{json .Config.Env}}',
      ], { timeout: 5000 });
      const separator = statusOut.indexOf('|');
      const runningStr = statusOut.slice(0, separator).trim();
      const envJson = statusOut.slice(separator + 1).trim();
      if (runningStr !== 'true') {
        await execFileAsync('docker', ['start', CONTAINER_NAME], { timeout: 8000 });
        await new Promise((r) => setTimeout(r, 2500));
      }
      if (!password && envJson) {
        const envs = JSON.parse(envJson);
        const pwEntry = envs.find(
          (e) => e.startsWith('MSSQL_SA_PASSWORD=') || e.startsWith('SA_PASSWORD=')
        );
        if (pwEntry) password = pwEntry.slice(pwEntry.indexOf('=') + 1);
      }
      if (!port) {
        const { stdout: portOut } = await execFileAsync('docker', [
          'port',
          CONTAINER_NAME,
          '1433/tcp',
        ], { timeout: 5000 });
        const match = portOut.match(/:(\d+)/);
        if (match) port = Number(match[1]);
      }
    } catch {
      throw new Error('Impossible de joindre le conteneur SQL Server configuré.');
    }
  }

  return {
    user,
    password: password || '',
    server: host,
    port: port || 1433,
    database,
    connectionTimeout: 6000,
    requestTimeout: 6000,
    options: {
      encrypt: true,
      trustServerCertificate: true,
      enableArithAbort: true,
    },
  };
}

function explainSqlError(number) {
  const hints = {
    156: 'Erreur de syntaxe T-SQL près d’un mot-clé (vérifiez l’ordre des clauses ou les parenthèses).',
    207: 'Nom de colonne introuvable : vérifiez l’orthographe dans l’explorateur de schéma (ou un alias utilisé trop tôt dans WHERE).',
    208: 'Table ou vue introuvable dans la base d’entraînement.',
    515: 'Insertion de NULL interdite sur une colonne déclarée NOT NULL.',
    547: 'Violation de contrainte d’intégrité (FOREIGN KEY ou CHECK) — l’opération briserait la cohérence des données.',
    2601: 'Doublon interdit par un index unique.',
    2627: 'Violation de contrainte UNIQUE ou PRIMARY KEY : cette valeur existe déjà.',
    8120: 'Colonne présente dans SELECT absente de GROUP BY et non enveloppée dans une fonction d’agrégation.',
  };
  return hints[number] || null;
}

async function resetTrainingDatabase() {
  const script = await fs.readFile(BOUTIQUE_SCRIPT_PATH, 'utf8');
  await withSession(await resolveSqlConfig('master'), async (session) => {
    for (const batch of splitBatches(script)) await session.request().batch(batch);
  });
}

class SqlOutputLimit extends Error {}

const SQL_OUTPUT_LIMITS = { rows: 10_000, bytes: 4 * 1024 * 1024 };
// The reporting steps compare multiple result sets covering the full order history.
const PROJECT_OUTPUT_LIMITS = { rows: 100_000, bytes: 12 * 1024 * 1024 };

async function runBatches(session, rawSql, limits = SQL_OUTPUT_LIMITS) {
  const messages = [];
  const sets = [];
  let rowsAffected = 0;
  let rowCount = 0;
  let outputSize = 0;
  let current;
  const batches = splitBatches(rawSql);
  if (!batches.length || batches.length > 30) throw new SqlOutputLimit('Saisissez entre 1 et 30 lots T-SQL.');
  const start = performance.now();

  for (const batch of batches) {
    const req = session.request();
    req.arrayRowMode = true;
    req.stream = true;
    let limitExceeded = false;
    let executionError;
    req.on('error', (error) => { executionError ??= error; });
    req.on('info', (info) => {
      if (info?.message && messages.length < 100) messages.push(info.message);
    });
    req.on('recordset', (metadata) => {
      current = { columns: displayColumns(metadata), rows: [] };
      sets.push(current);
    });
    req.on('row', (row) => {
      if (limitExceeded) return;
      const cells = Array.isArray(row) ? row : Object.values(row);
      outputSize += cells.reduce((size, cell) => size +
        (typeof cell === 'string' ? cell.length * 2 : Buffer.isBuffer(cell) ? cell.length * 4 : 16), 0);
      if (++rowCount <= limits.rows && outputSize <= limits.bytes) {
        current.rows.push(cells);
      } else {
        limitExceeded = true;
        req.cancel();
      }
    });
    const result = await req.batch(batch);
    if (limitExceeded) throw new SqlOutputLimit('Résultat trop volumineux. Réduisez le nombre de lignes ou de colonnes.');
    if (executionError) throw executionError;
    rowsAffected += (result.rowsAffected ?? []).reduce((total, count) => total + Math.max(0, count), 0);
  }

  return { sets, messages, rowsAffected, durationMs: Math.round(performance.now() - start) };
}

function publicResult(result) {
  const recordsets = result.sets.map(({ columns, rows }) =>
    ({ columns, rowCount: rows.length, rows: displayRows(columns, rows) }));
  const last = recordsets.at(-1) ?? { columns: [], rowCount: 0, rows: [] };
  return { ...last, recordsets, messages: result.messages, rowsAffected: result.rowsAffected, durationMs: result.durationMs };
}

const SORT_KEYS = {
  '3.5': [1], '3.6': [1], '3.10': [0], '3.11': [1], '4.9': [0, 3],
};

function compareOutputs(actual, expected, exercise) {
  if (actual.sets.length !== expected.sets.length) return {
    passed: false, reason: `Nombre de résultats attendu : ${expected.sets.length}, obtenu : ${actual.sets.length}.`,
  };
  if (!expected.sets.length && JSON.stringify(actual.messages) !== JSON.stringify(expected.messages)) {
    return { passed: false, reason: 'Les messages affichés diffèrent du résultat attendu.' };
  }
  if (exercise.id === '3.1' && (actual.sets[0]?.columns.map((name) => name.toLowerCase()).join(',') !== 'produit,prix')) {
    return { passed: false, reason: 'Renommez les deux colonnes Produit et Prix.' };
  }
  const keys = exercise.ordered ? SORT_KEYS[exercise.id] ?? [] : [];
  for (let index = 0; index < expected.sets.length; index++) {
    const result = actual.sets[index];
    const reference = expected.sets[index];
    const diff = compareResultSets(result, reference, exercise.sortKeysByResult?.[index] ?? keys);
    if (!diff.match) return {
      passed: false,
      reason: diff.orderMismatch ? 'Le tri des lignes ne correspond pas à l’énoncé.' :
        `Résultat ${index + 1} : ${result.rows.length} ligne(s) obtenue(s) pour ${reference.rows.length} attendue(s). Vérifiez aussi les colonnes et les valeurs.`,
      expected: { columns: reference.columns, rows: displayRows(reference.columns, reference.rows, 25), rowCount: reference.rows.length },
      diff: { ...diff, missingRows: displayRows(reference.columns, diff.missingRows, 5), extraRows: displayRows(result.columns, diff.extraRows, 5) },
    };
  }
  return { passed: true, reason: 'Résultats conformes au corrigé SQL Server.' };
}

const REQUIRED_CONSTRUCTIONS = {
  '5.1': [/\bDECLARE\s+@/i, /\bAVG\s*\(/i, /\bPRINT\b/i],
  '5.2': [/\bIF\b/i, /\bELSE\b/i, /\bCOUNT(?:_BIG)?\s*\(/i],
  '8.1': [/\bFOR\s+JSON\b/i],
  '8.2': [/\b(?:JSON_VALUE|OPENJSON)\s*\(/i],
  '8.3': [/\bOPENJSON\s*\(/i],
  '8.4': [/\bFOR\s+XML\b/i],
  '8.5': [/\bFOR\s+SYSTEM_TIME\s+AS\s+OF\b/i],
};

// Additional pedagogical requirements for specific exercises.
function checkExerciseRequirements(exerciseId, userSql) {
  const cleaned = userSql.replace(/--.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
  const required = REQUIRED_CONSTRUCTIONS[exerciseId] ?? [];
  if (required.some((pattern) => !pattern.test(cleaned))) {
    return 'Le résultat doit être produit avec les constructions demandées dans l’énoncé.';
  }
  if (exerciseId === '3.4') {
    if (!/\bEmployeID\s+IS\s+NULL\b/i.test(cleaned)) {
      return 'Pour tester l’absence de valeur sur EmployeID, utilisez explicitement "EmployeID IS NULL" (et non "= NULL").';
    }
  }
  if (exerciseId === '4.8') {
    if (!/\bWITH\b/i.test(cleaned) || !/\bUNION\s+ALL\b/i.test(cleaned)) {
      return 'Ce défi requiert une CTE récursive construite avec "WITH ... AS (... UNION ALL ...)".';
    }
  }
  if (exerciseId === '4.9' || exerciseId === '4.10') {
    if (!/\bOVER\s*\(/i.test(cleaned)) {
      return 'Ce défi requiert l’utilisation d’une fonction de fenêtrage avec la clause OVER (...).';
    }
  }
  if (exerciseId === '7.3') {
    if (/\bYEAR\s*\(\s*(?:\w+\.)?DateCommande\s*\)/i.test(cleaned)) {
      return 'Prédicat non-SARGable : supprimez YEAR(DateCommande) et filtrez par intervalle de dates (>= et <).';
    }
    if (!/>=/.test(cleaned) || !/</.test(cleaned)) {
      return 'Utilisez un intervalle SARGable avec >= \'2025-01-01\' et < \'2026-01-01\'.';
    }
  }
  return null;
}

async function adventureWorksAvailable(session) {
  const { recordset } = await session.request().query(`
    SELECT 1 AS available FROM sys.databases
    WHERE name = N'${ADVENTURE_WORKS}' AND state = 0 AND HAS_DBACCESS(name) = 1;
  `);
  return Boolean(recordset[0]?.available);
}

app.get('/api/sql/status', async (_req, res) => {
  if (busy) return res.status(409).json({ ok: false, error: 'Une opération SQL est en cours.' });
  try {
    const config = await resolveSqlConfig('master');
    const status = await withSession(config, async (session) => {
      const { recordset } = await session.request().query(`
        SELECT @@VERSION AS version, DB_ID(N'Boutique') AS trainingDb;
      `);
      let tablesReady = false;
      if (recordset[0]?.trainingDb) {
        try {
          const tables = await session.request().query(`
            SELECT COUNT(*) AS tableCount FROM Boutique.sys.tables t
            JOIN Boutique.sys.schemas s ON s.schema_id = t.schema_id AND s.name = 'dbo'
            WHERE t.name IN ('Categories','Produits','Clients','Employes','Commandes','LignesCommande');
          `);
          tablesReady = tables.recordset[0]?.tableCount === 6;
        } catch {
          // A server can be reachable while the training database is being recreated.
        }
      }
      return {
        connected: true, tablesReady, adventureWorksReady: await adventureWorksAvailable(session),
        version: recordset[0]?.version.split('\n')[0],
      };
    });
    res.json({ ...status, container: CONTAINER_NAME, host: config.server, port: config.port, database: 'Boutique' });
  } catch {
    res.json({ connected: false, error: 'Base SQL d’entraînement indisponible.' });
  }
});

app.get('/api/sql/schema', exclusive(async (_req, res) => {
  try {
    const tables = await withSession(await resolveSqlConfig(), async (pool) => {
      await pool.request().batch(FIXTURES);
      await restrictSession(pool, 'readonly');
      const colsRes = await pool.request().query(`
        SELECT
          t.name AS tableName,
          c.column_id AS colOrder,
          c.name AS columnName,
          UPPER(tp.name) + CASE
            WHEN tp.name IN ('nvarchar','nchar','varchar','char') THEN '(' + CASE WHEN c.max_length = -1 THEN 'MAX' WHEN tp.name LIKE 'n%' THEN CAST(c.max_length/2 AS VARCHAR(10)) ELSE CAST(c.max_length AS VARCHAR(10)) END + ')'
            WHEN tp.name IN ('decimal','numeric') THEN '(' + CAST(c.precision AS VARCHAR(10)) + ',' + CAST(c.scale AS VARCHAR(10)) + ')'
            ELSE ''
          END AS dataType,
          c.is_nullable AS isNullable,
          CAST(CASE WHEN pk.column_id IS NOT NULL THEN 1 ELSE 0 END AS BIT) AS isPrimaryKey,
          fk.refTable AS foreignKeyTable
        FROM sys.tables t
        JOIN sys.columns c ON c.object_id = t.object_id
        JOIN sys.types tp ON tp.user_type_id = c.user_type_id
        LEFT JOIN (
          SELECT ic.object_id, ic.column_id
          FROM sys.indexes i
          JOIN sys.index_columns ic ON ic.object_id = i.object_id AND ic.index_id = i.index_id
          WHERE i.is_primary_key = 1
        ) pk ON pk.object_id = c.object_id AND pk.column_id = c.column_id
        LEFT JOIN (
          SELECT fkc.parent_object_id, fkc.parent_column_id, STRING_AGG(rt.name, N', ') AS refTable
          FROM sys.foreign_key_columns fkc
          JOIN sys.tables rt ON rt.object_id = fkc.referenced_object_id
          GROUP BY fkc.parent_object_id, fkc.parent_column_id
        ) fk ON fk.parent_object_id = c.object_id AND fk.parent_column_id = c.column_id
        WHERE t.schema_id = SCHEMA_ID('dbo') AND t.name IN ('Categories','Produits','Clients','Employes','Commandes','LignesCommande')
        ORDER BY t.name, c.column_id;
      `);

      const tableNames = ['Categories', 'Produits', 'Clients', 'Employes', 'Commandes', 'LignesCommande'];
      const tables = [];

      for (const name of tableNames) {
        const cols = colsRes.recordset.filter((r) => r.tableName === name);
        if (!cols.length) continue;
        const countQ = await pool.request().query(`SELECT COUNT(*) AS cnt FROM dbo.[${name}];`);
        const sampleQ = await pool.request().query(`SELECT TOP (5) * FROM dbo.[${name}];`);
        tables.push({
          name,
          rowCount: countQ.recordset[0]?.cnt ?? 0,
          columns: cols,
          sampleRows: sampleQ.recordset,
        });
      }

      return tables;
    });
    res.json({ ok: true, tables });
  } catch {
    res.status(503).json({ ok: false, error: 'Le schéma de la base SQL d’entraînement est indisponible.' });
  }
}));

app.post('/api/sql/reset', exclusive(async (_req, res) => {
  try {
    await resetTrainingDatabase();
    res.json({ ok: true, message: 'Base SQL d’entraînement réinitialisée.' });
  } catch {
    res.status(503).json({ ok: false, error: 'Réinitialisation de la base SQL d’entraînement impossible.' });
  }
}));

app.post('/api/sql/execute', exclusive(async (req, res) => {
  let execution;
  try {
    execution = parseExecution(req.body, exercises);
  } catch (error) {
    return res.status(400).json({ ok: false, error: error.message });
  }
  const { exercise, mode, userSql, database } = execution;
  const { id: exerciseId, readOnly } = exercise;
  const adventureWorksQuery = database === ADVENTURE_WORKS;

  try {
    if (adventureWorksQuery) {
      if (mode === 'validate' && checkAdventureWorksSelect(exercise.solutionSql)) {
        return res.json({ ok: false, mode, adventureWorksUnavailable: true });
      }
      const available = await withSession(await resolveSqlConfig('master'), adventureWorksAvailable);
      if (!available) return res.json({ ok: false, mode, adventureWorksUnavailable: true });

      const result = await withSession(await resolveSqlConfig(database), async (session) => {
        await restrictAdventureWorksSession(session);
        const limits = exercise.source === 'fil-rouge' ? PROJECT_OUTPUT_LIMITS : SQL_OUTPUT_LIMITS;
        const outputs = await runBatches(session, userSql, limits);
        const actual = publicResult(outputs);
        if (mode === 'run') return { ok: true, mode, actual };
        const expected = await runBatches(session, exercise.solutionSql, limits);
        return { ok: true, mode, actual, ...compareOutputs(outputs, expected, exercise) };
      });
      return res.json(result);
    }

    // Mutating exercises start from the course data so previous attempts cannot pass a new submission.
    if (mode === 'validate' && !readOnly) await resetTrainingDatabase();
    const config = await resolveSqlConfig();
    const result = await withSession(config, async (session) => {
      await session.request().batch(FIXTURES);
      if (exerciseId === '8.5') {
        await session.request().batch(`
          IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.Produits') AND name = 'ValidFrom')
          BEGIN
            ALTER TABLE dbo.Produits ADD
              ValidFrom DATETIME2 GENERATED ALWAYS AS ROW START HIDDEN CONSTRAINT DF_Prod_ValidFrom DEFAULT '2024-01-01T00:00:00',
              ValidTo DATETIME2 GENERATED ALWAYS AS ROW END HIDDEN CONSTRAINT DF_Prod_ValidTo DEFAULT '9999-12-31T23:59:59.9999999',
              PERIOD FOR SYSTEM_TIME (ValidFrom, ValidTo);
            ALTER TABLE dbo.Produits SET (SYSTEM_VERSIONING = ON (HISTORY_TABLE = dbo.ProduitsHistorique));
          END
        `);
      }
      await restrictSession(session, readOnly ? 'readonly' : 'write');

      const expected = mode === 'validate' && readOnly ? await runBatches(session, exercise.solutionSql) : null;
      const before = !readOnly && mode === 'validate' ? await readValidationBaseline(session, exerciseId) : null;
      const outputs = await runBatches(session, userSql);
      const actual = publicResult(outputs);
      if (mode === 'run') return { ok: true, mode, actual };

      const requirementError = checkExerciseRequirements(exerciseId, userSql);
      if (requirementError) return { ok: true, mode, passed: false, reason: requirementError, actual };
      const { recordset } = await session.request().query('SELECT @@TRANCOUNT AS openTransactions;');
      if (recordset[0]?.openTransactions !== 0) {
        return { ok: true, mode, passed: false, reason: 'Terminez la transaction avant de valider le défi.', actual };
      }
      if (expected) return { ok: true, mode, actual, ...compareOutputs(outputs, expected, exercise) };

      const { ok, reason } = await verifyMutationOrProgrammaticChallenge(session, exerciseId, userSql, actual, before);
      return { ok: true, mode, actual, passed: ok, reason };
    });
    res.json(result);
  } catch (err) {
    const number = err.number || err.originalError?.info?.number || null;
    const lineNumber = err.lineNumber || err.originalError?.info?.lineNumber || null;
    if (adventureWorksQuery && (['ELOGIN', 'ESOCKET', 'ENOTOPEN'].includes(err.code) || number === 51000 || number === 4060)) {
      return res.json({ ok: false, mode, adventureWorksUnavailable: true });
    }
    if (err instanceof SqlOutputLimit) return res.status(422).json({ ok: false, error: err.message });
    if (err.code === 'ETIMEOUT') return res.status(504).json({ ok: false, error: 'Le délai d’exécution SQL est dépassé.' });
    if (number === null) {
      return res.status(503).json({ ok: false, error: 'Le pont SQL ne peut pas terminer cette opération.' });
    }
    const hint = exerciseId === '2.7' && number === 547
      ? 'La contrainte bloque la suppression directe de la commande 7. Supprimez ses lignes avant la commande.'
      : explainSqlError(number);
    return res.json({ ok: false, sqlError: { number, lineNumber, message: err.message, hint } });
  }
}));

const TRACKED_PRODUCTS = new Set(['2.5', '2.6', '6.1', '6.3', '6.4']);

async function readValidationBaseline(session, id) {
  if (!TRACKED_PRODUCTS.has(id)) return null;
  const { recordset } = await session.request().query(
    'SELECT ProduitID, CategorieID, PrixUnitaire, Stock FROM dbo.Produits ORDER BY ProduitID;'
  );
  return recordset;
}

async function verifyMutationOrProgrammaticChallenge(pool, exerciseId, userSql, actual, before) {
  const q = async (s) => (await pool.request().query(s)).recordset;

  const verdict = (ok, expected) => ({ ok, reason: ok ? 'Critères du défi vérifiés sur SQL Server.' : expected });
  const sqlCode = userSql.replace(/--.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
  const checkProducts = async (changed) => {
    const after = await readValidationBaseline(pool, exerciseId);
    return before.length === after.length && before.every((row, i) => {
      const expected = { ...row, ...changed(row) };
      return Object.keys(expected).every((key) => expected[key] === after[i][key]);
    });
  };

  switch (exerciseId) {
    case '2.1': {
      const r = await q(`
        SELECT c.name, c.is_identity, c.is_nullable,
          dc.definition AS defaultValue,
          (SELECT COUNT(*) FROM sys.indexes i
           JOIN sys.index_columns ic ON i.object_id = ic.object_id AND i.index_id = ic.index_id
           WHERE i.object_id = c.object_id AND i.is_unique = 1 AND ic.column_id = c.column_id
             AND ic.key_ordinal = 1 AND NOT EXISTS (
               SELECT 1 FROM sys.index_columns other WHERE other.object_id = i.object_id
                 AND other.index_id = i.index_id AND other.key_ordinal > 1
             )) AS uniqueKey,
          (SELECT COUNT(*) FROM sys.indexes i
           JOIN sys.index_columns ic ON i.object_id = ic.object_id AND i.index_id = ic.index_id
           WHERE i.object_id = c.object_id AND i.is_primary_key = 1 AND ic.column_id = c.column_id
             AND ic.key_ordinal = 1) AS primaryKey
        FROM sys.columns c LEFT JOIN sys.default_constraints dc ON dc.object_id = c.default_object_id
        WHERE c.object_id = OBJECT_ID('dbo.Fournisseurs', 'U');`);
      return verdict(r.some((c) => c.is_identity && c.primaryKey && c.uniqueKey) &&
        r.some((c) => c.name === 'Nom' && !c.is_nullable) &&
        r.some((c) => c.name === 'Email' && c.uniqueKey) &&
        r.some((c) => c.name === 'Pays' && /'France'/i.test(c.defaultValue)),
        'Vérifiez la clé primaire auto-incrémentée, le nom obligatoire, l’email unique et le pays par défaut.');
    }
    case '2.2': {
      const r = await q(`SELECT COUNT(*) AS c FROM sys.columns c
        JOIN sys.default_constraints d ON d.object_id = c.default_object_id
        WHERE c.object_id = OBJECT_ID('dbo.Produits') AND c.name = 'DateAjout'
          AND TYPE_NAME(c.user_type_id) = 'date' AND
          (d.definition LIKE '%GETDATE(%' OR d.definition LIKE '%SYSDATETIME(%' OR d.definition LIKE '%CURRENT_TIMESTAMP%');`);
      return verdict(r[0]?.c === 1, 'Ajoutez DateAjout de type DATE avec la date du jour par défaut.');
    }
    case '2.3': {
      const r = await q(`SELECT COUNT(*) AS c FROM dbo.Clients WHERE Nom = N'Rousseau' AND Prenom = N'Amélie'
        AND Email = N'amelie.rousseau@email.fr' AND Ville = N'Rennes';`);
      return verdict(r[0]?.c === 1, 'La fiche d’Amélie Rousseau à Rennes est absente ou incomplète.');
    }
    case '2.4': {
      const r = await q(`SELECT COUNT(*) AS c FROM dbo.Produits WHERE CategorieID = 2 AND (
        (NomProduit = N'Surligneur (lot de 4)' AND PrixUnitaire = 6.90 AND Stock = 90) OR
        (NomProduit = N'Agenda 2026' AND PrixUnitaire = 14.90 AND Stock = 40));`);
      return verdict(r[0]?.c === 2 && actual.rowsAffected === 2 && (sqlCode.match(/\bINSERT\b/gi) ?? []).length === 1,
        'Insérez les deux produits demandés, avec leurs prix et stocks, dans une seule instruction.');
    }
    case '2.5':
      return verdict(await checkProducts((row) => row.ProduitID === 3 ? { PrixUnitaire: 17.90 } : {}),
        'Seul le prix de la souris doit passer à 17,90 €.');
    case '2.6':
      return verdict(await checkProducts((row) => row.CategorieID === 1 ?
        { PrixUnitaire: Math.round(row.PrixUnitaire * 110) / 100 } : {}),
        'Tous les prix de la catégorie Informatique doivent augmenter de 10 %, avec les autres prix conservés.');
    case '2.7': {
      const r = await q(`SELECT
        (SELECT COUNT(*) FROM dbo.Commandes WHERE CommandeID = 7) AS target,
        (SELECT COUNT(*) FROM dbo.Commandes) AS orders,
        (SELECT COUNT(*) FROM dbo.LignesCommande) AS details;`);
      return verdict(r[0]?.target === 0 && r[0]?.orders === 11 && r[0]?.details === 23,
        'Supprimez uniquement la commande 7 et sa ligne.');
    }
    case '5.4': {
      if (!(await q("SELECT OBJECT_ID('dbo.v_DetailCommandes', 'V') AS id;"))[0]?.id) {
        return verdict(false, 'Créez la vue dbo.v_DetailCommandes.');
      }
      const reference = await runBatches(pool, `SELECT cmd.CommandeID, cl.Nom + ' ' + cl.Prenom AS Client, p.NomProduit,
        l.Quantite, l.Quantite * l.PrixUnitaire AS MontantLigne
        FROM dbo.LignesCommande l JOIN dbo.Commandes cmd ON cmd.CommandeID = l.CommandeID
        JOIN dbo.Clients cl ON cl.ClientID = cmd.ClientID JOIN dbo.Produits p ON p.ProduitID = l.ProduitID;`);
      const result = await runBatches(pool, 'SELECT * FROM dbo.v_DetailCommandes;');
      const referenceSet = reference.sets[0];
      return verdict(compareResultSets(result.sets[0], referenceSet, []).match,
        'La vue doit retourner les détails de toutes les lignes de commande.');
    }
    case '5.5': {
      if (!(await q("SELECT OBJECT_ID('dbo.usp_CommandesParClient', 'P') AS id;"))[0]?.id) {
        return verdict(false, 'Créez la procédure dbo.usp_CommandesParClient.');
      }
      for (const client of [1, 2]) {
        const result = await runBatches(pool, `EXEC dbo.usp_CommandesParClient @ClientID = ${client};`);
        const reference = await runBatches(pool, `SELECT CommandeID, DateCommande, Statut FROM dbo.Commandes WHERE ClientID = ${client};`);
        if (result.sets.length !== 1 || !compareResultSets(result.sets[0], reference.sets[0], []).match) {
          return verdict(false, 'La procédure doit retourner les commandes du client passé en paramètre.');
        }
      }
      return verdict(true);
    }
    case '5.6': {
      if (!(await q("SELECT OBJECT_ID('dbo.usp_TotalCommande', 'P') AS id;"))[0]?.id) {
        return verdict(false, 'Créez la procédure dbo.usp_TotalCommande.');
      }
      const rows = await q(`
        DECLARE @total decimal(12,2);
        EXEC dbo.usp_TotalCommande @CommandeID = 1, @Total = @total OUTPUT;
        SELECT @total AS total, SUM(Quantite * PrixUnitaire) AS expected FROM dbo.LignesCommande WHERE CommandeID = 1;`);
      return verdict(rows.at(-1)?.total === rows.at(-1)?.expected && rows.at(-1)?.expected != null,
        'La procédure doit transmettre le montant calculé via le paramètre OUTPUT.');
    }
    case '5.7': {
      if (!(await q("SELECT OBJECT_ID('dbo.fn_MontantLigne', 'FN') AS id;"))[0]?.id) {
        return verdict(false, 'Créez la fonction scalaire dbo.fn_MontantLigne.');
      }
      const r = await q('SELECT dbo.fn_MontantLigne(3, 19.90) AS a, dbo.fn_MontantLigne(4, 2.50) AS b;');
      return verdict(r[0]?.a === 59.70 && r[0]?.b === 10, 'La fonction doit multiplier quantité et prix.');
    }
    case '5.8': {
      if (!(await q("SELECT OBJECT_ID('dbo.fn_ProduitsParCategorie', 'IF') AS id;"))[0]?.id) {
        return verdict(false, 'Créez la fonction table en ligne dbo.fn_ProduitsParCategorie.');
      }
      for (const category of [1, 2]) {
        const result = await runBatches(pool, `SELECT * FROM dbo.fn_ProduitsParCategorie(${category});`);
        const reference = await runBatches(pool, `SELECT ProduitID, NomProduit, PrixUnitaire FROM dbo.Produits WHERE CategorieID = ${category};`);
        if (!compareResultSets(result.sets[0], reference.sets[0], []).match) {
          return verdict(false, 'La fonction doit retourner les produits de la catégorie reçue en paramètre.');
        }
      }
      return verdict(true);
    }
    case '5.9': {
      const trigger = await q(`SELECT COUNT(*) AS c FROM sys.triggers WHERE name = 'trg_MajStock'
        AND parent_id = OBJECT_ID('dbo.LignesCommande') AND is_disabled = 0 AND is_instead_of_trigger = 0;`);
      if (!trigger[0]?.c) return verdict(false, 'Créez le déclencheur AFTER INSERT demandé sur LignesCommande.');
      const r = await q(`
        BEGIN TRANSACTION;
        DECLARE @stock int = (SELECT Stock FROM dbo.Produits WHERE ProduitID = 3);
        INSERT INTO dbo.LignesCommande (CommandeID, ProduitID, Quantite, PrixUnitaire) VALUES (5, 3, 2, 19.90);
        SELECT @stock - Stock AS delta FROM dbo.Produits WHERE ProduitID = 3;
        ROLLBACK TRANSACTION;`);
      return verdict(r.at(-1)?.delta === 2, 'Après insertion, le stock doit diminuer de la quantité commandée.');
    }
    case '8.6': {
      const r = await q(`SELECT COUNT(*) AS c FROM sys.indexes WHERE object_id = OBJECT_ID('dbo.LignesCommande') AND type_desc = 'NONCLUSTERED COLUMNSTORE';`);
      return r[0]?.c >= 1
        ? { ok: true, reason: 'Index NONCLUSTERED COLUMNSTORE créé sur LignesCommande.' }
        : { ok: false, reason: 'Aucun index COLUMNSTORE détecté sur LignesCommande.' };
    }
    case '8.7': {
      const r = await q(`
        SELECT p.permission_name, p.state
        FROM sys.database_permissions p
        JOIN sys.database_principals dp ON dp.principal_id = p.grantee_principal_id
        WHERE dp.name = 'analyste' AND p.class = 1 AND p.minor_id = 0 AND p.major_id = OBJECT_ID('dbo.Produits');`);
      return verdict(r.some((row) => row.permission_name === 'DELETE' && row.state === 'D') &&
        r.every((row) => row.permission_name !== 'SELECT') &&
        /\bGRANT\s+SELECT\b/i.test(sqlCode) && /\bREVOKE\s+SELECT\b/i.test(sqlCode),
        'Vérifiez GRANT puis REVOKE pour SELECT et le refus explicite de DELETE sur Produits.');
    }
    case '8.8': {
      const r = await q(`
        SELECT COUNT(DISTINCT p.major_id) AS c
        FROM sys.database_role_members rm
        JOIN sys.database_permissions p ON p.grantee_principal_id = rm.role_principal_id
        WHERE rm.role_principal_id = DATABASE_PRINCIPAL_ID('lecteurs_catalogue')
          AND rm.member_principal_id = DATABASE_PRINCIPAL_ID('analyste')
          AND p.class = 1 AND p.minor_id = 0 AND p.permission_name = 'SELECT' AND p.state IN ('G', 'W')
          AND p.major_id IN (OBJECT_ID('dbo.Produits'), OBJECT_ID('dbo.Categories'));`);
      return verdict(r[0]?.c === 2, 'Ajoutez analyste au rôle et accordez au rôle la lecture des deux tables demandées.');
    }
    case '5.10':
      return verdict(/\bBEGIN\s+TRY\b/i.test(sqlCode) && /\bBEGIN\s+CATCH\b/i.test(sqlCode) &&
        /\bERROR_(?:MESSAGE|NUMBER)\s*\(/i.test(sqlCode) && actual.messages.length > 0,
        'Provoquez la violation de prix et affichez les informations SQL Server depuis CATCH.');
    case '6.1':
      return verdict(/\bCOMMIT\b/i.test(sqlCode) &&
        await checkProducts((row) => row.ProduitID === 1 ? { Stock: row.Stock + 10 } : {}),
        'Le stock du seul produit 1 doit augmenter de 10 après COMMIT.');
    case '6.2': {
      const counts = actual.recordsets.map(({ rows, columns }) => rows[0]?.[columns[0]]);
      const restored = await q('SELECT COUNT(*) AS c FROM dbo.Clients;');
      return verdict(counts.includes(0) && counts.at(-1) === 10 && restored[0]?.c === 10 &&
        /\bROLLBACK\b/i.test(sqlCode), 'Affichez 0 client dans la transaction puis 10 après ROLLBACK.');
    }
    case '6.3': {
      const line = await q('SELECT COUNT(*) AS c FROM dbo.LignesCommande WHERE CommandeID = 5 AND ProduitID = 3 AND Quantite = 2;');
      return verdict(line[0]?.c === 1 && /\bBEGIN\s+TRAN/i.test(sqlCode) && /\bCOMMIT\b/i.test(sqlCode) &&
        await checkProducts((row) => row.ProduitID === 3 ? { Stock: row.Stock - 2 } : {}),
        'Une transaction doit créer la ligne attendue et réduire de 2 le stock du produit 3.');
    }
    case '6.4':
      return verdict(/\bSAVE\s+TRAN/i.test(sqlCode) && /\bROLLBACK\s+TRAN/i.test(sqlCode) &&
        await checkProducts((row) => row.ProduitID === 1 ? { Stock: row.Stock + 5 } : {}),
        'Conservez la première mise à jour et annulez la seconde avec le point de sauvegarde.');
    case '7.1':
    case '7.2':
    case '7.4': {
      const rows = await q(`
        SELECT t.name AS tableName, i.index_id, c.name AS columnName, ic.key_ordinal, ic.is_included_column
        FROM sys.indexes i JOIN sys.tables t ON t.object_id = i.object_id
        JOIN sys.index_columns ic ON ic.object_id = i.object_id AND ic.index_id = i.index_id
        JOIN sys.columns c ON c.object_id = t.object_id AND c.column_id = ic.column_id
        WHERE t.schema_id = SCHEMA_ID('dbo') AND t.name IN ('Commandes', 'Produits') AND i.type = 2 AND i.is_disabled = 0;`);
      const table = exerciseId === '7.1' ? 'Commandes' : 'Produits';
      const firstKey = exerciseId === '7.1' ? 'ClientID' : 'CategorieID';
      const ok = rows.some((first) => {
        if (first.tableName !== table || first.key_ordinal !== 1 || first.columnName !== firstKey) return false;
        const columns = rows.filter((entry) => entry.tableName === table && entry.index_id === first.index_id);
        if (exerciseId === '7.2') return columns.some((c) => c.key_ordinal === 2 && c.columnName === 'PrixUnitaire');
        if (exerciseId === '7.4') return ['NomProduit', 'PrixUnitaire'].every((name) =>
          columns.some((c) => c.is_included_column && c.columnName === name));
        return true;
      });
      return verdict(ok, 'L’index doit avoir les colonnes clés demandées dans le bon ordre et les colonnes incluses requises.');
    }
    default:
      return { ok: false, reason: 'Aucun critère automatique n’est disponible pour ce défi.' };
  }
}

const DIST_DIR = path.resolve(__dirname, '../dist');
if (process.env.SERVE_STATIC === 'true') {
  app.use(express.static(DIST_DIR));
  app.get(/^(?!\/api(?:\/|$)).*/, (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.use((error, _req, res, next) => {
  if (res.headersSent) return next(error);
  const status = error.status === 413 ? 413 : error.status === 400 ? 400 : 500;
  const messages = { 400: 'Corps JSON invalide.', 413: 'Requête trop volumineuse.', 500: 'Erreur du pont SQL.' };
  res.status(status).json({ ok: false, error: messages[status] });
});

export { app, checkExerciseRequirements, compareOutputs, runBatches, splitBatches, verifyMutationOrProgrammaticChallenge };

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || process.env.API_PORT || 3001);
  const host = process.env.API_HOST || '127.0.0.1';
  app.listen(port, host, () => console.log(`[SQL Bridge API] http://${host}:${port}`));
}
