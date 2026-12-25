# TaskFlow — Projet 01 (React)

**Stack :** React + Vite + React Router déclaratif, `useReducer`, `createContext`, `useContext`, `useEffect`, `localStorage`.

## Démarrage

Pré-requis : Node.js compatible avec Vite 7 (Node 20.19+ ou 22.12+).

```bash
npm install
npm run dev
```

Ouvrir l'adresse indiquée par Vite (généralement `http://localhost:5173`).

```bash
npm run build
npm run preview
```

## Fonctionnalités livrées

- Accueil avec total, terminées et restantes, calculés depuis la liste courante.
- Création de tâche validée (3 à 80 caractères), description et catégorie.
- Affichage, recherche, filtre de statut, suppression confirmée, bascule terminée/non terminée.
- Modification du titre dans la page détail `/taches/:id`.
- Navigation client, indicateur de page active, retour accueil et page 404.
- Persistance en `localStorage` (sans serveur), lecture défensive si JSON invalide.
- Interface responsive et fonctionnalités clavier (labels, lien d’évitement, focus visible).

## Limites importantes

Ceci est une application **pédagogique locale**, sans comptes ni API. Les données ne sont pas synchronisées entre navigateurs et peuvent être effacées par le navigateur. Le stockage local ne sert pas à sécuriser des données sensibles. Le rafraîchissement direct sur une route nécessite un fallback SPA sur l'hébergeur lors du déploiement.

## Validation manuelle

1. La page Accueil affiche 2 tâches initiales, dont 1 terminée.
2. Création `ab` refusée, création `Lire React` acceptée.
3. Recherche `lire` retourne la tâche créée ; état `À faire` l'affiche.
4. Cocher la tâche actualise le tableau de bord et le filtre `Terminées`.
5. Cliquer `Détail`, modifier son titre, puis revenir à la liste.
6. Rafraîchir la page : modifications conservées.
7. Tenter un ID inconnu et une URL inconnue : messages adaptés.
8. Supprimer après confirmation, puis vérifier les compteurs.
9. Vérifier Tab, Entrée et Espace, puis un affichage mobile.
