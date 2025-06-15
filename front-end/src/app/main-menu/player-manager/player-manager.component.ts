import { Component, OnInit } from '@angular/core';
import { filter, take } from 'rxjs/operators';
import { PlayerService } from 'src/services/player.service';
import { SettingsService } from 'src/services/settings.service';
import { Player } from 'src/models/player.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-player-manager',
  templateUrl: './player-manager.component.html',
  styleUrls: ['./player-manager.component.scss']
})
export class PlayerManagerComponent implements OnInit {
  players: Player[] = [];
  player: Omit<Player, 'id'> = this.emptyPlayer();
  editingPlayerId: string | null = null;

  constructor(
    private playerService: PlayerService,
    private settingsService: SettingsService,
    private router: Router
  ) {}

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
      note: '',
    };
  }

  get isEditing(): boolean {
  return this.editingPlayerId !== null;
  }

  feedbackMessage: string | null = null;

  onSubmit(): void {
    if (this.player.note == null) this.player.note = "";
    if (this.editingPlayerId) {
      this.playerService.updatePlayer(this.editingPlayerId, {
        ...this.player,
        id: this.editingPlayerId
      });
      this.feedbackMessage = "✅ Profil modifié avec succès !";
      setTimeout(() => {
        this.feedbackMessage = null;
      }, 3000);
    } else {
      this.playerService.createPlayer(this.player);
      this.feedbackMessage = "✅ Enfant ajouté avec succès !";
      setTimeout(() => {
        this.feedbackMessage = null;
      }, 3000);
    }

    this.player = this.emptyPlayer();
    this.editingPlayerId = null;

    const form = document.getElementById('player-edit-form') as HTMLFormElement;
    form?.reset();

    // Scroll back to the top after submission
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 0);
  }

  editPlayer(player: Player): void {
    this.player = {
      firstName: player.firstName,
      lastName: player.lastName,
      disability: player.disability,
      dateOfBirth: player.dateOfBirth,
      note: player.note,
    };
    this.editingPlayerId = player.id;

    // Scroll to the edit form
    setTimeout(() => {
      const form = document.getElementById('player-edit-form');
      const firstInput = document.querySelector<HTMLInputElement>('input[name="firstName"]');
      if (form) {
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstInput?.focus();
      }
    }, 0);
  }

  deletePlayer(id: string): void {
    this.playerService.deletePlayer(id);
    if (this.editingPlayerId === id) {
      this.cancelEdit();
    }
  }

  cancelEdit(): void {
    const form = document.getElementById('player-edit-form') as HTMLFormElement;
    this.player = this.emptyPlayer();
    this.editingPlayerId = null;
    form?.reset();
  }

  goToSettings(playerId: string): void {
    this.playerService.currentPlayerId = playerId;
    this.settingsService.loadSettingsForPlayer(playerId);
    this.router.navigate(['/race-settings']);
  }

  goToRace(playerId: string): void {
    this.playerService.currentPlayerId = playerId;

    this.settingsService.loadSettingsForPlayer(playerId);

    this.settingsService.raceSettings$
      .pipe(
        filter(settings => settings && settings.idPlayer === playerId),
        take(1)
      )
      .subscribe(() => {
        this.router.navigate(['/race', playerId]);
      });
  }

  goToStats(playerId: string): void {
    this.router.navigate([`/stats/${playerId}`]);
  }

  searchTerm: string = '';
  filteredPlayers(): Player[] {
    const term = this.searchTerm.toLowerCase();
    return this.players.filter(p =>
      `${p.firstName} ${p.lastName} ${p.disability}`.toLowerCase().includes(term)
    );
  }

  confirmDelete(id: string) {
    const player = this.players.find(p => p.id === id);
    if (!player) return;
    const msg = `Êtes-vous sûr de vouloir supprimer ${player.firstName} ${player.lastName} — ${player.disability} ?`;
    if (confirm(msg)) {
      this.deletePlayer(id);
    }
  }
}
