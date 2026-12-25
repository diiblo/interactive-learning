import { competences } from './data.mjs';
import { selectionner } from './calculs.mjs';
const noms = selectionner(competences, 3).map(({ nom }) => nom);
console.log(`Compétences : ${noms.join(', ')}`);
