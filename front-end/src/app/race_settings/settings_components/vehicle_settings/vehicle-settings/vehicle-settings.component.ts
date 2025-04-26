import { Component, Input } from '@angular/core';
import { ColorPickerComponent } from '../color-picker/color-picker.component';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CarComponent } from 'src/app/race/concurrent/car/car.component';
import { VehiclePreviewComponent } from '../vehicle-preview/vehicle-preview.component';

@Component({
  selector: 'app-vehicle-settings',
  standalone: true,
  imports: [ColorPickerComponent, VehiclePreviewComponent, ReactiveFormsModule],
  templateUrl: './vehicle-settings.component.html',
  styleUrl: './vehicle-settings.component.scss'
})
export class VehicleSettingsComponent {
  @Input()
  vehicleColorControl:string = "";

  @Input() 
  public form!: FormGroup;
  
}
