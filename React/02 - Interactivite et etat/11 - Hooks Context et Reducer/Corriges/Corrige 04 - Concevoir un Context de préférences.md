# Corrigé TP 04 — Concevoir un Context de préférences

**Chapitre 11** · [[02 - Interactivite et etat/11 - Hooks Context et Reducer/TP/TP 04 - Concevoir un Context de préférences|Retour à l’énoncé]]

## Une solution possible

```jsx
import { createContext, useContext, useState } from 'react';
const ThemeContext = createContext(null);
function ThemeProvider({ children }) {
  const [sombre, setSombre] = useState(false);
  return <ThemeContext.Provider value={{ sombre, basculer: () => setSombre(s => !s) }}>
    {children}
  </ThemeContext.Provider>;
}
function useTheme() {
  const valeur = useContext(ThemeContext);
  if (!valeur) throw new Error('useTheme nécessite ThemeProvider');
  return valeur;
}
function BoutonTheme() { const { basculer } = useTheme(); return <button onClick={basculer}>Changer</button>; }
function Apercu() { const { sombre } = useTheme(); return <p>Mode {sombre ? 'sombre' : 'clair'}</p>; }
export default function Demo() { return <ThemeProvider><BoutonTheme /><Apercu /></ThemeProvider>; }
```

## Pourquoi cela fonctionne

Le fournisseur est la source de vérité. Le Context évite de faire passer la préférence par des composants intermédiaires.

## Vérification concrète

Cliquer sur le bouton modifie immédiatement l’aperçu ; enlever le provider produit une erreur explicite.

## À retenir

Cette solution est une référence pédagogique, pas une unique manière de résoudre le problème. Compare en particulier la séparation des responsabilités, la validation des entrées et l’absence de mutation.
