import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { DictationSelectorComponent } from 'src/app/dictation-selector/dictation-selector.component';
import { Dictation } from 'src/models/dictation.model';
import { Router } from '@angular/router';
import { DictationService } from 'src/services/dictation.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dictation-settings',
  standalone: true,
  imports: [ReactiveFormsModule, DictationSelectorComponent, FormsModule, ReactiveFormsModule],
  templateUrl: './dictation-settings.component.html',
  styleUrl: './dictation-settings.component.scss'
})
export class DictationSettingsComponent implements OnInit{
    @Input()
    control:string = "";
  
    @Input() 
    public form!: FormGroup;

    @ViewChild('autoResize') autoResizeTextArea!: ElementRef<HTMLTextAreaElement>;

    dictations:Dictation[] = [];

    currentDictation?:Dictation;

    dictation: Omit<Dictation, 'id'> = this.emptyDictation();

    @ViewChild("dictationsPopup") dictationsPopup !: DictationSelectorComponent

    currentDictationTitle: string = "Nouvelle course";
    currentDictationContent: string = "";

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

    updateDictationContent() {
      let cleaned = this.currentDictationContent
        .replace(/[\r\n]+/g, '')    // supprime tous les sauts de ligne
        .replace(/ {2,}/g, ' ');    // remplace 2+ espaces par 1 espace
      if (cleaned !== this.currentDictationContent) {
        this.currentDictationContent = cleaned;
      }
      this.form.get(this.control)?.setValue(this.currentDictationContent);
    }

    emptyDictation(): Omit<Dictation, 'id'> {
        return {
          title: '',
          content: '',
        };
      }

    pickRandomDictation() {
      if (this.dictations.length == 0) {
        console.error("NO RANDOM DICTATION TO PICK");
        return;
      }

      const rand = Math.floor(Math.random()*(this.dictations.length))
      const randomDict = this.dictations[rand];
      console.log(rand);
      console.log(this.dictations)
      this.updateDictationField(randomDict);

      
    }

    chooseDictation() {
      this.dictationsPopup.displayPage();
    }

    // updateCurrentDictation(dictation:string) {
    //   this.form.get(this.control)?.setValue(dictation);
    //   this.currentDictationContent = dictation;
    // }

    updateDictationField(d:Dictation) {
      if (!d || !d.content) return;
      this.currentDictation = d;
      this.form.get(this.control)?.setValue(d.content);
      this.currentDictationTitle = d.title
      this.currentDictationContent = d.content;
    }

    deleteDictation(d:Dictation) {
      let preview = d.content.length > 99 ? d.content.substring(0, 100) + "..." : d.content;
      if (confirm("Êtes-vous sûre de vouloir supprimer cette recopie? \n\nTitre : " + d.title + "\n\nContenu : " + preview)) {
        this.dictationService.deleteDictation(d.id);
        if (this.currentDictation && this.currentDictation.id === d.id) {
          this.resetDictation();
        }
      }
    }

    updateDictationObject() {
      this.dictation.title = this.currentDictationTitle;
      this.dictation.content = this.currentDictationContent;
    }

    createDictation() {
      this.updateDictationObject();

      this.dictationService.createDictation(this.dictation).subscribe({
        next: (newDictation) => {
          this.currentDictation = newDictation;
          // optionally update the UI or form
        }
      });

      this.dictation = this.emptyDictation();
    }

    editDictation() {
      if (this.currentDictation == undefined) {
        console.error("NO DICTATION TO EDIT");
      } else {
        this.currentDictation.title = this.currentDictationTitle;
        this.currentDictation.content = this.currentDictationContent;
        this.dictationService.updateDictation(this.currentDictation.id, this.currentDictation);
      }
    }

    resetDictation() {
      this.currentDictation = undefined;
      this.currentDictationTitle = 'Nouvelle course';
      this.currentDictationContent = '';
      this.form.get(this.control)?.setValue('');
      // Remet la hauteur du textarea à l'état initial
      setTimeout(() => {
        if (this.autoResizeTextArea) {
          this.autoResizeTextArea.nativeElement.style.height = 'auto';
        }
      });
    }

    autoGrowTextArea(textArea: HTMLTextAreaElement) {
      textArea.style.height = 'auto';
      textArea.style.height = textArea.scrollHeight + 'px';
    }
}
