# TP 05 — Ecrire un pipeline de qualite reproductible

**Chapitre 29 · Niveau : Approfondissement · Durée indicative : 45 min**

## Situation

Le projet doit refuser une fusion si la compilation échoue.

## Avant de commencer

- Lire [[05 - Architecture et production/29 - Deploiement Docker et CI CD/01 - Cours|le cours]] et [[05 - Architecture et production/29 - Deploiement Docker et CI CD/02 - Demonstration|la démonstration]].
- Travaille dans **ta propre copie** du code fourni. Note les commandes et les résultats.
- N'ouvre pas la correction avant d'avoir tenté le TP.

## Travail demandé

1. Crée `.github/workflows/quality.yml` à partir de l’exemple.
2. Ajoute une version Node explicitement choisie.
3. Utilise `npm ci` et assure-toi que `package-lock.json` est commité.
4. Ajoute une étape test uniquement si le script correspondant existe.

## Critères de réussite

- [ ] YAML valide et permissions minimales.
- [ ] Échec du build bloque le job.
- [ ] Lockfile présent et utilisé.

## À vérifier

Vérifie dans GitHub Actions l’exécution du job, ou note « non exécuté » si tu n’as pas de dépôt.

## Corrigé

[[05 - Architecture et production/29 - Deploiement Docker et CI CD/Corriges/Corrige 05 - Ecrire un pipeline de qualite reproductible|Voir le corrigé du TP 05]]
