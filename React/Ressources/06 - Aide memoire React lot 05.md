# Aide-mémoire — Lot 05

| Besoin | Technique | Piège à éviter |
|---|---|---|
| Décrire un composant | `type Props = { nom: string }` | `any` partout |
| État liste | `useState<Projet[]>([])` | tableaux non typés |
| JSON externe | `unknown` + type guard | `as Projet[]` considéré comme validation |
| HTTP | `await fetch(url)` puis `response.ok` | croire que 404 rejette la Promise |
| Annulation | `AbortController`, `signal`, `abort()` | afficher une annulation comme erreur |
| Lecture serveur | `useQuery({queryKey,queryFn})` | cache sans variables du filtre |
| Écriture serveur | `useMutation({mutationFn})` | mettre à jour le cache avant confirmation sans rollback |
| Actualisation | `invalidateQueries({queryKey:['projects']})` | ne jamais rafraîchir après mutation |
| Fraîcheur | `staleTime` | le confondre avec `gcTime` |

Projet de référence : `Ressources/Code/ReactLab-Lot05`. Faire `npm run test:api`, puis `npm run build` après installation.
