import { Component, Input } from '@angular/core';
import { NgIf, NgClass } from '@angular/common';

@Component({
  selector: 'app-entry-preview',
  standalone: true,
  imports: [NgIf, NgClass],
  templateUrl: './entry-preview.component.html',
  styleUrl: './entry-preview.component.scss'
})
export class EntryPreviewComponent {
  @Input() previewText: string = '';
  @Input() color: boolean = false;
  @Input() swapTextEntryPosition: boolean = false;
}