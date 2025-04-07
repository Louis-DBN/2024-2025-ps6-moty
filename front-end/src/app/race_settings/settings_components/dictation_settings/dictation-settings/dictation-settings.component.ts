import { Component, Input, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CustomDictationPickerComponent } from '../custom-dictation-picker/custom-dictation-picker.component';
import { RandomDictationPickerComponent } from '../random-dictation-picker/random-dictation-picker.component';

@Component({
  selector: 'app-dictation-settings',
  standalone: true,
  imports: [ReactiveFormsModule, CustomDictationPickerComponent, RandomDictationPickerComponent],
  templateUrl: './dictation-settings.component.html',
  styleUrl: './dictation-settings.component.scss'
})
export class DictationSettingsComponent{
    @Input()
    control:string = "";
  
    @Input() 
    public form!: FormGroup;

    currentDictationTitle:string="Aucun"
    currentDictationTheme:string="Aucun"
    currentDictationContent:string="Aucune Dictée Sélectionnée";

    updateCurrentDictation(dictation:string) {
      console.log(dictation);
      this.form.get(this.control)?.setValue(dictation);
      this.currentDictationContent = dictation;
    }
}
