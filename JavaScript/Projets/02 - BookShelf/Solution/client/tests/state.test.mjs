import test from 'node:test';
import assert from 'node:assert/strict';
import {filtrerEtTrier,verifierFormulaire} from '../src/state.js';
test('filtre insensible à la casse et ne modifie pas les données',()=>{
 const livres=[{titre:'Zebra',auteur:'Ada'},{titre:'JavaScript',auteur:'Mina'}];
 assert.equal(filtrerEtTrier(livres,'JAVA').length,1);
 assert.equal(livres[0].titre,'Zebra');
});
test('recherche vide renvoie une liste triée',()=>{
 assert.deepEqual(filtrerEtTrier([{titre:'Z',auteur:'A'},{titre:'B',auteur:'B'}]).map(l=>l.titre),['B','Z']);
});
test('refuse les titres vides et années invalides',()=>{
 assert.ok(verifierFormulaire({titre:' ',auteur:'A',annee:2024}));
 assert.ok(verifierFormulaire({titre:'A',auteur:'B',annee:1400}));
 assert.equal(verifierFormulaire({titre:'A',auteur:'B',annee:2024}),null);
});
