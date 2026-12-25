import path from 'node:path';
import { mkdir, writeFile } from 'node:fs/promises';
export async function writeReport(folder, entries, env = process.env) {
  if (!Array.isArray(entries) || entries.some(e => typeof e?.done !== 'boolean')) {
    throw new TypeError('Tâches invalides');
  }
  const name = env.REPORT_NAME ?? 'bilan';
  if (!/^[a-zA-Z0-9_-]+$/.test(name)) throw new Error('Nom de rapport invalide');
  const summary = { count: entries.length, completed: entries.filter(e => e.done).length };
  summary.remaining = summary.count - summary.completed;
  await mkdir(folder, { recursive: true });
  const file = path.join(folder, `${name}.json`);
  await writeFile(file, JSON.stringify(summary, null, 2) + '\n', 'utf8');
  return { file, summary };
}
