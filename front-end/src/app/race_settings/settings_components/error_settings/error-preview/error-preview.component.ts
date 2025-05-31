import { Component, Input } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-error-preview',
  standalone: true,
  imports: [ NgIf ],
  templateUrl: './error-preview.component.html',
  styleUrl: './error-preview.component.scss'
})
export class ErrorPreviewComponent {
  @Input() errorOnStop: boolean = false;
}
