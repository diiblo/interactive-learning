import path from 'node:path';
export function reportPath(folder, name) {
  if (typeof name !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(name)) {
    throw new Error('Nom invalide');
  }
  return path.join(folder, `${name}.json`);
}
