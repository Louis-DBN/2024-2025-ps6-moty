import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { Player } from 'src/models/player.model';
import { serverUrl, httpOptionsBase } from '../configs/server.config';

@Injectable({
  providedIn: 'root'
})
export class PlayerService {
  private players: Player[] = [];
  public players$: BehaviorSubject<Player[]> = new BehaviorSubject(this.players);

  private playerUrl = serverUrl + '/players';

  public currentPlayerId?: string;

  constructor(private http: HttpClient) {
    this.retrievePlayers();
  }

  retrievePlayers() {
    this.http.get<Player[]>(this.playerUrl).subscribe({
      next: (players) => {
        this.players = players;
        this.players$.next(this.players);
      },
    });
  }

  getPlayerById(playerId: string) {
    return this.http.get<Player>(this.playerUrl + '/' + playerId, httpOptionsBase);
  }

  createPlayer(player: Omit<Player, 'id'>) {
    this.http.post<Player>(this.playerUrl, player, httpOptionsBase).subscribe({
      next: (newPlayer) => {
        this.players.push(newPlayer);
        this.players$.next(this.players);
      },
    });
  }

  updatePlayer(playerId: string, updatedPlayer: Player) {
    this.http.put<Player>(this.playerUrl + '/' + playerId, updatedPlayer, httpOptionsBase).subscribe({
      next: (res) => {
        const index = this.players.findIndex(p => p.id === playerId);
        if (index > -1) {
          this.players[index] = res;
          this.players$.next(this.players);
        }
      },
    });
  }

  deletePlayer(playerId: string) {
    this.http.delete(this.playerUrl + '/' + playerId, httpOptionsBase).subscribe({
      next: () => {
        this.players = this.players.filter(p => p.id !== playerId);
        this.players$.next(this.players);
      },
    });
  }
}
