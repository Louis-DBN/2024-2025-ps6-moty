import { Component, inject, ViewEncapsulation } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SettingContainerComponent } from '../settings_components/setting-container/setting-container.component';
import { FontSettingsComponent } from '../settings_components/font_settings_components/font-settings/font-settings.component';
import { OpponentSettingsComponent } from '../settings_components/opponent_settings_components/opponent-settings/opponent-settings.component';
import { ErrorSettingsComponent } from '../settings_components/error_settings/error-settings/error-settings.component';
import { DictationSettingsComponent } from '../settings_components/dictation_settings/dictation-settings/dictation-settings.component';
import { MotyHeaderComponent } from 'src/app/header/moty-header/moty-header.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-race-settings-form',
  standalone: true,
  imports: [ReactiveFormsModule, SettingContainerComponent, FontSettingsComponent, ErrorSettingsComponent, OpponentSettingsComponent, DictationSettingsComponent, MotyHeaderComponent],
  templateUrl: './race-settings-form.component.html',
  styleUrl: './race-settings-form.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class RaceSettingsFormComponent {
  

  private formBuilder = inject(FormBuilder);
  private router = inject(Router);

  stopOnError:boolean = false;
  rewriteErrors:boolean = false;

  raceSettingsForm = this.formBuilder.group({    
    fontSize: [30],
    fontSpace:[1],
    lineSpace:[1],
    targetSpeed:[20],
    enableOpponents:[true],
    opponent1Speed:[20],
    opponent2Speed:[20],
    stopOnError:[this.stopOnError],
    stopOpponentsOnError:[{value: false, disabled: !this.stopOnError}],
    rewriteErrors:[this.rewriteErrors],
    stopOpponentOnRewrite:[{value: false, disabled: !this.rewriteErrors}],
    dictationContent:[""]
  });

  onSubmit() {    
    // TODO: Use EventEmitter with form value    
    console.warn(this.raceSettingsForm.value);  

    this.router.navigate(['/race']);
  }
}
