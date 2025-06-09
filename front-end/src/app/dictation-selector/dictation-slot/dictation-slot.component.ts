import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgIf } from '@angular/common';
@Component({
  selector: 'app-dictation-slot',
  standalone: true,
  imports: [NgIf],
  templateUrl: './dictation-slot.component.html',
  styleUrl: './dictation-slot.component.scss'
})
export class DictationSlotComponent {
  @Output() dictationSelected: EventEmitter<any> = new EventEmitter();
  @Output() dictationDeleted: EventEmitter<any> = new EventEmitter();

  @Input()
  id!:string;

  @Input()
  title!:string;

  @Input()
  content!:string;

  @Input() allowDelete: boolean = true;


  getDictation() {
    this.dictationSelected.emit();
  }

  deleteDictation() {
    this.dictationDeleted.emit();
  }
}
