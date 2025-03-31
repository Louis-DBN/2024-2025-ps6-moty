import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SettingContainerComponent } from '../settings_components/setting-container/setting-container.component';
import { FontSettingsComponent } from '../settings_components/font_settings_components/font-settings/font-settings.component';
import { OpponentSettingsComponent } from '../settings_components/opponent_settings_components/opponent-settings/opponent-settings.component';

@Component({
  selector: 'app-race-settings-form',
  standalone: true,
  imports: [ReactiveFormsModule, SettingContainerComponent, FontSettingsComponent, OpponentSettingsComponent],
  templateUrl: './race-settings-form.component.html',
  styleUrl: './race-settings-form.component.scss'
})
export class RaceSettingsFormComponent {
  private formBuilder = inject(FormBuilder);

  raceSettingsForm = this.formBuilder.group({    
    fontSize: [30],
    fontSpace:[1],
    targetSpeed:[20],
    opponent1Speed:[20],
    opponent2Speed:[20],
  });

  onSubmit() {    
    // TODO: Use EventEmitter with form value    
    console.warn(this.raceSettingsForm.value);  
  }
}
