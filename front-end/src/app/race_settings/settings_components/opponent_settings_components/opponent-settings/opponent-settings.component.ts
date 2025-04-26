import { Component, Input, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { WpmSpeedPickerComponent } from '../wpm-speed-picker/wpm-speed-picker.component';

@Component({
  selector: 'app-opponent-settings',
  standalone: true,
  imports: [ReactiveFormsModule, WpmSpeedPickerComponent],
  templateUrl: './opponent-settings.component.html',
  styleUrl: './opponent-settings.component.scss'
})
export class OpponentSettingsComponent implements OnInit {
    @Input()
    targetSpeedControl:string = "";

    @Input()
    enableOpponentsControl:string = "";

    @Input()
    opponent1SpeedControl:string = "";

    @Input()
    opponent2SpeedControl:string = "";
  
    @Input() 
    public form!: FormGroup;

    updateOpponents(enable:boolean) {
      if (enable) {
        this.form.get("opponent1Speed")?.enable();
        this.form.get("opponent2Speed")?.enable();
      } else {
        this.form.get("opponent1Speed")?.disable();
        this.form.get("opponent2Speed")?.disable();
      }
    }

    ngOnInit() {
      const initialValue = this.form.get(this.enableOpponentsControl)?.value;
      if (initialValue !== undefined) {
        this.updateOpponents(initialValue);
      }
  
      this.form.get(this.enableOpponentsControl)?.valueChanges.subscribe(value => {
        this.updateOpponents(value);
      });
    }
}
