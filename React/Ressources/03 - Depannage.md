# Dépannage rapide

| Symptôme | Contrôle utile |
|---|---|
| `node` introuvable | Installer Node.js, rouvrir le terminal, relancer `node --version`. |
| Vite indique une version Node incompatible | Passer à une version LTS satisfaisant les exigences affichées. |
| `npm install` échoue | Vérifier le réseau et la présence de `package.json` dans le dossier courant. |
| Le navigateur affiche une ancienne page | Vérifier le serveur Vite actif, le fichier édité et l'URL du terminal. |
| Écran blanc | Ouvrir la console navigateur et le terminal ; regarder la première erreur. |
| `Unexpected token <` dans Node | Les fichiers JSX s'exécutent via Vite, pas avec `node App.jsx`. |
| Deux serveurs tentent le même port | Suivre l'URL choisie automatiquement par Vite ou arrêter l'ancien serveur. |
| Un `import` ne fonctionne pas | Vérifier le chemin relatif, l'extension et l'export du module. |
