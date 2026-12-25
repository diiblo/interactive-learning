# Release de laboratoire — v10.0.0

## Avant la livraison

- [ ] `npm install` effectué (et `package-lock.json` commité si CI prévue)
- [ ] `npm run test:domain` lancé ; résultat consigné
- [ ] `npm run test:api` lancé ; résultat consigné
- [ ] `npm run build` lancé ; résultat consigné
- [ ] Démonstration sur deux comptes fictifs ; droits vérifiés
- [ ] Route `/workboard` et navigation clavier testées

## Rollback

Si le tableau WorkBoard échoue après mise à jour : revenir à l'image/au commit précédemment testé. Ne supprimer ni logs ni données en cas d'incident ; vérifier d'abord l'étendue de l'erreur. Ce laboratoire ne possède pas de migration SQL.

## Exigences bloquantes pour la production réelle

Stockage persistant et sauvegardes ; serveur HTTPS ; sessions durables ; politique de secrets ; reverse proxy API/WS ; supervision ; tests d'accessibilité ; contrôles de déploiement ; plan de migration.
