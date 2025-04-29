import { Component } from '@angular/core';

@Component({
  selector: 'app-stats-page',
  templateUrl: './stats-page.component.html',
  styleUrls: ['./stats-page.component.css']
})
export class StatsPageComponent {
  enfants = [
    { id: 'clemence', nom: 'Clémence', citation: "Si c’est pas amusant, j’en veux pas !", photo: 'assets/images/clemence.png' },
    { id: 'bastien', nom: 'Bastien', citation: "J’aime jouer, mais c’est mieux quand on m’explique bien !", photo: 'assets/images/bastien.png' }
  ];
}
