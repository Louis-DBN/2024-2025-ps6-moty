import {Component, EventEmitter, Input, Output} from '@angular/core';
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
  @Input() dict: DictationModel = new DictationModel("");

  @Output() characterWritten: EventEmitter<number> = new EventEmitter();

  dictationWritten: string = "";

  updateAdvancement(written: string) {
    this.characterWritten.emit(written.length / this.dict.text.length * 100)
  }
}
