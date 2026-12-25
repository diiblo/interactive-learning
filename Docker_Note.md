### 📦 1. Gérer les Conteneurs (Containers)

Les conteneurs sont les instances "vivantes" de tes images (ton PHP, ta base de données, etc.).

* **Lister les conteneurs en cours d'exécution :**
```bash
docker ps

```


*(Alternative plus moderne : `docker container ls`)*
* **Lister TOUS les conteneurs (même ceux qui sont stoppés ou qui ont crashé) :**
```bash
docker ps -a

```


* **Démarrer un conteneur arrêté :**
```bash
docker start <nom_ou_id_du_conteneur>

```


* **Stopper un conteneur en cours d'exécution (proprement) :**
```bash
docker stop <nom_ou_id_du_conteneur>

```


* **Redémarrer un conteneur :**
```bash
docker restart <nom_ou_id_du_conteneur>

```


* **Supprimer un conteneur (il doit être stoppé d'abord) :**
```bash
docker rm <nom_ou_id_du_conteneur>

```


*(Astuce : ajoute `-f` pour forcer la suppression d'un conteneur qui tourne : `docker rm -f <nom>`)*

---

### 💿 2. Gérer les Images

Les images sont les "moules" (les plans de construction) téléchargés ou construits pour créer tes conteneurs.

* **Lister toutes les images stockées sur ton PC :**
```bash
docker images

```


*(Alternative : `docker image ls`)*
* **Supprimer une image :**
```bash
docker rmi <nom_ou_id_de_l_image>

```


*(Note : Tu ne peux pas supprimer une image si un conteneur, même stoppé, l'utilise encore).*
* **Construire une image à partir d'un Dockerfile :**
```bash
docker build -t nom_de_ton_image .

```



---

### 🛠️ 3. Utilitaires & Débogage

C'est ici que tu vas passer le plus clair de ton temps quand tu développes.

* **Voir les logs d'un conteneur (pour voir pourquoi il a planté) :**
```bash
docker logs <nom_ou_id_du_conteneur>

```


*(Astuce : ajoute `-f` pour suivre les logs en temps réel comme un `tail -f` : `docker logs -f <nom>`)*
* **Entrer à l'intérieur d'un conteneur qui tourne (pour taper des commandes Symfony par exemple) :**
```bash
docker exec -it <nom_ou_id_du_conteneur> bash

```


*(Si `bash` n'est pas installé dans l'image, comme sur Alpine, utilise `sh` à la place).*

---

### 🧹 4. Le Grand Nettoyage (Pruning)

Docker a tendance à prendre beaucoup de place sur le disque dur avec le temps. Ces commandes sont magiques pour faire le ménage.

* **Supprimer TOUS les conteneurs stoppés d'un coup :**
```bash
docker container prune

```


* **Supprimer les images "dangling" (les images sans nom qui traînent après des builds ratés) :**
```bash
docker image prune

```


* **L'arme nucléaire (Nettoie TOUT ce qui n'est pas actuellement utilisé : conteneurs stoppés, réseaux inutilisés, images orphelines, et cache de build) :**
```bash
docker system prune -a --volumes

```


*(À utiliser avec précaution, mais c'est parfait quand ton disque est plein !)*

[[DDEV]]