# Corrigé 02 — Prévisualiser une saisie

> À lire après une tentative réelle du TP.

## Démarche

Le navigateur émet `input` au fur et à mesure de la saisie, contrairement à un simple clic.

## Solution JavaScript

```js
const nom = document.querySelector('#nom');
 const apercu = document.querySelector('#apercu');
 nom.addEventListener('input', () => {
   const valeur = nom.value.trim();
   apercu.textContent = valeur ? `Bonjour, ${valeur} !` : 'Bonjour !';
 });
```

## Exécuter et vérifier

Ouvre [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP02-corrige.html|la page corrigée]] dans un navigateur ; elle charge [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP02-solution.js|le script solution]].

- [ ] La prévisualisation change à chaque caractère.
- [ ] Effacer le champ rétablit « Bonjour ! ».

## Erreurs possibles

- Attacher plusieurs fois le même écouteur après un rendu.
- Oublier `preventDefault()` sur le formulaire ou utiliser un sélecteur incorrect.

**Retour :** [[02 - Navigateur et DOM/09 - Evenements et formulaires/TP/TP 02 - Prévisualiser une saisie|revenir à l’énoncé]].
