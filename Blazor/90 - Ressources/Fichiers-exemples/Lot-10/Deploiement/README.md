# Exemples de déploiement — Lot 10

Le Dockerfile suppose que la solution contient `BlazorLab/BlazorLab.csproj` et **aucun autre projet référencé**. Pour une solution Identity/TimeFlow avec plusieurs projets, adapter les `COPY` avant `restore` et `publish`. Ne jamais intégrer la base de données ni les secrets à l'image.

À la racine de la solution :

```bash
docker build -t blazorlab:local .
docker run --rm -p 8080:8080 blazorlab:local
```

Prévoir HTTPS via reverse proxy / hébergeur en production ; ne pas prétendre qu'une écoute HTTP interne suffit à sécuriser un service Internet. Pour un SQL Server hors conteneur, `localhost` depuis le conteneur ne pointe pas vers l'hôte.

**Fichier original** : [[05 - Architecture et production/Chapitre 29 - Publier et deployer Blazor/00 - Cours|chapitre 29]].
