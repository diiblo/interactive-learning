const CLE = 'js-lot04-theme';
const bouton = document.querySelector('#theme');
const message = document.querySelector('#message');
let actuel = 'clair';
try {
    const charge = localStorage.getItem(CLE);
    if (charge === 'clair' || charge === 'sombre')
        actuel = charge;
}
catch {
    message.textContent = 'Stockage indisponible.';
}
function afficher() { document.body.classList.toggle('sombre', actuel === 'sombre'); message.textContent = `Thème : ${actuel}`; }
bouton.addEventListener('click', () => { actuel = actuel === 'clair' ? 'sombre' : 'clair'; try {
    localStorage.setItem(CLE, actuel);
}
catch {
    message.textContent = 'Préférence non sauvegardée.';
    document.body.classList.toggle('sombre', actuel === 'sombre');
    return;
} afficher(); });
afficher();
