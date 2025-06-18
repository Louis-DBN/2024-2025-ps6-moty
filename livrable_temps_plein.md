# Rendu de la semaine à temps plein - Moty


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


### Comportement du jeu : 3 points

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


### Statistiques (globales et individuelles) : 3.5 points

#### Intérêt pour l'enfant : 2/5 
Peut être intéressant pour l'enfant de consulter ses statistiques.

#### Personnalisation pour l'enfant : 0/5
Aucun élément n'est personnalisé pour l'enfant ici.

#### Suivi de l'enfant : 5/5
Les statistiques permettent de suivre l'évolution de l'enfant en détail.

#### Score : 8

#### Justification
Partie la plus importante pour les ergothérapeutes, sans cela le projet n'a plus d'intérêt. Permet de suivre l'évolution de l'enfant en détail.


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


