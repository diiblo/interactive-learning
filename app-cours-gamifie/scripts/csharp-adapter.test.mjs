import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';
import manifest from '../src/generated/csharp-manifest.json';
import quizBank from '../src/generated/csharp-quiz-bank.json';
import { buildCsharpManifest } from './csharp-adapter.mjs';
import { buildCsharpQuizBank } from './csharp-quiz-bank.mjs';

it('reconstruit le manifeste et les quiz à partir du coffre C#', async () => {
  const root = fileURLToPath(new URL('../../C%23/', import.meta.url));
  const result = await buildCsharpManifest(root);
  expect(result).toEqual(manifest);
  expect(buildCsharpQuizBank(result)).toEqual(quizBank);
  expect(JSON.stringify(result)).not.toContain('C#.zip');
});

it('ingère uniquement les notes et les fichiers pédagogiques pris en charge', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'csharp-vault-'));
  try {
    await writeFile(path.join(root, 'C#.zip'), 'non importé');
    for (let num = 1; num <= 7; num++) {
      const dir = path.join(root, `0${num} - Partie ${num}`);
      await mkdir(dir);
      await writeFile(path.join(dir, `Chapitre 0${num} - Leçon.md`), [
        '---', 'type: cours', '---', '# Leçon', '- [ ] Recette', '```dataviewjs', 'dv.pages()', '```',
      ].join('\n'));
    }
    const result = await buildCsharpManifest(root);
    expect(result.counts).toMatchObject({ modules: 7, subsections: 7, checklistFiles: 7, annexes: 0 });
    expect(result.modules[0].sections[0].subsections[0].contentMd).toBe('# Leçon\n- [ ] Recette');
    expect(JSON.stringify(result)).not.toContain('C#.zip');

    const empty = path.join(root, '0Note vide.md');
    await writeFile(empty, '');
    await expect(buildCsharpManifest(root)).rejects.toThrow('Fichier C# vide');
    await writeFile(empty, '---\ntype: cours\n---\n');
    await expect(buildCsharpManifest(root)).rejects.toThrow('Note C# vide après nettoyage');
  } finally {
    await rm(root, { force: true, recursive: true });
  }
});
