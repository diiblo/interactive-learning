import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import sqlManifest from '../generated/course-manifest.json';
import sqlQuizBank from '../generated/quiz-bank.json';
import csharpManifestJson from '../generated/csharp-manifest.json';
import javascriptManifestJson from '../generated/javascript-manifest.json';
import { createInitialProgress, getRequiredExercises } from '../core/gamification';
import type { CourseManifest, QuizQuestion } from '../core/types';
import { LessonQuizView } from './LessonQuizView';

const manifest = sqlManifest as unknown as CourseManifest;
const quizBank = sqlQuizBank as unknown as Record<string, QuizQuestion[]>;
const csharpManifest = csharpManifestJson as unknown as CourseManifest;
const javascriptManifest = javascriptManifestJson as unknown as CourseManifest;

describe('LessonQuizView — Quiz final en fin de module', () => {
  const baseProps = {
    manifest,
    quizBank,
    tab: 'lesson' as const,
    onChangeTab: () => undefined,
    onSelectLocation: () => undefined,
    onCompleteSubsection: () => undefined,
    onToggleChecklist: () => undefined,
    onCompleteQuiz: () => undefined,
    onOpenChallenge: () => undefined,
    onJumpSectionRef: () => undefined,
  };

  const renderLesson = (moduleId: string, sectionId: string, subsectionId: string | null,
    progress = createInitialProgress(), tab: 'lesson' | 'quiz' = 'lesson') =>
    renderToStaticMarkup(<LessonQuizView {...baseProps} {...{ moduleId, sectionId, subsectionId, progress, tab }} />);

  it('désactive les modules verrouillés et empêche l’ouverture directe du quiz', () => {
    const html = renderLesson('M1', '1.1', '1.1.1', createInitialProgress(), 'quiz');
    expect(html).toMatch(/<option[^>]*value="M2"[^>]*disabled="">🔒 M2/);
    expect(html).toContain('Quiz final M1 · Fin du module');
    expect(html).toContain('0/10 leçons · 0/8 essentiels');
    expect(html).toContain('Suivant (§1.1.2)');
    expect(html).not.toContain('Question 1 sur');
  });

  it('affiche les essentiels et replie les compléments en fin de section et sur la vue section', () => {
    const first = renderLesson('M1', '1.1', '1.1.1');
    expect(first).not.toContain('Mettre en pratique §1.1');
    expect(first).not.toContain('S’entraîner davantage');
    const end = manifest.modules[0].sections[0].subsections.at(-1)!.id;
    for (const subsectionId of [end, null]) {
      const html = renderLesson('M1', '1.1', subsectionId);
      expect(html).toContain('Mettre en pratique §1.1 (Essentiel · 0/4)');
      expect(html).toContain('Mettre en pratique (Défi 1.1)');
      expect(html).not.toContain('S’entraîner davantage');
    }
  });

  it('replie les exercices complémentaires de la section 1.2', () => {
    const section = manifest.modules[0].sections[1];
    const html = renderLesson('M1', section.id, section.subsections.at(-1)!.id);
    expect(html.match(/<details class="mt-3[^"]*"><summary[^>]*>S’entraîner davantage/)).not.toBeNull();
    expect(html).toContain('(+2 exercices complémentaires)');
  });

  it('présente les jalons à la dernière leçon du module et propose le quiz lorsqu’il est disponible', () => {
    const progress = { ...createInitialProgress(), mode: 'free_roam' as const };
    const html = renderLesson('M2', '2.1', '2.1.1', progress);
    expect(html).toContain('Quiz final M2 (0 %)');
    expect(html).not.toContain('<h2 class="text-sm font-bold text-violet-900">Projet fil rouge');
    const mod = manifest.modules[1];
    const section = mod.sections.at(-1)!;
    for (const ex of manifest.exercises.filter((ex) => ex.moduleId === mod.id && ex.pedagogicalRole === 'core')) {
      progress.exerciseProgress[ex.id] = { completed: true, usedHintPenalty: false, xpEarned: ex.xp };
    }
    const last = renderLesson(mod.id, section.id, section.subsections.at(-1)!.id, progress);
    expect(last).toContain('Projet fil rouge');
    expect(last).toContain('Passer au Quiz final');
  });

  it('la dernière leçon ne suffit pas à débloquer le quiz en guidé', () => {
    const html = renderLesson('M1', '1.4', '1.4.2');
    expect(html).toContain('Quiz final M1 · Fin du module');
    expect(html).not.toContain('Passer au Quiz final');
  });

  it('affiche le livrable C# de chaque section de projet, avec son propre atelier', () => {
    const progress = { ...createInitialProgress(), mode: 'free_roam' as const };
    for (const mod of csharpManifest.modules.slice(4)) {
      for (const section of mod.sections) {
        const html = renderToStaticMarkup(<LessonQuizView {...baseProps} manifest={csharpManifest} progress={progress}
          moduleId={mod.id} sectionId={section.id} subsectionId={section.subsections[0].id} />);
        const exercise = csharpManifest.exercises.find((ex) => ex.id === section.exerciseIds[0])!;
        const heading = exercise.pedagogicalRole === 'core' ? `Mettre en pratique §${section.id}`
          : exercise.pedagogicalRole === 'practice' ? 'S’entraîner davantage' : 'Atelier du projet';
        expect(html).toContain(heading);
        const [card] = html.slice(html.indexOf(heading)).split(exercise.pedagogicalRole === 'practice' ? '</details>' : '</section>');
        const title = renderToStaticMarkup(<span>{section.title}</span>).slice('<span>'.length, -'</span>'.length);
        expect(card).toContain(title);
        expect(card.match(/<button/g)).toHaveLength(1);
        expect(html).not.toContain('data-kind="success"');
      }
    }
  });

  it('présente les ateliers C# une seule fois et replie les compléments du chapitre', () => {
    const progress = createInitialProgress();
    const section = csharpManifest.modules[0].sections[0];
    const render = () => renderToStaticMarkup(<LessonQuizView {...baseProps} manifest={csharpManifest} progress={progress}
      moduleId="M1" sectionId={section.id} subsectionId={section.subsections[0].id} />);
    const initial = render();
    expect(initial).not.toMatch(/data-kind="(?:question|success)"/);
    expect(initial.match(/Afficher une carte de bienvenue/g)).toHaveLength(1);
    expect(initial).toMatch(/<details class="mt-3[^"]*"><summary[^>]*>S’entraîner davantage/);
    expect(initial).toContain('Continuer vers l’atelier');
    for (const id of section.exerciseIds.slice(0, 2)) {
      progress.exerciseProgress[id] = { completed: true, usedHintPenalty: false, xpEarned: 35 };
    }
    expect(render()).toContain('<span>Continuer</span>');
  });

  it('présente les deux essentiels et replie les quatre entraînements à la fin du chapitre JavaScript', () => {
    const section = javascriptManifest.modules[0].sections[0];
    const render = (subsectionId: string) => renderToStaticMarkup(<LessonQuizView {...baseProps} manifest={javascriptManifest}
      progress={createInitialProgress()} moduleId="M1" sectionId={section.id} subsectionId={subsectionId} />);
    expect(render(section.subsections[0].id)).not.toContain('S’entraîner davantage');
    const end = render(section.subsections.at(-1)!.id);
    expect(end).toContain('Mettre en pratique §1.1 (Essentiel · 0/2)');
    expect(end).toMatch(/<details class="mt-3[^"]*"><summary[^>]*>S’entraîner davantage \(\+4 exercices complémentaires\)/);
  });

  it('affiche l’atelier JavaScript dès la première leçon du projet et annonce les autres paliers', () => {
    const [m1] = javascriptManifest.modules;
    const progress = createInitialProgress();
    progress.completedSubsections = m1.sections.flatMap((section) => section.subsections.map(({ id }) => id));
    for (const { id, xp } of getRequiredExercises(m1, javascriptManifest)) {
      progress.exerciseProgress[id] = { completed: true, xpEarned: xp, usedHintPenalty: false };
    }
    progress.quizAttempts.M1 = { bestScorePct: 80, xpEarned: 100, perfect: false, attempts: 1 };
    const html = renderToStaticMarkup(<LessonQuizView {...baseProps} manifest={javascriptManifest}
      progress={progress} moduleId="M6" sectionId="6.1" subsectionId="6.1.1" />);
    const card = html.split('Atelier du projet')[1].split('</section>')[0];
    expect(card).toContain('TaskLite');
    expect(card).not.toContain('BookShelf');
    for (const id of ['M2', 'M3', 'M4', 'M5']) expect(html).toContain(`🔒 Requis : ${id} · `);
    expect(html).toContain('0/26 leçons · 0/5 jalons');
  });
});
