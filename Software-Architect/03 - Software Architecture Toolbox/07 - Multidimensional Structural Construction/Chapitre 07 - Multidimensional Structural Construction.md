# Chapitre 07 - Multidimensional Structural Construction

> [!tip] Objectif Learning by Doing
> Maîtriser la construction structurelle multidimensionnelle (MSAC) : décomposition en composants/services, couplage, cohésion, évolutivité et arbitrage de compromis.

## Les six solides primaires d'architecture logicielle

Comme l'illustre la **Figure 7.1** (*Software Architecture Solids*), la construction structurelle multidimensionnelle repose sur six structures logicielles primaires, appelées **solides d'architecture logicielle** (*Software Architecture Solids*) :

- **Solide atomique (*Atomic Solid*)** : structure logicielle à granularité fine, à faible empreinte et indivisible.
- **Solide composite (*Composite Solid*)** : structure logicielle englobant des structures atomiques et/ou composites.
- **Solide monolithique (*Monolithic Solid*)** : structure logicielle non modulaire, à grosse granularité et généralement à forte empreinte, difficile à décomposer.
- **Solide d'interface (*Interface Solid*)** : utilitaire structurel fondamental utilisé pour faciliter les échanges d'informations entrants et sortants.
- **Solide de canalisation (*Pipe Solid*)** : structure permettant la communication entre des implémentations logicielles.
- **Solide de données (*Data Solid*)** : structure assurant la persistance, le traitement, la livraison et l'échange d'informations.

### Solide atomique (*Atomic Solid*)

Le solide atomique constitue la brique logicielle la plus fondamentale, conçue pour couvrir un périmètre de solution restreint. Il s'agit d'une structure géométrique indivisible à granularité fine qui regroupe une logique de programmation dédiée à l'exécution de processus métier ou techniques. Ces processus sont des unités d'exécution telles que des routines, des procédures, des méthodes ou des algorithmes. La **Figure 7.2** (*Atomic Software Structure*) illustre ce concept en représentant une structure atomique qui supporte quatre processus logiciels distincts.

Le solide atomique est qualifié d'indivisible car il est impossible de le découper en structures plus petites. Fractionner une formation déjà réduite, conçue pour traiter un spectre étroit de problèmes, n'aurait aucun sens pratique. En outre, décomposer une formation atomique réduirait très probablement la valeur métier des implémentations logicielles correspondantes. La structure d'un microservice, par exemple, est atomique puisqu'elle ne prend en charge qu'un nombre limité de processus. Toutefois, cela ne concerne pas uniquement les microservices : toute implémentation logicielle à faible empreinte repose sur une structure atomique.

Par ailleurs, les capacités logicielles limitées portées par une brique atomique ne sont pas toujours autonomes (*self-sufficient*). Plus précisément, les processus hébergés par une structure aussi compacte doivent étendre leur capacité à fournir des solutions satisfaisantes en collaborant avec d'autres composants. Par exemple, un microservice assurant la connexion (*login*) peut devoir s'intégrer à des services pairs chargés de vérifier les identifiants des utilisateurs.

Les architectes logiciels doivent garder à l'esprit qu'une structure atomique est une fondation solide qui n'englobe aucune sous-structure. À l'inverse, un logiciel soutenu par des structures imbriquées est classé comme **composite** (présenté dans la section suivante) en raison de ses formations hiérarchiques internes. De plus, une structure composite offre généralement un périmètre de solution plus large qu'une structure atomique grâce à son anatomie en couches.

> [!important] Concept clé
> Au démarrage de tout projet de conception logicielle, appuyez-vous sur des structures atomiques pour construire vos implémentations (services, applications et systèmes). Cette pratique permet d'éviter ou d'atténuer la complexité architecturale dès le départ. Commencez toujours par des briques simples plutôt que d'introduire des structures complexes dès l'amorce du cycle de vie de développement logiciel (*SDLC*).

### Solide composite (*Composite Solid*)

Un solide composite est une structure logicielle plus complexe. Il prend en charge un éventail plus large de processus afin d'offrir un périmètre étendu de solutions métier et techniques. Il est conçu pour agréger des structures atomiques, composites, monolithiques et/ou de données. Bien que le concept soit simple à appréhender, une telle structure hiérarchique peut engendrer une architecture complexe, difficile à implémenter, déployer, intégrer et maintenir. La **Figure 7.3** (*Simplified Composite Software Structure*) présente le schéma d'une structure composite agrégeant deux sous-structures atomiques et une sous-structure composite.

Une structure composite entretient une relation hiérarchique avec ses sous-structures enfants. Si cela ne paraît pas déjà assez complexe, imaginez une structure composite contenant des sous-structures internes, chacune renfermant à son tour ses propres sous-structures. Comme aucune limite n'encadre l'imbrication de sous-structures, une structure composite alambiquée devient non seulement difficile à maintenir en production, mais introduit également des défis majeurs de collaboration lors de l'intégration logicielle à l'exécution (*runtime*).

La **Figure 7.4** (*Complex Composite Software Structure*) illustre une structure composite plus avancée intégrant deux sous-structures atomiques, deux sous-structures de données et une sous-structure composite, cette dernière englobant elle-même deux sous-structures atomiques, une sous-structure monolithique et deux sous-structures de données.

> [!important] Concept clé
> Les structures composites excessivement imbriquées n'offrent pas de valeur métier probante. De telles structures composées ne sont jamais faciles à décomposer car leurs sous-structures internes sont interdépendantes. Elles résultent le plus souvent d'une évolution technologique non planifiée, dépourvue de stratégie d'architecture logicielle rigoureuse.

### Solide monolithique (*Monolithic Solid*)

Une formation monolithique ne partage les caractéristiques d'aucune autre structure logicielle évoquée jusqu'ici. Chaque monolithe possède une composition interne unique, car il est le sous-produit de développements technologiques « organiques » non guidés par des bonnes pratiques ni des standards de conception. Dans ce contexte, le terme *organique* désigne l'évolution non planifiée de structures logicielles qui continuent de se transformer et de grossir sans véritable stratégie de conception.

Bien que les solides monolithiques ne présentent pas nécessairement de motif interne clairement identifiable, ils sont considérés comme des structures indivisibles. Ces formations fortement couplées (*tightly coupled*) hébergent généralement des processus métier, des fonctionnalités techniques et des données en symbiose, difficiles voire impossibles à dissocier. Elles ne sont pas assemblées à partir de modules logiciels favorisant la réutilisation du code source et la maintenabilité. Ces lacunes de conception font des solides monolithiques des structures héritées (*legacy*) aux capacités limitées d'intégration et de distribution.

Pour autant, les structures monolithiques ne sont pas encore obsolètes. Certaines organisations continuent de les maintenir sans horizon de sortie défini, faute de budgets alloués pour réduire la dépendance métier envers ces implémentations volumineuses et fortement couplées. Dans certains cas, ces formations survivent même à plusieurs générations d'efforts de modernisation technologique et continuent paradoxalement de croître comme s'il n'existait aucune autre alternative innovante.

> [!important] Concept clé
> Les architectes doivent réduire la dépendance de conception envers les structures monolithiques omniprésentes en favorisant une construction logicielle modulaire et en priorisant les budgets destinés à atténuer les risques de performance que ces formations introduisent dans les environnements d'architecture.

### Solide d'interface (*Interface Solid*)

Le solide d'interface est un utilitaire structurel essentiel qui facilite les échanges de données entrants et sortants entre les processus logiciels hébergés par leurs structures respectives. La **Figure 7.5** (*Two Interface Solids*) illustre cette notion : deux structures atomiques A et B portent respectivement quatre et deux processus logiciels. Pour permettre l'échange d'informations, chaque structure s'appuie sur sa propre interface, et un solide de canalisation (*pipe solid*) doit être placé entre ces deux interfaces afin d'acheminer les données.

> [!important] Concept clé
> Chaque structure doit utiliser au moins une interface pour établir une relation avec d'autres formations logicielles, et un solide de canalisation (*pipe solid*) doit être positionné entre deux interfaces pour acheminer les données.

En pratique, rares sont les produits logiciels qui n'utilisent qu'une seule interface pour communiquer entre eux. Un produit logiciel emploie généralement plusieurs interfaces pour échanger des informations avec diverses implémentations. La **Figure 7.6** (*Multiple Interface Solids*) illustre ce cas : une structure composite utilise quatre interfaces pour échanger des données avec trois structures atomiques (1, 2 et 3), la structure atomique 3 étant la seule à mobiliser deux interfaces pour communiquer avec la structure composite.

### Solide de canalisation (*Pipe Solid*)

Un solide de canalisation (*pipe solid*) représente le moyen logique de connectivité structurelle entre des implémentations logicielles. À ce titre, il est considéré comme un canal de communication conçu pour faciliter la transmission et la diffusion d'informations au sein d'un écosystème d'architecture logicielle. Il matérialise également une route topologique par laquelle les données circulent d'un fournisseur de services (*service provider*) vers un consommateur (*consumer*) sur un réseau.

De plus, une canalisation établit et matérialise une relation entre entités logicielles. Du point de vue de la conception, les solides de canalisation servent à représenter l'intégration logicielle, les transactions métier et les schémas d'échange de messages en environnement d'exécution (*runtime*). Sans cette capacité de correspondance et d'interaction entre logiciels déployés, les architectes ne pourraient pas produire de plans directeurs (*blueprints*), les développeurs ne pourraient pas livrer d'exécutables fonctionnels, et les exigences métier ne seraient pas satisfaites.

La contribution d'un solide de canalisation est évidente dès qu'il s'agit d'intégration logique de produits, services et systèmes. Mais quelle est la portée exacte du fait de relier des structures logicielles par des canalisations ? Les trois sous-sections suivantes détaillent les trois modes d'utilisation des solides de canalisation.

#### Utilisation inclusive des solides de canalisation (*Inclusive Utilization*)

La **Figure 7.7** (*Inclusive Employment of a Pipe Solid*) illustre la relation entre deux structures composites A et B. La structure A contient trois sous-structures : les sous-structures atomiques A.1 et A.2, ainsi que la sous-structure composite A.3. À droite, la structure composite B englobe deux sous-structures atomiques : B.1 et B.2. L'association inclusive entre A et B est établie par deux interfaces et une canalisation de connexion. Cette canalisation agit comme un mécanisme de distribution et de partage d'informations entre l'ensemble des sous-structures contenues dans A et B.

Ce scénario illustre l'emploi d'un solide de canalisation pour former une relation inclusive entre deux structures composites sans tenir compte de leur composition interne respective. Sur le plan architectural, cela permet de généraliser la relation entre A et B sans entrer dans les détails de leur construction interne : aucune relation spécifique n'est indiquée entre leurs sous-structures individuelles.

> [!important] Concept clé
> Utilisez des solides de canalisation pour représenter une relation inclusive entre structures lorsque vous souhaitez décrire une stratégie d'intégration globale plutôt que le détail des associations entre leurs sous-structures.

#### Utilisation exclusive des solides de canalisation (*Exclusive Utilization*)

L'utilisation exclusive des solides de canalisation sert à décrire de manière explicite les interactions, relations, liens et échanges d'informations entre des structures et/ou sous-structures logicielles précises.

> [!important] Concept clé
> Les architectes logiciels peuvent employer l'utilisation exclusive des solides de canalisation pour rédiger des spécifications techniques détaillées plutôt que des schémas de conception généraux.

La **Figure 7.8** (*Exclusive Employment of Pipe Solids*) illustre cette approche entre deux structures composites A et B : la structure A renferme la sous-structure composite A.1, elle-même composée de trois sous-structures atomiques (A.1.1, A.1.2 et A.1.3), tandis que la structure B contient deux sous-structures atomiques (B.1 et B.2).

Comme le résume le **Tableau 7.1**, deux relations exclusives sont établies : entre les sous-structures atomiques A.1.2 et B.1, et entre A.1.3 et B.2. Ces associations précisent l'intégration et le routage des messages entre les sous-structures internes.

**Tableau 7.1 : Relations de structures exclusives (*Exclusive Structure Relationship*)**

| Structure | Contenance / Sous-structures | Relation |
| :--- | :--- | :--- |
| Composite A | Composite A.1 | — |
| Composite A.1 | Atomique A.1.1 | — |
| Composite A.1 | Atomique A.1.2 | Atomique B.1 |
| Composite A.1 | Atomique A.1.3 | Atomique B.2 |
| Composite B | Atomique B.1 | Atomique A.1.2 |
| Composite B | Atomique B.2 | Atomique A.1.3 |

#### Utilisation interne des solides de canalisation (*Internal Utilization*)

L'utilisation interne des solides de canalisation représente les communications internes entre sous-structures logicielles. La **Figure 7.9** (*Internal Employment of Pipe Solids*) illustre les échanges internes au sein d'une structure composite A, contenant trois sous-structures : la composite A.1, l'atomique A.2 et l'atomique A.3. La sous-structure composite A.1 renferme à son tour quatre sous-structures atomiques : A.1.1, A.1.2, A.1.3 et A.1.4.

À partir de la Figure 7.9, on établit une liste d'associations telle que celle du **Tableau 7.2** : la colonne *Contenance / Sous-structure* décrit l'imbrication, la colonne *Relation* identifie l'association matérialisée par la canalisation entre deux sous-structures, et la colonne *Type de relation* précise la nature de l'association. Par exemple, la sous-structure composite A.1 (contenue dans Composite A) entretient une relation **inclusive** avec l'atomique A.2, car A.2 interagit avec l'ensemble des sous-structures contenues dans A.1.

**Tableau 7.2 : Relations internes de structures (*Internal Structure Relationship*)**

| Structure | Contenance / Sous-structure | Relation | Type de relation |
| :--- | :--- | :--- | :--- |
| Composite A | Composite A.1 | Atomique A.2 | Inclusive |
| Composite A | Atomique A.2 | Composite A.1 | Inclusive |
| Composite A | Atomique A.3 | Atomique A.1.4 | Exclusive |
| Composite A.1 | Atomique A.1.1 | Atomique A.1.3 | Exclusive |
| Composite A.1 | Atomique A.1.2 | Aucune relation | — |
| Composite A.1 | Atomique A.1.3 | Atomique A.1.4 | Exclusive |
| Composite A.1 | Atomique A.1.4 | Atomique A.3 | Exclusive |
| Composite A.1 | Atomique A.1.4 | Atomique A.1.3 | Exclusive |

> [!important] Concept clé
> Les associations entre sous-structures à l'intérieur d'une structure logicielle englobante peuvent prendre deux formes de relation : **inclusive** et **exclusive**.

### Solide de données (*Data Solid*)

Un solide de données est une structure qui soutient les fondations du traitement, de la livraison et de l'échange d'informations. Comme l'illustre la **Figure 7.10** (*Data Solid Structure*), il s'agit de la formation élémentaire qui conditionne les données dans des formats spécifiques en vue de leur manipulation. Il héberge également les processus logiciels réalisant les opérations de lecture, de récupération, de modification, de suppression, de remplacement et de création d'informations.

En outre, un solide de données ne correspond pas nécessairement à la structure d'un dépôt (*repository*) : il peut aussi être conceptualisé comme un courtier de données (*data broker*) protégeant les bases de données contre un accès direct par les consommateurs, ou comme toute source de données numérique ou analogique encapsulée.

> [!important] Concept clé
> En résumé, un solide de données est une structure logicielle conçue pour remplir deux fonctions majeures : conteneuriser des données organisées dans des formats déterminés et héberger des processus logiciels fournissant des services de données aux consommateurs.

Il est essentiel de se rappeler qu'un solide de données est une **structure**, et non les données elles-mêmes. Il agit comme un organisateur d'informations doté de compartiments dédiés aux différents formats requis par les consommateurs. Les formats de données désignent la composition statique ou dynamique des informations chargées en mémoire ou enregistrées sur des supports de stockage (tableaux, piles, listes chaînées, files d'attente, etc.). Le solide de données n'est que l'ossature qui maintient ces formats ensemble et autorise l'accès à l'information via des adaptateurs et des solides de canalisation.

Tout comme les autres structures logicielles, les solides de données s'intègrent avec leurs structures paires selon les mêmes principes. La **Figure 7.11** (*Integration of a Data Solid*) illustre un scénario où une structure composite et deux structures atomiques exploitent conjointement les capacités d'un solide de données.

Dans la pratique, les solides de données sont omniprésents : ils fournissent le support structurel aux opérations de création, lecture, mise à jour et suppression (*CRUD*) dans tout écosystème logiciel, gèrent les droits d'accès et de traitement sur des données tabulaires et/ou non tabulaires[^1], et forment les briques de base de tout entrepôt de données (*data warehouse*) en production.

[^1]: Le format de données **tabulaire** désigne une organisation structurée en lignes et en colonnes, par opposition au format **non tabulaire**, qui correspond à une composition non structurée de données stockées dans un dépôt.

> [!important] Concept clé
> Point fondamental : aucune information ne peut être échangée, servie, manipulée ou distribuée sans le support structurel de solides de données.

### Synthèse des attributs des solides d'architecture logicielle

Le **Tableau 7.3** récapitule les propriétés des six solides de conception (atomique, composite, monolithique, interface, canalisation et données) selon cinq critères clés :

- **Autonome (*Self-Sufficient*)** : structure hébergeant des processus logiciels qui ne dépendent pas entièrement d'autres processus pairs.
- **Divisible (*Divisible*)** : faisabilité de la décomposition d'une structure logicielle.
- **Distribuable (*Distributable*)** : structure possédant les attributs adéquats pour être distribuée dans un environnement de calcul.
- **Englobant (*Encompassing*)** : structure logicielle capable d'embarquer des sous-structures.
- **Modulaire (*Modular*)** : structure prenant en charge des processus logiciels réutilisables ou contenant des sous-structures décomposables.

**Tableau 7.3 : Synthèse des attributs des solides d'architecture logicielle**

| Solide logiciel | Autonome | Divisible | Distribuable | Englobant | Modulaire |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Atomique** | Pas toujours | Non | Oui | Non | Pas toujours |
| **Composite** | Pas toujours | Pas toujours | Oui | Oui | Oui |
| **Monolithique** | Oui | Non | Pas toujours | Non | Non |
| **Interface** | Non | Non | N/A | Non | N/A |
| **Données** | N/A | Oui | Oui | Oui | Oui |
| **Canalisation (*Pipe*)** | N/A | Non | N/A | N/A | N/A |

---

## Modèle dimensionnel d'architecture logicielle (*Software Architecture Dimensional Model*)

La nécessité fondamentale de visualiser l'espace occupé par chaque structure au sein d'un écosystème d'exécution justifie la représentation des dimensions logicielles. Le processus de construction impose d'examiner une implémentation ou un produit logiciel sous plusieurs angles ; les architectes doivent donc fournir des plans directeurs représentant les structures logicielles dans leurs formations unidimensionnelles ou multidimensionnelles.

La **Figure 7.12** (*Software Architecture Dimensions*) présente les quatre types de dimensions utilisés pour décrire la géométrie et la taille des structures dans un espace d'architecture logicielle, ainsi que les trois axes de coordonnées associés (**L** : Longueur / *Length*, **W** : Largeur / *Width*, **H** : Hauteur / *Height*) :

- **Zéro dimension (0D)** : un point, représenté par un point géométrique, ne possédant ni longueur, ni largeur, ni hauteur.
- **Une dimension (1D)** : la longueur d'une structure logicielle, représentée par une ligne droite ou courbe reliant deux points (ou une polyligne composée de segments reliés).
- **Deux dimensions (2D)** : la longueur et la largeur d'une structure logicielle (polygone), illustrant une surface plane dans un environnement d'architecture.
- **Trois dimensions (3D)** : la longueur, la largeur et la hauteur d'une structure logicielle (polyèdre).

### Architecture logicielle : Zéro dimension (0D)

La dimension zéro d'une structure logicielle correspond à un **point** dans un espace d'architecture logicielle. Dans cet environnement, un point sert à marquer une position dans un paysage de déploiement, indiquer l'emplacement géographique d'une implémentation ou désigner un nœud réseau auquel un produit logiciel est rattaché.

Bien qu'un point ne possède aucune propriété géométrique liée à la taille structurelle (ni longueur, ni largeur, ni hauteur), il facilite la cartographie des actifs logiciels en production. Grâce à un système de coordonnées (détaillé dans la section *Caractéristiques principales de l'espace de calcul d'architecture logicielle*), toute implémentation peut être localisée à un point 0D. De plus, relier ces points permet d'illustrer les relations entre produits logiciels et les flux de messages. La **Figure 7.13** (*Zero-Dimensional Points in a Software Architecture Space*) montre comment ces points blancs 0D peuvent être situés n'importe où dans l'espace de calcul.

### Architecture logicielle : Une dimension (1D)

Dans l'univers logiciel unidimensionnel (1D), seule la **longueur** séparant les structures logicielles est visible afin d'illustrer leurs relations. Cette dimension représente les associations sans afficher les structures elles-mêmes, à l'aide de lignes droites ou courbes reliant des points 0D. Par exemple, dans la **Figure 7.14** (*One Dimension in a Software Architecture Space*), les points A et B sont reliés par une ligne ; chaque point fait office de repère pour une structure logicielle invisible sur ce schéma.

L'univers 1D ne se limite pas à représenter des relations métier ou techniques ; il met également en évidence des capacités et caractéristiques essentielles :

- **Flux d'information (*Information Flow*)** : flux de processus, flux de données, partage d'informations, échanges de messages et direction des charges de travail entre actifs logiciels organisationnels.
- **Communication** : correspondance et collaboration entre implémentations logicielles.
- **Portées de déploiement (*Deployment Ranges*)** : distances régionales et géographiques entre déploiements logiciels.

Dans cet espace 1D, les lignes reliant les points traduisent aussi les distances physiques ou réseau entre structures déployées, qui influent directement sur les performances et les temps de réponse des applications. Ces effets opérationnels doivent impérativement être pris en compte lors de la conception de la distribution, de la fédération et de l'intégration logicielle.

### Architecture logicielle : Deux dimensions (2D)

Dans l'architecture logicielle bidimensionnelle (2D) — un monde plat (*flatland*) — les structures logicielles ne sont représentées que par deux dimensions : la **longueur** et la **largeur**. Cette vue (**Figure 7.15**, *Two Dimensions of Software Architecture*) ne montre qu'une seule face d'une structure, en ignorant sa hauteur. Bien qu'une représentation 2D ne révèle pas l'intégralité de l'espace occupé dans un écosystème 3D, les valeurs de longueur et de largeur fournissent des indications précieuses sur l'emprise au sol (*real estate area*) nécessaire au fonctionnement de la structure.

> [!important] Concept clé
> Dans une représentation bidimensionnelle (plate), la hauteur d'une structure logicielle hébergée n'est pas spécifiée ; ses couches hiérarchiques restent donc invisibles.

#### Facteurs influençant la longueur et la largeur d'une structure 2D

Le **Tableau 7.4** détaille les facteurs architecturaux qui influencent la longueur et la largeur d'une structure logicielle ainsi que les métriques associées. La scalabilité, les consommateurs, les interfaces et la consommation de ressources de calcul agissent sur la **longueur** ; la granularité, la modularité ainsi que la complexité structurelle et du code source agissent sur la **largeur**.

**Tableau 7.4 : Exemples de facteurs influençant les deux dimensions des structures logicielles**

| Dimension | Facteur architectural | Métrique |
| :--- | :--- | :--- |
| **Longueur** | Scalabilité (*Scalability*) | Le nombre d'instances d'une structure logicielle influence sa longueur (mise à l'échelle horizontale / *horizontal scaling*). |
| **Longueur** | Consommateurs (*Consumers*) | Le nombre de consommateurs servis par les processus embarqués affecte la longueur de la structure. |
| **Longueur** | Interfaces | Le nombre d'interfaces prises en charge par une structure logicielle modifie sa longueur. |
| **Longueur** | Consommation de ressources de calcul | La demande en ressources (mémoire, espace disque, bande passante réseau) impacte la longueur de la structure porteuse. |
| **Largeur** | Granularité (*Granularity*) | Le nombre de processus, services, méthodes et routines supportés définit la largeur de la structure. |
| **Largeur** | Modularité (*Modularity*) | Le nombre de modules de programmation hébergés par une structure influence sa largeur. |
| **Largeur** | Niveau de complexité structurelle | La largeur est affectée par le nombre de sous-structures englobées. |
| **Largeur** | Niveau de complexité du code source[^2] | La complexité du code source impacte directement la largeur de la structure architecturale. |

[^2]: Référence historique citée dans le texte original : *IEEE Transactions on Software Engineering*, Volume SE-2, Issue 4, décembre 1976 (métrique de complexité cyclomatique de McCabe).

Ces facteurs d'influence peuvent varier d'une organisation à l'autre : toutes les entreprises ne retiendront pas forcément la mise à l'échelle horizontale comme déterminant de la longueur. Le Tableau 7.4 constitue donc un modèle adaptable aux standards et bonnes pratiques de chaque organisation en fonction du niveau de spécificité attendu dans les modèles de conception.

### Architecture logicielle : Trois dimensions (3D)

Comme l'illustre la **Figure 7.16** (*Three Dimensions of a Software Structure*), les trois dimensions d'une structure logicielle sont la **longueur**, la **largeur** et la **hauteur**. Dans cet univers 3D, la structure apparaît comme un objet physique à part entière : l'ajout de la hauteur — son élévation verticale — accroît nettement le niveau de spécificité de l'architecture logicielle et permet aux architectes de décrire les attributs logiciels avec précision dans leurs plans directeurs. Schématiquement, la longueur représente le côté le plus long, la largeur est plus courte, et la hauteur forme l'axe vertical.

#### Volumes des structures logicielles 3D

Dans un espace 3D, les architectes peuvent déterminer le **volume** d'une structure logicielle, c'est-à-dire la quantité d'espace qu'elle occupe dans l'environnement d'architecture. Chaque formation géométrique 3D occupe l'espace nécessaire pour servir ses consommateurs.

Le calcul des volumes ne sert pas uniquement à visualiser la taille des structures : il permet d'évaluer leurs besoins opérationnels pour survivre dans l'environnement d'exécution (élasticité, scalabilité, ressources de calcul, haute disponibilité et redondance). Tout comme on calcule le volume d'un cube, d'une brique ou d'une boîte rectangulaire en multipliant sa longueur par sa largeur et sa hauteur ($\text{Volume} = L \times W \times H$), on peut quantifier simplement le volume d'une structure logicielle.

> [!important] Concept clé
> Gardez les calculs de volume des structures logicielles aussi simples que possible afin d'éviter toute complexité de composition superflue.

#### Augmentation du niveau de spécificité en 3D

La vue 3D élève encore le degré de précision architecturale en ajoutant la **hauteur** aux facteurs de longueur et de largeur déjà établis en 2D. La hauteur représente l'élévation d'une structure au-dessus de sa base ou d'un point de référence et constitue une métrique indispensable pour calculer son volume (sa magnitude) et la comparer à d'autres structures. Le **Tableau 7.5** complète le Tableau 7.4 en intégrant cette troisième dimension.

**Tableau 7.5 : Exemples de facteurs influençant les trois dimensions des structures logicielles**

| Dimension | Facteur architectural | Métrique |
| :--- | :--- | :--- |
| **Longueur** | Scalabilité | Nombre d'instances d'une structure logicielle (mise à l'échelle horizontale). |
| **Longueur** | Consommateurs | Nombre total de consommateurs servis par les processus embarqués. |
| **Longueur** | Interfaces | Nombre d'interfaces supportées par la structure. |
| **Longueur** | Consommation de ressources de calcul | Demande en mémoire, stockage ou bande passante réseau. |
| **Largeur** | Granularité | Nombre de processus, services, méthodes et routines supportés. |
| **Largeur** | Modularité | Nombre de modules de programmation hébergés. |
| **Largeur** | Niveau de complexité structurelle | Nombre de sous-structures englobées. |
| **Largeur** | Niveau de complexité du code source | Complexité du code source porté par la structure. |
| **Hauteur** | Couches d'architecture logicielle (*Software architecture layers*) | Nombre de couches composant la structure (présentation, application, métier, persistance, base de données). |
| **Hauteur** | Pile technologique (*Technology / solution stack*) | Nombre de technologies employées pour construire l'implémentation (langages, scripts, bibliothèques, frameworks web, bases de données, sources de données, serveurs web). |
| **Hauteur** | Pile d'environnements d'architecture (*Environments stack*) | Nombre d'environnements ou d'infrastructures compatibles avec la logique applicative (OS, clouds, *data lakes*, protocoles, réseaux, virtualisation, conteneurs). |
| **Hauteur** | Pile de capacités métier ou techniques (*Capability stack*) | Nombre de capacités métier ou techniques offertes par l'implémentation (analytique, courtage / *brokering*, agrégation, interopérabilité, mobilité, interfaces utilisateur). |

Comme le montre le Tableau 7.5, la hauteur est façonnée par quatre familles de couches hiérarchiques : couches architecturales, pile technologique, pile d'environnements et pile de capacités. Cette dimension est l'une des métriques les plus utiles pour mesurer le degré de compartimentation d'une implémentation logicielle. Elle révèle jusqu'à quel point le logiciel est découpé en composants isolés — un attribut décisif pour la réutilisabilité et le couplage faible (*loose coupling*).

#### Durabilité de la population logicielle : un défi de planification de capacité

Trop souvent, les organisations négligent d'évaluer l'aptitude (*fitness*) de leurs environnements de production à supporter durablement la pression opérationnelle des produits hébergés. Chaque implémentation sollicite l'environnement de manière spécifique : certaines génèrent un fort volume de transactions métier, d'autres consomment une bande passante réseau extrême, servent une foule massive de consommateurs ou exigent des technologies avancées de continuité d'activité.

Face à ces défis cumulés se pose la question de la **durabilité de la population logicielle** (*software population sustainability*) : les entreprises maîtrisent-elles la croissance du nombre d'implémentations déployées dans un espace déjà saturé ? Disposent-elles de mécanismes de régulation face aux pics de charge ? Que se passe-t-il si le volume géométrique cumulé des produits déployés dépasse la capacité de l'espace de calcul ?

Il n'existe pas encore de mécanisme industriel standardisé pour évaluer pleinement l'impact de la densité de population logicielle en production. Sans dispositif de supervision adapté, un environnement ayant crû de manière organique et sans stratégie architecturale finit par subir une prolifération incontrôlée : déploiement, intégration et exploitation deviennent chaotiques, et la complexité architecturale ne cesse de grimper. Maîtriser la densité de population logicielle doit donc devenir une priorité lors de l'élaboration de toute stratégie de déploiement et d'intégration, avec pour objectif de garantir l'équilibre d'occupation en production.

> [!important] Concept clé
> Veillez à ce que la somme des volumes géométriques 3D de toutes les structures logicielles ne dépasse jamais les limites de l'espace d'environnement d'architecture logicielle.

#### Perspectives comparatives dans un espace d'architecture logicielle (*Comparative Perspectives*)

Les implémentations logicielles couvrent des périmètres variés et possèdent par conséquent des niveaux de granularité différents : un monolithe est à grosse granularité (*coarse-grained*) car il regroupe de nombreux services et données, tandis qu'un microservice est à granularité fine (*fine-grained*) en raison de son périmètre restreint.

Faut-il viser un niveau de granularité comparable au sein d'un même environnement d'exécution, ou ignorer cet écart ? La règle veut qu'un écosystème d'architecture équilibré évite de faire cohabiter des implémentations aux niveaux de granularité extrêmes. Une telle disparité alourdit les coûts de maintenance opérationnelle et rend contre-productif l'effort d'intégration entre des logiciels qui ne montent pas en charge selon les mêmes ordres de grandeur. C'est précisément le rôle de la **perspective comparative**.

> [!important] Concept clé
> La **perspective comparative** (*comparative perspective*) désigne la capacité à comparer les volumes géométriques 3D des structures logicielles afin de promouvoir un équilibre efficace de l'architecture logicielle.

Un espace déséquilibré réunissant des granularités trop disparates accroît la complexité d'intégration, complique la maintenance et renchérit le coût total de possession (*TCO*). Pour limiter ces risques, privilégiez l'intégration de structures logicielles de tailles et de volumes comparables en production.

---

## Structures logicielles 3D dans un espace de calcul d'architecture logicielle

Concevoir ou visualiser un espace au-delà de trois dimensions représente un défi intellectuel majeur : l'être humain évolue dans un espace 3D (longueur, largeur, hauteur) et ne peut se représenter des dimensions supérieures (comme le monde à cinq dimensions imaginé dans le film *Interstellar*) que projetées en 3D — et le plus souvent affichées sur un écran d'ordinateur en 2D.

Cette section présente l'**espace de calcul d'architecture logicielle** (*Software Architecture Computing Space*) comme un écosystème 3D au sein duquel les volumes de structures logicielles occupent chacun leur propre espace. Certaines structures englobent des sous-structures, d'autres sont des formations atomiques indivisibles. Ensemble, elles nouent des relations collaboratives et coordonnées pour exécuter des transactions et partager des informations, selon différents **styles de distribution** (détaillés plus loin).

### Les moteurs de la mise en place d'un espace d'architecture logicielle 3D

Une dépendance bidirectionnelle relie les structures logicielles géométriques et leur écosystème de calcul 3D : d'une part, l'espace 3D est conçu pour héberger les structures et leur logique applicative ; d'autre part, la magnitude, les volumes et les opérations de ces structures dictent les exigences qui façonnent l'espace d'architecture. Les neuf conditions technologiques clés pour supporter cet écosystème sont :

1. **Allocation des ressources de calcul** : ressources suffisantes pour supporter les volumes des structures logicielles 3D.
2. **Aménagement de l'espace (*Accommodation of Space*)** : espace d'architecture suffisant pour accueillir les différents niveaux de granularité.
3. **Pérennisation des opérations (*Sustainment of Operations*)** : capacité de l'écosystème à soutenir durablement les échanges de messages, les transactions métier et le partage d'informations.
4. **Contrôle de la densité de la population logicielle** : mécanismes empêchant la saturation de la capacité de l'espace 3D.
5. **Positionnement logiciel** : système de coordonnées permettant de localiser la position relative des structures dans l'espace 3D.
6. **Allocation de l'espace d'architecture** : système de contrôle garantissant une utilisation optimale de l'espace et évitant tout chevauchement d'occupation entre structures 3D.
7. **Équilibrage de l'architecture logicielle** : processus automatisés de déploiement continu (*CD*) et d'intégration continue (*CI*) guidés par l'analyse comparative afin de privilégier le déploiement de volumes comparables.
8. **Augmentation de la spécificité de conception** : recours à un espace géométrique 3D pour préciser la stratification, les volumes, la capacité et les besoins en espace.
9. **Promotion de la symétrie architecturale** : répartition homogène des structures à travers l'espace 3D afin d'exploiter pleinement les ressources de calcul et le partage de données dans les différentes régions de déploiement.

Cette dépendance mutuelle impose une réconciliation technologique permanente — un équilibre donnant-donnant : l'écosystème doit absorber la densité de population logicielle, tout en garantissant à chaque logiciel des conditions équitables pour délivrer ses services sans être bridé par son espace d'hébergement.

### Caractéristiques principales de l'espace de calcul d'architecture logicielle

Un espace d'architecture logicielle est un écosystème technologique 3D délimité, une topologie géométrique hébergeant les structures 3D et leurs fonctionnalités métier ou techniques. La **Figure 7.17** (*3D Software Structures in a 3D Software Architecture Computing Space*) schématise un tel espace contenant cinq structures : trois structures atomiques (**A1**, **A2**, **A3**), une structure monolithique (**M**) et une structure composite (**C**).

#### Influences des structures logicielles sur l'espace de calcul

Un espace de calcul architectural subit une **déformation continue** (*continuous deformation*) sous l'effet du comportement des structures et implémentations qu'il héberge. Les forces gravitationnelles, concurrentes et harmonisatrices (étudiées au Chapitre 6, *Software Architecture Environment Construction*), tout comme la consommation de ressources de calcul, agissent sur l'ensemble de l'espace.

La réaction de l'espace face à ces événements comportementaux dépend des propriétés architecturales définies à la conception. L'**élasticité architecturale**, par exemple, permet l'expansion et la contraction de l'espace de calcul, notamment par l'allocation dynamique de stockage, de mémoire ou de bande passante réseau.

> [!important] Concept clé
> L'idée que l'élasticité architecturale serait sans limite est totalement trompeuse. Même si un espace de calcul peut s'adapter efficacement aux sollicitations opérationnelles, un espace 3D peut malgré tout céder sous l'effet de forces logicielles extrêmes.

#### Positions relatives dans un espace de calcul 3D

Il n'existe aucune limite géographique au déploiement logiciel : les implémentations peuvent être réparties sur plusieurs régions ou continents, fédérées à l'échelle de l'entreprise ou distribuées sur mobiles, postes de travail et environnements virtuels. Face à cette dispersion, le défi principal consiste à identifier la **position relative** (*relative positioning*) de chaque implémentation, déterminée par rapport à un point de référence appelé **origine** (*origin*).

> [!important] Concept clé
> Dans l'espace 3D, un point est simplement un pointeur vers l'emplacement d'un logiciel dans l'espace de déploiement. Comme il s'agit d'un point 0D, il peut également désigner des éléments granulaires tels que des composants, des services ou des processus.

La **Figure 7.18** (*Points and Their Corresponding Origin in Software Architecture Computing Space*) représente cet espace 3D : les points blancs figurent les positions relatives (sans longueur, largeur ni hauteur) et le point noir central matérialise l'origine.

#### Axes de coordonnées : le squelette de l'espace de calcul

Direction, navigation, orientation, localisation, positionnement et volume forment le vocabulaire indispensable pour repérer les actifs logiciels dans un espace d'exécution 3D. Ce système d'adressage logique repose sur un squelette constitué de trois axes de coordonnées — **X**, **Y** et **Z** — qui se croisent au point d'origine **O** (**Figure 7.19**, *Three Axes of the 3D Software Architecture Computing Space*). Les axes X et Y s'étendent à l'horizontale, tandis que l'axe Z pointe vers le haut.

#### Système de coordonnées logiques de l'espace de calcul

Un système de coordonnées logiques utilise trois valeurs numériques pour localiser les points ou les structures géométriques dans l'espace 3D. La **Figure 7.20** (*Software Architecture Computing Space Coordinate System*) présente une structure composite positionnée sur ce repère gradué. Les axes X, Y et Z y représentent respectivement :

- **X (largeur)** = 2
- **Y (longueur)** = 4
- **Z (hauteur)** = 3

Ces coordonnées ne se contentent pas de situer logiquement le logiciel : elles traduisent aussi sa taille et permettent de quantifier son volume en multipliant les trois valeurs. Dans l'exemple de la Figure 7.20, le volume s'élève à $2 \times 4 \times 3 = 24$ (dans l'unité cubique retenue).

#### Directions physiques cardinales et intercardinales

Si les coordonnées numériques $(X, Y, Z)$ permettent l'orientation spatiale et l'adressage logique, elles n'indiquent pas l'emplacement **physique** ou géographique des implémentations en production.

Pour répondre à ce besoin, le système de **directions physiques cardinales** s'appuie sur les quatre points cardinaux — Nord, Est, Sud et Ouest (**N, E, S, W**) — le Nord servant de référence commune. Lorsque ce niveau de précision ne suffit pas, le système de **directions physiques intercardinales** ajoute les quatre points intermédiaires — Nord-Est, Sud-Est, Sud-Ouest et Nord-Ouest (**NE, SE, SW, NW**) — comme illustré dans la **Figure 7.21** (*Cardinal and Intercardinal Directions in a Software Architecture Computing Space*).

#### Application et combinaison des deux systèmes de navigation

La **Figure 7.22** (*Applying an Intercardinal Directions System to a Software Architecture Computing Space*) montre comment intégrer le panneau des directions physiques cardinales et intercardinales à la base de l'espace de calcul 3D.

La **Figure 7.23** (*Combining the Software Architecture Coordinate System with the Cardinal and Intercardinal Directions Panel*) marie ensuite les deux approches : le système de coordonnées logiques (axes X, Y, Z) localise les implémentations dans l'espace 3D sans référence physique, tandis que le panneau cardinal/intercardinal ancré en base fournit l'orientation physique. Dans cet exemple, l'axe X correspond à l'axe Nord-Sud et l'axe Y à l'axe Est-Ouest. Cette correspondance n'est pas figée : les deux systèmes peuvent être alignés librement selon les besoins de la conception.

#### Exploitation de l'axe Z pour créer des étages (*Floors*)

Sur l'axe vertical Z, qui représente la hauteur de l'espace de calcul 3D, il est possible de découper horizontalement l'espace en couches logiques appelées **étages** (*floors*). La **Figure 7.24** (*Two Floors in a Software Architecture Computing Space*) illustre un espace scindé en deux étages au milieu de l'axe Z : l'étage supérieur héberge une structure composite et deux structures atomiques, tandis que l'étage inférieur accueille trois structures atomiques et composites.

Chaque étage permet de classer les actifs logiciels selon une catégorie définie, comme illustré dans le **Tableau 7.6**.

**Tableau 7.6 : Exemples de stratification par étages d'un espace de calcul d'architecture logicielle**

| Catégorie de couche (*Layer Category*) | Étages (*Floors*) |
| :--- | :--- |
| **Déploiement logiciel (*Software deployment*)** | Métier (*Business*), Utilitaires (*Utilities*), Middleware, Données (*Data*) |
| **Criticité de l'actif logiciel (*Criticality of software asset*)** | Critique (*Critical*), Moyenne (*Medium*), Faible (*Low*) |
| **Branche métier (*Line of business*)** | Assurance auto (*Auto insurance*), Assurance habitation (*Home insurance*), Assurance vie (*Life insurance*) |

---

## Styles de distribution des implémentations logicielles 3D

Dans un espace de calcul 3D, les entités logicielles sont distribuées de part et d'autre ou le long des axes X, Y et Z selon des impératifs métier, techniques, sociaux ou financiers. Sans stratégie directrice, un environnement à croissance organique finit par échapper à tout contrôle en raison d'une répartition arbitraire des produits, avec des conséquences néfastes pour le métier comme pour l'exploitation.

Les quatre styles de distribution suivants favorisent une communication efficace, un meilleur partage d'information et un écosystème équilibré :

- **Style de distribution fédéré (*Federated Distribution Style*)** : distribution générique et relations entre entités logicielles dans l'espace 3D.
- **Style de distribution par étages (*Flooring Distribution Style*)** : positionnement des implémentations sur différentes couches verticales.
- **Style de distribution symétrique (*Symmetrical Distribution Style*)** : répartition équilibrée dans l'espace 3D.
- **Style de distribution asymétrique (*Asymmetrical Distribution Style*)** : mise en évidence d'un espace déséquilibré et moyens de l'éviter.

### Style de distribution fédéré (*Federated Distribution Style*)

La **fédération** désigne la capacité architecturale permettant à des organisations dispersées, des branches métier ou des environnements distribués de partager des informations et d'échanger des transactions. Elle favorise la réutilisation, limite la redondance et assure l'interopérabilité métier et technologique entre des environnements hétérogènes souvent régis par des modèles métier différents et des technologies incompatibles.

La **Figure 7.25** (*Three-Dimension Federation Style*) illustre des structures distribuées selon leurs directions cardinales et intercardinales :

- **Atomique A3** : Nord
- **Composite C** : Nord-Est
- **Monolithique M** : Sud-Est
- **Atomique A1** : Ouest
- **Atomique A2** : Nord-Ouest

La **Figure 7.26** (*Federated Relationship Style in a 3D Computing Space*) matérialise ensuite les liens reliant ces entités fédérées. Les architectes doivent examiner la faisabilité de chaque connexion et vérifier que les entités communiquent **sur un pied d'égalité** (*equal footing*).

> [!important] Concept clé
> La bonne pratique du **pied d'égalité (*equal footing*)** exige de vérifier que les connexions entre entités logicielles fédérées reposent sur des niveaux comparables de criticité, de granularité, de volume ainsi que sur d'autres critères métier et techniques cohérents.

### Style de distribution par étages (*Flooring Distribution Style*)

Le style par étages applique la stratification sur l'axe Z pour compartimenter l'écosystème 3D par catégories. La **Figure 7.27** (*Flooring Distribution Style*) présente un espace à trois étages classés par type de structure :

- **Étage supérieur** : deux structures composites (C1 et C2).
- **Étage intermédiaire** : l'ensemble des structures atomiques (A1, A2 et A3).
- **Étage inférieur** : deux formations monolithiques (M1 et M2).

Cette organisation respecte le principe consistant à maintenir des tailles, volumes et granularités comparables sur un même étage. D'autres critères peuvent guider ce découpage : criticité métier ou technique, branches d'activité, critères financiers ou types d'applications.

Ce style s'applique également **à l'intérieur d'une structure logicielle donnée** pour séparer les préoccupations (*separation of concerns*), renforcer l'isolation et promouvoir la modularité. La **Figure 7.28** (*Layering a Software Structure in a 3D Computing Space*) illustre ainsi une structure composite subdivisée en trois étages : **présentation**, **application** et **données**.

### Styles de distribution symétrique et asymétrique

L'objectif d'une architecture équilibrée est d'assurer la continuité métier et technique par une intégration cohérente d'actifs de volumes et granularités comparables et une allocation juste des ressources de calcul.

#### Style de distribution symétrique (*Symmetrical Distribution Style*)

Dans un environnement symétrique (**Figure 7.29**, *Symmetrical Distribution Style*), les entités logicielles sont réparties de façon équilibrée de part et d'autre des axes X, Y et Z, à la manière d'un espace en miroir réunissant des structures de volumes et granularités similaires, régulièrement espacées. Dans l'exemple de la Figure 7.29 :

- Sur l'axe **X** : C1, C2, C3 et C4 occupent les valeurs positives ; C5, C6, C7 et C8 occupent les valeurs négatives.
- Sur l'axe **Y** : C2, C4, C6 et C8 occupent les valeurs positives ; C1, C3, C5 et C7 occupent les valeurs négatives.
- Sur l'axe **Z** : C1, C2, C5 et C6 occupent les valeurs positives ; C3, C4, C7 et C8 occupent les valeurs négatives.

Une symétrie absolue est rarement atteignable en production en raison des contraintes métier et techniques, mais elle sert de cap pour éviter qu'une zone de l'espace ne concentre une densité logicielle excessive et impossible à alimenter en ressources. Quatre principes directeurs résument cet équilibre :

- **Densité logicielle (*Software Density*)** : peupler de manière homogène toutes les régions de l'espace 3D.
- **Ressources de calcul (*Computing Resources*)** : allouer équitablement les ressources aux différentes zones de l'espace.
- **Espacement (*Spacing*)** : maintenir un espacement régulier entre les entités logicielles.
- **Partage d'information (*Information Sharing*)** : répartir équitablement les volumes de données, de messages et de transactions.

#### Style de distribution asymétrique (*Asymmetrical Distribution Style*)

Une distribution asymétrique apparaît lorsque la population logicielle est répartie inégalement sur les axes X, Y et Z. Le **Tableau 7.7** répertorie les facteurs visibles et invisibles susceptibles de faire basculer l'équilibre d'un environnement de calcul.

**Tableau 7.7 : Facteurs de déséquilibre d'une architecture logicielle (*Balance Tipping Factors*)**

| Visibilité | Facteur | Explication |
| :--- | :--- | :--- |
| **Visible** | Population logicielle | Absence de maîtrise de la croissance de la population logicielle dans une région spécifique de l'espace. |
| **Visible** | Volumes des structures logicielles | Distribution de structures aux volumes incomparables. |
| **Visible** | Espacement | Espacement inégal entre entités logicielles dans l'écosystème. |
| **Visible** | Infrastructure logicielle | Saturation de plateformes d'infrastructure (comme le middleware) en certains points précis de l'espace 3D. |
| **Visible** | Supervision et sécurité | Forte concentration d'équipements de *monitoring* et de sécurité dans certaines zones de l'environnement d'exécution. |
| **Visible** | Référentiels de données (*Repositories*) | Centralisation excessive des dépôts de données en des emplacements restreints. |
| **Visible** | Stratification logicielle | Architecture encourageant un empilement excessif de couches. |
| **Invisible** | Volumes de transactions | Concentration d'un volume élevé de transactions dans certaines zones de l'espace 3D. |
| **Invisible** | Ressources de calcul | Consommation extrême et inégale des ressources selon les zones de l'environnement. |
| **Invisible** | Relations logicielles | Schéma d'intégration créant un nombre excessif de relations dans certaines parties de l'écosystème. |

La **Figure 7.30** (*Asymmetrical Distribution Style*) illustre une répartition déséquilibrée : les structures atomiques A1, A2 et A3 sont regroupées côté Y négatif / X positif ; les composites C2 et C3 occupent le quadrant Y négatif / X négatif ; seule la composite C1 occupe la zone X positif / Y positif.

> [!important] Concept clé
> Une distribution asymétrique ne signifie pas systématiquement que l'espace d'architecture est gravement déséquilibré. Tout dépend de la mesure dans laquelle la répartition globale des entités compromet réellement l'équilibre de l'environnement d'exécution.

---

## Cycle de vie de construction des implémentations logicielles (*Construction Life Cycle*)

La construction logicielle dans un espace de calcul 3D suit un **processus itératif** durant lequel les architectes mobilisent des outils et des méthodes pour atteindre un **équilibre de conception** (*design equilibrium*). Il n'existe aucune limite au nombre d'itérations nécessaires pour parvenir à une construction optimale.

L'équilibre de conception désigne un compromis architectural (*trade-off*) qui évite les choix métier ou techniques radicaux — par exemple trouver le juste milieu entre une structure comportant trop de couches et une structure trop plate. Dans un espace 3D, cette démarche est pilotée par les trois axes du repère : dans les sections suivantes, **l'axe X** régit la **largeur**, **l'axe Y** la **longueur**, et **l'axe Z** la **hauteur**. Toute transformation d'une structure logicielle doit donc s'appuyer sur ces axes.

> [!important] Concept clé
> Le cycle de vie de construction logicielle repose sur des activités de conception itératives dans un espace de calcul 3D. Son objectif ultime est de garantir l'équilibre de l'environnement en façonnant des formations logicielles optimales qui s'emboîtent efficacement les unes avec les autres.

### Processus de construction logicielle

Le processus de construction requiert une approche pragmatique et progressive en deux étapes :

1. **Créer un tableau d'équilibre de construction (*Construction Balance Table*)** : formaliser la liste des équilibres visés afin d'aligner la conception sur les stratégies et bonnes pratiques de l'entreprise.
2. **Maîtriser les outils de conception de la construction logicielle** : comprendre l'apport spécifique de chacun des six outils servant à créer, modifier et optimiser les formations logicielles.

### Création d'un tableau d'équilibre de construction

Avant d'entamer les itérations de construction, un tableau d'attributs aide les architectes à borner l'espace entre deux solutions extrêmes. Le **Tableau 7.8** met en regard deux extrêmes (*Attribut de conception I* et *Attribut de conception II*) et l'activité de conception permettant d'atteindre le juste milieu.

**Tableau 7.8 : Exemples d'équilibres de construction logicielle (*Software Construction Balance Table*)**

| Attribut de conception I | Attribut de conception II | Activités de conception logicielle |
| :--- | :--- | :--- |
| Symétrie de distribution irréaliste | Distribution logicielle asymétrique | Trouver le juste milieu entre deux extrêmes de symétrie de distribution des entités. |
| Granularité excessivement grossière (*coarse-grained*) | Granularité excessivement fine (*fine-grained*) | Éviter les solutions aux niveaux de granularité extrêmes (agit sur la largeur, cf. *Cas d'usage I*). |
| Stratification radicale | Structure extrêmement plate | Rechercher un équilibre entre empilement excessif et absence de couches (cf. *Cas d'usage III*). |
| Volume de structure immense | Volume de structure excessivement réduit | Privilégier un compromis écartant les volumes démesurés ou trop minuscules. |
| Déploiement aléatoire des volumes | Volumes de structures incomparables | Favoriser un espace équilibré hébergeant des volumes comparables. |
| Entité logicielle démesurément dimensionnée (*scaled*) | Entité logicielle sous-dimensionnée | Rejeter les conceptions négligeant une scalabilité et une disponibilité adaptées (cf. *Cas d'usage II*). |
| Structure logicielle trop épaisse | Structure logicielle disproportionnellement fine | Maintenir un ajustement équilibré de la largeur de la structure (cf. *Cas d'usage I*). |

### Les six activités de conception de la construction logicielle

La **Figure 7.31** (*Software Construction Design Activities*) présente les six outils de conception permettant de manipuler les structures logicielles dans l'espace 3D selon les trois axes X, Y et Z :

- **Épaissir (*Thicken*)** — axe X : consolider et augmenter la largeur d'une structure logicielle.
- **Contracter (*Contract*)** — axe X : optimiser ou réduire la largeur d'une structure logicielle.
- **Allonger (*Lengthen*)** — axe Y : étendre la portée des services logiciels et accroître leur disponibilité par des mécanismes de scalabilité.
- **Raccourcir (*Shorten*)** — axe Y : limiter la portée de l'offre logicielle et réduire sa scalabilité et sa disponibilité.
- **Stratifier (*Layer*)** — axe Z : ajouter des couches à une structure logicielle.
- **Déstratifier (*Delayer*)** — axe Z : réduire, éliminer ou déprécier des couches d'une structure logicielle.

---

### Cas d'usage I : Activités d'épaississement (*Thicken*) et de contraction (*Contract*)

Les outils d'épaississement et de contraction manipulent la **largeur** (profondeur fonctionnelle, étendue ou épaisseur) d'une structure sur l'**axe X**. Comme vu précédemment, la largeur dépend de quatre facteurs majeurs : la granularité, la modularité, la complexité structurelle et la complexité du code source.

L'activité **Thicken** élargit le périmètre de solution d'une entité logicielle ou lui ajoute des processus pour couvrir de nouvelles exigences métier ou techniques (les valeurs sur l'axe X augmentent). À l'inverse, **Contract** extrait des fonctionnalités ou réduit la complexité de conception, ce qui resserre le périmètre de services (les valeurs sur l'axe X diminuent).

> [!important] Concept clé
> Les architectes doivent concevoir des solutions équilibrées sur la dimension largeur : trouver le juste milieu entre des formations excessivement épaisses et des formations trop fragiles est indispensable pour préserver l'équilibre opérationnel de l'espace de calcul.

#### Quand appliquer *Thicken* et *Contract* ?

Les modifications structurelles les moins coûteuses interviennent tôt, pendant la phase de conception. Plus on ajoute tardivement des processus et des modules, plus la complexité et les coûts de maintenance augmentent. Les cas les plus délicats surviennent lorsque le métier ou le marketing réclament de nouvelles fonctionnalités alors que le produit tourne déjà en production : il faut alors modifier la conception sans perturber la continuité métier et technique.

Par expérience, seules des opérations mineures d'épaississement ou de contraction devraient être réalisées une fois la construction achevée. Des transformations majeures sur un logiciel déjà déployé et intégré risquent de rompre l'équilibre de l'environnement d'architecture.

#### Méthodes d'épaississement et de contraction

Le **Tableau 7.9** détaille les quatre méthodes associées à chacune de ces deux activités.

**Tableau 7.9 : Méthodes de conception *Thicken* et *Contract***

| Activité | Méthode | Tâche |
| :--- | :--- | :--- |
| **Épaissir (*Thicken*)** | Augmentation | Étendre les capacités de la solution en ajoutant des processus, services et fonctionnalités pour accroître sa granularité. |
| **Épaissir (*Thicken*)** | Modularité (*Modularity*) | Migrer ou ajouter des modules de programmation dans une structure existante afin de simplifier l'architecture et le code, augmenter la réutilisation et réduire les coûts de maintenance. |
| **Épaissir (*Thicken*)** | Renforcement (*Reinforcement*) | Regrouper des structures à granularité fine en formations composites afin de favoriser l'équilibre des volumes. |
| **Épaissir (*Thicken*)** | Consolidation | Fusionner deux ou plusieurs structures (atomiques, composites ou monolithiques) en une seule pour limiter la redondance opérationnelle. |
| **Contracter (*Contract*)** | Réduction de périmètre (*Scope reduction*) | Restreindre le périmètre de solution en extrayant ou migrant certains services hors de la structure. |
| **Contracter (*Contract*)** | Restructuration architecturale (*Architecture restructuring*) | Optimiser la composition d'une structure en retirant des modules liés et en réduisant sa granularité. |
| **Contracter (*Contract*)** | Dépréciation (*Deprecation*) | Retirer du service les fonctionnalités et services obsolètes ou inutilisés. |
| **Contracter (*Contract*)** | Élimination (*Elimination*) | Supprimer les fonctionnalités ou modules de programmation redondants. |

#### Aperçu du processus (*Thicken & Contract*)

La **Figure 7.32** (*Thicken and Contract Life Cycle Design Activities Example*) présente trois états de conception (A, B et C) qui font évoluer la largeur de la structure composite sur l'axe X :

- **État A (Conception déficiente)** : structure composite surpeuplée contenant six sous-structures composites et neuf sous-structures atomiques (issue d'un épaississement depuis C puis B). Trop grossière, elle exige une contraction par extraction de services.
- **État B (Conception optimale)** : état équilibré comptant quatre sous-structures composites et deux sous-structures atomiques, obtenu soit en contractant l'état A, soit en épaississant l'état C.
- **État C (Conception déficiente)** : résultat d'une contraction excessive depuis A puis B ; la structure composite ne renferme plus qu'une unique sous-structure atomique, ce qui ne justifie pas l'existence d'une structure composite.

Deux trajectoires itératives sont possibles : le sens **A → B → C** correspond à une contraction en deux étapes, tandis que le sens **C → B → A** illustre un épaississement en deux étapes, l'objectif final étant de converger vers l'état d'équilibre **B**.

---

### Cas d'usage II : Activités d'allongement (*Lengthen*) et de raccourcissement (*Shorten*)

Les outils d'allongement et de raccourcissement agissent sur la **longueur** d'une structure sur l'**axe Y**, déterminée par la scalabilité, la taille de la communauté de consommateurs, le nombre d'interfaces et la consommation de ressources de calcul. En bref, cette dimension reflète le nombre d'instances déployées et la capacité de la structure à servir ses consommateurs.

L'activité **Lengthen** étend le volume et la portée des services afin de servir davantage d'applications, de systèmes et d'utilisateurs (les valeurs sur l'axe Y augmentent). Elle s'appuie sur des mécanismes tels que la mise à l'échelle horizontale (*horizontal scaling / scaling out*), l'ajout de nœuds ou de machines, ou encore la mise en grappe (*clustering*) permettant à un groupe de serveurs de collaborer pour réduire les temps de réponse et prévenir les pannes.

> [!important] Concept clé
> La demande en ressources de calcul augmente mécaniquement à mesure que l'on renforce les capacités architecturales (scalabilité, nouvelles interfaces, élargissement aux consommateurs), ce qui allonge le volume de la structure. À l'inverse, raccourcir une structure consiste à limiter sa portée vers de nouveaux consommateurs et à réduire ses capacités de dimensionnement.

#### Quand appliquer *Lengthen* et *Shorten* ?

Ces opérations peuvent intervenir tout au long du cycle de vie (planification, construction, déploiement, exploitation). Pendant la conception, les ajustements restent conceptuels et peu onéreux ; en revanche, leur coût double ou triple dès que le logiciel entre en déploiement, intégration et maintenance. Modifier la longueur d'une structure déjà en production s'avère particulièrement coûteux car cela impose restructuration, reconfiguration, réintégration, et parfois migration de données, renforcement de la sécurité et redéploiement de la supervision.

Lorsque de nouveaux impératifs métier (conquête de clients, nouveaux partenaires ou fournisseurs) imposent d'allonger une structure en production, la seule manière d'éviter des coûts prohibitifs consiste à procéder par **changements technologiques graduels** plutôt que par grands chantiers brutaux.

#### Méthodes d'allongement et de raccourcissement

Le **Tableau 7.10** récapitule les quatre méthodes associées à chaque activité. Ces méthodes ne visent pas nécessairement à ajouter de nouvelles fonctionnalités métier, mais à ajuster la portée, la scalabilité, la haute disponibilité et l'empreinte de ressources.

**Tableau 7.10 : Méthodes de conception *Lengthen* et *Shorten***

| Activité | Méthode | Tâche |
| :--- | :--- | :--- |
| **Allonger (*Lengthen*)** | Mise à l'échelle (*Software scaling*) | Augmenter le nombre d'instances du logiciel pour améliorer la haute disponibilité et les performances. |
| **Allonger (*Lengthen*)** | Interfaçage (*Interfacing*) | Améliorer la réutilisation en ajoutant des interfaces et des adaptateurs pour accueillir de nouveaux consommateurs. |
| **Allonger (*Lengthen*)** | Extension de la portée de service (*Extending service range*) | Étendre la portée des services afin d'élargir la base de consommateurs. |
| **Allonger (*Lengthen*)** | Consommation de ressources (*Resource consumption*) | Augmenter les ressources de calcul pour absorber un volume de transactions plus élevé. |
| **Raccourcir (*Shorten*)** | Réduction d'échelle (*Software descaling*) | Optimiser ou réduire le nombre d'instances logicielles. |
| **Raccourcir (*Shorten*)** | Minimisation des relations (*Minimizing relationship*) | Réduire les interactions, liens et communications entre entités logicielles, consommateurs, fournisseurs et partenaires. |
| **Raccourcir (*Shorten*)** | Réduction de la consommation de ressources | Optimiser et diminuer la consommation de ressources de calcul. |
| **Raccourcir (*Shorten*)** | Réduction de la portée de service (*Decreasing service range*) | Diminuer le nombre d'applications, systèmes et clients consommateurs. |

#### Aperçu du processus (*Lengthen & Shorten*)

La **Figure 7.33** (*Lengthen and Shorten Life-Cycle Design Activities Example*) illustre l'évolution d'un service composite sur l'axe Y à travers trois états :

- **État A (Conception déficiente)** : service composite surdimensionné comptant cinq instances (résultat d'un allongement depuis C puis B), une scalabilité excessive et souvent inutile dans certains environnements.
- **État B (Conception optimale)** : compromis équilibré à trois instances, obtenu par allongement depuis l'état C ou raccourcissement depuis l'état A.
- **État C (Conception déficiente)** : une seule instance du service composite (issue d'un raccourcissement depuis B). Ce manque de scalabilité et de haute disponibilité menace la continuité d'activité face à un fort volume de transactions et impose d'allonger la structure.

Comme précédemment, le parcours **A → B → C** traduit un raccourcissement en deux étapes et **C → B → A** un allongement en deux étapes, l'itération visant l'état d'équilibre **B**.

---

### Cas d'usage III : Activités de stratification (*Layer*) et de déstratification (*Delayer*)

Les outils de stratification (*layer*) et de déstratification (*delayer*) façonnent les structures hiérarchiques en modifiant leur **hauteur** sur l'**axe Z**. Empiler des entités les unes au-dessus des autres relève de la stratification ; retirer des couches d'une structure existante relève de la déstratification.

Ces activités servent à isoler, masquer, éliminer ou protéger des processus et de la logique applicative, mais aussi à mettre en œuvre la **séparation des préoccupations** (*separation of concerns*), c'est-à-dire le découpage d'un logiciel en modules spécialisés par domaine d'expertise. Une structure hiérarchique classique comporte trois couches — présentation, application et données — qui collaborent entre couches parentes, enfants ou sœurs pour persister les données, exécuter la logique métier et dialoguer avec les consommateurs.

> [!important] Concept clé
> Empiler ou supprimer des couches de manière arbitraire ne produit jamais de résultats viables. Les activités de stratification et de déstratification doivent impérativement s'appuyer sur une analyse rigoureuse et des décisions architecturales rationnelles quant au placement ou à l'exclusion de chaque couche.

L'outil **Layer** permet d'ajouter des fonctions métier ou des procédures techniques (couches présentation, persistance, accès aux données, sources de données), tandis que **Delayer** permet exactement l'opération inverse en détachant ces couches.

#### Quand appliquer *Layer* et *Delayer* ?

Il est fortement recommandé d'utiliser ces outils dès la phase de conception. Ils peuvent également servir en phase de développement pour affiner une structure sans la bouleverser. Bien que les structures changent rarement en profondeur une fois en production, des ajustements ciblés restent fréquents après déploiement (ajout de services ou de composants, retrait de modules) dans le but d'affiner les performances et la qualité de service.

#### Méthodes de stratification et de déstratification

Avant de manipuler les couches, l'architecte doit fixer des objectifs clairs et mesurer l'impact sur les attributs et fonctionnalités de l'application. Le **Tableau 7.11** présente les quatre méthodes associées à chaque activité.

**Tableau 7.11 : Méthodes de conception *Layer* et *Delayer***

| Activité | Méthode | Tâche |
| :--- | :--- | :--- |
| **Stratifier (*Layer*)** | Empilement (*Stacking*) | Étendre le périmètre de solution en empilant de nouvelles couches au sommet de la structure pour intégrer davantage de modules et composants. |
| **Stratifier (*Layer*)** | Insertion | Augmenter les capacités logicielles en insérant des couches au sein d'une structure déjà stratifiée. |
| **Stratifier (*Layer*)** | Renforcement (*Reinforcement*) | Consolider une structure en enrichissant ses couches de base (comme la couche données) pour mieux soutenir les couches supérieures. |
| **Stratifier (*Layer*)** | Remplacement (*Replacement*) | Ajouter une couche pour se substituer à une couche existante dépréciée ou supprimée. |
| **Déstratifier (*Delayer*)** | Désempilement (*Unstacking*) | Réduire la hauteur d'une structure en restructurant sa composition. |
| **Déstratifier (*Delayer*)** | Unification | Fusionner des couches redondantes au sein des structures logicielles. |
| **Déstratifier (*Delayer*)** | Dépréciation (*Deprecation*) | Retirer du service les couches héritées (*legacy*) inutilisées. |
| **Déstratifier (*Delayer*)** | Élimination (*Elimination*) | Supprimer purement et simplement une couche d'une structure logicielle. |

#### Aperçu du processus (*Layer & Delayer*)

La **Figure 7.34** (*Layer and Delayer Design Activities Example*) présente trois états résultant de ces activités sur l'axe Z :

- **État A (Conception déficiente)** : structure sur-stratifiée de huit couches (données, source de données, persistance, métier, application, contrôle, présentation, interface utilisateur). Cet empilement excessif alourdit la complexité architecturale et la maintenance en production (issu d'une stratification depuis C puis B).
- **État B (Conception optimale)** : construction équilibrée à quatre couches (données, persistance, application et présentation), obtenue en déstratifiant l'état A ou en stratifiant l'état C.
- **État C (Conception déficiente)** : structure excessivement plate réduite aux seules couches données et application (issue d'une déstratification depuis A puis B), révélant une conception faible qui limite la modularité et la réutilisation par les consommateurs.

Le sens **A → B → C** représente une déstratification en deux étapes et le sens **C → B → A** une stratification en deux étapes, l'architecte pouvant partir de n'importe quel état pour converger par itérations vers l'état optimal **B**.

---

## Lois directrices de la construction logicielle en 3D (*Governing Laws*)

Les dix lois directrices suivantes posent les limites des activités de conception dans un écosystème d'architecture 3D, définissent les attributs de l'espace d'exécution et encadrent l'impact du cycle de vie de construction :

1. **Solides d'architecture logicielle** : les solides logiciels sont les structures de calcul les plus élémentaires, formant le squelette qui soutient les processus métier et techniques.
2. **Formation géométrique structurelle** : une structure logicielle est une formation géométrique définie par sa largeur, sa longueur et sa hauteur, occupant un espace donné dans la topologie de calcul.
3. **Support structurel du logiciel** : toute implémentation logicielle (logique de programmation, processus métier ou technique) repose sur une structure logicielle 3D.
4. **Système de coordonnées de l'espace d'architecture** : l'environnement de calcul 3D possède un squelette de coordonnées fondé sur trois axes : X, Y et Z.
5. **Dimensions des structures logicielles** : une structure logicielle peut posséder jusqu'à quatre propriétés géométriques : zéro, une, deux et trois dimensions.
6. **Occupation collective des structures logicielles** : la somme des volumes des structures 3D déployées risque de dépasser les limites géométriques de leur environnement de calcul hôte si elle n'est pas maîtrisée.
7. **Cycle de vie de construction logicielle** : la construction est un processus de conception itératif visant à créer et/ou manipuler des structures qui influencent directement le comportement du logiciel.
8. **Activités de conception de construction** : construire un logiciel consiste à créer, façonner ou manipuler des styles et motifs structurels à l'aide d'outils de conception dédiés.
9. **Symétrie architecturale** : la symétrie d'architecture logicielle favorise systématiquement la réutilisation, la consolidation des actifs, le déploiement de volumes comparables et la répartition équitable des produits et données dans l'espace 3D.
10. **Élasticité architecturale** : l'élasticité d'une architecture logicielle a toujours des limites dans un monde 3D.

---

## Bonnes pratiques pour la construction d'implémentations logicielles

Les **16 bonnes pratiques** ci-dessous synthétisent les règles d'or pour construire, manipuler, optimiser et distribuer des structures logicielles dans un espace de calcul 3D équilibré :

1. **Éléments de construction logicielle** : amorcez toujours tout processus de construction à partir des solides d'architecture logicielle.
2. **Construction logicielle composite** : ne surpeuplez jamais une structure composite de sous-structures ; à l'inverse, ne développez ni ne déployez une structure composite ne contenant qu'une seule sous-structure.
3. **Espace de calcul d'architecture logicielle** : considérez l'intégration et la distribution de structures 3D dans un espace de calcul 3D comme l'un des objectifs centraux de la construction.
4. **Symétrie d'architecture logicielle** : répartissez équitablement les entités logicielles dans toutes les régions de l'espace de calcul pour tendre vers la symétrie architecturale.
5. **Volumes des structures logicielles** : déployez des structures de volumes comparables au sein d'un même espace 3D.
6. **Granularité logicielle** : déployez des logiciels présentant des niveaux de granularité comparables dans l'espace de calcul 3D.
7. **Densité de population** : évitez de surpeupler un espace d'architecture ; élaborez des stratégies de planification de capacité (*capacity planning*) pour déterminer la densité maximale soutenable.
8. **Volumes collectifs des structures** : assurez-vous que le volume géométrique cumulé de toutes les structures déployées ne dépasse jamais les limites de l'espace de calcul.
9. **Élasticité architecturale** : gardez à l'esprit que l'élasticité n'est pas infinie dans un espace 3D.
10. **Système de coordonnées logiques** : utilisez le repère logique $(X, Y, Z)$ pour spécifier le positionnement logique des implémentations dans l'espace 3D.
11. **Système de directions physiques cardinales et intercardinales** : utilisez les directions cardinales et intercardinales pour indiquer le positionnement physique des produits logiciels.
12. **Combinaison des systèmes de navigation** : associez le système de coordonnées logiques au système de directions physiques cardinales et intercardinales.
13. **Stratification par étages (*Flooring*)** : exploitez l'axe Z pour créer des étages logiques dans l'espace de calcul 3D.
14. **Pied d'égalité (*Equal footing*)** : vérifiez que les relations entre implémentations fédérées reposent sur des niveaux comparables de granularité, de criticité métier/technique, de volume et d'autres attributs architecturaux clés.
15. **Tableau d'équilibre de construction** : établissez un tableau d'équilibre recensant les bonnes pratiques et principes directeurs de l'organisation pour guider une conception équilibrée.
16. **Outils de construction logicielle** : utilisez les six outils de conception (*Thicken*, *Contract*, *Lengthen*, *Shorten*, *Layer* et *Delayer*) pour créer, manipuler et optimiser vos structures logicielles.

---

## Checklist terrain avant de passer à l'action

- [ ] J'ai appliqué une décomposition structurelle équilibrant couplage faible et forte cohésion.
- [ ] J'ai analysé un système selon plusieurs dimensions (métier, logique, déploiement, données).
- [ ] J'ai documenté les compromis (trade-offs) architecturaux clés.
