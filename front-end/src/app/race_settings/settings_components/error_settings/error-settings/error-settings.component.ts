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


    updateError(enable:boolean) {
      if (enable) {
        this.form.get(this.errorOpponentsControl)?.enable()
      } else {
        this.form.get(this.errorOpponentsControl)?.disable()
      }
    }

    updateRewrite(enable:boolean) {
      if (enable) {
        this.form.get(this.RewriteOpponentsControl)?.enable()
      } else {
        this.form.get(this.RewriteOpponentsControl)?.disable()
      }
    }

    ngOnInit() {
      var initialValue;
      initialValue = this.form.get(this.errorStopControl)?.value;
      if (initialValue !== undefined) {
        this.updateError(initialValue);
      }

      initialValue = this.form.get(this.errorRewriteControl)?.value;
      if (initialValue !== undefined) {
        this.updateRewrite(initialValue);
      }


      // subscribe to value changes
      this.form.get(this.errorStopControl)?.valueChanges.subscribe(value => {
        this.updateError(value);
      });

      this.form.get(this.errorRewriteControl)?.valueChanges.subscribe(value => {
        this.updateRewrite(value);
      });
    }
}
