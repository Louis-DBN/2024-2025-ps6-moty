import { Component, inject, OnInit, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { SettingContainerComponent } from '../settings_components/setting-container/setting-container.component';
import { FontSettingsComponent } from '../settings_components/font_settings_components/font-settings/font-settings.component';
import { OpponentSettingsComponent } from '../settings_components/opponent_settings_components/opponent-settings/opponent-settings.component';
import { ErrorSettingsComponent } from '../settings_components/error_settings/error-settings/error-settings.component';
import { DictationSettingsComponent } from '../settings_components/dictation_settings/dictation-settings/dictation-settings.component';
import { MotyHeaderComponent } from 'src/app/header/moty-header/moty-header.component';
import { SettingsService } from 'src/services/settings.service';
import { Settings } from 'src/models/settings.model';
import { Vehicles } from 'src/global/vehicles_enum';
import { VehiclesColors } from "src/global/vehicle_colors_enum";
import { FontFamilies } from "src/global/font_families_enum";
import { Router, ActivatedRoute } from '@angular/router';
import { EntrySettingsComponent } from '../settings_components/entry_settings/entry-settings/entry-settings.component';
import { VehicleSettingsComponent } from '../settings_components/vehicle_settings/vehicle-settings/vehicle-settings.component';

@Component({
  selector: 'app-race-settings-form',
  standalone: true,
  imports: [ReactiveFormsModule, SettingContainerComponent, FontSettingsComponent, ErrorSettingsComponent, OpponentSettingsComponent, DictationSettingsComponent, MotyHeaderComponent, EntrySettingsComponent, VehicleSettingsComponent ],
  templateUrl: './race-settings-form.component.html',
  styleUrl: './race-settings-form.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class RaceSettingsFormComponent implements OnInit {

  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  raceSettingsForm = this.formBuilder.group({
    fontSize: [30],
    fontSpace: [1],
    wordSpace: [1],
    lineSpace: [1],
    fontFamily: [FontFamilies.Arial],
    vehicleType: [Vehicles.Car],
    vehicleColor: [VehiclesColors.Blue],
    swapTextEntryPosition: [false],
    enableTextFollow: [true],
    targetSpeed: [20],
    enableOpponents: [true],
    opponent1Speed: [20],
    opponent2Speed: [20],
    stopOnError: [false],
    stopOpponentsOnError: [false],
    rewriteErrors: [false],
    stopOpponentOnRewrite: [false],
    dictationId: [''],
    idPlayer: [undefined],
    id: [undefined]
  });

  constructor(private settingsService: SettingsService) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const playerId = params['playerId'];
      if (playerId) {
        console.log('Update settings for:', playerId);
        this.settingsService.loadSettingsForPlayer(playerId);
      }
    });
    this.settingsService.raceSettings$.subscribe((settings: Settings) => {
      console.log('Patch form with settings:', settings);
      if (settings) {
        const formKeys = Object.keys(this.raceSettingsForm.controls);
        const filteredSettings: any = {};
        for (const key of formKeys) {
          if (key in settings) {
            filteredSettings[key] = (settings as any)[key];
          }
        }
        this.raceSettingsForm.patchValue(filteredSettings, { emitEvent: false });
      }
    });

    this.raceSettingsForm.valueChanges.subscribe(() => {
      this.autoSave();
    });
}

autoSave(): void {
  const raw = this.raceSettingsForm.getRawValue();
  const cleaned = Object.fromEntries(
    Object.entries(raw).map(([k, v]) => [k, v ?? undefined])
  );
  const settings = new Settings(cleaned);

  if (settings.idPlayer) {
    // joueur : update ou create
    if (settings.id) {
      this.settingsService.updateSettings(settings).subscribe();
    } else {
      this.settingsService.createSettings(settings).subscribe();
    }
  } else {
    // invité : localStorage
    this.settingsService.setGuestSettings(settings);
  }
}




  onSubmit() {
    const formRaw = this.raceSettingsForm.getRawValue();

    const cleaned = Object.fromEntries(
      Object.entries(formRaw).map(([k, v]) => [k, v ?? undefined])
    );

    const settings = new Settings(cleaned);

    if (settings.idPlayer) {
      // Mode joueur : écrase l’ancienne config distante
      if (settings.id) {
        this.settingsService.updateSettings(settings).subscribe(() => {
          this.router.navigate(['/race']);
        });
      } else {
        this.settingsService.createSettings(settings).subscribe(() => {
          this.router.navigate(['/race']);
        });
      }
    } else {
      // Mode invité : stock local, une seule version
      this.settingsService.setGuestSettings(settings);
      this.router.navigate(['/race']);
    }
  }
}
