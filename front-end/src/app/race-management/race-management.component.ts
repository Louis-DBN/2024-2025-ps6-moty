import {Component, ElementRef, inject, Input, OnInit, ViewChild} from '@angular/core';
import {
  DictationSettingsComponent
} from "../race_settings/settings_components/dictation_settings/dictation-settings/dictation-settings.component";
import {MotyHeaderComponent} from "../header/moty-header/moty-header.component";
import {DictationSelectorComponent} from "../dictation-selector/dictation-selector.component";
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule} from "@angular/forms";
import {NgClass, NgIf} from "@angular/common";
import {Dictation} from "../../models/dictation.model";
import {DictationService} from "../../services/dictation.service";
import {Router} from "@angular/router";
import {
  SettingContainerComponent
} from "../race_settings/settings_components/setting-container/setting-container.component";
import {Settings} from "../../models/settings.model";
import {SettingsService} from "../../services/settings.service";
import {PlayerService} from "../../services/player.service";

@Component({
  selector: 'app-race-management',
  standalone: true,
  imports: [
    DictationSettingsComponent,
    MotyHeaderComponent,
    DictationSelectorComponent,
    FormsModule,
    NgIf,
    NgClass,
    ReactiveFormsModule,
    SettingContainerComponent
  ],
  templateUrl: './race-management.component.html',
  styleUrl: './race-management.component.scss'
})
export class RaceManagementComponent implements OnInit {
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

    console.log("Current player Id : "+this.currentPlayerId)

    this.settingService.raceSettings$.subscribe((settings: Settings) => {
      this.raceSettingsForm.patchValue({...settings, dictationContent: ""});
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
