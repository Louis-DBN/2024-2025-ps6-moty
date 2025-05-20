import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Dictation } from 'src/models/dictation.model';
import { DictationService } from 'src/services/dictation.service';
import { DictationSlotComponent } from './dictation-slot/dictation-slot.component';
import { CommonModule, NgFor } from '@angular/common';

@Component({
  selector: 'app-dictation-selector',
  standalone: true,
  imports: [DictationSlotComponent, NgFor, CommonModule],
  templateUrl: './dictation-selector.component.html',
  styleUrl: './dictation-selector.component.scss'
})
export class DictationSelectorComponent implements OnInit{
  @Input()
  dictations:Dictation[] = [];

  // constructor(
  //     private dictationService: DictationService,
  //     private router: Router
  //   ) {}

  ngOnInit(): void {
    // this.dictationService.dictations$.subscribe(dictations => {
    //   this.dictations = dictations;
    // });
    console.log("dictations : " + this.dictations);
  }
}
