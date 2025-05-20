import { Component, inject, OnInit, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { SettingContainerComponent } from '../settings_components/setting-container/setting-container.component';
import { FontSettingsComponent } from '../settings_components/font_settings_components/font-settings/font-settings.component';
import { OpponentSettingsComponent } from '../settings_components/opponent_settings_components/opponent-settings/opponent-settings.component';
import { ErrorSettingsComponent } from '../settings_components/error_settings/error-settings/error-settings.component';
import { DictationSettingsComponent } from '../settings_components/dictation_settings/dictation-settings/dictation-settings.component';
import { MotyHeaderComponent } from 'src/app/header/moty-header/moty-header.component';
import { RaceService } from 'src/services/race.service';
import { Race } from 'src/models/race.model';
import { Vehicles } from 'src/global/vehicles_enum';
import { VehiclesColors } from "src/global/vehicle_colors_enum";
import { FontFamilies } from "src/global/font_families_enum";
import { Router } from '@angular/router';
import { EntrySettingsComponent } from '../settings_components/entry_settings/entry-settings/entry-settings.component';
import { VehicleSettingsComponent } from '../settings_components/vehicle_settings/vehicle-settings/vehicle-settings.component';
import { DictationService } from 'src/services/dictation.service';
import { Dictation } from 'src/models/dictation.model';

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
  //private router = inject(Router);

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

  

  constructor(
    private raceService: RaceService,
    // private dictationService: DictationService,
    private router: Router
  ) {}


  ngOnInit(): void {
    // If the service has stored settings, patch the form with them
    this.raceService.raceSettings$.subscribe((settings: Race) => {
      this.raceSettingsForm.patchValue(settings);
    });

    // this.dictationService.retrieveDictations();

    // this.dictationService.dictations$.subscribe(dictations => {
    //   this.dictations = dictations;
      
    // });
    // console.log("dictations from settings : " + this.dictations);
    //console.log('Race settings updated:', this.raceSettingsForm.value);
    // this.raceService.updateSettings(<Race>this.raceSettingsForm.value);
  }
  
  
  onSubmit() {     
    console.warn(this.raceSettingsForm.value);  

    this.router.navigate(['/race']);
  }
}