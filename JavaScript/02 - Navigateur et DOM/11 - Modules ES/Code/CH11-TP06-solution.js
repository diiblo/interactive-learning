import { normaliserNom, ajouterFavori } from './CH11-TP06-modele.mjs';
import { charger, sauver } from './CH11-TP06-stockage.mjs';
import { rendre } from './CH11-TP06-vue.mjs';
const form = document.querySelector('#form'), champ = document.querySelector('#champ'), liste = document.querySelector('#liste'), message = document.querySelector('#message');
let favoris = charger();
const afficher = () => rendre(favoris, liste);
form.addEventListener('submit', e => { e.preventDefault(); const nom = normaliserNom(champ.value); if (nom.length < 2 || nom.length > 30) {
    message.textContent = 'Nom attendu : 2 à 30 caractères';
    return;
} favoris = ajouterFavori(favoris, nom); afficher(); message.textContent = sauver(favoris) ? 'Favori sauvegardé.' : 'Stockage indisponible.'; champ.value = ''; });
liste.addEventListener('click', e => { const b = e.target.closest('button[data-id]'); if (!b || !liste.contains(b))
    return; favoris = favoris.filter(f => f.id !== Number(b.dataset.id)); afficher(); message.textContent = sauver(favoris) ? 'Favori supprimé.' : 'Stockage indisponible.'; });
afficher();
