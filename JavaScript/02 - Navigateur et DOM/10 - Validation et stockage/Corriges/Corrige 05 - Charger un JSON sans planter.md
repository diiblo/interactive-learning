# Corrigé 05 — Charger un JSON sans planter

> À lire après un essai personnel. Utilise également [[02 - Navigateur et DOM/10 - Validation et stockage/Code/CH10-TP05-corrige.html|la page corrigée]] pour constater le fonctionnement.

## Démarche

Le traitement vérifie les entrées avant les effets de bord. Pour les données locales, une lecture ou une écriture peut échouer et doit être gérée.

## Solution complète du fichier principal

```js
const ul = document.querySelector('#liste');
const message = document.querySelector('#message');
let notes = [];
try {
    const data = JSON.parse(localStorage.getItem('js-lot04-notes') ?? '[]');
    if (Array.isArray(data))
        notes = data.filter(n => typeof n === 'string' && n.trim().length > 0 && n.length < 60);
}
catch {
    message.textContent = 'Données locales illisibles.';
}
for (const note of notes) {
    const li = document.createElement('li');
    li.textContent = note;
    ul.append(li);
}
message.textContent = `${notes.length} note(s) retenue(s).`;
```

**Fichier exécutable :** [[02 - Navigateur et DOM/10 - Validation et stockage/Code/CH10-TP05-solution.js|ouvrir la solution JS]].

## Pourquoi cette solution fonctionne

- Charger la clé `js-lot04-notes`.
- Si JSON invalide, utiliser un tableau vide sans erreur bloquante.
- Conserver seulement des chaînes non vides de moins de 60 caractères.
- Afficher les notes dans une liste sûre et indiquer le nombre retenu.

## Tests à reproduire

1. `null` et `{}` ne cassent pas la page.
2. Les entrées invalides sont ignorées.
3. Aucun texte de l’utilisateur n’est interprété comme HTML.

## Piège à éviter

Ne pas recopier la solution sans comprendre les changements. Recommencer en fermant cette note, puis modifier volontairement une valeur ou un événement pour observer la conséquence.
