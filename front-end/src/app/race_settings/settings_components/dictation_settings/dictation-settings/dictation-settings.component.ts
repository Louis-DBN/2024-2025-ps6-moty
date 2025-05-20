import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CustomDictationPickerComponent } from '../custom-dictation-picker/custom-dictation-picker.component';
import { RandomDictationPickerComponent } from '../random-dictation-picker/random-dictation-picker.component';
import { DictationSelectorComponent } from 'src/app/dictation-selector/dictation-selector.component';
import { Dictation } from 'src/models/dictation.model';
import { Router } from '@angular/router';
import { DictationService } from 'src/services/dictation.service';

@Component({
  selector: 'app-dictation-settings',
  standalone: true,
  imports: [ReactiveFormsModule, CustomDictationPickerComponent, RandomDictationPickerComponent, DictationSelectorComponent],
  templateUrl: './dictation-settings.component.html',
  styleUrl: './dictation-settings.component.scss'
})
export class DictationSettingsComponent implements OnInit{
    @Input()
    control:string = "";
  
    @Input() 
    public form!: FormGroup;

    dictations:Dictation[] = [];

    currentDictation?:Dictation;

    @ViewChild("dictationsPopup") dictationsPopup !: DictationSelectorComponent

    currentDictationTitle:string="Aucun"
    currentDictationContent:string="Aucune Dictée Sélectionnée";

    constructor(
      private dictationService: DictationService,
      private router: Router
    ) {}

    ngOnInit(): void {
      this.dictationService.retrieveDictations();

      this.dictationService.dictations$.subscribe(dictations => {
        this.dictations = dictations;
        
      });
    }

    

    pickRandomDictation() {
      console.log("pick random dictations")
    }

    chooseDictation() {
      console.log("show dictations")
      this.dictationsPopup.displayPage();
    }

    // updateCurrentDictation(dictation:string) {
    //   this.form.get(this.control)?.setValue(dictation);
    //   this.currentDictationContent = dictation;
    // }

    updateDictation(d:Dictation) {
      this.currentDictation = d;
      this.form.get(this.control)?.setValue(d.content);
      this.currentDictationTitle = d.title
      this.currentDictationContent = d.content;
    }

    deleteDictation(d:Dictation) {
      let preview = d.content.length > 99 ? d.content.substring(0, 100) + "..." : d.content;
      if (confirm("Êtes-vous sûre de vouloir supprimer cette recopie? \n\nTitre : " + d.title + "\n\nContenu : " + preview)) {
        this.dictationService.deleteDictation(d.id);
      }
    }
}
