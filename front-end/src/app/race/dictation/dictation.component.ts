import {Component, ElementRef, EventEmitter, Input, Output, SecurityContext, ViewChild} from '@angular/core';
import {DictationModel} from "../../../models/dictation.model";
import {FormsModule} from "@angular/forms";
import { DictationDisplayComponent } from '../dictation-display/dictation-display.component';

@Component({
  selector: 'app-dictation',
  standalone: true,
  imports: [
    FormsModule,
    DictationDisplayComponent
  ],
  templateUrl: './dictation.component.html',
  styleUrl: './dictation.component.scss'
})
export class DictationComponent {
  @Input() dict!: DictationModel;

  @Output() percentageUpdate: EventEmitter<number> = new EventEmitter();

  @ViewChild('display') display!: DictationDisplayComponent;

  dictIndex: number = 0;
  dictationWritten: string = "";

  constructor(private el: ElementRef) {
  }

  updateAdvancement(written: string) {
    console.log(this.dictationWritten)
    this.display.highlightContentComplex(this.dictationWritten);
    this.percentageUpdate.emit(written.split(" ").length-1 / this.dict.text.split(" ").length * 100)
  }

  private replaceAt(text: string, index: number, replacement:string): string {
    return text.substring(index-1, index) + replacement + text.substring(index + replacement.length);
  }
}
