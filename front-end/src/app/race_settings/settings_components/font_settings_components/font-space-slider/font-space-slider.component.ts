import { Component, Input, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-font-space-slider',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './font-space-slider.component.html',
  styleUrl: './font-space-slider.component.scss'
})
export class FontSpaceSliderComponent implements OnInit{
  @Input()
  control: string = "";

  @Input() 
  public form!: FormGroup;

  fontSpace:number = 1;

  ngOnInit() {
    const initialValue = this.form.get(this.control)?.value;
    if (initialValue !== undefined) {
      this.fontSpace = initialValue;
    }

    this.form.get(this.control)?.valueChanges.subscribe(value => {
      this.fontSpace = value;
    });
  }
}
