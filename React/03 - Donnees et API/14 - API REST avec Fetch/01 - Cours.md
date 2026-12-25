# Chapitre 14 — Consommer une API REST avec Fetch

## Objectif

Tu sais lire et envoyer des données à une API HTTP. Tu gères les codes de réponse, les erreurs, l'annulation et les états visibles de l'interface. Tu sépares le client API du composant React.

## 1. Architecture d'une application connectée

```text
Composant React → fonction du service API → fetch() → serveur → JSON
```

Une API REST expose généralement des **ressources**. Exemples :

| Action | Méthode | Chemin | Résultat typique |
|---|---|---|---|
| Lister | GET | `/api/projects` | 200 et tableau JSON |
| Consulter | GET | `/api/projects/12` | 200 ou 404 |
| Créer | POST | `/api/projects` | 201 et objet créé |
| Modifier | PATCH | `/api/projects/12` | 200 ou 404 |
| Supprimer | DELETE | `/api/projects/12` | 204 ou 404 |

Le lot fournit une API locale lancée avec `npm run api`. Elle écoute sur `127.0.0.1:4000`. Vite relaie `/api` au serveur grâce à son **proxy de développement** : pas besoin de configurer CORS dans le navigateur pour ce laboratoire.

## 2. Fetch ne rejette pas automatiquement un code HTTP d'erreur

Un `fetch` répondant 404 ou 500 peut **résoudre** sa promesse. Teste `response.ok`, puis crée une erreur métier lisible.

```ts
export async function chargerProjets(signal?: AbortSignal): Promise<Projet[]> {
  const response = await fetch('/api/projects', { signal });
  if (!response.ok) {
    throw new Error(`Chargement impossible (HTTP ${response.status})`);
  }
  const donnees: unknown = await response.json();
  if (!Array.isArray(donnees) || !donnees.every(estProjet)) {
    throw new Error('Format de données inattendu');
  }
  return donnees;
}
```

**Différence :** une erreur réseau (serveur arrêté) et un code HTTP 404 sont deux causes distinctes. Dans les deux cas, affiche un état d'erreur et la possibilité de réessayer.

## 3. Afficher chargement, erreur, succès et liste vide

```tsx
import { useEffect, useState } from 'react';

function Projets() {
  const [etat, setEtat] = useState<'chargement' | 'erreur' | 'reussi'>('chargement');
  const [liste, setListe] = useState<Projet[]>([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const controleur = new AbortController();
    chargerProjets(controleur.signal)
      .then((projets) => { setListe(projets); setEtat('reussi'); })
      .catch((erreur: unknown) => {
        if (controleur.signal.aborted) return;
        setMessage(erreur instanceof Error ? erreur.message : 'Erreur inconnue');
        setEtat('erreur');
      });
    return () => controleur.abort();
  }, []);

  if (etat === 'chargement') return <p>Chargement…</p>;
  if (etat === 'erreur') return <p role="alert">{message}</p>;
  if (liste.length === 0) return <p>Aucun projet.</p>;
  return <ul>{liste.map((p) => <li key={p.id}>{p.nom}</li>)}</ul>;
}
```

Cette approche manuelle est pédagogique. Le chapitre 15 montrera comment déléguer le cycle de vie et le cache à **TanStack Query**.

## 4. Annuler une requête obsolète

`AbortController` permet d'annuler une requête quand le composant disparaît ou qu'une requête est remplacée. Dans un effet, nettoie la ressource pour éviter une réponse d'une ancienne recherche qui écrase la nouvelle. Attention : annulation côté client ne garantit pas que le serveur a interrompu un travail déjà commencé.

```ts
const controleur = new AbortController();
fetch('/api/projects', { signal: controleur.signal });
controleur.abort();
```

## 5. Utiliser les paramètres d'URL

Construis une URL sûre avec `URLSearchParams` plutôt qu'une concaténation manuelle.

```ts
const params = new URLSearchParams();
params.set('statut', 'en-cours');
const url = `/api/projects?${params.toString()}`;
```

L'API locale prend en charge `statut=idee`, `en-cours` ou `termine`.

## 6. Envoyer un formulaire avec POST

```ts
type NouveauProjet = { nom: string; categorie: string; statut: Statut };

async function creerProjet(projet: NouveauProjet): Promise<Projet> {
  if (projet.nom.trim().length < 3) throw new Error('Nom trop court');
  const response = await fetch('/api/projects', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(projet),
  });
  if (!response.ok) throw new Error(`Création refusée (${response.status})`);
  const donnees: unknown = await response.json();
  if (!estProjet(donnees)) throw new Error('Réponse non conforme');
  return donnees;
}
```

La validation du navigateur améliore l'expérience mais **ne remplace pas** le contrôle du serveur. Le serveur de démonstration vérifie aussi le nom, la catégorie et le statut. N'enregistre jamais de secret dans un fichier React accessible au navigateur.

## 7. Concevoir un service testable

Range les appels dans `src/api/projects.ts`. Le composant décide **quoi afficher** ; le service décide **comment parler HTTP**. Ne copie pas la même URL et les mêmes vérifications dans cinq composants. Pour les erreurs métier, affiche une information utile et conserve le détail technique dans les outils de développement.

**À vérifier :** serveur absent, HTTP 404, réponse incorrecte, tableau vide, requête annulée, création avec nom vide et création valide.

## Passage à la pratique

[[03 - Donnees et API/14 - API REST avec Fetch/00 - Parcours|Parcours et 6 TP du chapitre 14]]
