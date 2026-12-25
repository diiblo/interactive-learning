import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ChallengeWorkspaceView, SchemaSamplePreview } from './ChallengeWorkspaceView';
import javascriptManifest from '../generated/javascript-manifest.json';
import csharpManifest from '../generated/csharp-manifest.json';
import sqlManifest from '../generated/course-manifest.json';
import type { CourseManifest } from '../core/types';
import { createInitialProgress } from '../core/gamification';

const employees = {
  name: 'Employes',
  rowCount: 6,
  columns: [
    { columnName: 'EmployeId', dataType: 'INT', isNullable: false, isPrimaryKey: true, foreignKeyTable: null },
    { columnName: 'Nom', dataType: 'NVARCHAR(60)', isNullable: true, isPrimaryKey: false, foreignKeyTable: null },
  ],
  sampleRows: Array.from({ length: 6 }, (_, index) => ({
    EmployeId: index + 10,
    Nom: index === 2 ? null : `Employé ${index + 1}`,
  })),
};

describe('SchemaSamplePreview', () => {
  it('displays the first five supplied rows, including NULL values', () => {
    const html = renderToStaticMarkup(<SchemaSamplePreview table={employees} />);

    expect(html).toContain('5 lignes');
    expect(html).toContain('Employé 1');
    expect(html).toContain('Employé 5');
    expect(html).not.toContain('Employé 6');
    expect(html).toContain('<span class="sql-null">NULL</span>');
  });

  it('explains when a table has no sample rows', () => {
    const html = renderToStaticMarkup(
      <SchemaSamplePreview table={{ ...employees, rowCount: 0, sampleRows: [] }} />,
    );

    expect(html).toContain('Aucune ligne à afficher.');
    expect(html).not.toContain('<table');
  });
});

describe('ChallengeWorkspaceView C#', () => {
  it('propose l’éditeur, les indices et le corrigé sans le moteur SQL', () => {
    const html = renderToStaticMarkup(
      <ChallengeWorkspaceView
        manifest={csharpManifest as unknown as CourseManifest} progress={createInitialProgress()}
        exerciseId="CS-AT-01.1" sqlConnected onSelectExercise={() => undefined}
        onCompleteExercise={() => undefined} onJumpSectionRef={() => undefined}
      />,
    );
    expect(html).toContain('Éditeur C#');
    expect(html).toContain('Indices progressifs');
    expect(html).toContain('<summary>Corrigé officiel</summary>');
    expect(html).toContain('Comparer mon code');
    expect(html).not.toContain('Conteneur SQL Server');
  });

  it('filtre les défis par rôle et maintient les projets verrouillés en guidé', () => {
    const props = {
      manifest: csharpManifest as unknown as CourseManifest, progress: createInitialProgress(),
      exerciseId: 'CS-AT-01.1', sqlConnected: false, onSelectExercise: () => undefined,
      onCompleteExercise: () => undefined, onJumpSectionRef: () => undefined,
    };
    const practice = renderToStaticMarkup(<ChallengeWorkspaceView {...props} csharpExerciseFilter="practice" />);
    expect(practice).toContain('aria-label="Rôle pédagogique"');
    expect(practice).toContain('value="practice" selected="">Entraînement');
    expect(practice).toContain('value="CS-AT-01.3"');
    expect(practice).not.toContain('value="CS-AT-01.1"');
    const projects = renderToStaticMarkup(<ChallengeWorkspaceView {...props} csharpExerciseFilter="milestone" />);
    expect(projects).toMatch(/<select id="active-exercise" disabled=""/);
    expect(projects).toContain('Aucun défi accessible');
    expect(projects).toContain('value="CS-HELPDESK-01" disabled=""');
    expect(projects).not.toContain('value="CS-PROJET-01"');
  });
});

it('reprend la pénalité C# après avoir quitté puis rouvert un défi', () => {
  const html = renderToStaticMarkup(<ChallengeWorkspaceView
    manifest={csharpManifest as unknown as CourseManifest}
    progress={{ ...createInitialProgress(), hintedExerciseIds: ['CS-AT-01.1'] }}
    exerciseId="CS-AT-01.1" sqlConnected={false} onSelectExercise={() => undefined}
    onCompleteExercise={() => undefined} onJumpSectionRef={() => undefined}
  />);
  expect(html).toContain('28 XP disponibles');
});

it('garde la sauvegarde et la restauration en classe D avec un corrigé à comparer', () => {
  const html = renderToStaticMarkup(<ChallengeWorkspaceView
    manifest={sqlManifest as unknown as CourseManifest} progress={{ ...createInitialProgress(), mode: 'free_roam' }}
    exerciseId="7.8" sqlConnected onSelectExercise={() => undefined}
    onCompleteExercise={() => undefined} onJumpSectionRef={() => undefined}
  />);
  expect(html).toContain('T-SQL avancé · Vérification manuelle');
  expect(html).toContain('Votre script de sauvegarde ou de restauration');
  expect(html).toContain('Comparer avec le corrigé officiel');
  expect(html).not.toContain('Réinitialiser la base');
});

it('permet d’initialiser une base absente sans activer les boutons d’exécution', () => {
  const html = renderToStaticMarkup(<ChallengeWorkspaceView
    manifest={sqlManifest as unknown as CourseManifest} progress={{ ...createInitialProgress(), mode: 'free_roam' }}
    exerciseId="4.8" sqlConnected sqlTablesReady={false} onSelectExercise={() => undefined}
    onCompleteExercise={() => undefined} onJumpSectionRef={() => undefined}
  />);
  expect(html).toContain('Initialisez les tables');
  expect(html).toMatch(/<button type="button" disabled=""[^>]*>[^<]*(?:<svg[^]*?<\/svg>)?<span>Valider/);
});

describe('Exercices bonus SQL Server', () => {
  const props = {
    manifest: sqlManifest as unknown as CourseManifest, progress: { ...createInitialProgress(), mode: 'free_roam' as const },
    sqlConnected: true, sqlTablesReady: true, exerciseId: 'lbd-02-1',
    onSelectExercise: () => undefined, onCompleteExercise: () => undefined, onJumpSectionRef: () => undefined,
  };

  it('propose le filtre, l’éditeur, le lint et le corrigé si AdventureWorks manque', () => {
    const html = renderToStaticMarkup(<ChallengeWorkspaceView {...props} sqlExerciseFilter="vault" />);
    expect(html).toContain('Défis essentiels (84)');
    expect(html).toContain('Vault LBD · AdventureWorks2025');
    expect(html).toContain('AdventureWorks2025 est indisponible');
    expect(html).toContain('Éditeur T-SQL');
    expect(html).toContain('Analyse statique T-SQL');
    expect(html).toContain('Comparer avec le corrigé');
    expect(html).toContain('Indices progressifs');
    expect(html).not.toContain('value="3.1"');
    expect(html).not.toContain('Réinitialiser la base');
    expect(html).not.toContain('Valider (+');
  });

  it('active la lecture si AdventureWorks est disponible, même sans les tables Boutique', () => {
    const html = renderToStaticMarkup(<ChallengeWorkspaceView {...props} sqlTablesReady={false} adventureWorksReady />);
    expect(html).toContain('AdventureWorks2025 · Lecture seule');
    expect(html).toContain('Valider (+20 XP)');
    expect(html).not.toMatch(/<button type="button" disabled=""[^>]*>[^<]*(?:<svg[^]*?<\/svg>)?<span>Exécuter/);
  });

  it('garde le laboratoire LBD en validation guidée même si AdventureWorks est disponible', () => {
    const html = renderToStaticMarkup(<ChallengeWorkspaceView {...props} exerciseId="lbd-19-2" adventureWorksReady />);
    expect(html).toContain('Vault LBD · LBD_GestionCommerciale');
    expect(html).toContain('Validation guidée');
    expect(html).not.toContain('Valider (+');
  });

  it('liste les 24 étapes et le projet final dans leur ordre sous un filtre dédié', () => {
    const activeProject = { ...props, exerciseId: 'fil-rouge-01' };
    const html = renderToStaticMarkup(<ChallengeWorkspaceView {...activeProject} sqlExerciseFilter="fil-rouge" />);
    expect(html).toContain('Projet fil rouge (25)');
    expect(html).toContain('Exercices Vault LBD (245)');
    expect(html).toContain('Défis essentiels (84)');
    expect(html).toContain('Projet fil rouge · AdventureWorks2025');
    expect(html).toContain('Validation guidée');
    expect(html).toContain('Éditeur T-SQL');
    expect(html).toContain('Analyse statique T-SQL');
    expect(html).toContain('Indices progressifs');
    expect(html).toContain('Comparer avec le corrigé');
    expect(html).not.toContain('value="3.1"');
    expect(html).not.toContain('value="lbd-02-1"');
    expect([...html.matchAll(/value="(fil-rouge-(?:\d{2}|final))"/g)].map(([, id]) => id)).toEqual([
      ...Array.from({ length: 24 }, (_, index) => `fil-rouge-${String(index + 1).padStart(2, '0')}`),
      'fil-rouge-final',
    ]);
  });

  it('place le projet après Boutique et active la validation SELECT sans les tables Boutique', () => {
    const html = renderToStaticMarkup(
      <ChallengeWorkspaceView {...props} exerciseId="fil-rouge-07" sqlTablesReady={false} adventureWorksReady />,
    );
    expect(html.indexOf('value="8.8"')).toBeLessThan(html.indexOf('value="fil-rouge-01"'));
    expect(html).toContain('AdventureWorks2025 · Lecture seule');
    expect(html).toContain('Valider (+35 XP)');
    expect(html).not.toContain('Réinitialiser la base');
  });

  it('affiche le badge du Projet final et garde son script dans la validation guidée', () => {
    const html = renderToStaticMarkup(
      <ChallengeWorkspaceView {...props} exerciseId="fil-rouge-final" sqlExerciseFilter="fil-rouge" adventureWorksReady />,
    );
    expect(html).toContain('Projet final · LBD_GestionCommerciale');
    expect(html).toContain('Validation guidée');
    expect(html).toContain('Dossier de remise');
    expect(html).toContain('Comparer avec le corrigé');
    expect(html).not.toContain('Valider (+');
  });
});

it('réinitialise le cycle de vie de l’éditeur SQL quand le défi sélectionné change', () => {
  const props = {
    manifest: sqlManifest as unknown as CourseManifest, progress: { ...createInitialProgress(), mode: 'free_roam' as const },
    sqlConnected: false, onSelectExercise: () => undefined,
    onCompleteExercise: () => undefined, onJumpSectionRef: () => undefined,
  };
  expect(ChallengeWorkspaceView({ ...props, exerciseId: '4.8' })?.key).toBe('4.8');
  expect(ChallengeWorkspaceView({ ...props, exerciseId: '2.7' })?.key).toBe('2.7');
});

describe('ChallengeWorkspaceView JavaScript', () => {
  const props = {
    manifest: javascriptManifest as unknown as CourseManifest, progress: createInitialProgress(),
    sqlConnected: false, onSelectExercise: () => undefined,
    onCompleteExercise: () => undefined, onJumpSectionRef: () => undefined,
  };

  it('rend le code de départ, la console et le lint dans un défi JavaScript', () => {
    const html = renderToStaticMarkup(<ChallengeWorkspaceView {...props} exerciseId="CH01-TP01" />);
    expect(html).toContain('Éditeur JavaScript');
    expect(html).toContain('Exécuter le JavaScript');
    expect(html).toContain('Console JavaScript');
    expect(html).toContain('Analyse statique JavaScript');
    expect(html).toContain('Corrigé officiel');
    expect(html).toContain('type="checkbox"');
    expect(html).not.toContain('Réinitialiser la base');
  });

  it('ouvre le corrigé lié et garde un trajet de validation pour les fichiers HTML', () => {
    const html = renderToStaticMarkup(
      <ChallengeWorkspaceView {...props} exerciseId="CH01-TP02" showExerciseSolution />,
    );
    expect(html).toMatch(/<details[^>]+open=""/);
    expect(html).toContain('Exécutez la recette dans l’environnement indiqué');
    expect(html).toContain('Télécharger les fichiers du parcours');
  });

  it('filtre les défis par rôle et laisse visibles les options verrouillées', () => {
    const render = (filter: 'core' | 'practice' | 'milestone') => renderToStaticMarkup(
      <ChallengeWorkspaceView {...props} exerciseId="CH01-TP01" javascriptExerciseFilter={filter} />,
    );
    const core = render('core');
    expect(core).toContain('value="CH01-TP01" selected=""');
    expect(core).not.toContain('value="CH01-TP03"');
    expect(core).toMatch(/value="CH07-TP01" disabled="">🔒 /);
    const practice = render('practice');
    expect(practice).toContain('value="CH01-TP03"');
    expect(practice).not.toContain('value="CH01-TP01"');
    const projects = render('milestone');
    expect(projects).toContain('Aucun défi accessible');
    expect(projects).toMatch(/value="PROJET-02" disabled="">🔒 Requis : M2/);
    expect(projects).not.toContain('value="CH01-TP01"');
  });
});

it('désactive un défi verrouillé et corrige une sélection directe vers M4 en guidé', () => {
  const html = renderToStaticMarkup(<ChallengeWorkspaceView manifest={sqlManifest as unknown as CourseManifest}
    progress={createInitialProgress()} exerciseId="4.8" sqlConnected={false}
    onSelectExercise={() => undefined} onCompleteExercise={() => undefined} onJumpSectionRef={() => undefined} />);
  expect(html).toMatch(/<option[^>]*value="4.8"[^>]*disabled="">🔒 Défi 4.8/);
  expect(html).toContain('value="1.1" selected=""');
  expect(html).not.toMatch(/<h1[^>]*>CTE récursive/);
});

it.each([
  [sqlManifest, '1.1'], [csharpManifest, 'CS-AT-01.1'], [javascriptManifest, 'CH01-TP01'],
] as const)('affiche le débriefing et la note uniquement après validation (%#)', (manifest, exerciseId) => {
  const props = {
    manifest: manifest as unknown as CourseManifest, exerciseId, sqlConnected: false,
    onSelectExercise: () => undefined, onCompleteExercise: () => undefined, onJumpSectionRef: () => undefined,
    onSaveLearningNote: () => undefined,
  };
  expect(renderToStaticMarkup(<ChallengeWorkspaceView {...props} progress={createInitialProgress()} />))
    .not.toContain('Débriefing réflexif');
  const progress = createInitialProgress();
  progress.exerciseProgress[exerciseId] = { completed: true, usedHintPenalty: false, xpEarned: 40 };
  progress.learningNotes[exerciseId] = {
    note: 'Préparer un test de référence', title: 'Défi', moduleId: 'M1', updatedAt: '2026-12-20T08:00:00.000Z',
  };
  const html = renderToStaticMarkup(<ChallengeWorkspaceView {...props} progress={progress} />);
  expect(html).toContain('Débriefing réflexif');
  expect(html).toContain('Enregistrer dans mon Carnet');
  expect(html).toContain('value="Préparer un test de référence"');
});
