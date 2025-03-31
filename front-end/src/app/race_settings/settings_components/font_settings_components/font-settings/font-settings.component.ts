import { Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FontSizeSliderComponent } from '../font-size-slider/font-size-slider.component';
import { FontSpaceSliderComponent } from '../font-space-slider/font-space-slider.component';

@Component({
  selector: 'app-font-settings',
  standalone: true,
  imports: [FontSizeSliderComponent, FontSpaceSliderComponent],
  templateUrl: './font-settings.component.html',
  styleUrl: './font-settings.component.scss'
})
export class FontSettingsComponent {
    @Input()
    font_size_control:string = "";

    @Input()
    font_space_control:string = "";
  
    @Input() 
    public form!: FormGroup;
}
