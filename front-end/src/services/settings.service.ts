import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Settings } from 'src/models/settings.model';
import { serverUrl, httpOptionsBase } from '../configs/server.config';

@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  private settingsUrl = serverUrl + '/settings';
  public raceSettings$ = new BehaviorSubject<Settings>(new Settings());

  constructor(private http: HttpClient) {}

  getSettings(): Observable<Settings> {
    return this.raceSettings$.asObservable();
  }

  loadSettingsForPlayer(playerId: string) {
    this.http.get<Settings>(`${this.settingsUrl}?idPlayer=${playerId}`).subscribe({
      next: (settings) => {
        if (settings) {
          this.raceSettings$.next(settings);
        } else {
          const defaultSettings = new Settings({ idPlayer: String(playerId) });
          console.log("defaultSettings", defaultSettings);
          this.createSettings(defaultSettings).subscribe((created) => {
            this.raceSettings$.next(created);
          });
        }
      },
    });
  }

  updateSettings(settings: Settings): Observable<Settings> {
    return this.http.put<Settings>(`${this.settingsUrl}/${settings.id}`, settings, httpOptionsBase).pipe(
      tap(updated =>  {
        this.raceSettings$.next(updated);
      })
    )
  }

  createSettings(settings: Settings): Observable<Settings> {
    return this.http.post<Settings>(this.settingsUrl, settings, httpOptionsBase).pipe(
      tap(created => {
        this.raceSettings$.next(created);
      })
    )
  }
}