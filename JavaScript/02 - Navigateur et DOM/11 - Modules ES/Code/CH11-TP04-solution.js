import { calculerTotal } from './CH11-TP04-calcul.mjs';
import { rendreMontant } from './CH11-TP04-vue.mjs';
const form = document.querySelector('#form'), champ = document.querySelector('#champ'), quantite = document.querySelector('#quantite'), message = document.querySelector('#message');
form.addEventListener('submit', e => { e.preventDefault(); try {
    if (!champ.value.trim() || !quantite.value.trim())
        throw new Error('Champs requis');
    rendreMontant(message, calculerTotal(Number(champ.value), Number(quantite.value)));
}
catch (err) {
    message.textContent = err.message;
} });
