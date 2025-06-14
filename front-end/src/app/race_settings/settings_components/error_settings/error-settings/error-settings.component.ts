import { Component, Input, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ErrorPreviewComponent } from '../error-preview/error-preview.component';

@Component({
  selector: 'app-error-settings',
  standalone: true,
  imports: [ReactiveFormsModule, ErrorPreviewComponent],
  templateUrl: './error-settings.component.html',
  styleUrl: './error-settings.component.scss'
})
export class ErrorSettingsComponent implements OnInit {
  @Input()
  errorStopControl: string = "";

  @Input()
  public form!: FormGroup;

  ngOnInit() {
    const initialValue = this.form.get(this.errorStopControl)?.value;
  }
}