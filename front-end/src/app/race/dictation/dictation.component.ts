import {Component, ElementRef, EventEmitter, Input, Output, SecurityContext} from '@angular/core';
import {DictationModel} from "../../../models/dictation.model";
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-dictation',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './dictation.component.html',
  styleUrl: './dictation.component.scss'
})
export class DictationComponent {
  @Input() dict!: DictationModel;

  @Output() percentageUpdate: EventEmitter<number> = new EventEmitter();

  dictIndex: number = 0;
  dictationWritten: string = "";

  constructor(private el: ElementRef) {
  }

  updateAdvancement(written: string) {
    //this.highlightCharacter(this.dictIndex);
    this.dictIndex++;
    this.percentageUpdate.emit(written.length / this.dict.text.length * 100)
  }

  highlightCharacter(index: number): void {
    const text = this.dict.text;
    const newText = this.replaceAt(text, index,
        `<mark class="green">${text[index]}</mark>`);
    this.dict.text = newText;
  }

  private replaceAt(text: string, index: number, replacement:string): string {
    return text.substring(index-1, index) + replacement + text.substring(index + replacement.length);
  }
}
