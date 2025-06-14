import { Component, inject, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { SettingContainerComponent } from '../settings_components/setting-container/setting-container.component';
import { FontSettingsComponent } from '../settings_components/font_settings_components/font-settings/font-settings.component';
import { OpponentSettingsComponent } from '../settings_components/opponent_settings_components/opponent-settings/opponent-settings.component';
import { ErrorSettingsComponent } from '../settings_components/error_settings/error-settings/error-settings.component';
import { DictationSettingsComponent } from '../settings_components/dictation_settings/dictation-settings/dictation-settings.component';
import { MotyHeaderComponent } from 'src/app/header/moty-header/moty-header.component';
import { Router } from '@angular/router';
import { EntrySettingsComponent } from '../settings_components/entry_settings/entry-settings/entry-settings.component';
import { VehicleSettingsComponent } from '../settings_components/vehicle_settings/vehicle-settings/vehicle-settings.component';
import {SettingsService} from "../../../services/settings.service";
import { PlayerService } from 'src/services/player.service';
import {Settings} from "../../../models/settings.model";
import { BackButtonComponent } from 'src/app/back-button/back-button.component';

@Component({
  selector: 'app-race-settings-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SettingContainerComponent, FontSettingsComponent, ErrorSettingsComponent, OpponentSettingsComponent, DictationSettingsComponent, MotyHeaderComponent, EntrySettingsComponent, VehicleSettingsComponent, BackButtonComponent],
  templateUrl: './race-settings-form.component.html',
  styleUrl: './race-settings-form.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class RaceSettingsFormComponent implements OnInit {

  private formBuilder = inject(FormBuilder);
  private router = inject(Router);

  public defaultSettings = new Settings();
  raceSettingsForm = this.formBuilder.group({
    fontSize: [this.defaultSettings.fontSize],
    fontSpace: [this.defaultSettings.fontSpace],
    wordSpace: [this.defaultSettings.wordSpace],
    lineSpace: [this.defaultSettings.lineSpace],
    fontFamily: [this.defaultSettings.fontFamily],
    vehicleType: [this.defaultSettings.vehicleType],
    vehicleColor: [this.defaultSettings.vehicleColor],
    swapTextEntryPosition: [this.defaultSettings.swapTextEntryPosition],
    enableTextFollow: [this.defaultSettings.enableTextFollow],
    enableOpponents: [this.defaultSettings.enableOpponents],
    opponent1Speed: [this.defaultSettings.opponent1Speed],
    opponent2Speed: [this.defaultSettings.opponent2Speed],
    stopOnError: [this.defaultSettings.stopOnError],
    dictationContent: [this.defaultSettings.dictationContent]
  });

constructor(private settingService: SettingsService, private playerService: PlayerService) {}

  ngOnInit(): void {
    this.currentPlayerId = this.playerService.currentPlayerId;

    this.settingService.raceSettings$.subscribe((settings: Settings) => {
      this.currentSettingsId = settings.id;
      this.currentDictationContent = settings.dictationContent;

      this.raceSettingsForm.patchValue({
        ...settings,
      });
    });
  }

  currentSettingsId?: string;
  currentPlayerId?: string;
  currentDictationContent?: string;
  public settingsSaved = false;

  saveSettings() {
    let dictation = this.raceSettingsForm.get('dictationContent')?.value;

    if (!dictation || !dictation.trim()) {
      dictation = this.currentDictationContent;
    }

    const value = {
      ...this.raceSettingsForm.value,
      dictationContent: dictation,
      id: this.currentSettingsId,
      idPlayer: this.currentPlayerId
    } as Settings;

    this.settingService.updateSettings(value).subscribe(() => {
      this.settingsSaved = true;
      setTimeout(() => this.settingsSaved = false, 3000);
    });
  }


  onSubmit() {
    this.router.navigate(['/race', this.currentPlayerId]);
  }
}
