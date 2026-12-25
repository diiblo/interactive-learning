import { readdir } from 'node:fs/promises';
export async function listMarkdown(folder) {
  const entries = await readdir(folder, { withFileTypes: true });
  return entries
    .filter(e => e.isFile() && e.name.toLowerCase().endsWith('.md'))
    .map(e => e.name)
    .sort((a, b) => a.localeCompare(b, 'fr'));
}
