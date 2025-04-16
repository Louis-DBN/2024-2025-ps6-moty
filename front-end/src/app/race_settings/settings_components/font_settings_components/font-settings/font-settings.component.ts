import { Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FontSizeSliderComponent } from '../font-size-slider/font-size-slider.component';
import { FontSpaceSliderComponent } from '../font-space-slider/font-space-slider.component';
import { LineSpaceSliderComponent } from '../line-space-slider/line-space-slider.component';
import { FontFamilyPickerComponent } from '../font-family-picker/font-family-picker.component';
import { WordSpaceSliderComponent } from '../word-space-slider/word-space-slider.component';

@Component({
  selector: 'app-font-settings',
  standalone: true,
  imports: [FontSizeSliderComponent, FontSpaceSliderComponent, LineSpaceSliderComponent, FontFamilyPickerComponent, WordSpaceSliderComponent],
  templateUrl: './font-settings.component.html',
  styleUrl: './font-settings.component.scss'
})
export class FontSettingsComponent {
    @Input()
    fontSizeControl:string = "";

    @Input()
    fontSpaceControl:string = "";

    @Input()
    lineSpaceControl:string = "";

    @Input()
    wordSpaceControl:string = "";
 
    @Input()
    fontFamilyControl:string = "";
  
    @Input() 
    public form!: FormGroup;
}
