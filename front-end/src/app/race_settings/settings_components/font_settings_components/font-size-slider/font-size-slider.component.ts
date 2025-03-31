import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-font-size-slider',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './font-size-slider.component.html',
  styleUrl: './font-size-slider.component.scss'
})

export class FontSizeSliderComponent{
  @Input()
  control: string = "";

  @Input() 
  public form!: FormGroup;
}
