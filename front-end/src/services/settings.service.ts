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
  private settingsSubject = new BehaviorSubject<Settings | null>(null);

  private guestSettings: Settings = new Settings();
  public raceSettings$ = new BehaviorSubject<Settings>(this.guestSettings);

  constructor(private http: HttpClient) {}

  getSettings(): Observable<Settings | null> {
    return this.settingsSubject.asObservable();
  }

  loadSettingsForPlayer(playerId: string) {
    this.http.get<Settings>(`${this.settingsUrl}?idPlayer=${playerId}`).subscribe({
    next: (settings) => {
      if (settings) {
        console.log('Settings loaded for player:', settings);
        this.settingsSubject.next(settings);
        this.raceSettings$.next(settings);
      } else {
        // Pas de settings trouvé
        const defaultSettings = new Settings({ idPlayer: String(playerId) });
        this.createSettings(defaultSettings).subscribe((created) => {
          this.settingsSubject.next(created);
          this.raceSettings$.next(created);
        });
        console.log('Settings created for player:', settings);
      }
    },
    error: () => {
      const defaultSettings = new Settings({ idPlayer: String(playerId) });
      this.createSettings(defaultSettings).subscribe((created) => {
        this.settingsSubject.next(created);
        this.raceSettings$.next(created);
      });
    }
  });
  }

  updateSettings(settings: Settings): Observable<Settings> {
    if (!settings.id) return of(settings);
    return this.http.put<Settings>(`${this.settingsUrl}/${settings.id}`, settings, httpOptionsBase).pipe(
      tap((updated) => this.settingsSubject.next(updated))
    );
  }

  createSettings(settings: Settings): Observable<Settings> {
    return this.http.post<Settings>(this.settingsUrl, settings, httpOptionsBase).pipe(
      tap((created) => this.settingsSubject.next(created))
    );
  }

  setGuestSettings(settings: Settings) {
    this.guestSettings = settings;
    this.raceSettings$.next(settings);
    localStorage.setItem('guestSettings', JSON.stringify(settings));
  }

  loadGuestSettings(): void {
    const raw = localStorage.getItem('guestSettings');
    if (raw) {
      const parsed = new Settings(JSON.parse(raw));
      this.settingsSubject.next(parsed);
      this.raceSettings$.next(parsed);
    }
  }

  clearGuestSettings(): void {
    localStorage.removeItem('guestSettings');
    this.settingsSubject.next(null);
  }
}
