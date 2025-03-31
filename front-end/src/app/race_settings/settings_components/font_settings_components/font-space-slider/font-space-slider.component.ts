import { Component, Input } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-font-space-slider',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './font-space-slider.component.html',
  styleUrl: './font-space-slider.component.scss'
})
export class FontSpaceSliderComponent {
  @Input()
  control: string = "";

  @Input() 
  public form!: FormGroup;


  get letterSpacing(): number {
    return (this.form.get(this.control) as FormControl)?.value || 0;
  }
}
