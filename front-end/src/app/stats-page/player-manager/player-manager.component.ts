import { Component, OnInit } from '@angular/core';
import { PlayerService } from 'src/services/player.service';
import { Player } from 'src/models/player.model';

@Component({
  selector: 'app-player-manager',
  templateUrl: './player-manager.component.html',
  styleUrls: ['./player-manager.component.scss']
})
export class PlayerManagerComponent implements OnInit {
  players: Player[] = [];
  player: Omit<Player, 'id'> = this.emptyPlayer();
  editingPlayerId: string | null = null;

  constructor(private playerService: PlayerService) {}

  ngOnInit(): void {
    this.playerService.players$.subscribe(players => {
      this.players = players;
    });
  }

  emptyPlayer(): Omit<Player, 'id'> {
    return {
      firstName: '',
      lastName: '',
      disability: '',
      dateOfBirth: '',
    };
  }

  get isEditing(): boolean {
  return this.editingPlayerId !== null;
  }

  onSubmit(): void {
    if (this.editingPlayerId) {
      this.playerService.updatePlayer(this.editingPlayerId, {
        ...this.player,
        id: this.editingPlayerId
      });
    } else {
      this.playerService.createPlayer(this.player);
    }

    this.player = this.emptyPlayer();
    this.editingPlayerId = null;
  }

  editPlayer(player: Player): void {
    this.player = {
      firstName: player.firstName,
      lastName: player.lastName,
      disability: player.disability,
      dateOfBirth: player.dateOfBirth,
    };
    this.editingPlayerId = player.id;
  }

  deletePlayer(id: string): void {
    this.playerService.deletePlayer(id);
    if (this.editingPlayerId === id) {
      this.cancelEdit();
    }
  }

  cancelEdit(): void {
    this.player = this.emptyPlayer();
    this.editingPlayerId = null;
  }
}
