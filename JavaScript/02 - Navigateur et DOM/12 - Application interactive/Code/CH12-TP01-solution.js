import { ajouter, basculer, supprimer } from './CH12-TP01-modele.mjs';
const initial = [{ id: 1, titre: 'Apprendre', faite: false }];
const avecAjout = ajouter(initial, { id: 2, titre: 'Pratiquer', faite: false });
const avecBascule = basculer(avecAjout, 1);
const final = supprimer(avecBascule, 2);
document.querySelector('#message').textContent = `Départ ${initial.length} / Ajout ${avecAjout.length} / Bascule ${avecBascule.find(x => x.id === 1).faite} / Fin ${final.length}`;
