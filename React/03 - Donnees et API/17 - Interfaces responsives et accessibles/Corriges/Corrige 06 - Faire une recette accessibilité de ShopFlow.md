# Corrigé 17.06 — Faire une recette accessibilité de ShopFlow

## Solution commentée

> Cet exemple est une **solution pédagogique**. Certains fragments sont destinés à être intégrés dans un composant existant ; les imports et états communs sont réutilisés du cours. Pour une application autonome complète, voir le dossier `Projets/02 - ShopFlow/Code`.

```markdown
# Procédure de recette
1. Ouvrir outils navigateur → Responsive, largeur 360 px.
2. Vérifier : pas de débordement horizontal, filtres empilés.
3. Zoomer à 200 % ; contrôler les erreurs et l’action de commander.
4. Utiliser exclusivement Tab, Entrée, Espace, Maj+Tab.
5. Envoyer un formulaire vide ; vérifier label, aria-invalid, message.
6. Vider le panier ; vérifier le message « Panier vide ».
7. Couper l’API ; vérifier le message de panne sans succès trompeur.
8. Écrire deux anomalies + correction dans ton journal de TP.

# Exemple de correction fréquente
# Ajouter <label htmlFor="email">Email</label> et id="email".
# Ajouter :focus-visible { outline: 3px solid #155eef; }
```

## Explication

Les 7 scénarios sont notés, deux anomalies sont corrigées, et l’interface fonctionne au clavier. Ce résultat fonctionne parce que chaque responsabilité reste distincte et que la condition attendue est vérifiable.

**Piège à éviter :** Un screenshot ne constitue pas une preuve d’accessibilité.

## Retester soi-même

1. Reproduis le cas nominal indiqué dans l'énoncé.
2. Modifie une donnée pour provoquer un échec ou un état vide.
3. Refais l'exercice sans regarder ce corrigé ; compare le comportement final.

[[03 - Donnees et API/17 - Interfaces responsives et accessibles/TP/TP 06 - Faire une recette accessibilité de ShopFlow|Retour au TP]] · [[03 - Donnees et API/17 - Interfaces responsives et accessibles/00 - Parcours|Parcours du chapitre]]
