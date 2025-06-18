# Rendu de la semaine à temps plein Moty


## Critères 

Intérêt pour le joueur : ce qui rends le site intéressant/attrayant pour le joueur

Personalisation pour le joueur : ce qui est modifiable pour pour le suivi du trouble du joueur.

Suivi du joueur : ce qui permet de suivre l'évolution du joueur


## Secteurs de test

Nous répartissons 10 points entre les parties de notre projet, ces points déterminent l'importance de tests pour cette partie.

Il est difficile d'établir des critères d'importance commun pour les différentes parties de notre projet, car les deux types d'utilisateurs différents : les joueurs et les ergothérapeutes, ont des intêrets différents. 
C'est pourquoi nous avons rajouté une justification pour le nombre de points de chaque partie.


### Page d'accueil (gestion des enfants) : 1 point

#### Intérêt pour le joueur : 0/5
La page n'a pas d'intêret pour le joueur et ne sert qu'a l'ergothérapeute

#### Personalisation pour le joueur : 2/5
Permet d'indiquer l'identité du joueur, son trouble ainsi que de lui ajouter un commentaire.

#### Suivi du joueur : 3/5
Permet d'acceder facilement au statistiques et à la configuration d'un joueur précis.

#### Score : 5

#### Justification
Partie assez facile a constater le fonctionnement visuellement. Le test e2e ne devrait pas être très long à faire et n'est pas le plus important.


### Configuration (jeu/textes de courses) : 2.5 points

#### Intérêt pour le joueur : 2/5
Le joueur peut modifier la couleur de la voiture ainsi que la position de la zone d'entrée.

#### Personalisation pour le joueur : 5/5
La configuration permet de personaliser la partie du joueur en fonction des besoins et des objectifs de ce dernier.

#### Suivi du joueur : 1/5
Bien que la page de configuration de permet pas directer de suivre l'évolution du joueur, c'est cette page qui lui permet de jouer une partie adaptée a son évaluation.

#### Score : 8

#### Justification
Important, mais moins que le jeu ou les statistiques, permet de personaliser l'expérience du joueur ce qui aide beaucoup pour les troubles visés. Par conséquent elle permet d'améliorer la qualité et la pertinance des statistiques récupérées.


### Comportement du jeu : 3 points

#### Intérêt pour le joueur : 5/5
Le jeu est la raison principale de la présence du joueur sur le site.

#### Personalisation pour le joueur : 4/5
Toutes les configurations mise en place apparaissent dans la partie.

#### Suivi du joueur : 3/5
Sans le jeu, il n'y a aucun moyen de receuillir les statistiques pour faire évoluer le joueur, de plus, regarder le joueur jouer peut être une grande source d'information pour les ergothérapeutes.

#### Score : 12

#### Justification
Partie la plus importante pour les joueurs. Est la source de motivation pour obtenir des statistiques des joueurs, et donc également utile pour les ergothérapeutes.
Il est important que le jeu fonctionne parfaitement et envoie correctement les statistiques car sinon il perd toute son utilité. 


### Statistiques (globales et individuelles) : 3.5 points

#### Intérêt pour le joueur : 3/5 
Peut être intéressant pour le joueur de consulter ses statistiques.

#### Personalisation pour le joueur : 0/5
Aucun élément n'est personnalisé pour le joueur ici.

#### Suivi du joueur : 5/5
Les statistiques permettent de suivre l'évolution du joueur en détail.

#### Score : 8

#### Justification
Partie la plus importante pour les ergothérapeutes, sans ça le projet n'a plus d'intérêt.

## Explication des test


### Configuration
Dans se test, 
- Nous vérifions qu'il est possible d'accéder aux configurations d'un joueur depuis le menu principal.
- Nous enregistrons les configurations de base et vérifions qu'il y a bien le feedback et que la requête est bien effectuée.
- Nous modifions chaque paramètres.
- Nous enregistrons à nouveau en vérifiant que la requête envoyée correspond bien à la nouvelle configuration.
- Nous lançons une partie depuis l'écran de configuration.
- Dans la partie jeu, nous vérifions que les différents paramètres ont bien été appliquées :
  - Les paramètres de la police d'écriture
  - Pas de blocage en cas d'erreur
  - Les adversaires désactivés
  - La couleur de la voiture du joueur
  - Le suivi du texte est désactivé
