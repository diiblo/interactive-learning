import { afterEach, describe, expect, it, vi } from 'vitest';
import { createInitialProgress, loadProgress, parseProgress, saveProgress, SQL_COURSE_ID, STORAGE_KEY } from './gamification';

afterEach(() => vi.unstubAllGlobals());

describe('Progression isolée par parcours', () => {
  it('reprend la sauvegarde T-SQL historique et conserve quatre progressions indépendantes', () => {
    const { learningNotes: _, ...initial } = createInitialProgress();
    const legacy = { ...initial, completedSubsections: ['1.1.1', '3.5.3'], streakDays: 4 };
    const storage = new Map([[STORAGE_KEY, JSON.stringify(legacy)]]);
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
    });

    expect(loadProgress(SQL_COURSE_ID)).toEqual({ ...legacy, learningNotes: {} });
    expect(loadProgress('csharp')).toEqual(createInitialProgress());
    expect(loadProgress('javascript')).toEqual(createInitialProgress());
    const csharp = {
      ...createInitialProgress(), completedSubsections: ['1.1.1'],
      exerciseProgress: { 'CS-AT-01.1': { completed: true, xpEarned: 35, usedHintPenalty: false, lastCode: 'Console.WriteLine("Bienvenue");' } },
    };
    csharp.learningNotes['CS-AT-01.1'] = {
      note: 'Vérifier le format de sortie', updatedAt: '2026-12-20T09:00:00.000Z',
      title: 'Afficher une carte de bienvenue', moduleId: 'M1',
    };
    saveProgress(csharp, 'csharp');
    const exported = JSON.stringify({ ...loadProgress('csharp'), courseId: 'csharp' });
    expect(parseProgress(exported, 'csharp').learningNotes).toEqual(csharp.learningNotes);
    expect(loadProgress(SQL_COURSE_ID).learningNotes).toEqual({});
    const sql = { ...loadProgress(SQL_COURSE_ID), completedChecklistFiles: ['module-01.md'] };
    saveProgress(sql, SQL_COURSE_ID);
    const javascript = {
      ...createInitialProgress(), completedSubsections: ['1.1.1'], streakDays: 2,
      exerciseProgress: { 'CH01-TP01': { completed: true, xpEarned: 35, usedHintPenalty: false, lastCode: 'console.log("Bonjour");' } },
    };
    saveProgress(javascript, 'javascript');
    expect(loadProgress('javascript')).toEqual(javascript);
    expect(storage.has('elearning_progress_v1:javascript')).toBe(true);
    expect(() => parseProgress(JSON.stringify({ ...javascript, courseId: 'javascript' }), 'csharp')).toThrow('autre parcours');

    const blazor = {
      ...createInitialProgress(),
      exerciseProgress: { 'CH01-TP01': { completed: true, xpEarned: 28, usedHintPenalty: true, lastCode: 'Requête puis réponse HTTP' } },
    };
    saveProgress(blazor, 'blazor');
    expect(loadProgress('blazor')).toEqual(blazor);
    expect(loadProgress('javascript')).toEqual(javascript);
    expect(() => parseProgress(JSON.stringify({ ...blazor, courseId: 'blazor' }), 'javascript')).toThrow('autre parcours');
    expect(loadProgress('csharp')).toEqual(csharp);
    expect(loadProgress(SQL_COURSE_ID)).toEqual(sql);
    expect(storage.get(STORAGE_KEY)).toBe(JSON.stringify(legacy));

    saveProgress(createInitialProgress(), 'javascript');
    expect(loadProgress('csharp')).toEqual(csharp);
    expect(loadProgress('javascript')).toEqual(createInitialProgress());
    expect(loadProgress('blazor')).toEqual(blazor);
    expect(loadProgress(SQL_COURSE_ID)).toEqual(sql);

    const ssis = {
      ...createInitialProgress(),
      exerciseProgress: { 'SSIS-AT-01-01': { completed: true, xpEarned: 40, usedHintPenalty: false, lastCode: 'SELECT COUNT(*) FROM stg.Clients;' } },
    };
    saveProgress(ssis, 'ssis');
    expect(loadProgress('ssis')).toEqual(ssis);
    expect(() => parseProgress(JSON.stringify({ ...ssis, courseId: 'ssis' }), 'blazor')).toThrow('autre parcours');

    const immobilier = {
      ...createInitialProgress(),
      exerciseProgress: { 'IMMO-AT-01-01': { completed: true, xpEarned: 45, usedHintPenalty: false, lastCode: 'Camille achète à Limoges (4,2 ans).' } },
    };
    saveProgress(immobilier, 'immobilier');
    expect(loadProgress('immobilier')).toEqual(immobilier);
    expect(() => parseProgress(JSON.stringify({ ...immobilier, courseId: 'immobilier' }), 'ssis')).toThrow('autre parcours');

    const etf = {
      ...createInitialProgress(),
      exerciseProgress: { 'ETF-AT-01-01': { completed: true, xpEarned: 45, usedHintPenalty: false, lastCode: 'Sarah atteint ~77 394 € en 20 ans.' } },
    };
    saveProgress(etf, 'bourse-etf');
    expect(loadProgress('bourse-etf')).toEqual(etf);
    expect(() => parseProgress(JSON.stringify({ ...etf, courseId: 'bourse-etf' }), 'immobilier')).toThrow('autre parcours');

    const arch = {
      ...createInitialProgress(),
      exerciseProgress: { 'ARCH-AT-01-01': { completed: true, xpEarned: 50, usedHintPenalty: false, lastCode: 'Business vs Technical séparés.' } },
    };
    saveProgress(arch, 'software-architect');
    expect(loadProgress('software-architect')).toEqual(arch);
    expect(() => parseProgress(JSON.stringify({ ...arch, courseId: 'software-architect' }), 'bourse-etf')).toThrow('autre parcours');

    const dialectique = { ...createInitialProgress(), exerciseProgress: { 'SCHOP-AT-01-01': { completed: true, xpEarned: 50, usedHintPenalty: false, lastCode: 'Thèse et parade.' } } };
    saveProgress(dialectique, 'schopenhauer');
    expect(loadProgress('schopenhauer')).toEqual(dialectique);
    expect(() => parseProgress(JSON.stringify({ ...dialectique, courseId: 'schopenhauer' }), 'software-architect')).toThrow('autre parcours');

    const rhetorique = { ...createInitialProgress(), exerciseProgress: { 'RHET-AT-01-01': { completed: true, xpEarned: 50, usedHintPenalty: false, lastCode: 'Écoute et réponse.' } } };
    saveProgress(rhetorique, 'rhetorique-60j');
    expect(loadProgress('rhetorique-60j')).toEqual(rhetorique);
    expect(() => parseProgress(JSON.stringify({ ...rhetorique, courseId: 'rhetorique-60j' }), 'repartie')).toThrow('autre parcours');

    const repartie = { ...createInitialProgress(), exerciseProgress: { 'REP-AT-01-01': { completed: true, xpEarned: 50, usedHintPenalty: false, lastCode: 'Contexte et réponse.' } } };
    saveProgress(repartie, 'repartie');
    expect(loadProgress('repartie')).toEqual(repartie);
    expect(() => parseProgress(JSON.stringify({ ...repartie, courseId: 'repartie' }), 'schopenhauer')).toThrow('autre parcours');

    const eloquence = { ...createInitialProgress(), exerciseProgress: { 'ELOQ-AT-01-01': { completed: true, xpEarned: 50, usedHintPenalty: false, lastCode: 'Thèse et réplique.' } } };
    saveProgress(eloquence, 'ayez-le-dernier-mot');
    expect(loadProgress('ayez-le-dernier-mot')).toEqual(eloquence);
    expect(() => parseProgress(JSON.stringify({ ...eloquence, courseId: 'ayez-le-dernier-mot' }), 'schopenhauer')).toThrow('autre parcours');

    const criticalThinking = { ...createInitialProgress(), exerciseProgress: { 'CRIT-AT-01-01': { completed: true, xpEarned: 50, usedHintPenalty: false, lastCode: 'Analyse des preuves.' } } };
    saveProgress(criticalThinking, 'critical-thinking');
    expect(loadProgress('critical-thinking')).toEqual(criticalThinking);
    expect(() => parseProgress(JSON.stringify({ ...criticalThinking, courseId: 'critical-thinking' }), 'schopenhauer')).toThrow('autre parcours');
  });
});

it('importe les exports du bon cours, accepte le format SQL historique et rejette les structures invalides', () => {
  const valid = { ...createInitialProgress(), courseId: 'csharp', hintedExerciseIds: ['CS-AT-01.1'] };
  const { courseId: _, ...expected } = valid;
  expect(parseProgress(JSON.stringify(valid), 'csharp')).toEqual(expected);
  expect(() => parseProgress(JSON.stringify(valid), SQL_COURSE_ID)).toThrow('autre parcours');
  expect(parseProgress('{"version":1,"completedSubsections":["1.1.1","1.1.1"]}', SQL_COURSE_ID).completedSubsections)
    .toEqual(['1.1.1']);
  expect(() => parseProgress('{"version":1}', 'csharp')).toThrow('autre parcours');
  for (const fields of [
    { completedSubsections: null }, { checkedChecklistIds: '1' }, { mode: 'other' },
    { exerciseProgress: { '3.2': { xpEarned: 40 } } }, { quizAttempts: { M1: null } },
    { hintedExerciseIds: '3.2' }, { learningNotes: [] },
    { learningNotes: { '1.1': { note: 'test', title: 'Défi', moduleId: 'M1', updatedAt: 'hier' } } },
  ]) {
    expect(() => parseProgress(JSON.stringify({ version: 1, ...fields }), SQL_COURSE_ID)).toThrow('invalides');
  }
});

it('évite qu’une progression locale corrompue rende le parcours inutilisable', () => {
  vi.stubGlobal('localStorage', { getItem: () => '{"version":1,"quizAttempts":null}' });
  expect(loadProgress()).toEqual(createInitialProgress());
});
