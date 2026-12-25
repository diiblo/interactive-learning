# Démonstration guidée — Préférence persistante et recherche au clavier

Dans `ReactLab-Lot03`, conserver les cartes existantes. Créer une petite section avec une préférence et un focus :

1. Ajouter `useRef` dans l'import React.
2. Déclarer `const champRecherche = useRef(null)` dans le composant qui contient le champ.
3. Passer `ref={champRecherche}` à l'`input` puis fournir un bouton `onClick={() => champRecherche.current?.focus()}`.
4. Initialiser la liste de projets avec une fonction `useState(() => lireProjets())`, et non une lecture répétée à chaque rendu.
5. Sauvegarder la liste via `useEffect(() => { localStorage.setItem('reactlab-projets-v4', JSON.stringify(projets)); }, [projets])`.
6. Fermer l'onglet et rouvrir : favoris et suppressions doivent rester. Ajouter un bouton « Réinitialiser les projets » pour revenir aux données d'origine.

### Exemple minimal de lecture protégée

```jsx
function lireProjets() {
  try {
    const texte = localStorage.getItem('reactlab-projets-v4');
    const valeur = texte ? JSON.parse(texte) : projetsInitiaux;
    return Array.isArray(valeur) ? valeur : projetsInitiaux;
  } catch {
    return projetsInitiaux;
  }
}
```

**Observation :** le rendu n'écrit rien dans le stockage ; c'est l'effet qui suit l'état. Ouvrir les outils développeur, onglet *Application → Local Storage*, pour observer la valeur `reactlab-projets-v4`.
