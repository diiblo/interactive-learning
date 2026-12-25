# Aide-mémoire — Lot 10

| Sujet | Réflexe correct |
|---|---|
| CSR | React monte et rend dans le navigateur |
| SSR | le serveur produit le HTML lors de la demande |
| SSG | HTML construit à l'avance quand applicable |
| RSC | certaines parties de l'arbre s'exécutent côté serveur ; ce n'est pas SSR seul |
| `'use client'` | requis pour état, événements et APIs navigateur en App Router |
| `params` Next.js | `Promise`, à `await` dans les pages dynamiques actuelles |
| Vite | build dans `dist/`, fichier statique servi par nginx/CDN |
| Next.js SSR | serveur Node ou conteneur adapté ; pas un simple `dist/` Vite |
| `VITE_*` | données publiques intégrées dans le bundle ; aucun secret |
| `npm ci` | dépend d'un `package-lock.json` présent et versionné |
| Docker multi-stage | compilation dans un stage, runtime minimal dans un autre |
| CI | tests puis build ; échouer si une étape obligatoire échoue |
| Auth | le contrôle React n'est pas l'autorisation réelle API |
| Livraison | README, tests réellement exécutés, limites et rollback |

## Commandes utiles

```bash
npm install
npm run build
npm run preview         # projet Vite
npm run start           # projet Next.js construit
npm run test:domain     # WorkBoard Pro
npm run test:api        # WorkBoard Pro
```
