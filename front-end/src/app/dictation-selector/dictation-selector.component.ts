import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { Dictation } from 'src/models/dictation.model';
import { DictationService } from 'src/services/dictation.service';
import { DictationSlotComponent } from './dictation-slot/dictation-slot.component';
import { CommonModule, NgFor } from '@angular/common';
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-dictation-selector',
  standalone: true,
  imports: [DictationSlotComponent, NgFor, CommonModule],
  animations: [
      trigger('popupAnimation', [
        state('hidden', style({
          opacity: 0,
          visibility: 'hidden'
        })),
        state('visible', style({
          opacity: 1,
          visibility: 'visible'
        })),
        transition('hidden => visible', [
          animate('400ms ease-out')
        ]),
        transition('visible => hidden', [
          animate('400ms ease-in')
        ]),
      ])
    ],
  templateUrl: './dictation-selector.component.html',
  styleUrl: './dictation-selector.component.scss'
})
export class DictationSelectorComponent implements OnInit{
  @Input()
  dictations:Dictation[] = [];

  @Output() dictationSelected: EventEmitter<Dictation> = new EventEmitter();
  @Output() dictationDeleted: EventEmitter<Dictation> = new EventEmitter();

  state: 'hidden' | 'visible' = 'hidden';

  // constructor(
  //     private dictationService: DictationService,
  //     private router: Router
  //   ) {}

  displayPage() {
    this.state = 'visible';
  }
  

  hidePage() {
    this.state = 'hidden';
  }

  getSelectedDictation(d:Dictation) {
    // for (let d of this.dictations) {
    //   if (id == d.id) {
    //     this.dictationSelected.emit(d);
    //   }
    // }
    // console.error("NO DICTATION FOUND FOR ID");
    this.dictationSelected.emit(d);
    this.hidePage();
  }

  deleteDictation(d:Dictation) {
    this.dictationDeleted.emit(d);
  }

  ngOnInit(): void {
    // this.dictationService.dictations$.subscribe(dictations => {
    //   this.dictations = dictations;
    // });
    console.log("dictations : " + this.dictations);
  }
}
