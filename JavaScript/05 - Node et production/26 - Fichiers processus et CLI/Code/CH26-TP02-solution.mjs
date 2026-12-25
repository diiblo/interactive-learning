import path from 'node:path';
import { mkdir, writeFile } from 'node:fs/promises';
export async function saveProfile(folder, profile) {
  if (typeof profile?.name !== 'string' || !profile.name.trim()) {
    throw new TypeError('Nom requis');
  }
  await mkdir(folder, { recursive: true });
  const file = path.join(folder, 'profil.json');
  await writeFile(file, JSON.stringify(profile, null, 2) + '\n', 'utf8');
  return file;
}
