import { Component, Input, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-word-space-slider',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './word-space-slider.component.html',
  styleUrl: './word-space-slider.component.scss'
})
export class WordSpaceSliderComponent implements OnInit{
  @Input()
  control: string = "";

  @Input() 
  public form!: FormGroup;

  wordSpace:number = 1;

  ngOnInit() {
    const initialValue = this.form.get(this.control)?.value;
    if (initialValue !== undefined) {
      this.wordSpace = initialValue;
    }

    this.form.get(this.control)?.valueChanges.subscribe(value => {
      this.wordSpace = value;
    });
  }
}
