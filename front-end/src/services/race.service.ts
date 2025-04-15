import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Race } from 'src/models/race.model';
import { MOCK_SETTINGS } from 'src/mock/race.mock';

@Injectable({
  providedIn: 'root'
})
export class RaceService {
  // private raceSettings: Race = MOCK_SETTINGS;

  // public raceSettings$: BehaviorSubject<Race>
  //   = new BehaviorSubject(this.raceSettings);

  private raceSettings = new BehaviorSubject<Race>(MOCK_SETTINGS);

  raceSettings$ = this.raceSettings.asObservable();

  constructor() {}

  getSettings(): Race {
    return this.raceSettings.getValue();
  }

  updateSettings(newSettings: Partial<Race>) {
    const updated = new Race({
      ...this.getSettings(),
      ...newSettings
    });
    this.raceSettings.next(updated);
  }

  // // Update a single property
  // updateSetting<K extends keyof Race>(key: K, value: Race[K]) {
  //   const current = this.getSettings();
  //   const updated = new Race({
  //     ...current,
  //     [key]: value
  //   });
  //   this.raceSettings.next(updated);
  // }
}
