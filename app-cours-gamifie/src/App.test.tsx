import { renderToStaticMarkup, renderToReadableStream } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { MultiCourseHubView } from './components/MultiCourseHubView';
import { BadgesModal } from './components/Drawers';
import siblingCourses from './generated/sibling-courses.json';
import csharpManifest from './generated/csharp-manifest.json';
import javascriptManifest from './generated/javascript-manifest.json';
import { createInitialProgress, parseProgress } from './core/gamification';
import type { CourseManifest, SiblingCourse, UserProgressState } from './core/types';
import type { WikiTarget } from './core/wikilinks';

const navigation = vi.hoisted(() => ({
  screen: 'tree',
  inspectedModule: 'M1',
  remembered: {} as Record<string, unknown>,
  navigate: vi.fn(),
  jumpSection: undefined as ((ref: string) => void) | undefined,
  openWiki: undefined as ((target: WikiTarget) => void) | undefined,
  resolveWiki: undefined as ((link: string, sourcePath: string) => WikiTarget | undefined) | undefined,
  challenge: undefined as React.ComponentProps<typeof import('./components/ChallengeWorkspaceView').ChallengeWorkspaceView> | undefined,
  csharpProgress: undefined as UserProgressState | undefined,
  javascriptProgress: undefined as UserProgressState | undefined,
  showLearningJournal: false,
  toast: undefined as unknown,
}));

vi.mock('react', async (importOriginal) => {
  const react = await importOriginal<typeof import('react')>();
  return {
    ...react,
    useRef: (initial: unknown) => react.useRef(initial && typeof initial === 'object' && Object.keys(initial).length === 0
      ? navigation.remembered : initial),
    useState: (initial: unknown) => {
      if (initial === 'tree') return [navigation.screen, navigation.navigate];
      const [state, setState] = react.useState(initial);
      if (initial === false && navigation.showLearningJournal) return [true, setState];
      if (initial === 'M1' && navigation.screen === 'tree') return [navigation.inspectedModule, setState];
      if (initial === null) return [state, (value: unknown) => {
        if (value && typeof value === 'object' && 'message' in value) navigation.toast = value;
        setState(value);
      }];
      if (navigation.csharpProgress && state && typeof state === 'object' && 'csharp' in state) {
        const courses = { ...state, csharp: navigation.csharpProgress };
        return [courses, (update: (previous: typeof courses) => typeof courses) => {
          navigation.csharpProgress = update(courses).csharp;
        }];
      }
      if (navigation.javascriptProgress && state && typeof state === 'object' && 'javascript' in state) {
        const courses = { ...state, javascript: navigation.javascriptProgress };
        return [courses, (update: (previous: typeof courses) => typeof courses) => {
          navigation.javascriptProgress = update(courses).javascript;
        }];
      }
      return [state, setState];
    },
  };
});

vi.mock('./components/MarkdownRenderer', async (importOriginal) => {
  const markdown = await importOriginal<typeof import('./components/MarkdownRenderer')>();
  const Provider = markdown.WikiNavigation.Provider;
  return {
    ...markdown,
    WikiNavigation: { Provider: (props: React.ComponentProps<typeof Provider>) => {
      navigation.openWiki = props.value?.open;
      navigation.resolveWiki = props.value?.resolve;
      return <Provider {...props} />;
    } },
  };
});

vi.mock('./components/ChallengeWorkspaceView', async (importOriginal) => {
  const workspace = await importOriginal<typeof import('./components/ChallengeWorkspaceView')>();
  return {
    ...workspace,
    ChallengeWorkspaceView: (props: React.ComponentProps<typeof workspace.ChallengeWorkspaceView>) => {
      navigation.challenge = props;
      return <workspace.ChallengeWorkspaceView {...props} />;
    },
  };
});

vi.mock('./components/Drawers', async (importOriginal) => {
  const drawers = await importOriginal<typeof import('./components/Drawers')>();
  return {
    ...drawers,
    AnnexesDrawer: (props: React.ComponentProps<typeof drawers.AnnexesDrawer>) => {
      navigation.jumpSection = props.onJumpSectionRef;
      return <drawers.AnnexesDrawer {...props} />;
    },
  };
});

async function renderApp() {
  const stream = await renderToReadableStream(<App />);
  await stream.allReady;
  return (await new Response(stream).text()).replaceAll('<!-- -->', '');
}

afterEach(() => {
  vi.unstubAllGlobals();
  navigation.screen = 'tree';
  navigation.inspectedModule = 'M1';
  navigation.remembered = {};
  navigation.navigate.mockClear();
  navigation.jumpSection = undefined;
  navigation.openWiki = undefined;
  navigation.resolveWiki = undefined;
  navigation.challenge = undefined;
  navigation.csharpProgress = undefined;
  navigation.javascriptProgress = undefined;
  navigation.showLearningJournal = false;
  navigation.toast = undefined;
});
describe('Navigation multi-cours', () => {
  it('propose les treize parcours actifs depuis le catalogue', () => {
    const html = renderToStaticMarkup(
      <MultiCourseHubView courses={siblingCourses as SiblingCourse[]} onOpenCourse={() => undefined} />,
    );
    expect(html).toContain('Ouvrir le parcours T-SQL');
    expect(html).toContain('Ouvrir le parcours C#');
    expect(html).toContain('Ouvrir le parcours JavaScript');
    expect(html).toContain('Ouvrir le parcours Blazor');
    expect(html).toContain('Ouvrir le parcours SSIS');
    expect(html).toContain('Ouvrir le parcours Immobilier');
    expect(html).toContain('Ouvrir le parcours Bourse &amp; ETF');
    expect(html).toContain('Ouvrir le parcours Software Architect');
    expect(html).toContain('Ouvrir le parcours Dialectique');
    expect(html).toContain('Ouvrir le parcours Répartie');
    expect(html).toContain('Ouvrir le parcours Français 100j');
    expect(html).toContain('Ouvrir le parcours Anglais Choc');
    expect(siblingCourses.filter(({ active }) => active).map(({ id }) => id))
      .toEqual(['formation-ms-sql-server-tsql', 'ssis', 'csharp', 'blazor', 'javascript', 'immobilier', 'bourse-etf', 'software-architect', 'schopenhauer', 'rhetorique-60j', 'repartie', 'ayez-le-dernier-mot', 'critical-thinking', 'francais-100j', 'anglais-methode-choc']);
    expect(html).not.toContain('SQL Server — Vault LBD');
    expect(siblingCourses.map(({ id }) => id)).not.toContain('sql-server-lbd');
  });

  it('charge le cours actif et affiche le statut du fournisseur correspondant', async () => {
    let courseId: string | null = null;
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => key === 'elearning_active_course' ? courseId : null,
    });

    const sql = await renderApp();
    expect(sql).toContain('Votre parcours T-SQL');
    expect(sql).toContain('SQL Server hors ligne');

    courseId = 'csharp';
    const csharp = await renderApp();
    expect(csharp).toContain('Votre parcours C#');
    expect(csharp).toContain('C# · Mode interactif');
    expect(csharp).toContain('Apprenti C#');
    expect(csharp).not.toContain('SQL Server hors ligne');

    courseId = 'javascript';
    const javascript = await renderApp();
    expect(javascript).toContain('Votre parcours JavaScript');
    expect(javascript).toContain('JS · Sandbox navigateur');
    expect(javascript).toContain('Apprenti JavaScript');
    expect(javascript).toContain('value="javascript" selected="">JavaScript</option>');
    expect(javascript).toContain('Défis JavaScript');
    expect(javascript).not.toContain('SQL Server hors ligne');

    courseId = 'blazor';
    const blazor = await renderApp();
    expect(blazor).toContain('Votre parcours Blazor');
    expect(blazor).toContain('Blazor · Mode interactif');
    expect(blazor).toContain('Apprenti Blazor');
    expect(blazor).toContain('value="blazor" selected="">Blazor</option>');
    expect(blazor).toContain('Défis Blazor');
    expect(blazor).not.toContain('SQL Server hors ligne');

    courseId = 'ssis';
    const ssis = await renderApp();
    expect(ssis).toContain('Votre parcours SSIS');
    expect(ssis).toContain('SSIS · Mode interactif');
    expect(ssis).toContain('Apprenti ETL');
    expect(ssis).toContain('value="ssis" selected="">SSIS</option>');
    expect(ssis).toContain('Défis SSIS');
    expect(ssis).not.toContain('SQL Server hors ligne');

    courseId = 'immobilier';
    const immo = await renderApp();
    expect(immo).toContain('Votre parcours Immobilier');
    expect(immo).toContain('Immobilier · Mode interactif');
    expect(immo).toContain('Curieux de l&#x27;Immobilier');
    expect(immo).toContain('value="immobilier" selected="">Immobilier</option>');
    expect(immo).toContain('Défis Immobilier');
    expect(immo).not.toContain('SQL Server hors ligne');

    courseId = 'bourse-etf';
    const etf = await renderApp();
    expect(etf).toContain('Votre parcours Bourse &amp; ETF');
    expect(etf).toContain('Bourse &amp; ETF · Mode interactif');
    expect(etf).toContain('Épargnant Curieux');
    expect(etf).toContain('value="bourse-etf" selected="">Bourse &amp; ETF</option>');
    expect(etf).toContain('Défis Bourse &amp; ETF');
    expect(etf).not.toContain('SQL Server hors ligne');

    courseId = 'software-architect';
    const arch = await renderApp();
    expect(arch).toContain('Votre parcours Software Architect');
    expect(arch).toContain('Software Architect · Mode interactif');
    expect(arch).toContain('Développeur Explorateur');
    expect(arch).toContain('value="software-architect" selected="">Software Architect</option>');
    expect(arch).toContain('Défis Software Architect');
    expect(arch).not.toContain('SQL Server hors ligne');

    courseId = 'schopenhauer';
    const dialectique = await renderApp();
    expect(dialectique).toContain('Votre parcours Dialectique');
    expect(dialectique).toContain('Apprenti Dialecticien');
    expect(dialectique).toContain('value="schopenhauer" selected="">Dialectique</option>');

    courseId = 'ayez-le-dernier-mot';
    const eloquence = await renderApp();
    expect(eloquence).toContain('value="ayez-le-dernier-mot" selected="">Éloquence</option>');

    for (const unavailableCourse of ['react', 'ancien-parcours', 'constructor']) {
      courseId = unavailableCourse;
      expect(await renderApp()).toContain('Votre parcours T-SQL');
    }
  });
});

it('ouvre la première leçon et le premier défi depuis la navigation principale', async () => {
  navigation.screen = 'lesson';
  const lesson = await renderApp();
  expect(lesson).toContain('value="M1" selected=""');
  expect(lesson).toMatch(/aria-current="location"[^>]+>.*?1\.1\.1/s);
  navigation.screen = 'challenge';
  expect(await renderApp()).toContain('value="1.1" selected=""');
});

it('bloque un lien §x.y.z d’une annexe en mode guidé et l’autorise en mode libre', async () => {
  const timer = vi.fn();
  vi.stubGlobal('window', { setTimeout: timer, clearTimeout: vi.fn() });
  await renderApp();
  expect(navigation.jumpSection).toBeTypeOf('function');
  navigation.jumpSection?.('§4.3.3');
  expect(navigation.navigate).not.toHaveBeenCalled();
  expect(timer).toHaveBeenCalledOnce();

  navigation.jumpSection?.('§1.1.1');
  expect(navigation.navigate).toHaveBeenCalledWith('lesson');
  navigation.navigate.mockClear();

  vi.stubGlobal('localStorage', {
    getItem: (key: string) => key === 'elearning_progress_v1:formation-ms-sql-server-tsql'
      ? JSON.stringify({ version: 1, mode: 'free_roam' }) : null,
  });
  await renderApp();
  navigation.jumpSection?.('§4.3.3');
  expect(navigation.navigate).toHaveBeenCalledWith('lesson');
});

it('corrige les positions de leçon et de défi mises en mémoire en mode libre', async () => {
  navigation.remembered = {
    'formation-ms-sql-server-tsql': {
      lesson: { moduleId: 'M3', sectionId: '3.5', subsectionId: '3.5.3', tab: 'quiz' },
      exerciseId: '4.8', annexId: 'D',
    },
  };
  navigation.screen = 'lesson';
  const lesson = await renderApp();
  expect(lesson).toContain('value="M1" selected=""');
  expect(lesson).not.toContain('Question 1 sur');
  navigation.screen = 'challenge';
  expect(await renderApp()).toContain('value="1.1" selected=""');
});

it('démarre C# en M1 et bloque les wikilinks de leçon et de guide jusqu’au Mode Libre', async () => {
  vi.stubGlobal('localStorage', { getItem: (key: string) => key === 'elearning_active_course' ? 'csharp' : null });
  vi.stubGlobal('window', { setTimeout: vi.fn(), clearTimeout: vi.fn() });
  navigation.screen = 'lesson';
  const lesson = await renderApp();
  expect(lesson).toContain('value="M1" selected=""');
  expect(lesson).toMatch(/aria-current="location"[^>]+>.*?Chapitre 01 - Installer .NET/s);
  expect(lesson).toContain('value="M2" disabled=""');
  const lockedLesson = csharpManifest.modules[1].sections[0].filePath;
  const lockedGuide = csharpManifest.modules[1].readmePath;
  for (const path of [lockedLesson, lockedGuide]) {
    const target = navigation.resolveWiki?.(path, '00 - Accueil.md');
    expect(target).toBeDefined();
    navigation.openWiki?.(target!);
    expect(navigation.toast).toMatchObject({ locked: true, message: expect.stringContaining('M2 est verrouillé') });
  }
  expect(navigation.navigate).not.toHaveBeenCalled();

  navigation.screen = 'challenge';
  const challenge = await renderApp();
  expect(challenge).toContain('value="CS-AT-01.1" selected=""');
  expect(challenge).toContain('value="CS-AT-10.1" disabled=""');
  navigation.challenge?.onSelectExercise('CS-AT-10.1');
  expect(navigation.navigate).not.toHaveBeenCalled();

  navigation.csharpProgress = { ...createInitialProgress(), mode: 'free_roam' };
  expect(await renderApp()).not.toContain('value="CS-AT-10.1" disabled=""');
  navigation.openWiki?.(navigation.resolveWiki!(lockedLesson, '00 - Accueil.md')!);
  expect(navigation.navigate).toHaveBeenCalledWith('lesson');
});

it.each([
  ['M5', '5.4', '5.5', 'CS-PROJET-04', 'CS-PROJET-05'],
  ['M6', '6.5', '6.6', 'CS-HELPDESK-05', 'CS-HELPDESK-06'],
])('applique les verrous de palier de %s dans l’arbre, le sommaire, les wikilinks et les défis', async (
  moduleId, lastOpenId, firstLockedId, lastOpenExercise, firstLockedExercise,
) => {
  vi.stubGlobal('localStorage', { getItem: (key: string) => key === 'elearning_active_course' ? 'csharp' : null });
  vi.stubGlobal('window', { setTimeout: vi.fn(), clearTimeout: vi.fn() });
  const manifest = csharpManifest as unknown as CourseManifest;
  const [m1] = manifest.modules;
  const module = manifest.modules.find((mod) => mod.id === moduleId)!;
  const locked = module.sections.find((section) => section.id === firstLockedId)!;
  const progress = createInitialProgress();
  progress.completedSubsections = m1.sections.flatMap((section) => section.subsections.map(({ id }) => id));
  progress.quizAttempts.M1 = { bestScorePct: 80, xpEarned: 100, perfect: false, attempts: 1 };
  for (const { id, xp } of manifest.exercises.filter((ex) => ex.moduleId === 'M1' && ex.pedagogicalRole === 'core')) {
    progress.exerciseProgress[id] = { completed: true, usedHintPenalty: false, xpEarned: xp };
  }
  progress.exerciseProgress[lastOpenExercise] = { completed: true, usedHintPenalty: false, xpEarned: 75 };
  navigation.csharpProgress = progress;
  navigation.inspectedModule = moduleId;

  const tree = await renderApp();
  expect(tree).toMatch(/<button[^>]*disabled=""[^>]*>(?:(?!<\/button>)[\s\S])*?Requis : M2/);

  navigation.remembered = {
    csharp: {
      lesson: { moduleId, sectionId: lastOpenId, subsectionId: `${lastOpenId}.1`, tab: 'lesson' },
      exerciseId: firstLockedExercise,
    },
  };
  navigation.screen = 'lesson';
  const lesson = await renderApp();
  expect(lesson).toMatch(/<button[^>]*disabled=""[^>]*>(?:(?!<\/button>)[\s\S])*?🔒 M2 · /);
  expect(lesson).toMatch(/<button[^>]*disabled=""[^>]*>(?:(?!<\/button>)[\s\S])*?Terminez M2 pour continuer/);
  const target = navigation.resolveWiki!(locked.filePath, '00 - Accueil.md')!;
  navigation.openWiki?.(target);
  expect(navigation.toast).toEqual({ locked: true, message: 'Étape verrouillée : terminez M2 ou activez le Mode Libre.' });
  expect(navigation.navigate).not.toHaveBeenCalled();

  navigation.screen = 'challenge';
  const challenge = await renderApp();
  expect(challenge).toContain(`value="${lastOpenExercise}">`);
  expect(challenge).toContain(`value="${firstLockedExercise}" disabled=""`);
  expect(challenge).toContain('value="CS-AT-01.1" selected=""');
  navigation.challenge?.onSelectExercise(firstLockedExercise);
  expect(navigation.navigate).not.toHaveBeenCalled();

  navigation.csharpProgress = { ...progress, mode: 'free_roam' };
  expect(await renderApp()).toContain(`value="${firstLockedExercise}" selected=""`);
  navigation.openWiki?.(target);
  expect(navigation.navigate).toHaveBeenCalledWith('lesson');
});

it('ouvre le débriefing après validation C# et retrouve la note enregistrée dans la progression du Carnet', async () => {
  vi.stubGlobal('localStorage', { getItem: (key: string) => key === 'elearning_active_course' ? 'csharp' : null });
  vi.stubGlobal('window', { setTimeout: vi.fn(), clearTimeout: vi.fn() });
  navigation.screen = 'challenge';
  navigation.csharpProgress = createInitialProgress();
  const exercise = (csharpManifest as unknown as CourseManifest).exercises[0];
  const note = 'Je testerai la sortie ligne par ligne avant de modifier le code.';
  expect(await renderApp()).not.toContain('Débriefing réflexif');
  navigation.challenge?.onSaveLearningNote?.(exercise, note);
  expect(navigation.csharpProgress.learningNotes).toEqual({});

  navigation.challenge?.onCompleteExercise(exercise, false, 'Console.WriteLine("Bienvenue");');
  expect(await renderApp()).toContain('Débriefing réflexif');
  navigation.challenge?.onSaveLearningNote?.(exercise, `  ${note}  `);
  expect(navigation.toast).toMatchObject({ message: 'Note enregistrée dans le Carnet d’apprentissage.' });
  navigation.csharpProgress = parseProgress(JSON.stringify(navigation.csharpProgress), 'csharp', 'storage');
  expect(navigation.csharpProgress.learningNotes[exercise.id]).toMatchObject({ note, title: exercise.title, moduleId: 'M1' });
  expect(await renderApp()).toContain(`value="${note}"`);
});

it('attribue les XP bonus d’un TP JavaScript et conserve le débriefing dans le Carnet', async () => {
  vi.stubGlobal('localStorage', { getItem: (key: string) => key === 'elearning_active_course' ? 'javascript' : null });
  vi.stubGlobal('window', { setTimeout: vi.fn(), clearTimeout: vi.fn() });
  navigation.screen = 'challenge';
  navigation.javascriptProgress = createInitialProgress();
  const exercise = (javascriptManifest as unknown as CourseManifest).exercises.find(({ id }) => id === 'CH01-TP03')!;
  navigation.remembered = { javascript: { exerciseId: exercise.id } };
  const note = 'Je relirai les messages de la console après chaque essai.';

  expect(await renderApp()).toContain(`${exercise.xp} XP bonus`);
  navigation.challenge?.onSaveLearningNote?.(exercise, note);
  expect(navigation.javascriptProgress.learningNotes).toEqual({});

  const code = 'console.log(typeof document);';
  navigation.challenge?.onCompleteExercise(exercise, false, code);
  expect(navigation.javascriptProgress.exerciseProgress[exercise.id]).toMatchObject({ completed: true, xpEarned: exercise.xp, lastCode: code });
  expect(await renderApp()).toContain('Débriefing réflexif');
  navigation.challenge?.onSaveLearningNote?.(exercise, ` ${note} `);
  navigation.javascriptProgress = parseProgress(JSON.stringify(navigation.javascriptProgress), 'javascript', 'storage');
  expect(navigation.javascriptProgress.learningNotes[exercise.id]).toMatchObject({ note, title: exercise.title, moduleId: 'M1' });
  expect(await renderApp()).toContain(`value="${note}"`);

  navigation.showLearningJournal = true;
  const journal = renderToStaticMarkup(<BadgesModal open courseId="javascript" badges={[]}
    progress={navigation.javascriptProgress} onClose={() => undefined}
    onImportProgress={() => undefined} onResetProgress={() => undefined} />);
  expect(journal).toContain('aria-pressed="true">Carnet d’apprentissage');
  expect(journal).toContain(note);
});
