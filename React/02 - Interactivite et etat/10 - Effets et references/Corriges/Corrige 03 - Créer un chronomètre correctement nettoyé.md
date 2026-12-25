# Corrigé TP 03 — Créer un chronomètre correctement nettoyé

**Chapitre 10** · [[02 - Interactivite et etat/10 - Effets et references/TP/TP 03 - Créer un chronomètre correctement nettoyé|Retour à l’énoncé]]

## Une solution possible

```jsx
import { useEffect, useState } from 'react';
export default function Chronometre() {
  const [secondes, setSecondes] = useState(0);
  const [actif, setActif] = useState(false);
  useEffect(() => {
    if (!actif) return;
    const id = window.setInterval(() => setSecondes(s => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [actif]);
  return <section>
    <p>Temps : {secondes} s</p>
    <button type="button" onClick={() => setActif(a => !a)}>{actif ? 'Arrêter' : 'Démarrer'}</button>
    <button type="button" onClick={() => { setActif(false); setSecondes(0); }}>Réinitialiser</button>
  </section>;
}
```

## Pourquoi cela fonctionne

Le nettoyage retire le timer à l’arrêt, au démontage et en développement StrictMode. `setSecondes(s => s + 1)` évite une fermeture périmée.

## Vérification concrète

Un clic Démarrer : +1 chaque seconde ; Arrêter : valeur figée ; reprendre : +1 par seconde, jamais +2.

## À retenir

Cette solution est une référence pédagogique, pas une unique manière de résoudre le problème. Compare en particulier la séparation des responsabilités, la validation des entrées et l’absence de mutation.
