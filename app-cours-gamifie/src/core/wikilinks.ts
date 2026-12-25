import type { CourseManifest } from './types';

export type WikiTarget =
  | { kind: 'lesson'; moduleId: string; sectionId: string; subsectionId: string | null }
  | { kind: 'exercise'; exerciseId: string; solution: boolean }
  | { kind: 'annex'; annexId: string }
  | { kind: 'download'; fileName: string; text: string; annexId?: string };

export function createWikiResolver(manifest: CourseManifest) {
  const paths = new Map<string, WikiTarget>();
  const names = new Map<string, WikiTarget | null>();
  const normalize = (value: string) => {
    const parts: string[] = [];
    for (const part of value.trim().split('/')) {
      if (part === '..') {
        if (!parts.length) return '';
        parts.pop();
      } else if (part && part !== '.') {
        parts.push(part);
      }
    }
    return parts.join('/').replace(/\.md$/i, '').normalize('NFC').toLowerCase();
  };

  const addTarget = (path: string, target: WikiTarget) => {
    const key = normalize(path);
    paths.set(key, target);
    const name = key.split('/').at(-1) ?? key;
    names.set(name, names.has(name) ? null : target);
  };

  for (const mod of manifest.modules) {
    for (const sec of mod.sections) {
      for (const sub of sec.subsections) {
        addTarget(sub.filePath, { kind: 'lesson', moduleId: mod.id, sectionId: sec.id, subsectionId: sub.id });
      }
      if (!sec.subsections.some((sub) => sub.filePath === sec.filePath)) {
        addTarget(sec.filePath, { kind: 'lesson', moduleId: mod.id, sectionId: sec.id, subsectionId: null });
      }
    }
  }
  for (const exercise of manifest.exercises) {
    if (exercise.language !== 'javascript' && exercise.language !== 'blazor') continue;
    if (exercise.project && exercise.language === 'javascript') continue;
    if (!exercise.project) addTarget(exercise.sourcePath, { kind: 'exercise', exerciseId: exercise.id, solution: false });
    if (exercise.solutionPath) {
      addTarget(exercise.solutionPath, { kind: 'exercise', exerciseId: exercise.id, solution: true });
    }
  }
  for (const annex of [...manifest.annexes, ...manifest.references ?? []]) {
    addTarget(annex.filePath, { kind: 'annex', annexId: annex.id });
    // SQL annex files live beside the Markdown note. C# resources use dedicated groups.
    if (annex.filePath.endsWith('.md')) {
      const dir = annex.filePath.split('/').slice(0, -1).join('/');
      for (const file of annex.files ?? []) {
        addTarget(`${dir}/${file.filePath}`, {
          kind: 'download', ...(manifest.courseId === 'blazor' && { annexId: annex.id }), fileName: file.filePath.split('/').at(-1)!, text: file.text,
        });
      }
    }
  }

  return (wiki: string, sourcePath: string): WikiTarget | undefined => {
    let path: string;
    try {
      path = decodeURIComponent(wiki.split('#')[0]) || sourcePath;
    } catch {
      return undefined;
    }
    const sourceDir = sourcePath.split('/').slice(0, -1).join('/');
    const key = normalize(path);
    if (path.startsWith('/')) return paths.get(key);
    return paths.get(normalize([sourceDir, path].filter(Boolean).join('/'))) ??
      paths.get(key) ?? names.get(key) ?? undefined;
  };
}
