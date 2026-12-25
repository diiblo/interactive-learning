# Démonstration — Du rendu Vite à Next.js

**Préparation :** Node.js récent, terminal et une copie du laboratoire `Ressources/Code/NextRender-Lot10`.

1. Exécute `npm install` puis `npm run dev`. Ouvre `http://localhost:3000`.
2. Observe `app/page.tsx` : cette page n'utilise pas `'use client'`. Elle assemble les projets locaux côté serveur.
3. Ouvre `components/FavoriteButton.tsx` : ce bouton possède `'use client'`, un état `useState` et `aria-pressed`.
4. Visite `/projects/p1` et une URL inconnue (`/projects/inconnu`) : la seconde doit renvoyer `notFound()`.
5. Compare le code source HTML initial et le DOM après interaction. Conclus quelles parties ont besoin de JavaScript navigateur.
6. Exécute `npm run build` et note les résultats réels ; n'attribue pas une stratégie SSG à une route sans vérifier la sortie.

**Vérification :** la navigation fonctionne, les IDs invalides donnent 404, le bouton client répond et aucune donnée sensible ne transite par props.
