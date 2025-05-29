import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule, FormControl } from '@angular/forms';
import { NgClass } from '@angular/common'
import { EntryPreviewComponent } from '../entry-preview/entry-preview.component';

@Component({
  selector: 'app-entry-settings',
  standalone: true,
  imports: [ReactiveFormsModule, EntryPreviewComponent, NgClass],
  templateUrl: './entry-settings.component.html',
  styleUrl: './entry-settings.component.scss'
})
export class EntrySettingsComponent {
    @Input()
    swapTextEntryPositionControl:string = "";

    @Input()
    enableTextFollowControl:string = "";

    @Input() 
    public form!: FormGroup;

    public dictationText: string = "Exemple de texte";

    get dictationContentControl(): FormControl | null {
      const ctrl = this.form.get('dictationContent');
      return ctrl instanceof FormControl ? ctrl : null;
    }
}
