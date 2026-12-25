# Chapitre 20 — Routes protégées, rôles et permissions

## Objectifs

À la fin, tu sais distinguer une **route privée dans l'interface** d'une **ressource réellement protégée sur le serveur**. Tu implémentes une règle simple de rôles et tu la testes en dehors de React.

## 1. Les trois questions à se poser

1. **Authentification** : de quel compte provient la requête ?
2. **Autorisation** : ce compte a-t-il le rôle ou la permission nécessaire ?
3. **Périmètre** : cet utilisateur peut-il consulter **cet objet précis** ?

Prenons TeamSpace, prévu dans le projet 03. Un membre peut consulter ses projets ; un responsable peut lire les rapports de son équipe ; un administrateur peut consulter certains outils globaux. Être connecté ne rend pas automatiquement tous les projets visibles.

## 2. La matrice des rôles

| Action | Visiteur | Membre | Administrateur |
|---|---:|---:|---:|
| Accueil public | Oui | Oui | Oui |
| Voir le tableau de bord | Non | Projets autorisés | Projets autorisés |
| Voir les statistiques d'administration | Non | Non | Oui |
| Modifier les droits d'un autre compte | Non | Non | Cas spécifique, contrôlé par l'API |

Cette matrice est une **spécification métier** : le code serveur doit la rendre réelle. Ne confonds pas rôle et permission granulaire. Une permission `project:edit` peut être accordée au propriétaire d'un projet sans transformer le membre en administrateur.

## 3. Protéger une route React

```tsx
function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <p role="status">Vérification…</p>;
  if (!user) return <Navigate to="/connexion" state={{ from:location.pathname }} replace />;
  return <Outlet />;
}
```

Une deuxième barrière peut filtrer l'affichage administrateur :

```tsx
function AdminRoute() {
  const { user } = useAuth();
  return user?.role === 'admin' ? <Outlet /> : <Navigate to="/interdit" replace />;
}
```

Ces composants améliorent l'expérience utilisateur mais **n'interdisent aucune requête HTTP directe**.

## 4. Appliquer la règle sur l'API

Dans le serveur Node local, `/api/admin/audit` effectue deux contrôles indépendants :

```js
if (!user) return reply(res, 401, { error: 'Session requise' });
if (user.role !== 'admin') return reply(res, 403, { error: 'Rôle administrateur requis' });
return reply(res, 200, rapport);
```

**401** : le serveur n'a pas de session valide. **403** : il connaît l'utilisateur mais refuse l'opération. Ce sont deux situations différentes.

L'API `/api/dashboard` filtre également les projets selon le propriétaire, même pour les membres connectés :

```js
const accessible = user.role === 'admin'
  ? PROJECTS
  : PROJECTS.filter(project => project.ownerId === user.id);
```

Attention : dans une vraie application, le contrôle doit porter sur le **projet demandé**, non sur le contenu d'un tableau déjà renvoyé au navigateur.

## 5. Modifier l'interface sans relâcher la sécurité

Afficher un lien Administration uniquement au rôle `admin` est utile :

```tsx
{user?.role === 'admin' && <NavLink to="/administration">Administration</NavLink>}
```

Mais pour tester, tape directement `/administration` puis lance une requête HTTP sur `/api/admin/audit`. Le lien invisible et le refus côté serveur doivent être deux mécanismes distincts.

## 6. Éviter les pièges de navigation

- Ne teste pas `pathname.startsWith('/admin')` comme protection principale serveur ; associe les contrôles aux routes et aux opérations réellement exécutées.
- N'accorde pas un droit uniquement parce que le client transmet `{ role: 'admin' }` : le rôle doit venir de la session ou d'un stockage serveur fiable.
- N'envoie pas une liste globale au navigateur pour la filtrer ensuite : les données privées sont déjà divulguées.
- Les erreurs de permission doivent être explicites sans divulguer les informations protégées.

## 7. Vérification pratique

Dans `Ressources/Code/ReactLab-Lot07` : connecte-toi avec les deux comptes fictifs. L'API autorise le tableau de bord des membres, interdit le rapport d'administration au membre, et renvoie un aperçu global à l'admin. `npm run test:api` vérifie ces comportements indépendamment du routeur.

**Limite :** le laboratoire utilise des rôles statiques de démonstration. Dans une application métier, prévois révocation, héritage éventuel, permissions par objet, journalisation et tests négatifs.

## À retenir

La sécurité ne se trouve jamais dans un bouton désactivé, un lien masqué ou un composant `ProtectedRoute`. Elle doit être appliquée par le serveur sur chaque ressource sensible.
