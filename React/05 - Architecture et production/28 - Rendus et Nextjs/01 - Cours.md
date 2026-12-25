# Chapitre 28 — CSR, SSR, SSG, RSC et Next.js

> **Objectif :** comprendre où le HTML et le JavaScript sont exécutés, puis savoir choisir une stratégie de rendu adaptée à une application.

## 1. Pourquoi étudier le rendu après React ?

Dans les lots précédents, tu as travaillé avec **React + Vite**. Le navigateur charge `index.html`, puis JavaScript construit les composants et met à jour la page. Ce mode est efficace pour un tableau de bord privé, mais ce n'est pas la seule façon de servir une interface.

Une page publique (documentation, catalogue, article) peut avoir besoin d'un HTML lisible immédiatement, avant l'exécution du JavaScript. Une application métier personnalisée peut, elle, dépendre d'une session utilisateur et de données privées. Il faut distinguer **le lieu du rendu**, **le moment où il a lieu** et **l'interactivité souhaitée**.

## 2. Les cinq notions à distinguer

| Notion | Qui prépare le HTML ? | Quand ? | Exemple pertinent |
|---|---|---|---|
| **CSR** (Client-Side Rendering) | Navigateur | après chargement JS | outil métier interactif |
| **SSR** (Server-Side Rendering) | Serveur | lors de la requête | page personnalisée par session |
| **SSG** (Static Site Generation) | Build | pendant la construction | documentation publique stable |
| **Hydratation** | Navigateur | après réception HTML pré-rendu | bouton qui devient interactif |
| **RSC** (React Server Components) | Serveur, pour une partie de l'arbre | selon architecture du framework | composition serveur + client |

**Attention :** RSC n'est *pas* un synonyme de SSR. Les Server Components permettent d'exécuter certaines parties sur le serveur et d'envoyer un résultat compatible React ; un framework peut les combiner à du HTML pré-rendu. De même, une page affichée très vite en CSR n'est pas automatiquement moins bonne : il faut mesurer un usage réel.

## 3. Next.js et l'App Router

Dans Next.js, les fichiers `app/` définissent pages, segments d'URL et layouts :

```text
app/
  layout.tsx          # enveloppe HTML globale
  page.tsx            # /
  projets/
    page.tsx          # /projets
    [id]/page.tsx     # /projets/123
components/
  FavorisClient.tsx
lib/
  projects.ts
```

Par défaut, les pages et layouts de l'App Router sont **Server Components**. Ils peuvent lire des données côté serveur et émettre du contenu sans embarquer leur code de composant dans le JavaScript client. Pour les clics, `useState`, `useEffect` et les API navigateur, crée une frontière **Client Component** avec `'use client'`.

## 4. Composer serveur et client

```tsx
// app/page.tsx — Server Component par défaut
import { BoutonFavori } from '../components/BoutonFavori';

export default async function Home() {
  const projet = { id: 'p1', titre: 'WorkBoard' }; // démo : données locales
  return <main>
    <h1>{projet.titre}</h1>
    <BoutonFavori id={projet.id} />
  </main>;
}
```

```tsx
// components/BoutonFavori.tsx — frontière client
'use client';
import { useState } from 'react';
export function BoutonFavori({ id }: { id:string }) {
  const [active,setActive] = useState(false);
  return <button type="button" aria-pressed={active}
    onClick={() => setActive(v => !v)}>
    {active ? `Retirer ${id} des favoris` : `Favori ${id}`}
  </button>;
}
```

L'exemple **ne persiste pas** le favori. Une donnée partagée entre utilisateurs exigerait une API ou une opération serveur protégée, avec authentification et autorisation.

## 5. Routes dynamiques et paramètres

La page `app/projets/[id]/page.tsx` reçoit les paramètres de l'URL. Dans les versions actuelles de Next.js, `params` est une **Promise** :

```tsx
import { notFound } from 'next/navigation';
import { projects } from '../../../lib/projects';

export default async function ProjectPage({ params }: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  const project = projects.find(p => p.id === id);
  if (!project) notFound();
  return <main><h1>{project.title}</h1></main>;
}
```

`generateStaticParams()` permet de préparer certaines routes à la construction. Cela **ne veut pas dire** que toutes les pages dynamiques sont automatiquement statiques. Les mécanismes de cache/prérendu dépendent de la version et de la configuration Next.js. Vérifie le résultat concret de `npm run build`.

## 6. Données, cache, rendu et sécurité

- Une liste locale `projects` dans un Server Component est une **démonstration**, pas un modèle de données multi-utilisateur.
- Des données privées doivent être vérifiées **côté serveur avant leur lecture**, y compris après authentification : accès au projet, rôle, propriétaire et droits.
- Ne passe jamais un secret, une connexion SQL ou un jeton serveur à un Client Component. Les props client doivent être sérialisables selon le contrat du framework.
- Ne suppose pas qu'un `fetch` est automatiquement mis en cache : configure explicitement une stratégie selon le framework et les données.
- La distinction *statique/dynamique* doit être testée lors de la construction et du déploiement, pas devinée à partir de l'URL.

## 7. Choisir le bon modèle

**TaskFlow hors ligne** : une SPA Vite peut suffire. **Documentation publique** : prérendu statique. **Application avec comptes et données spécifiques** : rendu serveur possible, mais API autorisée obligatoire. **Dashboard nécessitant énormément d'interactions** : composants clients et API bien conçus, avec SSR éventuel pour le premier écran.

### Démonstration guidée

Utilise `Ressources/Code/NextRender-Lot10` pour voir une route statique, une route paramétrée et un bouton client. Tape les commandes du `README.md`. Compare le HTML initial et le comportement après hydratation.

## Erreurs fréquentes

1. Mettre `'use client'` au niveau de toute l'application, sans motif.
2. Confondre Server Component et protection automatique des données.
3. Accéder à `window` ou `localStorage` dans un Server Component.
4. S'attendre à ce que le SSR élimine tout JavaScript client.
5. Annoncer un gain de performance sans mesure de production.

## Ressources officielles

- https://nextjs.org/docs/app/getting-started/server-and-client-components
- https://nextjs.org/docs/app/getting-started/installation
- https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes
- https://nextjs.org/docs/app/api-reference/functions/generate-static-params

**À retenir :** le bon rendu dépend de la **nature des données**, de l'expérience attendue et des contraintes d'hébergement, pas d'une préférence universelle pour SSR ou CSR.
