import { readFile } from 'node:fs/promises';
export function capabilities() {
  return {
    hasDocument: typeof document !== 'undefined',
    hasWindow: typeof window !== 'undefined',
    hasReadFile: typeof readFile === 'function'
  };
}
