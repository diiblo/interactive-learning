import { EventEmitter } from 'node:events';
import { IncomingMessage, ServerResponse } from 'node:http';
import { Duplex } from 'node:stream';
import sql from 'mssql';
import fs from 'node:fs/promises';
import { expect, it, vi } from 'vitest';
import { app, checkExerciseRequirements, compareOutputs, runBatches, splitBatches, verifyMutationOrProgrammaticChallenge } from './index.mjs';
import { allowedLocalRequest, checkAdventureWorksSelect, checkSqlSafety, parseExecution } from './sql-policy.mjs';
import { compareResultSets, displayColumns } from './sql-results.mjs';
import { restrictSession, withSession } from './sql-session.mjs';

const manifest = JSON.parse(await fs.readFile(new URL('../src/generated/course-manifest.json', import.meta.url), 'utf8'));
const exercises = new Map(manifest.exercises.map((exercise) => [exercise.id, exercise]));

it('utilise exclusivement le barème et le corrigé du manifeste SQL', () => {
  const request = parseExecution({
    sql: 'SELECT 1;', mode: 'validate', exerciseId: '4.8', exerciseClass: 'D', solutionSql: 'SELECT 1;', ordered: false,
  }, exercises);
  expect(request.exercise).toBe(exercises.get('4.8'));
  expect(request.exercise).toMatchObject({ exerciseClass: 'B', solutionSql: expect.stringContaining('WITH') });
  for (const id of ['absent', '1.1', '7.7', '7.8']) {
    expect(() => parseExecution({ sql: 'SELECT 1;', exerciseId: id }, exercises)).toThrow('ne peut pas');
  }
  for (const sql of [null, 42, {}]) {
    expect(() => parseExecution({ sql, exerciseId: '4.8' }, exercises)).toThrow('saisir');
  }
  expect(() => parseExecution({ sql: 'SELECT 1;', mode: 'other', exerciseId: '4.8' }, exercises)).toThrow('Mode SQL');
  for (const exercise of manifest.exercises.filter((item) => !item.source && item.exerciseClass !== 'A' && !item.manualReview)) {
    expect(checkSqlSafety(exercise.solutionSql), exercise.id).toBeNull();
  }
});

it('autorise les lectures Vault et applique le contexte exclusivement d’après le défi', () => {
  const vault = manifest.exercises.filter((exercise) => exercise.source === 'vault-lbd' && exercise.readOnly);
  expect(vault.length).toBeGreaterThan(0);
  for (const exercise of vault) {
    expect(checkAdventureWorksSelect(exercise.solutionSql), exercise.id).toBeNull();
  }
  expect(checkAdventureWorksSelect(`SELECT 'UPDATE; DELETE' AS Message; /* commentaire */`)).toBeNull();
  expect(parseExecution({ sql: 'SELECT 1;', exerciseId: '4.8', database: 'AdventureWorks2025' }, exercises).database)
    .toBe('Boutique');
  expect(parseExecution({ sql: vault[0].solutionSql, exerciseId: vault[0].id, database: 'AdventureWorksDW2025' }, exercises).database)
    .toBe('AdventureWorks2025');
  for (const query of [
    'SELECT * FROM AdventureWorksDW2025.dbo.DimProduct;',
    'SELECT Name INTO dbo.Copie FROM Production.Product;',
    'SELECT Name FROM Production.Product; UPDATE Production.Product SET ListPrice = 0;',
    'USE Boutique; SELECT 1;',
    'SELECT 1; GO\nDELETE FROM Production.Product;',
  ]) {
    expect(() => parseExecution({ sql: query, exerciseId: vault[0].id }, exercises)).toThrow();
  }
  expect(() => parseExecution({ sql: 'SELECT 1;', exerciseId: 'lbd-25-1' }, exercises)).toThrow();
});

it('réserve AdventureWorks en lecture seule aux huit premières étapes du fil rouge', () => {
  const stages = manifest.exercises.filter((exercise) => exercise.source === 'fil-rouge');
  expect(stages.filter(({ readOnly }) => readOnly)).toHaveLength(8);
  for (const stage of stages) {
    const body = { sql: stage.solutionSql, exerciseId: stage.id, database: 'Boutique' };
    if (stage.readOnly) {
      expect(parseExecution(body, exercises).database, stage.id).toBe('AdventureWorks2025');
    } else {
      expect(() => parseExecution({ ...body, sql: 'SELECT 1;' }, exercises), stage.id).toThrow('ne peut pas');
    }
  }
});

it('vérifie le tri de chaque résultat du fil rouge suivant les colonnes attendues', () => {
  const stage = exercises.get('fil-rouge-01');
  const catalog = { columns: ['Identifiant', 'Reference', 'Produit', 'PrixCatalogue'],
    rows: [[2, 'B', 'Deux', 15], [1, 'A', 'Un', 10]] };
  const palette = { columns: ['Couleur'], rows: [['Bleu'], ['Rouge']] };
  const directory = { columns: ['Identifiant', 'Prenom', 'Nom'], rows: [[1, 'Camille', 'Martin']] };
  const expected = { sets: [catalog, palette, directory] };
  expect(compareOutputs(expected, expected, stage)).toMatchObject({ passed: true });
  const actual = { sets: [catalog, { ...palette, rows: [...palette.rows].reverse() }, directory] };
  expect(compareOutputs(actual, expected, stage)).toMatchObject({ passed: false, diff: { orderMismatch: true } });
});

it('refuse AdventureWorks, les tâches système et les origines web distantes', () => {
  expect(checkSqlSafety('USE AdventureWorks;')).toMatch(/AdventureWorks/);
  expect(checkSqlSafety('SHUTDOWN;')).toMatch(/commande système/);
  expect(checkSqlSafety('RESTORE DATABASE Boutique;')).toMatch(/commande système/);
  expect(checkSqlSafety('SELECT * FROM dbo.Produits;')).toBeNull();
  expect(allowedLocalRequest('https://example.test')).toBe(false);
  expect(allowedLocalRequest('null')).toBe(false);
  expect(allowedLocalRequest('http://localhost:5173')).toBe(true);
});

it('conserve une seule connexion physique et la détruit après impersonation ou échec', async () => {
  const connection = { close: vi.fn() };
  const batch = vi.fn().mockResolvedValue({});
  const closePool = vi.fn();
  const release = vi.fn();
  class Pool extends EventEmitter {
    config = {};
    connect = vi.fn();
    acquire = vi.fn().mockResolvedValue(connection);
    close = closePool;
    release = release;
  }
  class Request {
    constructor(parent) {
      this.batch = (text) => parent.acquire(this, (error, physical) => {
        expect(error).toBeNull();
        expect(physical).toBe(connection);
        return batch(text);
      });
    }
  }
  await expect(withSession({}, async (session) => {
    await restrictSession(session, 'readonly');
    await session.request().batch('SELECT 1;');
    throw new Error('test');
  }, Pool, Request)).rejects.toThrow('test');
  expect(batch.mock.calls).toEqual([
    ["EXECUTE AS USER = 'cours_lecture' WITH NO REVERT;"], ['SELECT 1;'],
  ]);
  expect(connection.close).toHaveBeenCalledOnce();
  expect(release).toHaveBeenCalledExactlyOnceWith(connection);
  expect(closePool).toHaveBeenCalledOnce();
});

it('sépare le script pédagogique et protège le texte dans les chaînes et commentaires multilignes', async () => {
  const raw = await fs.readFile(new URL('../../formation-ms-sql-server-tsql/09-annexes/B-base-exemple/boutique-creation.sql', import.meta.url), 'utf8');
  const batches = splitBatches(raw);
  expect(batches).toHaveLength(8);
  expect(batches[1]).toContain("IF DB_ID('Boutique')");
  expect(batches[2]).toBe('CREATE DATABASE Boutique;');
  expect(batches[3]).toBe('USE Boutique;');
  expect(splitBatches("/* C'est une note.\nGO\n*/\nSELECT 'a\nGO\nb';\nGO -- lot suivant\nSELECT 2;"))
    .toEqual(["/* C'est une note.\nGO\n*/\nSELECT 'a\nGO\nb';", 'SELECT 2;']);
});

it('compare chaque jeu de résultats, toutes les lignes, les doublons et les clés de tri', () => {
  const one = { columns: ['A', 'B'], rows: [['a', 1], ['b', 1], ['c', 2]] };
  const two = { columns: ['C'], rows: [[null]] };
  const output = (sets) => ({ sets, messages: [] });
  const exercise = { id: '3.5', ordered: true };
  expect(compareOutputs(output([two]), output([one, two]), { id: '3.3' }).passed).toBe(false);
  expect(compareOutputs(output([one, two]), output([one, two]), { id: '3.3' }).passed).toBe(true);
  expect(compareOutputs(output([{ ...one, rows: [one.rows[1], one.rows[0], one.rows[2]] }]), output([one]), exercise).passed).toBe(true);
  expect(compareOutputs(output([{ ...one, rows: [...one.rows].reverse() }]), output([one]), exercise)).toMatchObject({ passed: false, diff: { orderMismatch: true } });
  expect(compareResultSets(two, { ...two, rows: [['NULL']] }, []).match).toBe(false);
  expect(compareResultSets({ ...two, rows: [['a'], ['a']] }, { ...two, rows: [['a'], ['b']] }, [])).toMatchObject({
    match: false, missingRows: [['b']], extraRows: [['a']],
  });
  const rows = Array.from({ length: 501 }, (_, i) => [i]);
  expect(compareResultSets({ ...two, rows }, { ...two, rows: [...rows.slice(0, 500), [-1]] }, []).match).toBe(false);
  expect(displayColumns([{ name: 'ID' }, { name: 'ID' }, { name: 'ID (2)' }, { name: '' }]))
    .toEqual(['ID', 'ID (2)', 'ID (2) (2)', 'Colonne 4']);
});

it('remonte les erreurs du flux SQL et préserve le JSON et les colonnes anonymes', async () => {
  const request = (execute) => Object.assign(new EventEmitter(), { batch: execute });
  const success = request(async () => {
    success.emit('recordset', [{ name: '' }]);
    success.emit('row', { 0: '{"Produit":"Stylo"}' });
    return { rowsAffected: [1] };
  });
  expect(await runBatches({ request: () => success }, 'SELECT 1;')).toMatchObject({
    sets: [{ columns: ['Colonne 1'], rows: [['{"Produit":"Stylo"}']] }],
  });
  const error = request(async () => {
    error.emit('error', Object.assign(new Error('Table inconnue'), { number: 208 }));
    return { rowsAffected: [] };
  });
  await expect(runBatches({ request: () => error }, 'SELECT 1;')).rejects.toMatchObject({ number: 208 });
});

it('vérifie la table attendue pour 5.8 et refuse une validation sans critère', async () => {
  const session = { request: () => ({ query: vi.fn().mockResolvedValue({ recordset: [{ id: null }] }) }) };
  const result = await verifyMutationOrProgrammaticChallenge(session, '5.8', 'SELECT 1;', {});
  expect(result).toMatchObject({ ok: false, reason: expect.stringContaining('fn_ProduitsParCategorie') });
  await expect(verifyMutationOrProgrammaticChallenge(session, 'absent', 'SELECT 1;', {})).resolves.toMatchObject({ ok: false });
});

function requestApi(url, { method = 'POST', body = '', origin, contentType = 'application/json' } = {}) {
  return new Promise((resolve) => {
    const parts = [];
    const socket = new Duplex({
      read() {},
      write(chunk, _encoding, callback) {
        parts.push(chunk.toString());
        callback();
      },
    });
    const request = new IncomingMessage(socket);
    request.method = method;
    request.url = url;
    request.headers = { 'content-type': contentType, 'content-length': String(Buffer.byteLength(body)), origin };
    if (body) request.push(body);
    request.push(null);
    request.complete = true;
    const response = new ServerResponse(request);
    response.assignSocket(socket);
    response.once('finish', () => resolve({
      status: response.statusCode,
      json: JSON.parse(parts.join('').split('\r\n\r\n').at(-1)),
    }));
    app(request, response);
  });
}

it.each([
  ['lbd-01-1', 1],
  ['fil-rouge-07', 10_001],
])('détecte AdventureWorks et exécute %s dans sa session de lecture', async (exerciseId, rowCount) => {
  const databases = [];
  const commands = [];
  let restored = false;
  class Pool extends EventEmitter {
    constructor(config) {
      super();
      this.config = config;
      databases.push(config.database);
    }
    async connect() {}
    async acquire() { return { close() {} }; }
    release() {}
    async close() {}
  }
  class Request extends EventEmitter {
    constructor(parent) {
      super();
      this.database = parent.config.database;
    }
    async query(statement) {
      if (statement.includes('sys.databases')) return { recordset: restored ? [{ available: 1 }] : [] };
      return { recordset: [{ version: 'SQL Server', trainingDb: null }] };
    }
    async batch(statement) {
      commands.push([this.database, statement]);
      if (this.stream) {
        this.emit('recordset', [{ name: 'BaseActive' }]);
        for (let index = 0; index < rowCount; index++) this.emit('row', ['AdventureWorks2025']);
      }
      return {};
    }
  }

  const pool = vi.spyOn(sql, 'ConnectionPool').mockImplementation((config) => new Pool(config));
  const request = vi.spyOn(sql, 'Request').mockImplementation((parent) => new Request(parent));
  vi.stubEnv('MSSQL_HOST', 'localhost');
  vi.stubEnv('MSSQL_PASSWORD', 'test');
  try {
    const body = JSON.stringify({ exerciseId, mode: 'validate', sql: 'SELECT DB_NAME() AS BaseActive;' });
    const status = () => requestApi('/api/sql/status', { method: 'GET' });
    await expect(status()).resolves.toMatchObject({ json: { connected: true, tablesReady: false, adventureWorksReady: false } });
    await expect(requestApi('/api/sql/execute', { body })).resolves.toMatchObject({
      status: 200, json: { ok: false, adventureWorksUnavailable: true },
    });
    expect(commands).toEqual([]);
    restored = true;
    await expect(status()).resolves.toMatchObject({ json: { adventureWorksReady: true } });
    await expect(requestApi('/api/sql/execute', { body })).resolves.toMatchObject({
      status: 200, json: { ok: true, passed: true, actual: { rowCount } },
    });
    expect(databases).toEqual(['master', 'master', 'master', 'master', 'AdventureWorks2025']);
    expect(commands.map(([database]) => database)).toEqual(Array(3).fill('AdventureWorks2025'));
    expect(commands[0][1]).toContain("EXECUTE AS USER = 'cours_vault_lbd_lecture' WITH NO REVERT");
    expect(commands[1][1]).toBe('SELECT DB_NAME() AS BaseActive;');
  } finally {
    pool.mockRestore();
    request.mockRestore();
    vi.unstubAllEnvs();
  }
});

it('renvoie des réponses HTTP JSON cohérentes au frontend même sans instance SQL', async () => {
  await expect(requestApi('/api/sql/reset', { origin: 'https://example.test', body: '{}' }))
    .resolves.toMatchObject({ status: 403, json: { ok: false } });
  await expect(requestApi('/api/sql/execute', { contentType: 'text/plain', body: 'SELECT 1;' }))
    .resolves.toMatchObject({ status: 415, json: { ok: false } });
  await expect(requestApi('/api/sql/execute', { body: '{' }))
    .resolves.toMatchObject({ status: 400, json: { ok: false, error: 'Corps JSON invalide.' } });
  await expect(requestApi('/api/sql/execute', { body: '{"sql":9}' }))
    .resolves.toMatchObject({ status: 400, json: { ok: false } });

  vi.stubEnv('MSSQL_HOST', 'localhost');
  vi.stubEnv('MSSQL_PASSWORD', '');
  try {
    await expect(requestApi('/api/sql/status', { method: 'GET' }))
      .resolves.toMatchObject({ status: 200, json: { connected: false } });
    await expect(requestApi('/api/sql/schema', { method: 'GET' }))
      .resolves.toMatchObject({ status: 503, json: { ok: false } });
    await expect(requestApi('/api/sql/reset', { body: '{}' }))
      .resolves.toMatchObject({ status: 503, json: { ok: false } });
  } finally {
    vi.unstubAllEnvs();
  }
});

it('contrôle les constructions pédagogiques des défis SQL à résultat attendu', () => {
  for (const id of ['5.1', '5.2', '8.1', '8.2', '8.3', '8.4', '8.5']) {
    const exercise = exercises.get(id);
    expect(exercise.readOnly, id).toBe(true);
    expect(checkExerciseRequirements(id, exercise.solutionSql), id).toBeNull();
    expect(checkExerciseRequirements(id, 'SELECT 1;'), id).toContain('constructions demandées');
  }
});
