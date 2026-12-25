import test from 'node:test';
import assert from 'node:assert/strict';
import { filtrerLivres } from './CH18-TP05-solution.js';
test('filtre sans majuscules',()=> assert.equal(filtrerLivres([{titre:'JavaScript'}],'java').length,1));
test('aucun résultat',()=> assert.deepEqual(filtrerLivres([{titre:'CSS'}],'python'),[]));
