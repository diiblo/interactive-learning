import {validateSnapshot} from './board.mjs';
const KEY='kanbanjs-v1';
export function createBrowserStorage(storage=globalThis.localStorage){
  return {
    load(){
      try {const value=storage.getItem(KEY);return value===null?[]:validateSnapshot(JSON.parse(value));}
      catch {return [];}
    },
    save(tasks){try {storage.setItem(KEY,JSON.stringify(tasks));return true;}catch{return false;}}
  };
}
