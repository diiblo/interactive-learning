# ReactLab V4 — Référence du chapitre 10

Cette version reprend ReactLab V3 sans supprimer les composants existants.

## Exécution

```bash
npm install
npm run dev
npm run build
```

## Nouveautés

- Les projets ajoutés, les suppressions et les favoris sont persistés dans `localStorage` sous la clé `reactlab-projets-v4`.
- La lecture est paresseuse (`useState(lireProjets)`) et gère une chaîne JSON corrompue.
- L'enregistrement et le titre de l'onglet sont synchronisés avec `useEffect`.
- Le composant `ProjectToolbar` place le focus sur son champ avec `useRef`.
- Une remise à zéro permet de retrouver les valeurs de `src/data/portfolio.js`.

## Recette

Créer une carte, actualiser, vérifier sa présence ; ajouter un favori, actualiser, vérifier ; supprimer une carte et actualiser ; réinitialiser ; vérifier le focus par clavier. La sauvegarde locale n'est pas un serveur ni un stockage sécurisé.
