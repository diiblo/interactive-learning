# WorkBoard Pro — Correction guidée

**À ouvrir après ton essai.** Ne substitue pas une copie du code à un raisonnement sur les responsabilités et les risques.

## 1. Partir d'un existant

Le dossier `Code/` est une **copie enrichie** de TeamSpace. Les protections serveur d'accès aux projets ont été conservées. Le nouveau code ne crée **aucune route privilégiée** pour contourner la politique existante.

## 2. Fonction métier

Dans `Code/src/domain/completion.mjs` :

```js
export function completionRate(tasks) {
  if (tasks.length === 0) return 0;
  return Math.round(tasks.filter(task => task.done).length / tasks.length * 100);
}
```

Le fichier `completion.d.mts` expose le type à TypeScript. Le test `completion.test.mjs` couvre vide, 50 %, 100 % et absence de mutation.

## 3. Nouvel écran

`Code/src/pages/WorkBoardPage.tsx` consulte `api.projects()` et, pour chaque projet visible, `api.tasks(project.id)`. Il compose deux colonnes et affiche les taux de progression **calculés**.

Le tableau est une vue **en lecture seule** : on édite les tâches depuis `/projets`. Le bouton Actualiser relance la lecture. Toute action modifiant un projet est validée par le serveur, pas par la simple présence d'un bouton.

## 4. Intégration

Dans `App.tsx`, la page est ajoutée à l'intérieur de `ProtectedRoute`. Le menu `Layout.tsx` expose `/workboard` aux utilisateurs connectés. Le contrôle côté React sert l'UX ; le contrôle réel reste celui de l'API.

## 5. Tests et production

```bash
npm install
npm run test:domain
npm run test:api
npm run build
```

Les fichiers `Code/docs/ADR-001.md` et `Code/docs/RELEASE.md` servent de modèles. **Ne certifie pas les tests non exécutés**. Les comptes factices et l'API mémoire empêchent de considérer ce projet comme un vrai SaaS sécurisé et persistant.

[[Projets/04 - WorkBoard Pro/00 - Vue d ensemble|Retour à la fiche projet]]
