import { Component, Input, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { WpmVisualizerComponent } from '../wpm-visualizer/wpm-visualizer.component';

@Component({
  selector: 'app-wpm-speed-picker',
  standalone: true,
  imports: [ReactiveFormsModule, WpmVisualizerComponent],
  templateUrl: './wpm-speed-picker.component.html',
  styleUrl: './wpm-speed-picker.component.scss'
})
export class WpmSpeedPickerComponent implements OnInit{
  @Input()
  title: string = "";

  @Input()
  control: string = "";

  @Input() 
  public form!: FormGroup;
  
  wordsPerMinute:number = 20;

  difficultyValues:Array<number> =[5,7,9,10,14,15,17,18];

  get isDisabled(): boolean {
    return this.form.get(this.control)?.disabled ?? false;
  }

  updateDifficulty(index:number) {
    // this.form.patchValue({
    //   control: this.difficultyValues[index],
    // });
    this.form.get(this.control)?.setValue(this.difficultyValues[index]);
    // this.wordsPerMinute = this.difficultyValues[index];
  }

  ngOnInit() {
    const initialValue = this.form.get(this.control)?.value;
    if (initialValue !== undefined) {
      this.wordsPerMinute = initialValue;
    }

    this.form.get(this.control)?.valueChanges.subscribe(value => {
      this.wordsPerMinute = value;
    });
  }
}
