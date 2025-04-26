import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-color-slot',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './color-slot.component.html',
  styleUrl: './color-slot.component.scss'
})
export class ColorSlotComponent {
  @Output() 
  colorPickedEvent = new EventEmitter<string>();

  pickColor(value: string) {
    console.log("test : "+value)
    this.colorPickedEvent.emit(value);
  }

  @Input()
  colorValue:string = "#FFFFFF";


}
