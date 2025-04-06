import { Component, Input, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-error-settings',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './error-settings.component.html',
  styleUrl: './error-settings.component.scss'
})
export class ErrorSettingsComponent implements OnInit{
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

    ngOnInit() {
      // subscribe to value changes
      this.form.get(this.errorStopControl)?.valueChanges.subscribe(value => {
        if (value) {
          this.form.get(this.errorOpponentsControl)?.enable()
        } else {
          this.form.get(this.errorOpponentsControl)?.disable()
        }
      });

      this.form.get(this.errorRewriteControl)?.valueChanges.subscribe(value => {
        if (value) {
          this.form.get(this.RewriteOpponentsControl)?.enable()
        } else {
          this.form.get(this.RewriteOpponentsControl)?.disable()
        }
      });
    }
}
