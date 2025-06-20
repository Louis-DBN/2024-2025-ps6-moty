# Rendu de la semaine à temps plein - Moty

# Tests

## Critères 

Intérêt pour l'enfant : ce qui rend le site intéressant/attrayant pour l'enfant

Personnalisation pour l'enfant : ce qui est modifiable pour le suivi du trouble de l'enfant.

Suivi de l'enfant : ce qui permet de suivre l'évolution de l'enfant


## Secteurs de test

Nous répartissons 10 points entre les parties de notre projet, ces points déterminent l'importance de tests pour cette partie.

Il est difficile d'établir des critères d'importance communs pour les différentes parties de notre projet, car les deux types d'utilisateurs sont différents : les enfants et les ergothérapeutes, ont des intérêts différents. 
C'est pourquoi nous avons rajouté une justification pour le nombre de points de chaque partie.


### Page d'accueil (gestion des enfants) : 1 point

#### Intérêt pour l'enfant : 0/5
La page n'a pas d'intérêt pour l'enfant et ne sert qu'à l'ergothérapeute

#### Personnalisation pour l'enfant : 2/5
Permet d'indiquer l'identité de l'enfant, son trouble ainsi que de lui ajouter un commentaire.

#### Suivi de l'enfant : 3/5
Permet d'accéder facilement aux statistiques et à la configuration d'un enfant précis.

#### Score : 5

#### Justification
Le fonctionnement de cette partie est facile à vérifier visuellement. Le test e2e ne devrait pas être très long car ses fonctionnalités sont simples.
Mais, cela reste nécessaire car le site est inutilisable sans cette page.


### Configuration (jeu/textes de courses) : 2.5 points

#### Intérêt pour l'enfant : 2/5
L'enfant peut modifier la couleur de la voiture ainsi que la position de la zone d'entrée.

#### Personnalisation pour l'enfant : 5/5
La configuration permet de personnaliser l’expérience de jeu de l'enfant en fonction des besoins et des objectifs de ce dernier.

#### Suivi de l'enfant : 1/5
Bien que la page de configuration ne permette pas directement de suivre l'évolution de l'enfant, c'est cette page qui lui permet de jouer une partie adaptée à son évaluation.

#### Score : 8

#### Justification
Important, mais moins que le jeu ou les statistiques, permet de personnaliser l'expérience de l'enfant ce qui aide beaucoup pour les troubles visés. Par conséquent elle permet d'améliorer la qualité et la pertinence des statistiques récupérées.


### Comportement du jeu : 4 points

#### Intérêt pour l'enfant : 5/5
Le jeu est la raison principale de la présence de l'enfant sur le site.

#### Personnalisation pour l'enfant : 4/5
Toutes les configurations mises en place apparaissent dans la partie.

#### Suivi de l'enfant : 3/5
Sans le jeu, il n'y a aucun moyen de recueillir les statistiques pour faire évoluer l'enfant, de plus, observer l'enfant jouer peut être une grande source d'informations pour les ergothérapeutes.

#### Score : 12

#### Justification
C'est la partie la plus importante pour les enfants. Elle est la source de motivation pour obtenir des statistiques des enfants, et donc également utile pour les ergothérapeutes.
Il est important que le jeu fonctionne parfaitement et envoie correctement les statistiques car sinon il perd toute son utilité. 


### Statistiques (globales et individuelles) : 3 points

#### Intérêt pour l'enfant : 2/5 
Peut être intéressant pour l'enfant de consulter ses statistiques.

#### Personnalisation pour l'enfant : 0/5
Aucun élément n'est personnalisé pour l'enfant ici.

#### Suivi de l'enfant : 5/5
Les statistiques permettent de suivre l'évolution de l'enfant en détail.

#### Score : 8

#### Justification
Partie la plus importante pour les ergothérapeutes, sans cela le projet n'a plus d'intérêt. Permet de suivre l'évolution de l'enfant en détail.


## Explication des tests


### Page d'accueil

#### Gestion des enfants
Dans le scénario player-manager-scenario, 3 courts tests sont effectués :
- Premièrement, on ajoute un enfant en remplissant les champs obligatoires du formulaire et on vérifie si une requête POST s'effectue et que le feedback s'affiche correctement.
- Deuxièmement, on modifie le profil de cet enfant depuis le bouton modifier le profil et on vérifie si une requête PUT s'effectue et que le feedback s'affiche correctement.
- Troisièmement, on supprime cet enfant via le bouton 'Supprimer', on vérifie que la pop-up de suppression s'affiche, on accepte la demande et on vérifie que la requête DELETE s'effectue correctement.


### Configuration et comportement du jeu

#### Choix des paramètres
Dans le test "config-page-display" :
- Nous vérifions qu'il est possible d'accéder aux configurations d'un enfant depuis le menu principal.
- Nous enregistrons les configurations de base et vérifions qu'il y a bien le feedback et que la requête est bien effectuée.
- Nous modifions chaque paramètre.
- Nous enregistrons à nouveau en vérifiant que la requête envoyée correspond bien à la nouvelle configuration.
- Nous lançons une partie depuis l'écran de configuration.
- Dans la partie jeu, nous vérifions que les différents paramètres ont bien été appliqués :
  - Les paramètres de la police d'écriture
  - Pas de blocage en cas d'erreur
  - Les adversaires désactivés
  - La couleur de la voiture du joueur
  - Le suivi du texte est désactivé

#### Gestion des textes de course
Dans le test "race-management-scenario" :
(À chaque étape, on vérifie que l'état des boutons de création et modification est le bon)
- On se déplace dans la page de gestion des courses
- On crée un texte de course
- On vérifie que la requête est bien effectuée
- On vérifie qu'il apparaît bien dans la liste des courses
- On modifie ce même texte
- On vérifie que la requête est bien effectuée
- On vérifie dans la liste des courses que le texte a bien été modifié
- On clique sur le bouton réinitialiser et on vérifie que les zones de texte sont bien vides
- On sélectionne la course qu'on a créé depuis la liste
- On vérifie que les zones de texte correspondent bien au contenu de la course
- On modifie la course sélectionnée
- On vérifie que la course a bien été modifiée dans la liste
- On supprime la course depuis la liste et on vérifie que la requête est correctement effectuée

### Comportement du jeu et statistiques

#### Changement de course
Dans le test, replay-display :
- On lance une partie avec la configuration par défaut, depuis la page d'accueil.
- On joue cette partie en vérifiant si le start-screen s'affiche correctement, on vérifie l'affichage du jeu et à la fin de la partie on vérifie l'affichage de l'écran de fin.
- Depuis cet écran de fin, on change de course en vérifiant les requêtes effectuées (GET et PUT) et on vérifie l'affichage du choix des courses.
- Enfin, on rejoue une partie depuis cet écran de fin et on vérifie que le contenu de la course a bien été modifié.

#### Vérification des statistiques
Dans le scénario, stats-scenario :
- On lance une première partie depuis la page d'accueil avec la configuration de base.
- Dans la partie, on fait des erreurs lors de l'écriture de certains mots.
- On rejoue une partie avec la même course et on refait des erreurs sur certains mots.
- Ensuite, on analyse les statistiques globales du joueur ayant réalisé ces deux parties, en vérifiant ses erreurs et leurs occurrences et sa précision totale.
- Finalement, on analyse les statistiques de la dernière partie réalisée par ce joueur, en vérifiant les erreurs et la précision.

Nous n'avons pas pu vérifier précisément la vitesse.

# OPS

## Etape 1 : Dockeriser le front et le back

### Status
Fonctionnel

### Explications

#### Back 

[Dockerfile](/backend/Dockerfile)

Le back expose son port 9428. On forward le port 9428 du conteneur sur le port 8081 de l'hôte pour y accèder par `localhost:8081`. 

On ne défini pas `NODE_ENV`.  

#### Front

[Dockerfile](/front-end/Dockerfile)

Le front est build avec la configuration [environments.docker.ts](/front-end/src/environments/environment.docker.ts), pour lui dire d'aller chercher le back sur `localhost:8081`. `ng build --configuration docker` est écrit en dur dans le Dockerfile.

Nginx expose le port 80. On forward le port 9428 du conteneur sur le port 8080 de l'hôtepour y accèder par `localhost:8080` depuis un navigateur.

## Etape 2 : Orchestrer le front et le back 

### Status
Fonctionnel

### Explications

[docker compose](/ops/docker-compose.yml)

#### Back 

[Dockerfile](/backend/Dockerfile)

Idem étape précédentes plus additions/changements : 

On défini un service `backend`. L'image s'appelle `moty:back`. 

On défini `NODE_ENV` sur `production`. 

On créé un volume qui pointe sur [backend/database](/backend/database).

##### Healthcheck 

Un requête (avec 3 retries) sur `http://localhost:9428/api/status` pour s'assurer que le back a bien démarré. 

#### Front

[Dockerfile](/front-end/Dockerfile)

Idem étape précédentes plus additions/changements : 

On défini un service `frontend`. L'image s'appelle `moty:front`.

On passe la configuration `docker` par l'argument `BUILD_CONFIG`.

Le conteneur dépend de `backend` et ne démarre pas tant que ses healthchecks ne sont pas passés.

##### Healthcheck 

Un requête (avec 3 retries) sur `http://localhost` pour s'assurer que le front a bien démarré. 

## Etape 3 : Dockeriser l'exécution des tests

### Status
Fonctionnel

### Explications

[docker compose](/ops/docker-compose-e2e.yml)

#### Back 

[Dockerfile](/backend/Dockerfile)

Idem étape précédente plus changement :

L'image s'appelle `moty:back-e2e`.

On passe un argument `COMMAND=start:e2e` pour lancer le back en mode test.

#### Front

[Dockerfile](/front-end/Dockerfile)

Idem étape précédente plus changement :

L'image s'appelle `moty:front-e2e`.

Le front est build avec la configuration [environments.docker.ts](/front-end/src/environments/environment.docker-e2e.ts), pour lui dire d'aller chercher le back sur `http://backend:9428/`. On passe la configuration `docker-e2e` par l'argument `BUILD_CONFIG`

#### Tests

[Dockerfile](/front-end/Dockerfile.test)

On lance les tests avec cette [configuration](/front-end/playwright.config-docker.ts), pour avoir des screenshots et vidéos des tests et lancer les navigateurs en headless.

On défini un service `playwright`. L'image s'appelle `moty:playwright`.

Le conteneur dépend de `frontend` et `backend` et ne démarre pas tant que leurs healthchecks ne sont pas passés.

On créé deux volumes qui pointent sur [ops/e2e-results/tests-results](/ops/e2e-results/tests-results) et [ops/e2e-results/playwright-report](/ops/e2e-results/playwright-report).

On passe les variables d'environnements `FRONT_URL=http://frontend:80` et `BACK_URL=http://backend:9428/api` pour que playwright trouve les serveurs. [Fichier de config playwright](/front-end/e2e/e2e.config.ts).
