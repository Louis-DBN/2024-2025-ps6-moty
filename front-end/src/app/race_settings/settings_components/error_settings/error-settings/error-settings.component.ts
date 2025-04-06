import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-error-settings',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './error-settings.component.html',
  styleUrl: './error-settings.component.scss'
})
export class ErrorSettingsComponent {
    @Input()
    errorStopControl:string = "";

    @Input()
    errorOpponentsControl:string = "";

    @Input()
    errorRewriteControl:string = "";

    @Input()
    RewriteOpponentsControl:string = "";
  
    @Input() 
    public form!: FormGroup;
}
