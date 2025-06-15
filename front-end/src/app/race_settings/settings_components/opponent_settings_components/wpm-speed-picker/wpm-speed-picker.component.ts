import { Component, Input, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { WpmVisualizerComponent } from '../wpm-visualizer/wpm-visualizer.component';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-wpm-speed-picker',
  standalone: true,
  imports: [ReactiveFormsModule, WpmVisualizerComponent, NgFor],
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

  selectedIndex: number | null = null;

  difficultyValues:Array<number> =[5,7,9,10,14,15,17,18];
  
  difficultyLabels: string[] = ['CE1', 'CE2', 'CM1', 'CM2', '6ᵉ', '5ᵉ', '4ᵉ', '3ᵉ'];

  updateDifficulty(index: number) {
    const value = this.difficultyValues[index];
    this.form.get(this.control)?.setValue(value);
    this.selectedIndex = index;
  }

  ngOnInit() {
    const controlRef = this.form.get(this.control);
    if (!controlRef) return;

    const initialValue = controlRef.value;
    if (initialValue !== undefined) {
      this.wordsPerMinute = initialValue;
      this.selectedIndex = this.getMatchingDifficultyIndex(initialValue);
    }

    controlRef.valueChanges.subscribe(value => {
      this.wordsPerMinute = value;
      this.selectedIndex = this.getMatchingDifficultyIndex(value);
    });
  }

  private getMatchingDifficultyIndex(value: number): number | null {
    const index = this.difficultyValues.indexOf(value);
    return index !== -1 ? index : null;
  }
}
