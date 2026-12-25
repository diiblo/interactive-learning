# Chapitre 19 — Authentification et sessions

## Compétences

Tu dois savoir expliquer ce qu'est **l'authentification** (qui es-tu ?), ce qu'est une **session** (comment le serveur se souvient-il de ta connexion ?) et la différence avec **l'autorisation** (as-tu le droit d'utiliser cette ressource ?). Tu vas implémenter une connexion pédagogique avec React et un serveur Node local.

## 1. Le navigateur n'est pas une source de vérité

Un état React `isLoggedIn = true` n'est pas une preuve d'identité. Chacun peut modifier le JavaScript exécuté dans son navigateur. La preuve est vérifiée sur le **serveur** à chaque accès protégé.

Voici le flux simplifié du laboratoire :

```text
Formulaire React → POST /api/login → serveur vérifie le mot de passe
                                     ↓
                         session aléatoire dans la mémoire serveur
                                     ↓
             Set-Cookie: reactlab_session=…; HttpOnly; SameSite=Lax
                                     ↓
         GET /api/me → cookie envoyé automatiquement → identité JSON
```

L'API ne stocke pas le mot de passe dans la session ; elle garde un identifiant aléatoire relié à un utilisateur. La session est **temporaire** et disparaît au redémarrage de l'API de démonstration.

## 2. Le cookie de session

- `HttpOnly` interdit à JavaScript de lire le cookie via `document.cookie`. Il ne supprime pas tous les risques XSS.
- `Secure` impose HTTPS pour l'envoi du cookie. Notre laboratoire en HTTP local ne l'active qu'en HTTPS.
- `SameSite=Lax` limite certains envois intersites mais ne remplace pas une protection contre les requêtes falsifiées (CSRF).
- Une durée limitée, la déconnexion et la révocation côté serveur sont essentielles.

Ne stocke **jamais** un identifiant de session ou un jeton d'authentification dans `localStorage` ou `sessionStorage` pour cet atelier. Ces espaces sont accessibles au JavaScript de la page. Conserver une préférence d'affichage non sensible est différent.

## 3. La session côté React

Le composant `AuthProvider` conserve trois éléments : `user`, `loading` et les méthodes `login`/`logout`. Au chargement, il appelle `/api/me` : React attend la réponse **avant** de choisir la page.

```tsx
const [user, setUser] = useState<User | null>(null);
const [loading, setLoading] = useState(true);
useEffect(() => {
  let active = true;
  api.me().then(({user}) => { if (active) setUser(user); })
    .catch(() => { if (active) setUser(null); })
    .finally(() => { if (active) setLoading(false); });
  return () => { active = false; };
}, []);
```

L'état `loading` évite une redirection prématurée lorsque l'utilisateur recharge `/tableau-de-bord`.

## 4. Formulaire de connexion

Le formulaire est contrôlé par des `useState`. Il affiche l'attente avec `busy`, bloque un double clic et affiche un message sans divulguer si un compte précis existe.

```tsx
async function submit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  setBusy(true);
  setError('');
  try {
    await login(email, password);
    navigate('/tableau-de-bord', { replace: true });
  } catch {
    setError('Identifiants invalides ou serveur indisponible.');
  } finally {
    setBusy(false);
  }
}
```

Ne fais pas `setUser` avant confirmation du serveur ; ne présente pas une connexion comme réussie avant HTTP 200.

## 5. CSRF, déconnexion et limites

Un cookie est joint automatiquement aux requêtes du navigateur. Une application qui utilise les cookies doit se protéger des requêtes hostiles : **CSRF**. Dans notre exemple, `GET /api/csrf` fournit un jeton lié à un cookie, et `POST /api/login` ou `POST /api/logout` doit renvoyer le jeton dans `X-CSRF-Token`. Il s'agit d'une illustration à compléter avant un déploiement réel (HTTPS, contrôle Origin strict, gestion plus robuste de la session et des jetons, anti-brute force).

La déconnexion demande au serveur de supprimer la session. Effacer uniquement `user` côté React ne suffit pas. L'expiration serveur exige une nouvelle connexion, même si l'interface affiche encore une ancienne identité.

## 6. Ce qu'il ne faut pas faire

| Mauvaise solution | Pourquoi | Solution de ce lot |
|---|---|---|
| `localStorage.setItem('token', token)` | Une injection JavaScript peut lire le jeton | Session serveur + cookie HttpOnly |
| `if (isLoggedIn) afficher les données` | Contrôle client modifiable | Authentification API avant toute réponse protégée |
| Garder les mots de passe dans le front | Tout utilisateur peut lire le bundle | Vérifier les identifiants uniquement côté serveur |
| Conserver la session après déconnexion | Une ancienne session pourrait rester valable | Révocation côté serveur |

## 7. Laboratoire et limite de production

Ouvre `Ressources/Code/ReactLab-Lot07`, puis exécute `npm install`, `npm run api` et `npm run dev` dans deux terminaux. Les comptes sont fictifs ; l'API n'écoute que `127.0.0.1`. Le laboratoire ne comprend ni vraie base d'utilisateurs, ni mécanisme de récupération de compte, ni protection complète contre les attaques de force brute. **Ne le déploie pas tel quel.**

## À retenir

Une session est une décision serveur vérifiable et révocable. React en reflète l'état pour afficher l'interface ; il n'établit pas l'identité à lui seul.
