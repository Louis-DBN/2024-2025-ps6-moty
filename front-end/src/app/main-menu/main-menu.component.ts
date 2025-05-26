import { Component } from '@angular/core';
import { PlayerService } from 'src/services/player.service';

@Component({
  selector: 'app-main-menu',
  templateUrl: './main-menu.component.html',
  styleUrls: ['./main-menu.component.css']
})
export class MainMenuComponent {

  constructor(
      private playerService: PlayerService,
    ) {}

  ngOnInit(): void {
  this.playerService.retrievePlayers();
}

  enfants = [
    { id: 'clemence', nom: 'Clémence', citation: "Si c’est pas amusant, j’en veux pas !", photo: 'assets/images/clemence.png' },
    { id: 'bastien', nom: 'Bastien', citation: "J’aime jouer, mais c’est mieux quand on m’explique bien !", photo: 'assets/images/bastien.png' }
  ];
}
