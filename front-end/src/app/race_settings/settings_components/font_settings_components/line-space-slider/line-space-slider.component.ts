import { Component, Input, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-line-space-slider',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './line-space-slider.component.html',
  styleUrl: './line-space-slider.component.scss'
})
export class LineSpaceSliderComponent implements OnInit{
  @Input()
  control: string = "";

  @Input() 
  public form!: FormGroup;

  lineSpace:number = 1;

  ngOnInit() {
    const initialValue = this.form.get(this.control)?.value;
    if (initialValue !== undefined) {
      this.lineSpace = initialValue;
    }

    this.form.get(this.control)?.valueChanges.subscribe(value => {
      this.lineSpace = value;
    });
  }
}
