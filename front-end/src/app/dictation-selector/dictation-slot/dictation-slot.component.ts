import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-dictation-slot',
  standalone: true,
  imports: [],
  templateUrl: './dictation-slot.component.html',
  styleUrl: './dictation-slot.component.scss'
})
export class DictationSlotComponent {
  @Input()
  id!:string;

  @Input()
  title!:string;

  @Input()
  content!:string;
}
