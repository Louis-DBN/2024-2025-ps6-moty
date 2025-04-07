import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-custom-dictation-picker',
  standalone: true,
  imports: [],
  templateUrl: './custom-dictation-picker.component.html',
  styleUrl: './custom-dictation-picker.component.scss'
})
export class CustomDictationPickerComponent {
    @Output() newDictation = new EventEmitter<string>();
  
    getDictation(dictation: string) {
      console.log("test");
      this.newDictation.emit(dictation);
    }
}
