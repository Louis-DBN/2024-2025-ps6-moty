import { Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { WpmSpeedPickerComponent } from '../wpm-speed-picker/wpm-speed-picker.component';

@Component({
  selector: 'app-opponent-settings',
  standalone: true,
  imports: [WpmSpeedPickerComponent],
  templateUrl: './opponent-settings.component.html',
  styleUrl: './opponent-settings.component.scss'
})
export class OpponentSettingsComponent {
    @Input()
    target_speed_control:string = "";

    @Input()
    opponent1_speed_control:string = "";

    @Input()
    opponent2_speed_control:string = "";
  
    @Input() 
    public form!: FormGroup;
}
