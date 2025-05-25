import { Component, inject, OnInit, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { SettingContainerComponent } from '../settings_components/setting-container/setting-container.component';
import { FontSettingsComponent } from '../settings_components/font_settings_components/font-settings/font-settings.component';
import { OpponentSettingsComponent } from '../settings_components/opponent_settings_components/opponent-settings/opponent-settings.component';
import { ErrorSettingsComponent } from '../settings_components/error_settings/error-settings/error-settings.component';
import { DictationSettingsComponent } from '../settings_components/dictation_settings/dictation-settings/dictation-settings.component';
import { MotyHeaderComponent } from 'src/app/header/moty-header/moty-header.component';
import { Vehicles } from 'src/global/vehicles_enum';
import { VehiclesColors } from "src/global/vehicle_colors_enum";
import { FontFamilies } from "src/global/font_families_enum";
import { Router } from '@angular/router';
import { EntrySettingsComponent } from '../settings_components/entry_settings/entry-settings/entry-settings.component';
import { VehicleSettingsComponent } from '../settings_components/vehicle_settings/vehicle-settings/vehicle-settings.component';
import { DictationService } from 'src/services/dictation.service';
import { Dictation } from 'src/models/dictation.model';
import {SettingsService} from "../../../services/settings.service";
import { PlayerService } from 'src/services/player.service';
import {Settings} from "../../../models/settings.model";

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

  stopOnError:boolean = false;
  rewriteErrors:boolean = false;
  // dictations!:Dictation[]

  raceSettingsForm = this.formBuilder.group({
    fontSize: [30],
    fontSpace:[1],
    wordSpace:[1],
    lineSpace:[1],
    fontFamily:[FontFamilies.Arial],
    vehicleType:[Vehicles.Car],
    vehicleColor:[VehiclesColors.Blue],
    swapTextEntryPosition:[false],
    enableTextFollow:[true],
    targetSpeed:[20],
    enableOpponents:[true],
    opponent1Speed:[20],
    opponent2Speed:[20],
    stopOnError:[false],
    stopOpponentsOnError:[false],
    rewriteErrors:[false],
    stopOpponentOnRewrite:[false],
    dictationContent:[""]
  });



constructor(private settingService: SettingsService, private playerService: PlayerService) {}

  ngOnInit(): void {
    this.currentPlayerId = this.playerService.currentPlayerId;

    console.log("Current player Id : "+this.currentPlayerId)

    this.settingService.raceSettings$.subscribe((settings: Settings) => {
      this.raceSettingsForm.patchValue(settings);
      this.currentSettingsId = settings.id;
    });

    // this.raceSettingsForm.valueChanges.subscribe(value => {
    //   this.settingService.updateSettings({
    //     ...value,
    //     id: this.currentSettingsId,
    //     idPlayer: this.currentPlayerId 
    //   } as Settings).subscribe();
    // });
  }

  currentSettingsId?: string;
  currentPlayerId?: string;

  onSubmit() {
    const value = this.raceSettingsForm.value;
    this.settingService.updateSettings({
      ...value,
      id: this.currentSettingsId,
      idPlayer: this.currentPlayerId
    } as Settings).subscribe(() => {
      this.router.navigate(['/race', this.currentPlayerId]);
    });
  }
}
