# Corrigé TP 03 — Rendre les quatre états de l’interface

**Objectif :** Afficher `chargement`, `erreur`, `vide` ou une liste de projets après un GET. Utiliser `useEffect` et une fonction de service, sans appeler directement Fetch dans le JSX.

## Une solution possible

> Les extraits des premiers ateliers sont à placer dans un composant ou un module approprié. Quand un exercice dépend d’un type ou d’un état défini précédemment, conserve ce contexte. Le TP 15.06 renvoie également au projet complet exécutable.

```tsx
import { useEffect, useState } from 'react';
export function Projets() {
  const [liste, setListe] = useState<Projet[]>([]);
  const [statut, setStatut] = useState<'chargement'|'erreur'|'ok'>('chargement');
  const [message, setMessage] = useState('');
  useEffect(() => {
    const controleur = new AbortController();
    fetch('/api/projects', { signal: controleur.signal })
      .then(async reponse => {
        if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
        const valeurs: unknown = await reponse.json();
        if (!Array.isArray(valeurs) || !valeurs.every(estProjet)) throw new Error('JSON invalide');
        setListe(valeurs); setStatut('ok');
      })
      .catch((e: unknown) => {
        if (controleur.signal.aborted) return;
        setMessage(e instanceof Error ? e.message : 'Erreur inconnue'); setStatut('erreur');
      });
    return () => controleur.abort();
  }, []);
  if (statut === 'chargement') return <p>Chargement...</p>;
  if (statut === 'erreur') return <p role="alert">{message}</p>;
  return liste.length ? <ul>{liste.map(p => <li key={p.id}>{p.nom}</li>)}</ul> : <p>Aucun projet</p>;
}
```

## Pourquoi cela fonctionne

Chaque état d’interface a un rendu distinct. Le nettoyage ignore une requête annulée.

## Vérifications

- Tester serveur vide, valide et arrêté ; constater les trois résultats et le chargement.
- Relis le type des entrées, la gestion d'une erreur et la séparation des responsabilités.
- Pour les exercices d'API : répète le scénario avec et sans serveur local.

## Erreur à éviter

Ne pas considérer qu’un `fetch` résolu signifie nécessairement HTTP 200.

[[03 - Donnees et API/14 - API REST avec Fetch/TP/TP 03 - Rendre les quatre états de l’interface|Revenir à l’énoncé]] · [[03 - Donnees et API/14 - API REST avec Fetch/00 - Parcours|Retour au chapitre]]
