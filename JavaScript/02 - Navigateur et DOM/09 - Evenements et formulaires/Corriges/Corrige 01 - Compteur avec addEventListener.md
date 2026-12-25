# Corrigé 01 — Compteur avec addEventListener

> À lire après une tentative réelle du TP.

## Démarche

L’état est stocké dans `compte`, et l’interface affiche sa valeur après chaque clic.

## Solution JavaScript

```js
const bouton = document.querySelector('#ajouter');
 const compteur = document.querySelector('#compteur');
 let compte = 0;
 bouton.addEventListener('click', () => {
   compte += 1;
   compteur.textContent = String(compte);
 });
```

## Exécuter et vérifier

Ouvre [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP01-corrige.html|la page corrigée]] dans un navigateur ; elle charge [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP01-solution.js|le script solution]].

- [ ] Après trois clics, la page affiche 3.
- [ ] Un clic ne provoque qu’une incrémentation.

## Erreurs possibles

- Attacher plusieurs fois le même écouteur après un rendu.
- Oublier `preventDefault()` sur le formulaire ou utiliser un sélecteur incorrect.

**Retour :** [[02 - Navigateur et DOM/09 - Evenements et formulaires/TP/TP 01 - Compteur avec addEventListener|revenir à l’énoncé]].
