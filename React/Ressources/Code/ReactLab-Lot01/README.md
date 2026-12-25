# ReactLab V1 — code de référence du chapitre 03

Ce dossier est une **superposition de fichiers pour le projet Vite**, pas un projet npm autonome. Il sert à comparer ton TP 06 avec une solution complète.

## Installer dans un projet réel

```bash
npm create vite@latest react-lab -- --template react
cd react-lab
npm install
```

Copie ensuite les fichiers `index.html` et `src/` depuis ce dossier dans `react-lab`, en remplaçant ceux du modèle généré. Depuis `react-lab` :

```bash
npm run dev
npm run build
```

Les dépendances, `package.json` et la configuration sont fournis par le générateur officiel ; nous ne les figeons pas dans cette copie pédagogique.

## Contrôler

- Nom et métier affichés, avec bio.
- Trois compétences issues du tableau d'objets.
- Lien de contact `mailto:` cohérent avec l'email du profil.
- Mise en page utilisable sur mobile.

Les chapitres 04 à 06 enrichiront ce projet sans en changer le concept.
