# TP 05 — Parametrer une route dynamique et gerer 404

**Chapitre 28 · Niveau : Approfondissement · Durée indicative : 40 min**

## Situation

Les projets publics doivent être consultables sur `/projects/p1` et produire 404 pour un identifiant inconnu.

## Avant de commencer

- Lire [[05 - Architecture et production/28 - Rendus et Nextjs/01 - Cours|le cours]] et [[05 - Architecture et production/28 - Rendus et Nextjs/02 - Demonstration|la démonstration]].
- Travaille dans **ta propre copie** du code fourni. Note les commandes et les résultats.
- N'ouvre pas la correction avant d'avoir tenté le TP.

## Travail demandé

1. Crée `app/projects/[id]/page.tsx`.
2. Traite `params` comme une Promise.
3. Cherche l’objet correspondant à l’identifiant.
4. Appelle `notFound()` si la recherche échoue.
5. Ajoute `generateStaticParams` pour les deux projets publics.

## Critères de réussite

- [ ] Les deux URLs sont lisibles.
- [ ] URL inconnue renvoie une page 404.
- [ ] L’usage de paramètres asynchrones est correct.

## À vérifier

`/projects/p1` affiche un titre ; `/projects/does-not-exist` doit renvoyer 404.

## Corrigé

[[05 - Architecture et production/28 - Rendus et Nextjs/Corriges/Corrige 05 - Parametrer une route dynamique et gerer 404|Voir le corrigé du TP 05]]
