# Corrigé 04 — Mémoriser un thème

> À lire après un essai personnel. Utilise également [[02 - Navigateur et DOM/10 - Validation et stockage/Code/CH10-TP04-corrige.html|la page corrigée]] pour constater le fonctionnement.

## Démarche

Le traitement vérifie les entrées avant les effets de bord. Pour les données locales, une lecture ou une écriture peut échouer et doit être gérée.

## Solution complète du fichier principal

```js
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
```

**Fichier exécutable :** [[02 - Navigateur et DOM/10 - Validation et stockage/Code/CH10-TP04-solution.js|ouvrir la solution JS]].

## Pourquoi cette solution fonctionne

- Créer un bouton `#theme` qui alterne clair/sombre.
- Sauvegarder la préférence sous `js-lot04-theme`.
- Restaurer la préférence au chargement ; ignorer toute autre valeur.
- Afficher le thème actif dans `#message`.

## Tests à reproduire

1. Le bouton change l’apparence.
2. Un rechargement restaure le thème.
3. Une valeur inattendue est remplacée par clair.

## Piège à éviter

Ne pas recopier la solution sans comprendre les changements. Recommencer en fermant cette note, puis modifier volontairement une valeur ou un événement pour observer la conséquence.
