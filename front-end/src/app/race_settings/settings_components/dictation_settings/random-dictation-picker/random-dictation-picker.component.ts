import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-random-dictation-picker',
  standalone: true,
  imports: [],
  templateUrl: './random-dictation-picker.component.html',
  styleUrl: './random-dictation-picker.component.scss'
})
export class RandomDictationPickerComponent {
  @Output() newRandomDictation = new EventEmitter<string>();

  getRandomDictation(dictation: string) {
    console.log("test");
    this.newRandomDictation.emit(dictation);
  }
}
