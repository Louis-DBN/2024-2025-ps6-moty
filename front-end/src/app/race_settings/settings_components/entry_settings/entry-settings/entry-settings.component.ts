import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-entry-settings',
  standalone: true,
  imports: [ReactiveFormsModule],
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
  
}
