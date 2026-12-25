# Corrigé TP 06 — Réparer un effet et livrer ReactLab V4

**Chapitre 10** · [[02 - Interactivite et etat/10 - Effets et references/TP/TP 06 - Réparer un effet et livrer ReactLab V4|Retour à l’énoncé]]

## Une solution possible

```jsx
// Extraits ciblés à intégrer à App.jsx et ProjectToolbar.jsx
import { useEffect, useRef, useState } from 'react';
import { projets as valeursInitiales } from './data/portfolio.js';
function lireProjets() {
  try {
    const texte = localStorage.getItem('reactlab-projets-v4');
    const val = texte ? JSON.parse(texte) : valeursInitiales;
    return Array.isArray(val) ? val : valeursInitiales;
  } catch { return valeursInitiales; }
}
// Dans App() :
const [projets, setProjets] = useState(lireProjets);
const rechercheRef = useRef(null);
const nbPublies = projets.filter(p => p.publie).length;
useEffect(() => { localStorage.setItem('reactlab-projets-v4', JSON.stringify(projets)); }, [projets]);
useEffect(() => { document.title = `ReactLab (${nbPublies})`; }, [nbPublies]);
function reinitialiser() { setProjets(valeursInitiales); }
// Dans le rendu d'App : <button onClick={reinitialiser}>Réinitialiser</button>
// Fournir rechercheRef au composant ProjectToolbar, l'appliquer à <input ref={rechercheRef} />,
// et afficher <button type="button" onClick={() => rechercheRef.current?.focus()}>Rechercher</button>.
```

## Pourquoi cela fonctionne

La solution intégrale prête à lancer se trouve dans `Ressources/Code/ReactLab-Lot04/` ; les extraits distinguent les responsabilités entre composants.

## Vérification concrète

Ajouter, favoriser, supprimer, rafraîchir : état conservé ; réinitialiser : données d’origine ; Ctrl+R ne crée pas de timer multiple.

## À retenir

Cette solution est une référence pédagogique, pas une unique manière de résoudre le problème. Compare en particulier la séparation des responsabilités, la validation des entrées et l’absence de mutation.
