import { ajouterProduit, produitsDisponibles } from './CH11-TP05-catalogue.mjs';
const form = document.querySelector('#form'), champ = document.querySelector('#champ'), quantite = document.querySelector('#quantite'), liste = document.querySelector('#liste'), message = document.querySelector('#message');
let produits = [{ id: 1, nom: 'Stylo', stock: 5 }];
function afficher() { liste.replaceChildren(); for (const p of produitsDisponibles(produits)) {
    const li = document.createElement('li');
    li.textContent = `${p.nom} (${p.stock})`;
    liste.append(li);
} }
form.addEventListener('submit', e => { e.preventDefault(); const nom = champ.value.trim(), stock = Number(quantite.value); if (!nom || !quantite.value.trim() || !Number.isInteger(stock) || stock < 0) {
    message.textContent = 'Produit ou stock invalide.';
    return;
} produits = ajouterProduit(produits, nom, stock); message.textContent = 'Produit ajouté.'; afficher(); });
afficher();
