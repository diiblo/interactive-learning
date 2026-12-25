import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import blazorManifest from '../generated/blazor-manifest.json';
import blazorQuizBank from '../generated/blazor-quiz-bank.json';
import ssisManifest from '../generated/ssis-manifest.json';
import ssisQuizBank from '../generated/ssis-quiz-bank.json';
import immobilierManifest from '../generated/immobilier-manifest.json';
import immobilierQuizBank from '../generated/immobilier-quiz-bank.json';
import bourseEtfManifest from '../generated/bourse-etf-manifest.json';
import bourseEtfQuizBank from '../generated/bourse-etf-quiz-bank.json';
import softwareArchitectManifest from '../generated/software-architect-manifest.json';
import softwareArchitectQuizBank from '../generated/software-architect-quiz-bank.json';
import rhetoriqueManifest from '../generated/rhetorique-60j-manifest.json';
import rhetoriqueQuizBank from '../generated/rhetorique-60j-quiz-bank.json';
import repartieManifest from '../generated/repartie-manifest.json';
import repartieQuizBank from '../generated/repartie-quiz-bank.json';
import schopenhauerManifest from '../generated/schopenhauer-manifest.json';
import schopenhauerQuizBank from '../generated/schopenhauer-quiz-bank.json';
import eloquenceManifest from '../generated/ayez-le-dernier-mot-manifest.json';
import eloquenceQuizBank from '../generated/ayez-le-dernier-mot-quiz-bank.json';
import criticalThinkingManifest from '../generated/critical-thinking-manifest.json';
import criticalThinkingQuizBank from '../generated/critical-thinking-quiz-bank.json';
import francais100jManifest from '../generated/francais-100j-manifest.json';
import francais100jQuizBank from '../generated/francais-100j-quiz-bank.json';
import anglaisChocManifest from '../generated/anglais-methode-choc-manifest.json';
import anglaisChocQuizBank from '../generated/anglais-methode-choc-quiz-bank.json';
import sqlManifest from '../generated/course-manifest.json';
import javascriptManifest from '../generated/javascript-manifest.json';
import javascriptQuizBank from '../generated/javascript-quiz-bank.json';
import csharpManifest from '../generated/csharp-manifest.json';
import sqlQuizBank from '../generated/quiz-bank.json';
import csharpQuizBank from '../generated/csharp-quiz-bank.json';
import type { CourseManifest, QuizQuestion } from './types';
import { isBonusSqlExercise } from './types';
import { createWikiResolver } from './wikilinks';
import { MarkdownRenderer, WikiNavigation } from '../components/MarkdownRenderer';
import { QuizRunner } from '../components/QuizRunner';
import { ANGLAIS_CHOC_RANKS, AYEZ_LE_DERNIER_MOT_RANKS, CRITICAL_THINKING_RANKS, FRANCAIS_100J_RANKS, BOURSE_ETF_RANKS, canAccessExercise, canAccessSection, createInitialProgress, evaluateBadges, getCurrentRank, IMMOBILIER_RANKS, JAVASCRIPT_RANKS, SOFTWARE_ARCHITECT_RANKS, SCHOPENHAUER_RANKS, REPARTIE_RANKS, RHETORIQUE_60J_RANKS, SSIS_RANKS, xpRules } from './gamification';

const courses = [
  { manifest: sqlManifest as unknown as CourseManifest, quizzes: sqlQuizBank as Record<string, QuizQuestion[]> },
  { manifest: csharpManifest as unknown as CourseManifest, quizzes: csharpQuizBank as Record<string, QuizQuestion[]> },
  { manifest: javascriptManifest as unknown as CourseManifest, quizzes: javascriptQuizBank as Record<string, QuizQuestion[]> },
  { manifest: blazorManifest as unknown as CourseManifest, quizzes: blazorQuizBank as Record<string, QuizQuestion[]> },
  { manifest: ssisManifest as unknown as CourseManifest, quizzes: ssisQuizBank as Record<string, QuizQuestion[]> },
  { manifest: immobilierManifest as unknown as CourseManifest, quizzes: immobilierQuizBank as Record<string, QuizQuestion[]> },
  { manifest: bourseEtfManifest as unknown as CourseManifest, quizzes: bourseEtfQuizBank as Record<string, QuizQuestion[]> },
  { manifest: softwareArchitectManifest as unknown as CourseManifest, quizzes: softwareArchitectQuizBank as Record<string, QuizQuestion[]> },
  { manifest: rhetoriqueManifest as unknown as CourseManifest, quizzes: rhetoriqueQuizBank as Record<string, QuizQuestion[]> },
  { manifest: repartieManifest as unknown as CourseManifest, quizzes: repartieQuizBank as Record<string, QuizQuestion[]> },
  { manifest: schopenhauerManifest as unknown as CourseManifest, quizzes: schopenhauerQuizBank as Record<string, QuizQuestion[]> },
  { manifest: eloquenceManifest as unknown as CourseManifest, quizzes: eloquenceQuizBank as Record<string, QuizQuestion[]> },
  { manifest: criticalThinkingManifest as unknown as CourseManifest, quizzes: criticalThinkingQuizBank as Record<string, QuizQuestion[]> },
  { manifest: francais100jManifest as unknown as CourseManifest, quizzes: francais100jQuizBank as Record<string, QuizQuestion[]> },
  { manifest: anglaisChocManifest as unknown as CourseManifest, quizzes: anglaisChocQuizBank as Record<string, QuizQuestion[]> },
];

describe.each(courses)('Intégrité de $manifest.courseId', ({ manifest, quizzes }) => {
  const sections = manifest.modules.flatMap((mod) => mod.sections);
  const lessons = sections.flatMap((section) => section.subsections);
  const annexes = [...manifest.annexes, ...manifest.references ?? []];
  const checkUnique = (ids: string[]) => expect(new Set(ids).size).toBe(ids.length);

  it('conserve les contenus, identifiants, rattachements et références des quiz', () => {
    const expected = (manifest.courseId === 'repartie' || manifest.courseId === 'rhetorique-60j' || manifest.courseId === 'francais-100j' || manifest.courseId === 'anglais-methode-choc') ? [34, 14] : (manifest.courseId === 'ayez-le-dernier-mot' || manifest.courseId === 'critical-thinking') ? [40, 16] : manifest.courseId === 'schopenhauer' ? [25, 11] : manifest.courseId === 'software-architect' ? [31, 13] : manifest.courseId === 'immobilier' || manifest.courseId === 'bourse-etf' ? [34, 14] : manifest.courseId === 'ssis' ? [185, 35] : manifest.courseId === 'blazor' ? [185, 47] : manifest.courseId === 'javascript' ? [185, 146] : manifest.courseId === 'csharp' ? [145, 68] : [84, 182];
    expect([manifest.exercises.filter((exercise) => !isBonusSqlExercise(exercise)).length, lessons.length]).toEqual(expected);
    for (const nodes of [manifest.modules, sections, lessons, annexes, manifest.exercises]) checkUnique(nodes.map(({ id }) => id));
    for (const lesson of lessons) {
      expect(lesson.contentMd.trim(), lesson.filePath).toBeTruthy();
      checkUnique(lesson.checklists.map((item) => item.id));
    }
    for (const exercise of manifest.exercises) {
      expect(exercise.promptMd.trim(), exercise.id).toBeTruthy();
      if (exercise.language !== 'javascript' || exercise.id !== 'PROJET-05') {
        expect(exercise.solutionMd.trim(), exercise.id).toBeTruthy();
      }
      if ('hints' in exercise) expect(exercise.hints.every((hint) => hint.trim()), exercise.id).toBe(true);
      expect(sections.find((section) => section.id === exercise.sectionId)?.exerciseIds, exercise.id).toContain(exercise.id);
    }
    for (const mod of manifest.modules) {
      const questions = quizzes[mod.id];
      checkUnique(questions.map(({ id }) => id));
      for (const question of questions) {
        expect(mod.sections.some((section) =>
          section.id === question.sectionRef || section.subsections.some((sub) => sub.id === question.sectionRef)),
        question.id).toBe(true);
        if (question.type === 'matching') {
          checkUnique(question.pairs.map((pair) => pair.leftId));
          checkUnique(question.pairs.map((pair) => pair.rightId));
        }
      }
      expect(renderToStaticMarkup(<QuizRunner moduleId={mod.id} questions={questions} xp={xpRules(manifest)}
        bestScorePct={0} isCsharp={manifest.courseId === 'csharp'}
        onComplete={() => undefined} onJumpSectionRef={() => undefined} />)).toContain(questions[0].prompt.split(' ')[0]);
    }
  });

  it('respecte la règle AGENTS.md : aucun exercice core emprunté ni prérequis futur', () => {
    const byId = new Map(manifest.exercises.map((e) => [e.id, e]));
    for (const mod of manifest.modules) {
      const secOrder = new Map(mod.sections.map((s, idx) => [s.id, idx]));
      for (const sec of mod.sections) {
        const secIdx = secOrder.get(sec.id)!;
        if (((manifest.courseId === 'blazor' || manifest.courseId === 'ssis') && mod.id !== 'M6') || ((manifest.courseId === 'immobilier' || manifest.courseId === 'bourse-etf' || manifest.courseId === 'software-architect' || manifest.courseId === 'schopenhauer' || manifest.courseId === 'repartie' || manifest.courseId === 'rhetorique-60j' || manifest.courseId === 'ayez-le-dernier-mot' || manifest.courseId === 'critical-thinking' || manifest.courseId === 'francais-100j' || manifest.courseId === 'anglais-methode-choc') && mod.id !== 'M5')) {
          expect(sec.exerciseIds.filter((id) => byId.get(id)?.pedagogicalRole === 'core')).toHaveLength(2);
        }
        for (const exId of sec.exerciseIds) {
          const ex = byId.get(exId);
          if (!ex || ex.pedagogicalRole !== 'core') continue;
          // 1. Zéro emprunt hors-sujet : un défi core appartient uniquement à sa propre section
          expect(ex.sectionId, `${manifest.courseId} section ${sec.id} <- ${ex.id}`).toBe(sec.id);
          // 2. Zéro fuite en avant : aucune référence §x.y ne pointe vers une section ultérieure du même module
          if ('sectionRefs' in ex && Array.isArray(ex.sectionRefs)) {
            for (const ref of ex.sectionRefs) {
              const refSecId = ref.replace(/^§/, '').split('.').slice(0, 2).join('.');
              if (secOrder.has(refSecId)) {
                expect(secOrder.get(refSecId)!, `${manifest.courseId} ${ex.id} dans ${sec.id} réfère ${ref}`).toBeLessThanOrEqual(secIdx);
              }
            }
          }
        }
      }
    }
  });

  it('rend sans liens cassés, Markdown de métadonnées ni clés React dupliquées', () => {
    const resolve = createWikiResolver(manifest);
    const entries = [
      ...sections.map((section) => ({ markdown: section.overviewMd, filePath: section.filePath })),
      ...[...lessons, ...annexes].map((node) => ({ markdown: node.contentMd, filePath: node.filePath })),
      ...manifest.exercises.flatMap((exercise) => [
        { markdown: exercise.promptMd, filePath: exercise.sourcePath },
        { markdown: exercise.solutionMd, filePath: exercise.language === 'javascript' || exercise.language === 'blazor' ? exercise.solutionPath : exercise.sourcePath },
        ...('hints' in exercise ? exercise.hints.slice(0, exercise.language === 'csharp' ? undefined : 2)
          .map((markdown) => ({ markdown, filePath: exercise.sourcePath })) : []),
      ]),
    ];
    const unresolved: string[] = [];
    const warnings = vi.spyOn(console, 'error');
    try {
      for (const { markdown, filePath } of entries) {
        expect(markdown, filePath).not.toMatch(/^(?:>\s?)*```dataviewjs\b/im);
        expect(markdown, filePath).not.toMatch(/^---\s*\n[\w-]+:/);
        if (manifest.courseId === 'blazor' || manifest.courseId === 'ssis') expect(markdown, filePath).not.toMatch(/#suivi-/);
        renderToStaticMarkup(<WikiNavigation.Provider value={{
          resolve: (target, source) => {
            const result = resolve(target, source);
            if (!result) unresolved.push(`${source} → ${target}`);
            return result;
          },
          open: () => undefined,
        }}><MarkdownRenderer markdown={markdown} filePath={filePath} /></WikiNavigation.Provider>);
      }
      expect(unresolved).toEqual([]);
      expect(warnings).not.toHaveBeenCalled();
    } finally {
      warnings.mockRestore();
    }
  }, 15_000);
});

it('relie les chemins T-SQL au contenu et au script annexe sans confondre les README', () => {
  const resolve = createWikiResolver(courses[0].manifest);
  expect(resolve('/09-annexes/A-guide-installation.md', '01-introduction/intro.md')).toEqual({ kind: 'annex', annexId: 'A' });
  expect(resolve('../D-aide-memoire-tsql.md', '09-annexes/C-exercices/README.md')).toEqual({ kind: 'annex', annexId: 'D' });
  expect(resolve('boutique-creation.sql', '09-annexes/B-base-exemple/README.md')).toMatchObject({
    kind: 'download', fileName: 'boutique-creation.sql', text: expect.stringContaining('CREATE DATABASE Boutique'),
  });
});

it('conserve les deux corrigés pour SQL Server et l’ordre des suppressions imposé par les clés étrangères', () => {
  const { manifest } = courses[0];
  const rollback = manifest.exercises.find((exercise) => exercise.id === '6.2');
  const tvf = manifest.exercises.find((exercise) => exercise.id === '5.8');
  expect(rollback?.solutionMd).toMatch(/DELETE FROM LignesCommande;[\s\S]*DELETE FROM Commandes;[\s\S]*DELETE FROM Clients;[\s\S]*ROLLBACK/);
  expect(tvf?.solutionMd).toContain('fn_ProduitsParCategorie');
});

it('affecte les liens JavaScript au défi, au corrigé et au téléchargement correspondants', () => {
  const resolve = createWikiResolver(courses[2].manifest);
  const challenge = courses[2].manifest.exercises.find((exercise) => exercise.id === 'CH03-TP06');
  if (challenge?.language !== 'javascript' || !challenge.solutionPath) throw new Error('TP JavaScript manquant');
  expect(resolve(`/${challenge.sourcePath}`, '01 - Tableau de bord.md')).toEqual({
    kind: 'exercise', exerciseId: challenge.id, solution: false,
  });
  expect(resolve(`/${challenge.solutionPath}`, challenge.sourcePath)).toEqual({
    kind: 'exercise', exerciseId: challenge.id, solution: true,
  });
  expect(resolve('../Code/CH03-TP06-depart.js', challenge.sourcePath)).toMatchObject({
    kind: 'download', text: challenge.starterCode,
  });
});

it('attribue huit rangs et des badges JavaScript dédiés', () => {
  const { manifest } = courses[2];
  expect(JAVASCRIPT_RANKS).toHaveLength(8);
  expect(getCurrentRank(manifest.maxTheoreticalXp, 'javascript').current.name).toBe('Architecte JavaScript');
  const progress = createInitialProgress();
  progress.exerciseProgress['CH01-TP01'] = { completed: true, usedHintPenalty: false, xpEarned: 35 };
  const badges = evaluateBadges(manifest, progress);
  expect(badges.filter(({ category }) => category === 'module')).toHaveLength(6);
  expect(badges.every(({ id }) => id.startsWith('b-js-'))).toBe(true);
  expect(badges.filter(({ unlocked }) => unlocked).map(({ id }) => id)).toEqual(['b-js-first']);
});

it('attribue huit rangs, des badges SSIS et verrouille progressivement les projets M6 (M1→M5)', () => {
  const manifest = ssisManifest as unknown as CourseManifest;
  expect(SSIS_RANKS).toHaveLength(8);
  expect(getCurrentRank(manifest.maxTheoreticalXp, 'ssis').current.name).toBe('Architecte SSIS');

  const coreCount = manifest.exercises.filter((e) => e.pedagogicalRole === 'core').length;
  const practiceCount = manifest.exercises.filter((e) => e.pedagogicalRole === 'practice').length;
  const milestoneCount = manifest.exercises.filter((e) => e.pedagogicalRole === 'milestone').length;
  expect([coreCount, practiceCount, milestoneCount]).toEqual([60, 120, 5]);

  const m6 = manifest.modules.find((m) => m.id === 'M6')!;
  expect(m6.sections.map((s) => s.requiredModuleId)).toEqual(['M1', 'M2', 'M3', 'M4', 'M5']);

  const progress = createInitialProgress();
  expect(canAccessSection(m6.sections[0], manifest, progress)).toBe(false);
  const m1 = manifest.modules[0];
  progress.completedSubsections = m1.sections.flatMap((s) => s.subsections.map((sub) => sub.id));
  for (const ex of manifest.exercises.filter((e) => e.moduleId === 'M1' && e.pedagogicalRole === 'core')) {
    progress.exerciseProgress[ex.id] = { completed: true, usedHintPenalty: false, xpEarned: ex.xp };
  }
  progress.quizAttempts.M1 = { bestScorePct: 100, xpEarned: 125, perfect: true, attempts: 1 };
  expect(canAccessSection(m6.sections[0], manifest, progress)).toBe(true);
  expect(canAccessSection(m6.sections[1], manifest, progress)).toBe(false);
  expect(canAccessExercise(manifest.exercises.find((e) => e.id === 'SSIS-PROJET-01')!, manifest, progress)).toBe(true);
  expect(canAccessExercise(manifest.exercises.find((e) => e.id === 'SSIS-PROJET-02')!, manifest, progress)).toBe(false);

  const badges = evaluateBadges(manifest, progress);
  expect(badges.filter(({ category }) => category === 'module')).toHaveLength(6);
  expect(badges.every(({ id }) => id.startsWith('b-ssis-'))).toBe(true);
  expect(badges.filter(({ unlocked }) => unlocked).map(({ id }) => id)).toEqual(['b-ssis-M1', 'b-ssis-first']);
});

it('attribue huit rangs, des badges Immobilier et verrouille progressivement les projets M5 (M1→M4)', () => {
  const manifest = immobilierManifest as unknown as CourseManifest;
  expect(IMMOBILIER_RANKS).toHaveLength(8);
  expect(getCurrentRank(manifest.maxTheoreticalXp, 'immobilier').current.name).toBe('Stratège Patrimonial');

  const coreCount = manifest.exercises.filter((e) => e.pedagogicalRole === 'core').length;
  const practiceCount = manifest.exercises.filter((e) => e.pedagogicalRole === 'practice').length;
  const milestoneCount = manifest.exercises.filter((e) => e.pedagogicalRole === 'milestone').length;
  expect([coreCount, practiceCount, milestoneCount]).toEqual([20, 10, 4]);

  const m5 = manifest.modules.find((m) => m.id === 'M5')!;
  expect(m5.sections.map((s) => s.requiredModuleId)).toEqual(['M1', 'M2', 'M3', 'M4']);

  const progress = createInitialProgress();
  expect(canAccessSection(m5.sections[0], manifest, progress)).toBe(false);
  const m1 = manifest.modules[0];
  progress.completedSubsections = m1.sections.flatMap((s) => s.subsections.map((sub) => sub.id));
  for (const ex of manifest.exercises.filter((e) => e.moduleId === 'M1' && e.pedagogicalRole === 'core')) {
    progress.exerciseProgress[ex.id] = { completed: true, usedHintPenalty: false, xpEarned: ex.xp };
  }
  progress.quizAttempts.M1 = { bestScorePct: 100, xpEarned: 125, perfect: true, attempts: 1 };
  expect(canAccessSection(m5.sections[0], manifest, progress)).toBe(true);
  expect(canAccessSection(m5.sections[1], manifest, progress)).toBe(false);
  expect(canAccessExercise(manifest.exercises.find((e) => e.id === 'IMMO-PROJET-01')!, manifest, progress)).toBe(true);
  expect(canAccessExercise(manifest.exercises.find((e) => e.id === 'IMMO-PROJET-02')!, manifest, progress)).toBe(false);

  const badges = evaluateBadges(manifest, progress);
  expect(badges.filter(({ category }) => category === 'module')).toHaveLength(5);
  expect(badges.every(({ id }) => id.startsWith('b-immo-'))).toBe(true);
  expect(badges.filter(({ unlocked }) => unlocked).map(({ id }) => id)).toEqual(['b-immo-M1', 'b-immo-first']);
});

it('attribue huit rangs, des badges Bourse & ETF et verrouille progressivement les projets M5 (M1→M4)', () => {
  const manifest = bourseEtfManifest as unknown as CourseManifest;
  expect(BOURSE_ETF_RANKS).toHaveLength(8);
  expect(getCurrentRank(manifest.maxTheoreticalXp, 'bourse-etf').current.name).toBe('Investisseur ETF Autonome');
  expect([
    manifest.exercises.filter((e) => e.pedagogicalRole === 'core').length,
    manifest.exercises.filter((e) => e.pedagogicalRole === 'practice').length,
    manifest.exercises.filter((e) => e.pedagogicalRole === 'milestone').length,
  ]).toEqual([20, 10, 4]);
  const m5 = manifest.modules.find((m) => m.id === 'M5')!;
  expect(m5.sections.map((s) => s.requiredModuleId)).toEqual(['M1', 'M2', 'M3', 'M4']);
  const progress = createInitialProgress();
  expect(canAccessSection(m5.sections[0], manifest, progress)).toBe(false);
  const m1 = manifest.modules[0];
  progress.completedSubsections = m1.sections.flatMap((s) => s.subsections.map((sub) => sub.id));
  for (const ex of manifest.exercises.filter((e) => e.moduleId === 'M1' && e.pedagogicalRole === 'core')) {
    progress.exerciseProgress[ex.id] = { completed: true, usedHintPenalty: false, xpEarned: ex.xp };
  }
  progress.quizAttempts.M1 = { bestScorePct: 100, xpEarned: 125, perfect: true, attempts: 1 };
  expect(canAccessSection(m5.sections[0], manifest, progress)).toBe(true);
  expect(canAccessSection(m5.sections[1], manifest, progress)).toBe(false);
  const badges = evaluateBadges(manifest, progress);
  expect(badges.filter(({ category }) => category === 'module')).toHaveLength(5);
  expect(badges.every(({ id }) => id.startsWith('b-etf-'))).toBe(true);
  expect(badges.filter(({ unlocked }) => unlocked).map(({ id }) => id)).toEqual(['b-etf-M1', 'b-etf-first']);
});

it('attribue huit rangs, des badges Software Architect et verrouille progressivement les capstones M5 (M1→M4)', () => {
  const manifest = softwareArchitectManifest as unknown as CourseManifest;
  expect(SOFTWARE_ARCHITECT_RANKS).toHaveLength(8);
  expect(getCurrentRank(manifest.maxTheoreticalXp, 'software-architect').current.name).toBe('Principal Software Architect');
  expect([
    manifest.exercises.filter((e) => e.pedagogicalRole === 'core').length,
    manifest.exercises.filter((e) => e.pedagogicalRole === 'practice').length,
    manifest.exercises.filter((e) => e.pedagogicalRole === 'milestone').length,
  ]).toEqual([18, 9, 4]);
  const m5 = manifest.modules.find((m) => m.id === 'M5')!;
  expect(m5.sections.map((s) => s.requiredModuleId)).toEqual(['M1', 'M2', 'M3', 'M4']);
  const progress = createInitialProgress();
  expect(canAccessSection(m5.sections[0], manifest, progress)).toBe(false);
  const m1 = manifest.modules[0];
  progress.completedSubsections = m1.sections.flatMap((s) => s.subsections.map((sub) => sub.id));
  for (const ex of manifest.exercises.filter((e) => e.moduleId === 'M1' && e.pedagogicalRole === 'core')) {
    progress.exerciseProgress[ex.id] = { completed: true, usedHintPenalty: false, xpEarned: ex.xp };
  }
  progress.quizAttempts.M1 = { bestScorePct: 100, xpEarned: 125, perfect: true, attempts: 1 };
  expect(canAccessSection(m5.sections[0], manifest, progress)).toBe(true);
  expect(canAccessSection(m5.sections[1], manifest, progress)).toBe(false);
  const badges = evaluateBadges(manifest, progress);
  expect(badges.filter(({ category }) => category === 'module')).toHaveLength(5);
  expect(badges.every(({ id }) => id.startsWith('b-arch-'))).toBe(true);
  expect(badges.filter(({ unlocked }) => unlocked).map(({ id }) => id)).toEqual(['b-arch-M1', 'b-arch-first']);
});

it('valide le parcours Schopenhauer, ses rangs, badges et projets progressifs', () => {
  const manifest = schopenhauerManifest as unknown as CourseManifest;
  expect(SCHOPENHAUER_RANKS).toHaveLength(8);
  expect(getCurrentRank(manifest.maxTheoreticalXp, 'schopenhauer').current.name).toBe('Maître de la Dialectique');
  expect(['core', 'practice', 'milestone'].map((role) => manifest.exercises.filter((e) => e.pedagogicalRole === role).length)).toEqual([14, 7, 4]);
  const projects = manifest.modules.find((m) => m.id === 'M5')!.sections;
  expect(projects.map((s) => s.requiredModuleId)).toEqual(['M1', 'M2', 'M3', 'M4']);
  const progress = createInitialProgress();
  expect(canAccessSection(projects[0], manifest, progress)).toBe(false);
  const m1 = manifest.modules[0];
  progress.completedSubsections = m1.sections.flatMap((s) => s.subsections.map((sub) => sub.id));
  for (const ex of manifest.exercises.filter((e) => e.moduleId === 'M1' && e.pedagogicalRole === 'core')) {
    progress.exerciseProgress[ex.id] = { completed: true, usedHintPenalty: false, xpEarned: ex.xp };
  }
  progress.quizAttempts.M1 = { bestScorePct: 100, xpEarned: 125, perfect: true, attempts: 1 };
  expect(canAccessSection(projects[0], manifest, progress)).toBe(true);
  expect(canAccessSection(projects[1], manifest, progress)).toBe(false);
  const badges = evaluateBadges(manifest, progress);
  expect(badges).toHaveLength(8);
  expect(badges.every(({ id }) => id.startsWith('b-schop-'))).toBe(true);
});

it('valide le parcours Éloquence, ses rangs, badges et projets progressifs', () => {
  const manifest = eloquenceManifest as unknown as CourseManifest;
  expect(AYEZ_LE_DERNIER_MOT_RANKS).toHaveLength(8);
  expect(getCurrentRank(manifest.maxTheoreticalXp, 'ayez-le-dernier-mot').current.name).toBe('Stratège de l’Éloquence');
  expect(['core', 'practice', 'milestone'].map((role) => manifest.exercises.filter((e) => e.pedagogicalRole === role).length)).toEqual([24, 12, 4]);
  const projects = manifest.modules.find((m) => m.id === 'M5')!.sections;
  expect(projects.map((s) => s.requiredModuleId)).toEqual(['M1', 'M2', 'M3', 'M4']);
  const progress = createInitialProgress();
  expect(canAccessSection(projects[0], manifest, progress)).toBe(false);
  const m1 = manifest.modules[0];
  progress.completedSubsections = m1.sections.flatMap((s) => s.subsections.map((sub) => sub.id));
  for (const ex of manifest.exercises.filter((e) => e.moduleId === 'M1' && e.pedagogicalRole === 'core')) {
    progress.exerciseProgress[ex.id] = { completed: true, usedHintPenalty: false, xpEarned: ex.xp };
  }
  progress.quizAttempts.M1 = { bestScorePct: 100, xpEarned: 125, perfect: true, attempts: 1 };
  expect(canAccessSection(projects[0], manifest, progress)).toBe(true);
  expect(canAccessSection(projects[1], manifest, progress)).toBe(false);
  const badges = evaluateBadges(manifest, progress);
  expect(badges).toHaveLength(8);
  expect(badges.every(({ id }) => id.startsWith('b-eloq-'))).toBe(true);
});

it('valide le parcours Répartie, ses rangs, badges et projets progressifs', () => {
  const manifest = repartieManifest as unknown as CourseManifest;
  expect(REPARTIE_RANKS).toHaveLength(8);
  expect(getCurrentRank(manifest.maxTheoreticalXp, 'repartie').current.name).toBe('Grand Maître de la Répartie');
  expect(['core', 'practice', 'milestone'].map((role) => manifest.exercises.filter((e) => e.pedagogicalRole === role).length)).toEqual([20, 10, 4]);
  const projects = manifest.modules.find((m) => m.id === 'M5')!.sections;
  expect(projects.map((s) => s.requiredModuleId)).toEqual(['M1', 'M2', 'M3', 'M4']);
  const progress = createInitialProgress();
  expect(canAccessSection(projects[0], manifest, progress)).toBe(false);
  const m1 = manifest.modules[0];
  progress.completedSubsections = m1.sections.flatMap((s) => s.subsections.map((sub) => sub.id));
  for (const ex of manifest.exercises.filter((e) => e.moduleId === 'M1' && e.pedagogicalRole === 'core')) {
    progress.exerciseProgress[ex.id] = { completed: true, usedHintPenalty: false, xpEarned: ex.xp };
  }
  progress.quizAttempts.M1 = { bestScorePct: 100, xpEarned: 125, perfect: true, attempts: 1 };
  expect(canAccessSection(projects[0], manifest, progress)).toBe(true);
  expect(canAccessSection(projects[1], manifest, progress)).toBe(false);
  const badges = evaluateBadges(manifest, progress);
  expect(badges).toHaveLength(8);
  expect(badges.every(({ id }) => id.startsWith('b-rep-'))).toBe(true);
});


it('valide le parcours Rhétorique 60j, ses ateliers, rangs, badges et projets progressifs', () => {
  const manifest = rhetoriqueManifest as unknown as CourseManifest;
  expect(RHETORIQUE_60J_RANKS).toHaveLength(8);
  expect(getCurrentRank(manifest.maxTheoreticalXp, 'rhetorique-60j').current.name).toBe('Maître de la Rhétorique');
  expect(['core', 'practice', 'milestone'].map((role) => manifest.exercises.filter((e) => e.pedagogicalRole === role).length)).toEqual([20, 10, 4]);
  for (const mod of manifest.modules.slice(0, 4)) for (const section of mod.sections) {
    const exercises = manifest.exercises.filter((e) => e.sectionId === section.id);
    expect(exercises.filter((e) => e.pedagogicalRole === 'core')).toHaveLength(2);
    expect(exercises.filter((e) => e.pedagogicalRole === 'practice')).toHaveLength(1);
    expect(exercises.filter((e) => e.pedagogicalRole === 'core').every((e) => e.sectionRefs.every((ref) => mod.sections.findIndex((s) => s.id === ref.replace(/^§/, '')) <= mod.sections.indexOf(section)))).toBe(true);
  }
  const projects = manifest.modules[4].sections;
  expect(projects.map((s) => s.requiredModuleId)).toEqual(['M1', 'M2', 'M3', 'M4']);
  const progress = createInitialProgress();
  expect(canAccessSection(projects[0], manifest, progress)).toBe(false);
  const m1 = manifest.modules[0];
  progress.completedSubsections = m1.sections.flatMap((s) => s.subsections.map((sub) => sub.id));
  for (const ex of manifest.exercises.filter((e) => e.moduleId === 'M1' && e.pedagogicalRole === 'core')) progress.exerciseProgress[ex.id] = { completed: true, usedHintPenalty: false, xpEarned: ex.xp };
  progress.quizAttempts.M1 = { bestScorePct: 100, xpEarned: 125, perfect: true, attempts: 1 };
  expect(canAccessSection(projects[0], manifest, progress)).toBe(true);
  expect(canAccessSection(projects[1], manifest, progress)).toBe(false);
  expect(evaluateBadges(manifest, progress).map((badge) => badge.id)).toEqual(['b-rhet-M1', 'b-rhet-M2', 'b-rhet-M3', 'b-rhet-M4', 'b-rhet-M5', 'b-rhet-first', 'b-rhet-project', 'b-rhet-journal']);
});

it('valide les ateliers, rangs, badges et projets progressifs Pensée Critique', () => {
  const manifest = criticalThinkingManifest as unknown as CourseManifest;
  expect(CRITICAL_THINKING_RANKS).toHaveLength(8);
  expect(getCurrentRank(manifest.maxTheoreticalXp, 'critical-thinking').current.name).toBe('Maître Socratique');
  expect(['core', 'practice', 'milestone'].map((role) => manifest.exercises.filter((e) => e.pedagogicalRole === role).length)).toEqual([24, 12, 4]);
  for (const mod of manifest.modules.slice(0, 4)) for (const section of mod.sections) {
    const exercises = manifest.exercises.filter((e) => e.sectionId === section.id);
    expect(exercises.filter((e) => e.pedagogicalRole === 'core')).toHaveLength(2);
    expect(exercises.filter((e) => e.pedagogicalRole === 'practice')).toHaveLength(1);
    for (const exercise of exercises.filter((e) => e.pedagogicalRole === 'core')) {
      expect(exercise.sectionId).toBe(section.id);
      expect(exercise.sectionRefs.every((ref) => {
        const index = mod.sections.findIndex((item) => item.id === ref.replace(/^§/, ''));
        return index >= 0 && index <= mod.sections.indexOf(section);
      })).toBe(true);
    }
  }
  const projects = manifest.modules[4].sections;
  expect(projects.map((s) => s.requiredModuleId)).toEqual(['M1', 'M2', 'M3', 'M4']);
  const progress = createInitialProgress();
  expect(canAccessSection(projects[0], manifest, progress)).toBe(false);
  const m1 = manifest.modules[0];
  progress.completedSubsections = m1.sections.flatMap((s) => s.subsections.map((sub) => sub.id));
  for (const ex of manifest.exercises.filter((e) => e.moduleId === 'M1' && e.pedagogicalRole === 'core')) progress.exerciseProgress[ex.id] = { completed: true, usedHintPenalty: false, xpEarned: ex.xp };
  progress.quizAttempts.M1 = { bestScorePct: 100, xpEarned: 125, perfect: true, attempts: 1 };
  expect(canAccessSection(projects[0], manifest, progress)).toBe(true);
  expect(canAccessSection(projects[1], manifest, progress)).toBe(false);
  expect(evaluateBadges(manifest, progress).map((badge) => badge.id)).toEqual(['b-crit-M1', 'b-crit-M2', 'b-crit-M3', 'b-crit-M4', 'b-crit-M5', 'b-crit-first', 'b-crit-project', 'b-crit-journal']);
});

it('valide le parcours 100 jours français, ses rangs, badges et projets progressifs', () => {
  const manifest = francais100jManifest as unknown as CourseManifest;
  expect(FRANCAIS_100J_RANKS).toHaveLength(8);
  expect(getCurrentRank(manifest.maxTheoreticalXp, 'francais-100j').current.name).toBe('Plume Zéro Faute');
  expect(['core', 'practice', 'milestone'].map((role) => manifest.exercises.filter((e) => e.pedagogicalRole === role).length)).toEqual([20, 10, 4]);
  const projects = manifest.modules[4].sections;
  expect(projects.map((s) => s.requiredModuleId)).toEqual(['M1', 'M2', 'M3', 'M4']);
  const progress = createInitialProgress();
  expect(canAccessSection(projects[0], manifest, progress)).toBe(false);
  const m1 = manifest.modules[0];
  progress.completedSubsections = m1.sections.flatMap((s) => s.subsections.map((sub) => sub.id));
  for (const ex of manifest.exercises.filter((e) => e.moduleId === 'M1' && e.pedagogicalRole === 'core')) progress.exerciseProgress[ex.id] = { completed: true, usedHintPenalty: false, xpEarned: ex.xp };
  progress.quizAttempts.M1 = { bestScorePct: 100, xpEarned: 125, perfect: true, attempts: 1 };
  expect(canAccessSection(projects[0], manifest, progress)).toBe(true);
  expect(canAccessSection(projects[1], manifest, progress)).toBe(false);
  expect(evaluateBadges(manifest, progress).map((badge) => badge.id)).toEqual(['b-fr100-M1', 'b-fr100-M2', 'b-fr100-M3', 'b-fr100-M4', 'b-fr100-M5', 'b-fr100-first', 'b-fr100-project', 'b-fr100-journal']);
});

it('valide le parcours Anglais Méthode Choc, ses rangs, badges et projets progressifs', () => {
  const manifest = anglaisChocManifest as unknown as CourseManifest;
  expect(ANGLAIS_CHOC_RANKS).toHaveLength(8);
  expect(getCurrentRank(manifest.maxTheoreticalXp, 'anglais-methode-choc').current.name).toBe('Bilingue Méthode Choc');
  expect(['core', 'practice', 'milestone'].map((role) => manifest.exercises.filter((e) => e.pedagogicalRole === role).length)).toEqual([20, 10, 4]);
  const projects = manifest.modules[4].sections;
  expect(projects.map((s) => s.requiredModuleId)).toEqual(['M1', 'M2', 'M3', 'M4']);
  const progress = createInitialProgress();
  expect(canAccessSection(projects[0], manifest, progress)).toBe(false);
  const m1 = manifest.modules[0];
  progress.completedSubsections = m1.sections.flatMap((s) => s.subsections.map((sub) => sub.id));
  for (const ex of manifest.exercises.filter((e) => e.moduleId === 'M1' && e.pedagogicalRole === 'core')) progress.exerciseProgress[ex.id] = { completed: true, usedHintPenalty: false, xpEarned: ex.xp };
  progress.quizAttempts.M1 = { bestScorePct: 100, xpEarned: 125, perfect: true, attempts: 1 };
  expect(canAccessSection(projects[0], manifest, progress)).toBe(true);
  expect(canAccessSection(projects[1], manifest, progress)).toBe(false);
  expect(evaluateBadges(manifest, progress).map((badge) => badge.id)).toEqual(['b-ang-M1', 'b-ang-M2', 'b-ang-M3', 'b-ang-M4', 'b-ang-M5', 'b-ang-first', 'b-ang-project', 'b-ang-journal']);
});
