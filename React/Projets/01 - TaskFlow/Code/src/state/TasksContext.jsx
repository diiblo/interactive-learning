import { createContext, useContext, useEffect, useReducer } from 'react';
import { CLE_STOCKAGE, lireTaches, tasksReducer } from './tasksReducer.js';
const TasksContext = createContext(null);
export function TachesProvider({ children }) {
  const [taches, dispatch] = useReducer(tasksReducer, undefined, lireTaches);
  useEffect(() => {
    try { localStorage.setItem(CLE_STOCKAGE, JSON.stringify(taches)); }
    catch (erreur) { console.warn('Stockage local indisponible', erreur); }
  }, [taches]);
  return <TasksContext.Provider value={{ taches, dispatch }}>{children}</TasksContext.Provider>;
}
export function useTaches() {
  const val = useContext(TasksContext);
  if (!val) throw new Error('useTaches nécessite TachesProvider');
  return val;
}
