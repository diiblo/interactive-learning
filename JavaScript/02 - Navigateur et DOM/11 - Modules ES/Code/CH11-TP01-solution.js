import { prixTTC, formatEuro } from './CH11-TP01-outils.mjs';
document.querySelector('#message').textContent = formatEuro(prixTTC(50, 0.2));
