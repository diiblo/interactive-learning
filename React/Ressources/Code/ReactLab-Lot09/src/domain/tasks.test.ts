import { describe, it, expect } from 'vitest';
import { filterTasks, getTaskStats, type Task } from './tasks';
const tasks: Task[] = [
  { id: '1', title: 'Écrire des tests', done: true },
  { id: '2', title: 'Tester le clavier', done: false },
  { id: '3', title: 'Documenter la recette', done: false },
];
describe('fonctions métier pures', () => {
  it('filtre sans tenir compte de la casse ni des espaces', () => {
    expect(filterTasks(tasks, '  TEST ')).toHaveLength(2);
  });
  it('ne modifie pas le tableau initial', () => {
    filterTasks(tasks, 'test');
    expect(tasks).toHaveLength(3);
    expect(tasks[0].title).toBe('Écrire des tests');
  });
  it('calcule le total et les tâches terminées', () => {
    expect(getTaskStats(tasks)).toEqual({ total: 3, done: 1 });
  });
  it('accepte le tableau vide', () => {
    expect(getTaskStats([])).toEqual({ total: 0, done: 0 });
  });
});
