import { Component, Input, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-font-size-slider',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './font-size-slider.component.html',
  styleUrl: './font-size-slider.component.scss'
})

export class FontSizeSliderComponent implements OnInit{
  @Input()
  control: string = "";

  @Input() 
  public form!: FormGroup;

  fontSize:number = 1;

  ngOnInit() {
    const initialValue = this.form.get(this.control)?.value;
    if (initialValue !== undefined) {
      this.fontSize = initialValue;
    }

    this.form.get(this.control)?.valueChanges.subscribe(value => {
      this.fontSize = value;
    });
  }
}
