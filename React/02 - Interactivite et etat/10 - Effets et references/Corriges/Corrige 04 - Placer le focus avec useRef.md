# Corrigé TP 04 — Placer le focus avec useRef

**Chapitre 10** · [[02 - Interactivite et etat/10 - Effets et references/TP/TP 04 - Placer le focus avec useRef|Retour à l’énoncé]]

## Une solution possible

```jsx
import { useRef, useState } from 'react';
export default function RechercheFocus() {
  const [texte, setTexte] = useState('');
  const inputRef = useRef(null);
  function effacer() { setTexte(''); inputRef.current?.focus(); }
  return <section>
    <label htmlFor="recherche-focus">Rechercher</label>
    <input id="recherche-focus" ref={inputRef} value={texte}
      onChange={e => setTexte(e.target.value)} />
    <button type="button" onClick={() => inputRef.current?.focus()}>Cibler</button>
    <button type="button" onClick={effacer}>Effacer et cibler</button>
    <p>{texte || 'Saisie vide'}</p>
  </section>;
}
```

## Pourquoi cela fonctionne

La ref pointe vers le DOM et ne sert pas à afficher le texte. `useState` conserve la valeur contrôlée de l’input.

## Vérification concrète

Au clavier, cliquer sur « Effacer et cibler » vide le champ ; la saisie reprend immédiatement dans celui-ci.

## À retenir

Cette solution est une référence pédagogique, pas une unique manière de résoudre le problème. Compare en particulier la séparation des responsabilités, la validation des entrées et l’absence de mutation.
