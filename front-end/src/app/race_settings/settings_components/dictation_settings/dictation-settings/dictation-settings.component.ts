import { Component, Input, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CustomDictationPickerComponent } from '../custom-dictation-picker/custom-dictation-picker.component';
import { RandomDictationPickerComponent } from '../random-dictation-picker/random-dictation-picker.component';
import { DictationSelectorComponent } from 'src/app/dictation-selector/dictation-selector.component';
import { Dictation } from 'src/models/dictation.model';

@Component({
  selector: 'app-dictation-settings',
  standalone: true,
  imports: [ReactiveFormsModule, CustomDictationPickerComponent, RandomDictationPickerComponent, DictationSelectorComponent],
  templateUrl: './dictation-settings.component.html',
  styleUrl: './dictation-settings.component.scss'
})
export class DictationSettingsComponent{
    @Input()
    control:string = "";
  
    @Input() 
    public form!: FormGroup;

    @Input()
    dictations:Dictation[] = [];

    currentDictationTitle:string="Aucun"
    currentDictationContent:string="Aucune Dictée Sélectionnée";

    updateCurrentDictation(dictation:string) {
      this.form.get(this.control)?.setValue(dictation);
      this.currentDictationContent = dictation;
    }
}
